#!/usr/bin/env node

/**
 * Template Standardization Script
 * 
 * This script processes all templates in the source directory and:
 * 1. Creates template.json metadata files
 * 2. Creates config.json with default configuration
 * 3. Adds oxsasa branding to footers
 * 4. Adds CSS variables for theming
 */

const fs = require('fs');
const path = require('path');

// Template directories to process
const TEMPLATE_DIRS = [
  'agrul-organic-farm-agriculture-template-latest-version-32691',
  'ales-fitness-gym-landing-page-template-latest-version-32751',
  'ascot-one-page-corporate-html-template-latest-version-32817',
  'ballard-personal-cv-agency-law-restaurant-html-template-latest-version-28022',
  'bigtech-ico-crypto-landing-page-template-latest-version-32683',
  'bootstrap-admin-dashboard-template-opatix-latest-version-32839',
  'bootstrap-one-page-landing-template-oxavia-latest-version-32755',
  'butter-professional-restaurant-bakery-coffee-winery-and-pizza-html-layouts-latest-version-27987',
  'carsore-car-loan-insurance-html-template-latest-version-32674',
  'constol-multi-purpose-business-consulting-html5-template-latest-version-32684',
  'donafund-fundraising-charity-html-template-latest-version-32837',
  'enfhess-nft-marketplace-html-template-latest-version-32662',
  'fugu-nft-crypto-html-template-latest-version-32818',
  'furea-furniture-ecommerce-html-template-latest-version-32854',
  'gleam-elegant-photography-portfolio-template-latest-version-32832',
  'hot-coffee-cafe-restaurant-html-template-latest-version-28562',
  'katerina-photography-portfolio-site-template-latest-version-32851',
  'knowledge-desk-ultimate-knowledgebase-template-latest-version-32834',
  'mega-industry-industry-factory-template-latest-version-32833',
  'metier-portfolio-resume-bootstrap-5-template-latest-version-32823',
  'mremot-hair-salon-barber-shops-html-template-latest-version-32686',
  'qash-cryptocurrency-exchange-dashboard-QYTCTHA',
  'qash-cryptocurrency-exchange-dashboard-template-latest-version-32696',
  'restaurant-website-template-delizus-latest-version-28474',
  'resteto-one-page-restaurant-premium-template-latest-version-28513',
  'restory-restaurant-cafe-html5-template-latest-version-28045',
  'rex-clean-minimal-portfolio-html5-template-latest-version-32814',
  'symox-admin-dashboard-template-latest-version-32750',
  'the-mist-responsive-coming-soon-page-latest-version-32673',
  'the-summit-responsive-coming-soon-page-latest-version-32836',
  'the-wall-photography-portfolio-template-latest-version-32603',
  'tilia-wedding-photography-portfolio-latest-version-32606',
  'veril-construction-and-industrial-html-template-latest-version-32667',
  'woody-creative-coming-soon-html5-template-latest-version-32601'
];

// Category mapping based on template names
const CATEGORY_MAP = {
  'restaurant': ['restaurant', 'cafe', 'coffee', 'bakery', 'winery', 'pizza', 'butter', 'delizus', 'resteto', 'restory'],
  'portfolio': ['portfolio', 'photography', 'gleam', 'katerina', 'wall', 'tilia', 'metier', 'rex'],
  'business': ['corporate', 'business', 'consulting', 'constol', 'industry', 'mega', 'construction', 'veril'],
  'ecommerce': ['ecommerce', 'furniture', 'furea'],
  'landing': ['landing', 'one-page', 'oxavia', 'ales', 'fitness', 'gym', 'agrul', 'organic', 'farm'],
  'dashboard': ['admin', 'dashboard', 'opatix', 'symox', 'qash'],
  'coming-soon': ['coming-soon', 'mist', 'summit', 'woody'],
  'other': ['nft', 'crypto', 'ico', 'bigtech', 'enfhess', 'fugu', 'charity', 'fundraising', 'donafund', 'car', 'loan', 'insurance', 'carsore', 'cv', 'agency', 'law', 'ballard', 'knowledgebase', 'knowledge', 'salon', 'barber', 'mremot', 'wedding']
};

// Default config template
const DEFAULT_CONFIG = {
  site: {
    title: '',
    description: '',
    keywords: '',
    favicon: 'assets/images/favicon.ico'
  },
  branding: {
    logo: {
      url: 'assets/images/logo.png',
      alt: 'Logo',
      width: 150,
      height: 50
    },
    company_name: '',
    tagline: ''
  },
  colors: {
    primary: '#007bff',
    secondary: '#6c757d',
    accent: '#28a745',
    background: '#ffffff',
    text: '#333333',
    heading: '#222222',
    link: '#007bff',
    link_hover: '#0056b3'
  },
  typography: {
    heading_font: 'Poppins',
    body_font: 'Open Sans',
    base_size: '16px'
  },
  contact: {
    email: 'info@example.com',
    phone: '+1 234 567 890',
    address: {
      street: '123 Main Street',
      city: 'New York',
      state: 'NY',
      zip: '10001',
      country: 'USA'
    }
  },
  social: {
    facebook: '',
    twitter: '',
    instagram: '',
    linkedin: '',
    youtube: ''
  },
  hero: {
    title: '',
    subtitle: '',
    background_image: '',
    cta_text: 'Get Started',
    cta_link: '#'
  },
  footer: {
    copyright: '© 2024 All rights reserved.',
    powered_by: 'oxsasa'
  }
};

