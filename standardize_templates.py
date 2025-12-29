#!/usr/bin/env python3
"""
Oxsasa Template Standardization Script

This script standardizes HTML templates to a consistent structure:
1. Copies template files to a clean folder structure
2. Adds CSS variables for theming
3. Adds config.json for customizable content
4. Adds oxsasa branding to footer
5. Creates template.json metadata

Usage:
    python3 standardize_templates.py
"""

import os
import re
import json
import shutil
from pathlib import Path
from datetime import datetime
from bs4 import BeautifulSoup
import hashlib

# Configuration
TEMPLATES_DIR = "/workspace/project/templates"
OUTPUT_DIR = "/workspace/project/standardized-templates"
ANALYSIS_FILE = "/tmp/template_analysis.json"

# Template mapping with clean names and main folder paths
TEMPLATE_CONFIG = {
    "bootstrap-admin-dashboard-template-opatix-latest-version-32839": {
        "clean_name": "opatix-admin-dashboard",
        "display_name": "Opatix Admin Dashboard",
        "main_folder": "Opatix-v1.0.0/Admin/horizontal",
        "category": "dashboard",
        "description": "Modern admin dashboard template with horizontal and vertical layouts",
        "features": ["Responsive Design", "Multiple Layouts", "Charts & Graphs", "Dark/Light Mode"],
        "variants": {
            "horizontal": "Opatix-v1.0.0/Admin/horizontal",
            "vertical": "Opatix-v1.0.0/Admin/vertical"
        }
    },
    "bootstrap-one-page-landing-template-oxavia-latest-version-32755": {
        "clean_name": "oxavia-landing",
        "display_name": "Oxavia Landing Page",
        "main_folder": "Oxavia_v1.0.0/HTML",
        "category": "landing",
        "description": "Clean one-page landing template with Bootstrap 5",
        "features": ["One Page Design", "Bootstrap 5", "Responsive", "Modern UI"]
    },
    "butter-professional-restaurant-bakery-coffee-winery-and-pizza-html-layouts-latest-version-27987": {
        "clean_name": "butter-restaurant",
        "display_name": "Butter Restaurant",
        "main_folder": "MainDownload-Butter-html5-template/html/restaurant",
        "category": "restaurant",
        "description": "Professional restaurant template with multiple food industry variants",
        "features": ["Menu Display", "Reservation System", "Gallery", "Multiple Variants"],
        "variants": {
            "restaurant": "MainDownload-Butter-html5-template/html/restaurant",
            "bakery": "MainDownload-Butter-html5-template/html/bakery",
            "coffee": "MainDownload-Butter-html5-template/html/coffee",
            "pizza": "MainDownload-Butter-html5-template/html/pizza",
            "winery": "MainDownload-Butter-html5-template/html/winery"
        }
    },
    "carsore-car-loan-insurance-html-template-latest-version-32674": {
        "clean_name": "carsore-automotive",
        "display_name": "Carsore Automotive",
        "main_folder": "carsore - placeholder",
        "category": "automotive",
        "description": "Car loan and insurance HTML template",
        "features": ["Loan Calculator", "Service Listings", "Contact Forms", "Responsive Design"]
    },
    "constol-multi-purpose-business-consulting-html5-template-latest-version-32684": {
        "clean_name": "constol-business",
        "display_name": "Constol Business Consulting",
        "main_folder": "Constol Main File/buyer-file/constol",
        "category": "business",
        "description": "Multi-purpose business consulting HTML5 template",
        "features": ["Service Showcase", "Team Section", "Portfolio", "Blog"]
    },
    "donafund-fundraising-charity-html-template-latest-version-32837": {
        "clean_name": "donafund-charity",
        "display_name": "Donafund Charity",
        "main_folder": "donafund",
        "category": "nonprofit",
        "description": "Fundraising and charity HTML template",
        "features": ["Donation System", "Campaign Pages", "Event Calendar", "Volunteer Section"]
    },
    "enfhess-nft-marketplace-html-template-latest-version-32662": {
        "clean_name": "enfhess-nft",
        "display_name": "Enfhess NFT Marketplace",
        "main_folder": "Enfhess - Template",
        "category": "crypto",
        "description": "NFT marketplace HTML template with dark and light modes",
        "features": ["NFT Listings", "Wallet Integration UI", "Auction System", "Dark/Light Mode"],
        "variants": {
            "dark": "Enfhess - Template",
            "light": "Enfhess - Template/light-mode"
        }
    },
    "furea-furniture-ecommerce-html-template-latest-version-32854": {
        "clean_name": "furea-ecommerce",
        "display_name": "Furea Furniture E-commerce",
        "main_folder": "furea",
        "category": "ecommerce",
        "description": "Furniture e-commerce HTML template",
        "features": ["Product Catalog", "Shopping Cart", "Wishlist", "Product Filters"]
    },
    "gleam-elegant-photography-portfolio-template-latest-version-32832": {
        "clean_name": "gleam-photography",
        "display_name": "Gleam Photography Portfolio",
        "main_folder": "gleamHTML_v2.0.0/gleam-html",
        "category": "portfolio",
        "description": "Elegant photography portfolio template",
        "features": ["Gallery Layouts", "Lightbox", "Portfolio Grid", "About Section"]
    },
    "katerina-photography-portfolio-site-template-latest-version-32851": {
        "clean_name": "katerina-portfolio",
        "display_name": "Katerina Photography Portfolio",
        "main_folder": "HTML",
        "category": "portfolio",
        "description": "Photography portfolio site template",
        "features": ["Photo Gallery", "Portfolio Showcase", "Contact Form", "Responsive Design"]
    },
    "knowledge-desk-ultimate-knowledgebase-template-latest-version-32834": {
        "clean_name": "knowledge-desk",
        "display_name": "Knowledge Desk",
        "main_folder": "Knowledge_Desk_Responsive_Knowledgebase_HTML5_Template/knowledgedesk",
        "category": "knowledgebase",
        "description": "Ultimate knowledgebase and documentation template",
        "features": ["Search Functionality", "Category Navigation", "FAQ Section", "Documentation Layout"]
    },
    "mega-industry-industry-factory-template-latest-version-32833": {
        "clean_name": "mega-industry",
        "display_name": "Mega Industry",
        "main_folder": "Mega Industry - Placeholder/Mega Industry - Placeholder/01_full-width/mega-industry",
        "category": "business",
        "description": "Industry and factory business template",
        "features": ["Service Showcase", "Project Portfolio", "Team Section", "Industrial Design"],
        "variants": {
            "full-width": "Mega Industry - Placeholder/Mega Industry - Placeholder/01_full-width/mega-industry",
            "boxed": "Mega Industry - Placeholder/Mega Industry - Placeholder/02_boxlayout/mega-industry"
        }
    },
    "metier-portfolio-resume-bootstrap-5-template-latest-version-32823": {
        "clean_name": "metier-resume",
        "display_name": "Metier Portfolio Resume",
        "main_folder": "metierhtml/main-file",
        "category": "portfolio",
        "description": "Portfolio and resume template with Bootstrap 5",
        "features": ["Resume Layout", "Skills Section", "Experience Timeline", "Contact Form"]
    },
    "mremot-hair-salon-barber-shops-html-template-latest-version-32686": {
        "clean_name": "mremot-salon",
        "display_name": "Mremot Hair Salon",
        "main_folder": "Mremot Pack/Mremot",
        "category": "beauty",
        "description": "Hair salon and barber shop HTML template",
        "features": ["Service Menu", "Booking System", "Gallery", "Team Profiles"]
    },
    "qash-cryptocurrency-exchange-dashboard-QYTCTHA": {
        "clean_name": "qash-crypto-dashboard",
        "display_name": "Qash Crypto Dashboard",
        "main_folder": "qash/public",
        "category": "dashboard",
        "description": "Cryptocurrency exchange dashboard template",
        "features": ["Trading Interface", "Wallet Overview", "Charts", "Transaction History"]
    },
    "restaurant-website-template-delizus-latest-version-28474": {
        "clean_name": "delizus-restaurant",
        "display_name": "Delizus Restaurant",
        "main_folder": "Delizus/HTML-dark",
        "category": "restaurant",
        "description": "Restaurant website template with dark and light themes",
        "features": ["Menu Display", "Reservation", "Gallery", "Dark/Light Theme"],
        "variants": {
            "dark": "Delizus/HTML-dark",
            "light": "Delizus/HTML-light"
        }
    },
    "resteto-one-page-restaurant-premium-template-latest-version-28513": {
        "clean_name": "resteto-restaurant",
        "display_name": "Resteto Restaurant",
        "main_folder": "default",
        "category": "restaurant",
        "description": "One-page restaurant premium template",
        "features": ["One Page Design", "Parallax Effects", "Video Background", "Menu Section"],
        "variants": {
            "default": "default",
            "parallax": "parallax-page",
            "video": "video-page"
        }
    },
    "restory-restaurant-cafe-html5-template-latest-version-28045": {
        "clean_name": "restory-cafe",
        "display_name": "Restory Restaurant Cafe",
        "main_folder": "html",
        "category": "restaurant",
        "description": "Restaurant and cafe HTML5 template",
        "features": ["Menu Display", "About Section", "Gallery", "Contact Form"]
    },
    "rex-clean-minimal-portfolio-html5-template-latest-version-32814": {
        "clean_name": "rex-portfolio",
        "display_name": "Rex Minimal Portfolio",
        "main_folder": "Rex - Clean & Minimal Portfolio HTML5 Template/template",
        "category": "portfolio",
        "description": "Clean and minimal portfolio HTML5 template",
        "features": ["Minimal Design", "Portfolio Grid", "About Section", "Contact Form"]
    },
    "symox-admin-dashboard-template-latest-version-32750": {
        "clean_name": "symox-admin",
        "display_name": "Symox Admin Dashboard",
        "main_folder": "Symox__HTML_v1.3.0/Admin/dist",
        "category": "dashboard",
        "description": "Admin dashboard template with multiple features",
        "features": ["Multiple Layouts", "Charts & Graphs", "Tables", "Forms"]
    },
    "the-mist-responsive-coming-soon-page-latest-version-32673": {
        "clean_name": "the-mist-coming-soon",
        "display_name": "The Mist Coming Soon",
        "main_folder": "The-Mist-v1-4-Template/image-background",
        "category": "coming-soon",
        "description": "Responsive coming soon page template",
        "features": ["Countdown Timer", "Email Subscription", "Video Background", "Image Background"],
        "variants": {
            "image": "The-Mist-v1-4-Template/image-background",
            "video": "The-Mist-v1-4-Template/video-background"
        }
    },
    "the-summit-responsive-coming-soon-page-latest-version-32836": {
        "clean_name": "the-summit-coming-soon",
        "display_name": "The Summit Coming Soon",
        "main_folder": "The-Summit-v1-0-Template/image-background",
        "category": "coming-soon",
        "description": "Responsive coming soon page with mountain theme",
        "features": ["Countdown Timer", "Email Subscription", "Video Background", "Image Background"],
        "variants": {
            "image": "The-Summit-v1-0-Template/image-background",
            "video": "The-Summit-v1-0-Template/video-background"
        }
    },
    "the-wall-photography-portfolio-template-latest-version-32603": {
        "clean_name": "the-wall-portfolio",
        "display_name": "The Wall Photography",
        "main_folder": "The-Wall-v1-2-Template",
        "category": "portfolio",
        "description": "Photography portfolio template with wall gallery layout",
        "features": ["Wall Gallery", "Lightbox", "Portfolio Grid", "Responsive Design"]
    },
    "tilia-wedding-photography-portfolio-latest-version-32606": {
        "clean_name": "tilia-wedding",
        "display_name": "Tilia Wedding Photography",
        "main_folder": "tiliaHTML_v1.0.1/tilia-html",
        "category": "wedding",
        "description": "Wedding photography portfolio template",
        "features": ["Gallery Layouts", "Wedding Themes", "Portfolio Showcase", "Contact Form"]
    },
    "veril-construction-and-industrial-html-template-latest-version-32667": {
        "clean_name": "veril-construction",
        "display_name": "Veril Construction",
        "main_folder": "veril - Template",
        "category": "business",
        "description": "Construction and industrial HTML template",
        "features": ["Project Showcase", "Service Listings", "Team Section", "Contact Form"]
    },
    "woody-creative-coming-soon-html5-template-latest-version-32601": {
        "clean_name": "woody-coming-soon",
        "display_name": "Woody Coming Soon",
        "main_folder": "Woody - Creative Coming Soon HTML5 Template/template/Woody - Template (Particles Animation)",
        "category": "coming-soon",
        "description": "Creative coming soon template with multiple animations",
        "features": ["Multiple Animations", "Countdown Timer", "Email Subscription", "Particle Effects"],
        "variants": {
            "particles": "Woody - Creative Coming Soon HTML5 Template/template/Woody - Template (Particles Animation)",
            "rain": "Woody - Creative Coming Soon HTML5 Template/template/Woody - Template  (Rain Animation)",
            "constellation": "Woody - Creative Coming Soon HTML5 Template/template/Woody - Template  (Constellation Animation)",
            "shooting-stars": "Woody - Creative Coming Soon HTML5 Template/template/Woody - Template (Shooting Stars Animation)"
        }
    }
}

