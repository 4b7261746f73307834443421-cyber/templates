import simpleGit, { SimpleGit } from 'simple-git';
import fs from 'fs/promises';
import path from 'path';
import { v4 as uuidv4 } from 'uuid';

interface DeploymentResult {
  success: boolean;
  repoUrl?: string;
  deploymentUrl?: string;
  error?: string;
}

export class GitHubDeployer {
  private git: SimpleGit;
  private githubToken: string;
  private githubUsername: string;

  constructor() {
    this.git = simpleGit();
    this.githubToken = process.env.GITHUB_TOKEN || '';
    this.githubUsername = process.env.GITHUB_USERNAME || '';
  }

  async deployToGitHubPages(
    sourcePath: string,
    repoName: string,
    userId: string
  ): Promise<DeploymentResult> {
    const tempDir = path.join('/tmp', `deploy-${uuidv4()}`);
    
    try {
      // Create unique repo name
      const uniqueRepoName = `${repoName}-${userId.slice(-6)}`;
      
      // Create temp directory
      await fs.mkdir(tempDir, { recursive: true });
      
      // Copy source files to temp directory
      await this.copyDirectory(sourcePath, tempDir);
      
      // Initialize git repo
      const git = simpleGit(tempDir);
      await git.init();
      await git.addConfig('user.email', 'deploy@oxsasa.com');
      await git.addConfig('user.name', 'Oxsasa Deployer');
      
      // Create GitHub repository via API
      const repoCreated = await this.createGitHubRepo(uniqueRepoName);
      
      if (!repoCreated.success) {
        return {
          success: false,
          error: repoCreated.error
        };
      }
      
      // Add remote and push
      const remoteUrl = `https://${this.githubToken}@github.com/${this.githubUsername}/${uniqueRepoName}.git`;
      await git.addRemote('origin', remoteUrl);
      await git.add('.');
      await git.commit('Initial deployment from Oxsasa');
      await git.branch(['-M', 'main']);
      await git.push(['-u', 'origin', 'main', '--force']);
      
      // Enable GitHub Pages
      await this.enableGitHubPages(uniqueRepoName);
      
      // Clean up temp directory
      await fs.rm(tempDir, { recursive: true, force: true });
      
      return {
        success: true,
        repoUrl: `https://github.com/${this.githubUsername}/${uniqueRepoName}`,
        deploymentUrl: `https://${this.githubUsername}.github.io/${uniqueRepoName}/`
      };
      
    } catch (error) {
      // Clean up on error
      try {
        await fs.rm(tempDir, { recursive: true, force: true });
      } catch {}
      
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Deployment failed'
      };
    }
  }

  private async createGitHubRepo(repoName: string): Promise<{ success: boolean; error?: string }> {
    try {
      const response = await fetch('https://api.github.com/user/repos', {
        method: 'POST',
        headers: {
          'Authorization': `token ${this.githubToken}`,
          'Accept': 'application/vnd.github.v3+json',
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          name: repoName,
          description: 'Deployed by Oxsasa Template System',
          private: false,
          auto_init: false
        })
      });

      if (response.status === 201) {
        return { success: true };
      }

      // If repo already exists, that's okay
      if (response.status === 422) {
        return { success: true };
      }

      const data = await response.json();
      return {
        success: false,
        error: data.message || 'Failed to create repository'
      };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Failed to create repository'
      };
    }
  }

  private async enableGitHubPages(repoName: string): Promise<void> {
    try {
      await fetch(
        `https://api.github.com/repos/${this.githubUsername}/${repoName}/pages`,
        {
          method: 'POST',
          headers: {
            'Authorization': `token ${this.githubToken}`,
            'Accept': 'application/vnd.github.v3+json',
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            source: {
              branch: 'main',
              path: '/'
            }
          })
        }
      );
    } catch (error) {
      console.error('Failed to enable GitHub Pages:', error);
    }
  }

  async updateDeployment(
    sourcePath: string,
    repoName: string
  ): Promise<DeploymentResult> {
    const tempDir = path.join('/tmp', `update-${uuidv4()}`);
    
    try {
      // Clone existing repo
      const repoUrl = `https://${this.githubToken}@github.com/${this.githubUsername}/${repoName}.git`;
      await this.git.clone(repoUrl, tempDir);
      
      // Remove old files (except .git)
      const entries = await fs.readdir(tempDir);
      for (const entry of entries) {
        if (entry !== '.git') {
          await fs.rm(path.join(tempDir, entry), { recursive: true, force: true });
        }
      }
      
      // Copy new files
      await this.copyDirectory(sourcePath, tempDir);
      
      // Commit and push
      const git = simpleGit(tempDir);
      await git.add('.');
      await git.commit('Update from Oxsasa');
      await git.push();
      
      // Clean up
      await fs.rm(tempDir, { recursive: true, force: true });
      
      return {
        success: true,
        repoUrl: `https://github.com/${this.githubUsername}/${repoName}`,
        deploymentUrl: `https://${this.githubUsername}.github.io/${repoName}/`
      };
      
    } catch (error) {
      try {
        await fs.rm(tempDir, { recursive: true, force: true });
      } catch {}
      
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Update failed'
      };
    }
  }

  async deleteDeployment(repoName: string): Promise<{ success: boolean; error?: string }> {
    try {
      const response = await fetch(
        `https://api.github.com/repos/${this.githubUsername}/${repoName}`,
        {
          method: 'DELETE',
          headers: {
            'Authorization': `token ${this.githubToken}`,
            'Accept': 'application/vnd.github.v3+json'
          }
        }
      );

      if (response.status === 204 || response.status === 404) {
        return { success: true };
      }

      return {
        success: false,
        error: 'Failed to delete repository'
      };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Failed to delete repository'
      };
    }
  }

  private async copyDirectory(src: string, dest: string): Promise<void> {
    await fs.mkdir(dest, { recursive: true });
    const entries = await fs.readdir(src, { withFileTypes: true });

    for (const entry of entries) {
      const srcPath = path.join(src, entry.name);
      const destPath = path.join(dest, entry.name);

      if (entry.isDirectory()) {
        if (entry.name !== '.git') {
          await this.copyDirectory(srcPath, destPath);
        }
      } else {
        await fs.copyFile(srcPath, destPath);
      }
    }
  }
}

export const githubDeployer = new GitHubDeployer();