// Oxsasa branding HTML
const OXSASA_BRANDING = `
<!-- Powered by oxsasa -->
<div class="oxsasa-branding" style="text-align: center; padding: 15px; background: #f8f9fa; border-top: 1px solid #e9ecef;">
  <p style="margin: 0; font-size: 12px; color: #6c757d;">
    Powered by <a href="https://oxsasa.com" target="_blank" rel="noopener" style="color: #007bff; text-decoration: none; font-weight: 500;">oxsasa</a>
  </p>
</div>
`;

// CSS Variables to inject
const CSS_VARIABLES = `
/* Oxsasa Template Variables */
:root {
  --oxsasa-primary: #007bff;
  --oxsasa-secondary: #6c757d;
  --oxsasa-accent: #28a745;
  --oxsasa-background: #ffffff;
  --oxsasa-text: #333333;
  --oxsasa-heading: #222222;
  --oxsasa-link: #007bff;
  --oxsasa-link-hover: #0056b3;
  --oxsasa-font-heading: 'Poppins', sans-serif;
  --oxsasa-font-body: 'Open Sans', sans-serif;
  --oxsasa-font-size: 16px;
}
`;

function getCategory(templateName) {
  const nameLower = templateName.toLowerCase();
  
  for (const [category, keywords] of Object.entries(CATEGORY_MAP)) {
    for (const keyword of keywords) {
      if (nameLower.includes(keyword)) {
        return category;
      }
    }
  }
  
  return 'other';
}

function formatTemplateName(dirName) {
  // Remove version numbers and clean up the name
  let name = dirName
    .replace(/-latest-version-\d+/g, '')
    .replace(/-QYTCTHA/g, '')
    .replace(/-/g, ' ')
    .replace(/\b\w/g, l => l.toUpperCase());
  
  return name.trim();
}

function generateTemplateId(dirName) {
  return dirName
    .replace(/-latest-version-\d+/g, '')
    .replace(/-QYTCTHA/g, '')
    .toLowerCase();
}

function findHtmlFiles(dir) {
  const htmlFiles = [];
  
  try {
    const entries = fs.readdirSync(dir, { withFileTypes: true });
    
    for (const entry of entries) {
      const fullPath = path.join(dir, entry.name);
      
      if (entry.isDirectory() && !entry.name.startsWith('.')) {
        htmlFiles.push(...findHtmlFiles(fullPath));
      } else if (entry.isFile() && entry.name.endsWith('.html')) {
        htmlFiles.push(fullPath);
      }
    }
  } catch (error) {
    console.error(`Error reading directory ${dir}:`, error.message);
  }
  
  return htmlFiles;
}

function addOxsasaBranding(htmlContent) {
  // Check if branding already exists
  if (htmlContent.includes('oxsasa-branding') || htmlContent.includes('oxsasa')) {
    return htmlContent;
  }
  
  // Try to add before </footer>
  if (htmlContent.includes('</footer>')) {
    return htmlContent.replace(
      /<\/footer>/gi,
      `${OXSASA_BRANDING}\n</footer>`
    );
  }
  
  // Try to add before </body>
  if (htmlContent.includes('</body>')) {
    return htmlContent.replace(
      /<\/body>/gi,
      `${OXSASA_BRANDING}\n</body>`
    );
  }
  
  return htmlContent;
}

function findCssFiles(dir) {
  const cssFiles = [];
  
  try {
    const entries = fs.readdirSync(dir, { withFileTypes: true });
    
    for (const entry of entries) {
      const fullPath = path.join(dir, entry.name);
      
      if (entry.isDirectory() && !entry.name.startsWith('.')) {
        cssFiles.push(...findCssFiles(fullPath));
      } else if (entry.isFile() && entry.name.endsWith('.css')) {
        cssFiles.push(fullPath);
      }
    }
  } catch (error) {
    console.error(`Error reading directory ${dir}:`, error.message);
  }
  
  return cssFiles;
}

function addCssVariables(cssContent) {
  // Check if variables already exist
  if (cssContent.includes('--oxsasa-primary')) {
    return cssContent;
  }
  
  return CSS_VARIABLES + '\n' + cssContent;
}

