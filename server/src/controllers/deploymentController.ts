import { Response } from 'express';
import path from 'path';
import fs from 'fs/promises';
import { v4 as uuidv4 } from 'uuid';
import { DeployedTemplate } from '../models/DeployedTemplate';
import { Template } from '../models/Template';
import { User } from '../models/User';
import { AuthRequest } from '../types';
import { processTemplate } from '../services/templateProcessor';
import { githubDeployer } from '../services/githubDeployer';
import { getMaxTemplates } from '../config/subscription-plans';

export const getUserDeployments = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const deployments = await DeployedTemplate.find({ userId: req.user?.id })
      .populate('templateId', 'name thumbnail category')
      .sort({ createdAt: -1 });
    
    res.status(200).json({
      success: true,
      data: deployments
    });
  } catch (error) {
    console.error('GetUserDeployments error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};

export const getDeploymentById = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const deployment = await DeployedTemplate.findOne({
      _id: req.params.id,
      userId: req.user?.id
    }).populate('templateId');
    
    if (!deployment) {
      res.status(404).json({
        success: false,
        message: 'Deployment not found'
      });
      return;
    }
    
    res.status(200).json({
      success: true,
      data: deployment
    });
  } catch (error) {
    console.error('GetDeploymentById error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};

export const createDeployment = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { templateId, projectName, customConfig } = req.body;
    
    // Check user's subscription limits
    const user = await User.findById(req.user?.id);
    if (!user) {
      res.status(404).json({
        success: false,
        message: 'User not found'
      });
      return;
    }
    
    const maxTemplates = getMaxTemplates(user.subscription.plan);
    const currentDeployments = await DeployedTemplate.countDocuments({ userId: req.user?.id });
    
    if (maxTemplates !== -1 && currentDeployments >= maxTemplates) {
      res.status(403).json({
        success: false,
        message: `You have reached the maximum number of deployments (${maxTemplates}) for your plan. Please upgrade to deploy more templates.`
      });
      return;
    }
    
    // Get template
    const template = await Template.findById(templateId);
    if (!template) {
      res.status(404).json({
        success: false,
        message: 'Template not found'
      });
      return;
    }
    
    // Create deployment record
    const deployment = await DeployedTemplate.create({
      userId: req.user?.id,
      templateId,
      projectName,
      customConfig: customConfig || template.defaultConfig,
      status: 'pending'
    });
    
    // Process template with custom config
    const outputPath = path.join('/tmp', `deployment-${deployment._id}`);
    
    try {
      await processTemplate(
        template.sourcePath,
        outputPath,
        customConfig || template.defaultConfig
      );
      
      // Deploy to GitHub Pages
      const deployResult = await githubDeployer.deployToGitHubPages(
        outputPath,
        projectName,
        req.user?.id || ''
      );
      
      if (deployResult.success) {
        deployment.status = 'deployed';
        deployment.deploymentUrl = deployResult.deploymentUrl || '';
        deployment.githubRepo = deployResult.repoUrl || '';
        deployment.lastDeployedAt = new Date();
        deployment.deploymentLogs.push(`Deployed successfully at ${new Date().toISOString()}`);
      } else {
        deployment.status = 'failed';
        deployment.deploymentLogs.push(`Deployment failed: ${deployResult.error}`);
      }
      
      await deployment.save();
      
      // Clean up temp directory
      await fs.rm(outputPath, { recursive: true, force: true });
      
      res.status(201).json({
        success: true,
        data: deployment
      });
      
    } catch (error) {
      deployment.status = 'failed';
      deployment.deploymentLogs.push(`Error: ${error instanceof Error ? error.message : 'Unknown error'}`);
      await deployment.save();
      
      // Clean up
      try {
        await fs.rm(outputPath, { recursive: true, force: true });
      } catch {}
      
      throw error;
    }
    
  } catch (error) {
    console.error('CreateDeployment error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error during deployment'
    });
  }
};