# CSS Variables to inject for theming
CSS_VARIABLES = """
/* Oxsasa Theme Variables - Customizable via config.json */
:root {
  /* Primary Colors */
  --oxsasa-primary: #007bff;
  --oxsasa-primary-dark: #0056b3;
  --oxsasa-primary-light: #66b3ff;
  
  /* Secondary Colors */
  --oxsasa-secondary: #6c757d;
  --oxsasa-secondary-dark: #545b62;
  --oxsasa-secondary-light: #adb5bd;
  
  /* Accent Colors */
  --oxsasa-accent: #28a745;
  --oxsasa-warning: #ffc107;
  --oxsasa-danger: #dc3545;
  --oxsasa-info: #17a2b8;
  
  /* Background Colors */
  --oxsasa-bg-primary: #ffffff;
  --oxsasa-bg-secondary: #f8f9fa;
  --oxsasa-bg-dark: #343a40;
  
  /* Text Colors */
  --oxsasa-text-primary: #212529;
  --oxsasa-text-secondary: #6c757d;
  --oxsasa-text-light: #ffffff;
  --oxsasa-text-muted: #adb5bd;
  
  /* Typography */
  --oxsasa-font-primary: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  --oxsasa-font-secondary: 'Playfair Display', Georgia, serif;
  --oxsasa-font-mono: 'Fira Code', 'Courier New', monospace;
  
  /* Spacing */
  --oxsasa-spacing-xs: 0.25rem;
  --oxsasa-spacing-sm: 0.5rem;
  --oxsasa-spacing-md: 1rem;
  --oxsasa-spacing-lg: 1.5rem;
  --oxsasa-spacing-xl: 3rem;
  
  /* Border Radius */
  --oxsasa-radius-sm: 0.25rem;
  --oxsasa-radius-md: 0.5rem;
  --oxsasa-radius-lg: 1rem;
  --oxsasa-radius-full: 9999px;
  
  /* Shadows */
  --oxsasa-shadow-sm: 0 1px 2px rgba(0, 0, 0, 0.05);
  --oxsasa-shadow-md: 0 4px 6px rgba(0, 0, 0, 0.1);
  --oxsasa-shadow-lg: 0 10px 15px rgba(0, 0, 0, 0.1);
  
  /* Transitions */
  --oxsasa-transition-fast: 150ms ease;
  --oxsasa-transition-normal: 300ms ease;
  --oxsasa-transition-slow: 500ms ease;
}

/* Oxsasa Footer Branding */
.oxsasa-footer-branding {
  text-align: center;
  padding: 1rem;
  font-size: 0.875rem;
  color: var(--oxsasa-text-secondary);
  border-top: 1px solid rgba(0, 0, 0, 0.1);
  margin-top: 1rem;
}

.oxsasa-footer-branding a {
  color: var(--oxsasa-primary);
  text-decoration: none;
  font-weight: 500;
}

.oxsasa-footer-branding a:hover {
  text-decoration: underline;
}
"""

