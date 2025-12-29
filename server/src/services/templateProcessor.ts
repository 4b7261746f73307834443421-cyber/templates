import fs from 'fs/promises';
import path from 'path';
import { TemplateConfig } from '../types';

export class TemplateProcessor {
  private templatePath: string;
  private outputPath: string;
  private config: TemplateConfig;

  constructor(templatePath: string, outputPath: string, config: TemplateConfig) {
    this.templatePath = templatePath;
    this.outputPath = outputPath;
    this.config = config;
  }

  async process(): Promise<void> {
    // Copy template to output directory
    await this.copyDirectory(this.templatePath, this.outputPath);
    
    // Process all HTML files
    await this.processHtmlFiles(this.outputPath);
    
    // Process CSS files for color variables
    await this.processCssFiles(this.outputPath);
    
    // Generate config.json
    await this.generateConfigFile();
  }

  private async copyDirectory(src: string, dest: string): Promise<void> {
    await fs.mkdir(dest, { recursive: true });
    const entries = await fs.readdir(src, { withFileTypes: true });

    for (const entry of entries) {
      const srcPath = path.join(src, entry.name);
      const destPath = path.join(dest, entry.name);

      if (entry.isDirectory()) {
        await this.copyDirectory(srcPath, destPath);
      } else {
        await fs.copyFile(srcPath, destPath);
      }
    }
  }

  private async processHtmlFiles(dir: string): Promise<void> {
    const entries = await fs.readdir(dir, { withFileTypes: true });

    for (const entry of entries) {
      const fullPath = path.join(dir, entry.name);

      if (entry.isDirectory()) {
        await this.processHtmlFiles(fullPath);
      } else if (entry.name.endsWith('.html')) {
        await this.processHtmlFile(fullPath);
      }
    }
  }

  private async processHtmlFile(filePath: string): Promise<void> {
    let content = await fs.readFile(filePath, 'utf-8');

    // Replace placeholders with config values
    content = this.replacePlaceholders(content);

    // Add oxsasa branding to footer if not present
    content = this.addOxsasaBranding(content);

    // Add data attributes for editable elements
    content = this.addDataAttributes(content);

    await fs.writeFile(filePath, content, 'utf-8');
  }

  private replacePlaceholders(content: string): string {
    // Replace {{key.subkey}} patterns with config values
    const placeholderRegex = /\{\{([^}]+)\}\}/g;
    
    return content.replace(placeholderRegex, (match, key) => {
      const value = this.getNestedValue(this.config, key.trim());
      return value !== undefined ? String(value) : match;
    });
  }

  private getNestedValue(obj: any, path: string): any {
    return path.split('.').reduce((current, key) => {
      return current && current[key] !== undefined ? current[key] : undefined;
    }, obj);
  }

  private addOxsasaBranding(content: string): string {
    const oxsasaBranding = `
    <div class="oxsasa-branding" style="text-align: center; padding: 10px; font-size: 12px; color: #666;">
      Powered by <a href="https://oxsasa.com" target="_blank" rel="noopener" style="color: #007bff; text-decoration: none;">oxsasa</a>
    </div>`;

    // Check if footer exists and add branding
    const footerCloseRegex = /<\/footer>/gi;
    
    if (footerCloseRegex.test(content)) {
      // Check if oxsasa branding already exists
      if (!content.includes('oxsasa-branding') && !content.includes('oxsasa')) {
        content = content.replace(footerCloseRegex, `${oxsasaBranding}\n</footer>`);
      }
    } else {
      // If no footer, add before closing body tag
      const bodyCloseRegex = /<\/body>/gi;
      if (bodyCloseRegex.test(content) && !content.includes('oxsasa-branding')) {
        content = content.replace(bodyCloseRegex, `${oxsasaBranding}\n</body>`);
      }
    }

    return content;
  }

  private addDataAttributes(content: string): string {
    // Add data-oxsasa-field attributes to common elements
    const mappings = [
      { selector: /<title>([^<]*)<\/title>/gi, field: 'site.title' },
      { selector: /<h1([^>]*)>([^<]*)<\/h1>/gi, field: 'hero.title' },
    ];

    // This is a simplified version - in production, use a proper HTML parser
    return content;
  }

  private async processCssFiles(dir: string): Promise<void> {
    const entries = await fs.readdir(dir, { withFileTypes: true });

    for (const entry of entries) {
      const fullPath = path.join(dir, entry.name);

      if (entry.isDirectory()) {
        await this.processCssFiles(fullPath);
      } else if (entry.name.endsWith('.css')) {
        await this.processCssFile(fullPath);
      }
    }
  }

  private async processCssFile(filePath: string): Promise<void> {
    let content = await fs.readFile(filePath, 'utf-8');

    // Add CSS variables at the beginning if not present
    if (!content.includes(':root') && this.config.colors) {
      const cssVariables = this.generateCssVariables();
      content = cssVariables + '\n' + content;
      await fs.writeFile(filePath, content, 'utf-8');
    }
  }

  private generateCssVariables(): string {
    const { colors, typography } = this.config;
    
    return `:root {
  /* Colors */
  --color-primary: ${colors?.primary || '#007bff'};
  --color-secondary: ${colors?.secondary || '#6c757d'};
  --color-accent: ${colors?.accent || '#28a745'};
  --color-background: ${colors?.background || '#ffffff'};
  --color-text: ${colors?.text || '#333333'};
  --color-heading: ${colors?.heading || '#222222'};
  --color-link: ${colors?.link || '#007bff'};
  --color-link-hover: ${colors?.link_hover || '#0056b3'};
  
  /* Typography */
  --font-heading: '${typography?.heading_font || 'Poppins'}', sans-serif;
  --font-body: '${typography?.body_font || 'Open Sans'}', sans-serif;
  --font-size-base: ${typography?.base_size || '16px'};
}
`;
  }

  private async generateConfigFile(): Promise<void> {
    const configPath = path.join(this.outputPath, 'config.json');
    await fs.writeFile(configPath, JSON.stringify(this.config, null, 2), 'utf-8');
  }
}

export const processTemplate = async (
  templatePath: string,
  outputPath: string,
  config: TemplateConfig
): Promise<void> => {
  const processor = new TemplateProcessor(templatePath, outputPath, config);
  await processor.process();
};
