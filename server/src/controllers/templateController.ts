import { Request, Response } from 'express';
import path from 'path';
import fs from 'fs/promises';
import { Template } from '../models/Template';
import { AuthRequest } from '../types';

export const getAllTemplates = async (req: Request, res: Response): Promise<void> => {
  try {
    const { category, search, page = 1, limit = 12 } = req.query;
    
    const query: any = { isActive: true };
    
    if (category && category !== 'all') {
      query.category = category;
    }
    
    if (search) {
      query.$text = { $search: search as string };
    }
    
    const skip = (Number(page) - 1) * Number(limit);
    
    const [templates, total] = await Promise.all([
      Template.find(query)
        .skip(skip)
        .limit(Number(limit))
        .sort({ createdAt: -1 }),
      Template.countDocuments(query)
    ]);
    
    res.status(200).json({
      success: true,
      data: {
        templates,
        pagination: {
          page: Number(page),
          limit: Number(limit),
          total,
          pages: Math.ceil(total / Number(limit))
        }
      }
    });
  } catch (error) {
    console.error('GetAllTemplates error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};

export const getTemplateById = async (req: Request, res: Response): Promise<void> => {
  try {
    const template = await Template.findById(req.params.id);
    
    if (!template) {
      res.status(404).json({
        success: false,
        message: 'Template not found'
      });
      return;
    }
    
    res.status(200).json({
      success: true,
      data: template
    });
  } catch (error) {
    console.error('GetTemplateById error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};

export const getTemplateConfig = async (req: Request, res: Response): Promise<void> => {
  try {
    const template = await Template.findById(req.params.id);
    
    if (!template) {
      res.status(404).json({
        success: false,
        message: 'Template not found'
      });
      return;
    }
    
    res.status(200).json({
      success: true,
      data: {
        configSchema: template.configSchema,
        defaultConfig: template.defaultConfig
      }
    });
  } catch (error) {
    console.error('GetTemplateConfig error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};

export const getCategories = async (req: Request, res: Response): Promise<void> => {
  try {
    const categories = await Template.distinct('category', { isActive: true });
    
    res.status(200).json({
      success: true,
      data: categories
    });
  } catch (error) {
    console.error('GetCategories error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};

export const previewTemplate = async (req: Request, res: Response): Promise<void> => {
  try {
    const template = await Template.findById(req.params.id);
    
    if (!template) {
      res.status(404).json({
        success: false,
        message: 'Template not found'
      });
      return;
    }
    
    // Return the path to serve static files
    const previewPath = template.sourcePath;
    
    res.status(200).json({
      success: true,
      data: {
        previewPath,
        previewUrl: `/preview/${template.templateId}`
      }
    });
  } catch (error) {
    console.error('PreviewTemplate error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};

// Admin routes
export const createTemplate = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const templateData = req.body;
    
    const template = await Template.create(templateData);
    
    res.status(201).json({
      success: true,
      data: template
    });
  } catch (error) {
    console.error('CreateTemplate error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};

export const updateTemplate = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const template = await Template.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    
    if (!template) {
      res.status(404).json({
        success: false,
        message: 'Template not found'
      });
      return;
    }
    
    res.status(200).json({
      success: true,
      data: template
    });
  } catch (error) {
    console.error('UpdateTemplate error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};

export const deleteTemplate = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const template = await Template.findByIdAndDelete(req.params.id);
    
    if (!template) {
      res.status(404).json({
        success: false,
        message: 'Template not found'
      });
      return;
    }
    
    res.status(200).json({
      success: true,
      message: 'Template deleted successfully'
    });
  } catch (error) {
    console.error('DeleteTemplate error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};

export const syncTemplates = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const templatesPath = process.env.TEMPLATES_PATH || '../standardized-templates';
    const absolutePath = path.resolve(__dirname, '../../', templatesPath);
    
    const entries = await fs.readdir(absolutePath, { withFileTypes: true });
    const templateDirs = entries.filter(e => e.isDirectory());
    
    let synced = 0;
    let errors = 0;
    
    for (const dir of templateDirs) {
      try {
        const templateJsonPath = path.join(absolutePath, dir.name, 'template.json');
        const configJsonPath = path.join(absolutePath, dir.name, 'config.json');
        
        // Check if template.json exists
        try {
          await fs.access(templateJsonPath);
        } catch {
          continue; // Skip if no template.json
        }
        
        const templateJson = JSON.parse(await fs.readFile(templateJsonPath, 'utf-8'));
        
        let defaultConfig = {};
        try {
          defaultConfig = JSON.parse(await fs.readFile(configJsonPath, 'utf-8'));
        } catch {}
        
        // Upsert template
        await Template.findOneAndUpdate(
          { templateId: templateJson.id || dir.name },
          {
            templateId: templateJson.id || dir.name,
            name: templateJson.name || dir.name,
            description: templateJson.description || '',
            category: templateJson.category || 'other',
            tags: templateJson.tags || [],
            version: templateJson.version || '1.0.0',
            thumbnail: templateJson.thumbnail || '',
            previewUrl: templateJson.preview_url || '',
            features: templateJson.features || [],
            pages: templateJson.pages || [],
            defaultConfig,
            sourcePath: path.join(absolutePath, dir.name),
            isActive: true
          },
          { upsert: true, new: true }
        );
        
        synced++;
      } catch (err) {
        console.error(`Error syncing template ${dir.name}:`, err);
        errors++;
      }
    }
    
    res.status(200).json({
      success: true,
      message: `Synced ${synced} templates, ${errors} errors`
    });
  } catch (error) {
    console.error('SyncTemplates error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};