# Oxsasa footer HTML
OXSASA_FOOTER = """
<!-- Oxsasa Branding -->
<div class="oxsasa-footer-branding">
  Powered by <a href="https://oxsasa.com" target="_blank" rel="noopener">oxsasa</a>
</div>
"""


def create_config_json(template_name, display_name, category):
    """Create a config.json file for template customization"""
    return {
        "site": {
            "name": display_name,
            "tagline": f"Welcome to {display_name}",
            "description": f"{display_name} - A professional {category} template",
            "keywords": [category, "template", "website", "oxsasa"],
            "author": "oxsasa",
            "language": "en"
        },
        "branding": {
            "logo": {
                "text": display_name,
                "image": "assets/images/logo.png",
                "favicon": "assets/images/favicon.ico"
            }
        },
        "colors": {
            "primary": "#007bff",
            "primaryDark": "#0056b3",
            "primaryLight": "#66b3ff",
            "secondary": "#6c757d",
            "accent": "#28a745",
            "background": "#ffffff",
            "backgroundSecondary": "#f8f9fa",
            "text": "#212529",
            "textSecondary": "#6c757d"
        },
        "typography": {
            "fontPrimary": "Inter, sans-serif",
            "fontSecondary": "Playfair Display, serif",
            "baseFontSize": "16px"
        },
        "contact": {
            "email": "contact@example.com",
            "phone": "+1 (555) 123-4567",
            "address": {
                "street": "123 Main Street",
                "city": "New York",
                "state": "NY",
                "zip": "10001",
                "country": "USA"
            }
        },
        "social": {
            "facebook": "https://facebook.com/",
            "twitter": "https://twitter.com/",
            "instagram": "https://instagram.com/",
            "linkedin": "https://linkedin.com/",
            "youtube": "https://youtube.com/"
        },
        "hero": {
            "title": f"Welcome to {display_name}",
            "subtitle": "Your success starts here",
            "backgroundImage": "assets/images/hero-bg.jpg",
            "ctaText": "Get Started",
            "ctaLink": "#contact"
        },
        "footer": {
            "copyright": f"© {datetime.now().year} {display_name}. All rights reserved.",
            "showOxsasaBranding": True
        }
    }