function processTemplate(sourcePath, outputPath, dirName) {
  console.log(`Processing: ${dirName}`);
  
  // Create output directory
  if (!fs.existsSync(outputPath)) {
    fs.mkdirSync(outputPath, { recursive: true });
  }
  
  // Copy all files
  copyDirectory(sourcePath, outputPath);
  
  // Generate template metadata
  const templateId = generateTemplateId(dirName);
  const templateName = formatTemplateName(dirName);
  const category = getCategory(dirName);
  
  const templateJson = {
    id: templateId,
    name: templateName,
    description: `${templateName} - A professional ${category} template`,
    category: category,
    tags: [category, 'responsive', 'modern', 'html5', 'css3'],
    version: '1.0.0',
    thumbnail: 'thumbnail.png',
    preview_url: '',
    features: [
      'Fully Responsive',
      'Modern Design',
      'Easy to Customize',
      'Cross-browser Compatible',
      'Clean Code'
    ],
    pages: [],
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  };
  
  // Find all HTML files and add to pages
  const htmlFiles = findHtmlFiles(outputPath);
  templateJson.pages = htmlFiles.map(file => ({
    name: path.basename(file, '.html'),
    file: path.relative(outputPath, file)
  }));
  
  // Write template.json
  fs.writeFileSync(
    path.join(outputPath, 'template.json'),
    JSON.stringify(templateJson, null, 2)
  );
  
  // Create config.json with defaults
  const config = { ...DEFAULT_CONFIG };
  config.site.title = templateName;
  config.site.description = templateJson.description;
  config.branding.company_name = templateName.split(' ')[0];
  
  fs.writeFileSync(
    path.join(outputPath, 'config.json'),
    JSON.stringify(config, null, 2)
  );
  
  // Add oxsasa branding to all HTML files
  for (const htmlFile of htmlFiles) {
    try {
      let content = fs.readFileSync(htmlFile, 'utf-8');
      content = addOxsasaBranding(content);
      fs.writeFileSync(htmlFile, content);
    } catch (error) {
      console.error(`Error processing ${htmlFile}:`, error.message);
    }
  }
  
  // Add CSS variables to main CSS file
  const cssFiles = findCssFiles(outputPath);
  if (cssFiles.length > 0) {
    // Find the main CSS file (usually style.css or main.css)
    const mainCss = cssFiles.find(f => 
      f.includes('style.css') || 
      f.includes('main.css') ||
      f.includes('custom.css')
    ) || cssFiles[0];
    
    try {
      let content = fs.readFileSync(mainCss, 'utf-8');
      content = addCssVariables(content);
      fs.writeFileSync(mainCss, content);
    } catch (error) {
      console.error(`Error processing ${mainCss}:`, error.message);
    }
  }
  
  console.log(`  ✓ Created template.json`);
  console.log(`  ✓ Created config.json`);
  console.log(`  ✓ Added oxsasa branding to ${htmlFiles.length} HTML files`);
  console.log(`  ✓ Category: ${category}`);
}

function copyDirectory(src, dest) {
  if (!fs.existsSync(dest)) {
    fs.mkdirSync(dest, { recursive: true });
  }
  
  const entries = fs.readdirSync(src, { withFileTypes: true });
  
  for (const entry of entries) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);
    
    if (entry.isDirectory()) {
      copyDirectory(srcPath, destPath);
    } else {
      fs.copyFileSync(srcPath, destPath);
    }
  }
}

function main() {
  const args = process.argv.slice(2);
  const sourcePath = args[0] || '../../templates';
  const outputPath = args[1] || '../standardized-templates';
  
  const absoluteSourcePath = path.resolve(__dirname, sourcePath);
  const absoluteOutputPath = path.resolve(__dirname, outputPath);
  
  console.log('='.repeat(60));
  console.log('Oxsasa Template Standardization Script');
  console.log('='.repeat(60));
  console.log(`Source: ${absoluteSourcePath}`);
  console.log(`Output: ${absoluteOutputPath}`);
  console.log('='.repeat(60));
  
  // Create output directory
  if (!fs.existsSync(absoluteOutputPath)) {
    fs.mkdirSync(absoluteOutputPath, { recursive: true });
  }
  
  let processed = 0;
  let errors = 0;
  
  for (const dirName of TEMPLATE_DIRS) {
    const templateSourcePath = path.join(absoluteSourcePath, dirName);
    const templateOutputPath = path.join(absoluteOutputPath, dirName);
    
    if (fs.existsSync(templateSourcePath)) {
      try {
        processTemplate(templateSourcePath, templateOutputPath, dirName);
        processed++;
      } catch (error) {
        console.error(`Error processing ${dirName}:`, error.message);
        errors++;
      }
    } else {
      console.log(`Skipping ${dirName} - not found`);
    }
    
    console.log('');
  }
  
  console.log('='.repeat(60));
  console.log(`Completed: ${processed} templates processed, ${errors} errors`);
  console.log('='.repeat(60));
}

main();
