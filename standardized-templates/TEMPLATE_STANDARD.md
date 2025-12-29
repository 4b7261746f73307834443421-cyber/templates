# Oxsasa Template Standard Documentation

## Overview

This document defines the standard structure and conventions for all Oxsasa templates. Following this standard ensures consistency, maintainability, and easy customization across all templates.

## Template Structure

Each standardized template follows this folder structure:

```
template-name/
├── index.html              # Main entry point
├── *.html                  # Additional pages
├── config.json             # Customization configuration
├── template.json           # Template metadata
├── oxsasa-variables.css    # CSS custom properties
├── css/                    # Stylesheets
│   ├── style.css
│   └── ...
├── js/                     # JavaScript files
│   ├── main.js
│   └── ...
├── images/                 # Image assets
│   ├── logo.png
│   └── ...
└── assets/                 # Other assets (fonts, icons, etc.)
```

## Configuration Files

### config.json

The `config.json` file contains all customizable content and settings for the template:

```json
{
  "site": {
    "name": "Template Name",
    "tagline": "Your tagline here",
    "description": "SEO description",
    "keywords": ["keyword1", "keyword2"],
    "author": "oxsasa",
    "language": "en"
  },
  "branding": {
    "logo": {
      "text": "Logo Text",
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
    "title": "Welcome",
    "subtitle": "Your success starts here",
    "backgroundImage": "assets/images/hero-bg.jpg",
    "ctaText": "Get Started",
    "ctaLink": "#contact"
  },
  "footer": {
    "copyright": "© 2025 Company Name. All rights reserved.",
    "showOxsasaBranding": true
  }
}
```

### template.json

The `template.json` file contains metadata about the template:

```json
{
  "id": "template_id",
  "name": "Template Display Name",
  "slug": "template-slug",
  "description": "Template description",
  "category": "restaurant",
  "tags": ["restaurant", "html", "responsive", "oxsasa"],
  "version": "1.0.0",
  "author": "oxsasa",
  "license": "Commercial",
  "thumbnail": "thumbnail.png",
  "preview_url": "/preview/template-slug",
  "features": [
    "Feature 1",
    "Feature 2"
  ],
  "pages": [
    {
      "name": "Home",
      "file": "index.html",
      "isIndex": true
    },
    {
      "name": "About",
      "file": "about.html",
      "isIndex": false
    }
  ],
  "variants": {
    "default": "path/to/default",
    "dark": "path/to/dark"
  },
  "requirements": {
    "browser": ["Chrome 80+", "Firefox 75+", "Safari 13+", "Edge 80+"]
  },
  "created_at": "2025-01-01T00:00:00.000Z",
  "updated_at": "2025-01-01T00:00:00.000Z"
}
```

## CSS Variables

All templates include CSS custom properties for easy theming. These are defined in `oxsasa-variables.css` and injected into each HTML file:

```css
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
  --oxsasa-font-primary: 'Inter', sans-serif;
  --oxsasa-font-secondary: 'Playfair Display', serif;
  --oxsasa-font-mono: 'Fira Code', monospace;
  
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
```

## Oxsasa Branding

All templates include the Oxsasa branding in the footer:

```html
<div class="oxsasa-footer-branding">
  Powered by <a href="https://oxsasa.com" target="_blank" rel="noopener">oxsasa</a>
</div>
```

The branding can be hidden by setting `footer.showOxsasaBranding` to `false` in `config.json` (for premium subscriptions).

## Template Categories

Templates are organized into the following categories:

| Category | Description |
|----------|-------------|
| `restaurant` | Restaurant, cafe, food service templates |
| `portfolio` | Personal portfolio, photography, creative templates |
| `dashboard` | Admin dashboards, analytics templates |
| `ecommerce` | Online store, product catalog templates |
| `landing` | Landing pages, one-page templates |
| `coming-soon` | Coming soon, under construction templates |
| `crypto` | Cryptocurrency, NFT, blockchain templates |
| `business` | Corporate, consulting, business templates |
| `nonprofit` | Charity, fundraising, NGO templates |
| `beauty` | Salon, spa, beauty service templates |
| `automotive` | Car dealership, auto service templates |
| `knowledgebase` | Documentation, wiki, help center templates |
| `wedding` | Wedding, event planning templates |
| `fitness` | Gym, fitness, health templates |
| `agriculture` | Farm, agriculture, organic templates |