def create_template_json(template_name, display_name, category, description, features, pages, variants=None):
    """Create a template.json metadata file"""
    template_id = template_name.replace("-", "_")
    return {
        "id": template_id,
        "name": display_name,
        "slug": template_name,
        "description": description,
        "category": category,
        "tags": [category, "html", "responsive", "oxsasa"],
        "version": "1.0.0",
        "author": "oxsasa",
        "license": "Commercial",
        "thumbnail": "thumbnail.png",
        "preview_url": f"/preview/{template_name}",
        "features": features,
        "pages": pages,
        "variants": variants or {},
        "requirements": {
            "browser": ["Chrome 80+", "Firefox 75+", "Safari 13+", "Edge 80+"]
        },
        "created_at": datetime.now().isoformat(),
        "updated_at": datetime.now().isoformat()
    }


def find_html_files(folder_path):
    """Find all HTML files in a folder"""
    html_files = []
    for root, dirs, files in os.walk(folder_path):
        # Skip hidden folders and common non-template folders
        dirs[:] = [d for d in dirs if not d.startswith('.') and d.lower() not in ['node_modules', '__macosx']]
        
        for f in files:
            if f.endswith('.html'):
                rel_path = os.path.relpath(os.path.join(root, f), folder_path)
                html_files.append(rel_path)
    return html_files