export const updateDeployment = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { customConfig } = req.body;
    
    const deployment = await DeployedTemplate.findOne({
      _id: req.params.id,
      userId: req.user?.id
    });
    
    if (!deployment) {
      res.status(404).json({
        success: false,
        message: 'Deployment not found'
      });
      return;
    }
    
    const template = await Template.findById(deployment.templateId);
    if (!template) {
      res.status(404).json({
        success: false,
        message: 'Template not found'
      });
      return;
    }
    
    deployment.status = 'updating';
    deployment.customConfig = customConfig;
    await deployment.save();
    
    // Process template with new config
    const outputPath = path.join('/tmp', `update-${deployment._id}`);
    
    try {
      await processTemplate(
        template.sourcePath,
        outputPath,
        customConfig
      );
      
      // Extract repo name from githubRepo URL
      const repoName = deployment.githubRepo.split('/').pop() || '';
      
      // Update deployment
      const updateResult = await githubDeployer.updateDeployment(
        outputPath,
        repoName
      );
      
      if (updateResult.success) {
        deployment.status = 'deployed';
        deployment.lastDeployedAt = new Date();
        deployment.deploymentLogs.push(`Updated successfully at ${new Date().toISOString()}`);
      } else {
        deployment.status = 'failed';
        deployment.deploymentLogs.push(`Update failed: ${updateResult.error}`);
      }
      
      await deployment.save();
      
      // Clean up
      await fs.rm(outputPath, { recursive: true, force: true });
      
      res.status(200).json({
        success: true,
        data: deployment
      });
      
    } catch (error) {
      deployment.status = 'failed';
      deployment.deploymentLogs.push(`Error: ${error instanceof Error ? error.message : 'Unknown error'}`);
      await deployment.save();
      
      try {
        await fs.rm(outputPath, { recursive: true, force: true });
      } catch {}
      
      throw error;
    }
    
  } catch (error) {
    console.error('UpdateDeployment error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error during update'
    });
  }
};

export const deleteDeployment = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const deployment = await DeployedTemplate.findOne({
      _id: req.params.id,
      userId: req.user?.id
    });
    
    if (!deployment) {
      res.status(404).json({
        success: false,
        message: 'Deployment not found'
      });
      return;
    }
    
    // Delete GitHub repo
    if (deployment.githubRepo) {
      const repoName = deployment.githubRepo.split('/').pop() || '';
      await githubDeployer.deleteDeployment(repoName);
    }
    
    await deployment.deleteOne();
    
    res.status(200).json({
      success: true,
      message: 'Deployment deleted successfully'
    });
  } catch (error) {
    console.error('DeleteDeployment error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};

export const setCustomDomain = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { customDomain } = req.body;
    
    // Check if user has custom domain feature
    const user = await User.findById(req.user?.id);
    if (!user) {
      res.status(404).json({
        success: false,
        message: 'User not found'
      });
      return;
    }
    
    if (user.subscription.plan === 'free') {
      res.status(403).json({
        success: false,
        message: 'Custom domain is not available on the free plan. Please upgrade.'
      });
      return;
    }
    
    const deployment = await DeployedTemplate.findOne({
      _id: req.params.id,
      userId: req.user?.id
    });
    
    if (!deployment) {
      res.status(404).json({
        success: false,
        message: 'Deployment not found'
      });
      return;
    }
    
    deployment.customDomain = customDomain;
    await deployment.save();
    
    // Note: In production, you would also need to:
    // 1. Verify domain ownership
    // 2. Configure DNS settings
    // 3. Set up SSL certificate
    // 4. Configure GitHub Pages custom domain
    
    res.status(200).json({
      success: true,
      data: deployment,
      message: 'Custom domain set. Please configure your DNS to point to GitHub Pages.'
    });
  } catch (error) {
    console.error('SetCustomDomain error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};

export const previewDeployment = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { templateId, customConfig } = req.body;
    
    const template = await Template.findById(templateId);
    if (!template) {
      res.status(404).json({
        success: false,
        message: 'Template not found'
      });
      return;
    }
    
    // Create temporary preview
    const previewId = uuidv4();
    const outputPath = path.join('/tmp', `preview-${previewId}`);
    
    await processTemplate(
      template.sourcePath,
      outputPath,
      customConfig || template.defaultConfig
    );
    
    // Return preview URL (this would be served by a static file server)
    res.status(200).json({
      success: true,
      data: {
        previewId,
        previewUrl: `/api/preview/${previewId}`
      }
    });
    
    // Schedule cleanup after 30 minutes
    setTimeout(async () => {
      try {
        await fs.rm(outputPath, { recursive: true, force: true });
      } catch {}
    }, 30 * 60 * 1000);
    
  } catch (error) {
    console.error('PreviewDeployment error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};