## Available Templates

| Template | Category | Pages | Features |
|----------|----------|-------|----------|
| opatix-admin-dashboard | dashboard | 48 | Multiple Layouts, Charts, Dark/Light Mode |
| oxavia-landing | landing | 5 | One Page, Bootstrap 5, Responsive |
| butter-restaurant | restaurant | 19 | Menu Display, Reservation, Gallery |
| carsore-automotive | automotive | 17 | Loan Calculator, Service Listings |
| constol-business | business | 23 | Service Showcase, Team, Portfolio |
| donafund-charity | nonprofit | 16 | Donation System, Campaign Pages |
| enfhess-nft | crypto | 70 | NFT Listings, Wallet UI, Dark/Light |
| furea-ecommerce | ecommerce | 29 | Product Catalog, Cart, Wishlist |
| gleam-photography | portfolio | 64 | Gallery Layouts, Lightbox |
| katerina-portfolio | portfolio | 17 | Photo Gallery, Portfolio Showcase |
| knowledge-desk | knowledgebase | 26 | Search, Category Navigation, FAQ |
| mega-industry | business | 20 | Service Showcase, Project Portfolio |
| metier-resume | portfolio | 15 | Resume Layout, Skills, Timeline |
| mremot-salon | beauty | 36 | Service Menu, Booking, Gallery |
| qash-crypto-dashboard | dashboard | 1 | Trading Interface, Wallet Overview |
| delizus-restaurant | restaurant | 14 | Menu Display, Dark/Light Theme |
| resteto-restaurant | restaurant | 2 | One Page, Parallax, Video Background |
| restory-cafe | restaurant | 7 | Menu Display, About, Gallery |
| rex-portfolio | portfolio | 32 | Minimal Design, Portfolio Grid |
| symox-admin | dashboard | 75 | Multiple Layouts, Charts, Tables |
| the-mist-coming-soon | coming-soon | 1 | Countdown, Email Subscription |
| the-summit-coming-soon | coming-soon | 1 | Countdown, Video Background |
| the-wall-portfolio | portfolio | 9 | Wall Gallery, Lightbox |
| tilia-wedding | wedding | 59 | Gallery Layouts, Wedding Themes |
| veril-construction | business | 21 | Project Showcase, Service Listings |
| woody-coming-soon | coming-soon | 1 | Multiple Animations, Countdown |

## Creating New Templates

When creating a new template, follow these steps:

1. **Create folder structure** following the standard layout
2. **Add config.json** with all customizable options
3. **Add template.json** with metadata
4. **Include oxsasa-variables.css** for theming
5. **Add oxsasa branding** in the footer
6. **Use CSS variables** for colors and typography
7. **Test responsiveness** on all device sizes
8. **Optimize images** for web performance

### Checklist for New Templates

- [ ] Folder structure follows standard
- [ ] config.json is complete and valid
- [ ] template.json has all required fields
- [ ] CSS variables are used for theming
- [ ] Oxsasa branding is in footer
- [ ] All pages are responsive
- [ ] Images are optimized
- [ ] No broken links
- [ ] Cross-browser tested

## Customization API

The template management system provides APIs to customize templates:

### Update Colors
```javascript
// POST /api/templates/:id/customize
{
  "colors": {
    "primary": "#ff6b6b",
    "secondary": "#4ecdc4"
  }
}
```

### Update Content
```javascript
// POST /api/templates/:id/customize
{
  "site": {
    "name": "My Restaurant",
    "tagline": "Best food in town"
  },
  "contact": {
    "email": "info@myrestaurant.com",
    "phone": "+1 234 567 8900"
  }
}
```

### Update Branding
```javascript
// POST /api/templates/:id/customize
{
  "branding": {
    "logo": {
      "text": "My Brand",
      "image": "uploads/my-logo.png"
    }
  }
}
```

## Deployment

Templates can be deployed to GitHub Pages with custom domains:

1. **GitHub Pages**: Automatic deployment with unique subdomain
2. **Custom Domain**: Add your own domain or subdomain
3. **SSL**: Automatic HTTPS for all deployments

## Support

For questions or issues with templates:
- Email: support@oxsasa.com
- Documentation: https://docs.oxsasa.com
- GitHub: https://github.com/oxsasa

---

© 2025 Oxsasa. All rights reserved.