def inject_css_variables(html_content):
    """Inject CSS variables into HTML head"""
    soup = BeautifulSoup(html_content, 'html.parser')
    
    # Find or create head
    head = soup.find('head')
    if not head:
        head = soup.new_tag('head')
        if soup.html:
            soup.html.insert(0, head)
        else:
            soup.insert(0, head)
    
    # Check if already injected
    existing = soup.find('style', {'id': 'oxsasa-variables'})
    if existing:
        return str(soup)
    
    # Create style tag with CSS variables
    style_tag = soup.new_tag('style', id='oxsasa-variables')
    style_tag.string = CSS_VARIABLES
    
    # Insert at the end of head
    head.append(style_tag)
    
    return str(soup)


def inject_oxsasa_footer(html_content):
    """Inject oxsasa branding into footer"""
    soup = BeautifulSoup(html_content, 'html.parser')
    
    # Check if already has oxsasa branding
    if soup.find(class_='oxsasa-footer-branding'):
        return str(soup)
    
    # Find footer element
    footer = soup.find('footer')
    
    if footer:
        # Create branding div
        branding_soup = BeautifulSoup(OXSASA_FOOTER, 'html.parser')
        branding_div = branding_soup.find('div')
        
        # Append to footer
        footer.append(branding_div)
    else:
        # If no footer, add before closing body
        body = soup.find('body')
        if body:
            branding_soup = BeautifulSoup(OXSASA_FOOTER, 'html.parser')
            branding_div = branding_soup.find('div')
            body.append(branding_div)
    
    return str(soup)


def get_pages_list(html_files):
    """Convert HTML files list to pages metadata"""
    pages = []
    for f in html_files:
        name = os.path.splitext(os.path.basename(f))[0]
        # Clean up name
        name = name.replace('-', ' ').replace('_', ' ').title()
        pages.append({
            "name": name,
            "file": f,
            "isIndex": os.path.basename(f) == 'index.html'
        })
    return pages


def copy_template_files(src_folder, dest_folder, exclude_patterns=None):
    """Copy template files to destination, excluding certain patterns"""
    exclude_patterns = exclude_patterns or ['__MACOSX', '.DS_Store', 'Thumbs.db', '.git']
    
    if not os.path.exists(src_folder):
        print(f"  ⚠ Source folder not found: {src_folder}")
        return False
    
    # Create destination folder
    os.makedirs(dest_folder, exist_ok=True)
    
    # Copy files
    for item in os.listdir(src_folder):
        if any(pattern in item for pattern in exclude_patterns):
            continue
        
        src_path = os.path.join(src_folder, item)
        dest_path = os.path.join(dest_folder, item)
        
        if os.path.isdir(src_path):
            shutil.copytree(src_path, dest_path, dirs_exist_ok=True,
                          ignore=shutil.ignore_patterns(*exclude_patterns))
        else:
            shutil.copy2(src_path, dest_path)
    
    return True


def process_html_files(folder_path):
    """Process all HTML files in a folder - inject CSS variables and footer"""
    html_files = find_html_files(folder_path)
    processed = 0
    
    for html_file in html_files:
        file_path = os.path.join(folder_path, html_file)
        try:
            with open(file_path, 'r', encoding='utf-8', errors='ignore') as f:
                content = f.read()
            
            # Inject CSS variables
            content = inject_css_variables(content)
            
            # Inject oxsasa footer
            content = inject_oxsasa_footer(content)
            
            with open(file_path, 'w', encoding='utf-8') as f:
                f.write(content)
            
            processed += 1
        except Exception as e:
            print(f"  ⚠ Error processing {html_file}: {e}")
    
    return processed, len(html_files)


def standardize_template(original_name, config):
    """Standardize a single template"""
    clean_name = config['clean_name']
    display_name = config['display_name']
    main_folder = config['main_folder']
    category = config['category']
    description = config['description']
    features = config['features']
    variants = config.get('variants', {})
    
    print(f"\n{'='*60}")
    print(f"Processing: {display_name}")
    print(f"{'='*60}")
    
    src_base = os.path.join(TEMPLATES_DIR, original_name)
    dest_base = os.path.join(OUTPUT_DIR, clean_name)
    
    # Check if source exists
    if not os.path.exists(src_base):
        print(f"  ✗ Source not found: {src_base}")
        return False
    
    # Remove existing destination
    if os.path.exists(dest_base):
        shutil.rmtree(dest_base)
    
    # Create destination folder
    os.makedirs(dest_base, exist_ok=True)
    
    # Copy main template files
    src_main = os.path.join(src_base, main_folder)
    if os.path.exists(src_main):
        print(f"  → Copying main template from: {main_folder}")
        copy_template_files(src_main, dest_base)
    else:
        print(f"  ⚠ Main folder not found: {main_folder}")
        # Try to find any folder with index.html
        for root, dirs, files in os.walk(src_base):
            if 'index.html' in files and 'documentation' not in root.lower() and 'doc' not in root.lower():
                print(f"  → Found alternative: {os.path.relpath(root, src_base)}")
                copy_template_files(root, dest_base)
                break
    
    # Process HTML files
    print(f"  → Processing HTML files...")
    processed, total = process_html_files(dest_base)
    print(f"  → Processed {processed}/{total} HTML files")
    
    # Get pages list
    html_files = find_html_files(dest_base)
    pages = get_pages_list(html_files)
    
    # Create config.json
    config_data = create_config_json(clean_name, display_name, category)
    config_path = os.path.join(dest_base, 'config.json')
    with open(config_path, 'w', encoding='utf-8') as f:
        json.dump(config_data, f, indent=2)
    print(f"  → Created config.json")
    
    # Create template.json
    template_data = create_template_json(
        clean_name, display_name, category, description, features, pages, variants
    )
    template_path = os.path.join(dest_base, 'template.json')
    with open(template_path, 'w', encoding='utf-8') as f:
        json.dump(template_data, f, indent=2)
    print(f"  → Created template.json")
    
    # Create oxsasa-variables.css file
    css_path = os.path.join(dest_base, 'oxsasa-variables.css')
    with open(css_path, 'w', encoding='utf-8') as f:
        f.write(CSS_VARIABLES)
    print(f"  → Created oxsasa-variables.css")
    
    print(f"  ✓ Completed: {clean_name}")
    return True


def main():
    """Main function to standardize all templates"""
    print("=" * 70)
    print("OXSASA TEMPLATE STANDARDIZATION")
    print("=" * 70)
    print(f"Source: {TEMPLATES_DIR}")
    print(f"Output: {OUTPUT_DIR}")
    print(f"Templates to process: {len(TEMPLATE_CONFIG)}")
    print("=" * 70)
    
    # Create output directory
    os.makedirs(OUTPUT_DIR, exist_ok=True)
    
    # Process each template
    success = 0
    failed = 0
    
    for original_name, config in TEMPLATE_CONFIG.items():
        try:
            if standardize_template(original_name, config):
                success += 1
            else:
                failed += 1
        except Exception as e:
            print(f"  ✗ Error: {e}")
            failed += 1
    
    # Summary
    print("\n" + "=" * 70)
    print("STANDARDIZATION COMPLETE")
    print("=" * 70)
    print(f"Success: {success}")
    print(f"Failed: {failed}")
    print(f"Output directory: {OUTPUT_DIR}")
    print("=" * 70)
    
    # Create index of all templates
    templates_index = []
    for original_name, config in TEMPLATE_CONFIG.items():
        template_path = os.path.join(OUTPUT_DIR, config['clean_name'], 'template.json')
        if os.path.exists(template_path):
            with open(template_path, 'r') as f:
                templates_index.append(json.load(f))
    
    index_path = os.path.join(OUTPUT_DIR, 'templates-index.json')
    with open(index_path, 'w', encoding='utf-8') as f:
        json.dump({
            "version": "1.0.0",
            "generated_at": datetime.now().isoformat(),
            "total_templates": len(templates_index),
            "templates": templates_index
        }, f, indent=2)
    
    print(f"\nCreated templates index: {index_path}")


if __name__ == "__main__":
    main()
