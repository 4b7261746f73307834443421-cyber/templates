# Oxsasa Template Standardization Guide

## Overview

This document defines the standard structure and conventions for all HTML templates in the Oxsasa Template System. Following these standards ensures templates are:
- Easily customizable through a configuration system
- Consistent in branding and structure
- Ready for automated deployment to GitHub Pages
- Compatible with the template management system

## Template Directory Structure

Each standardized template must follow this structure:

```
template-name/
├── config.json              # Template configuration (required)
├── template.json            # Template metadata (required)
├── index.html               # Main entry point (required)
├── assets/
│   ├── css/
│   │   ├── style.css        # Main stylesheet
│   │   └── variables.css    # CSS custom properties for theming
│   ├── js/
│   │   └── main.js          # Main JavaScript file
│   ├── images/
│   │   ├── logo/            # Logo images
│   │   ├── hero/            # Hero section images
│   │   ├── gallery/         # Gallery images
│   │   └── icons/           # Icon images
│   └── fonts/               # Custom fonts
├── pages/                   # Additional HTML pages
└── partials/                # Reusable HTML components (optional)
```

## Configuration Files

### template.json - Template Metadata

```json
{
  "id": "unique-template-id",
  "name": "Template Display Name",
  "description": "Brief description of the template",
  "category": "restaurant|portfolio|business|ecommerce|landing|dashboard|coming-soon",
  "tags": ["responsive", "bootstrap", "modern"],
  "version": "1.0.0",
  "author": "oxsasa",
  "thumbnail": "assets/images/thumbnail.jpg",
  "preview_url": "",
  "features": [
    "Responsive Design",
    "Dark/Light Mode",
    "Contact Form"
  ],
  "pages": [
    {"name": "Home", "file": "index.html"},
    {"name": "About", "file": "pages/about.html"},
    {"name": "Contact", "file": "pages/contact.html"}
  ],
  "created_at": "2024-01-01",
  "updated_at": "2024-01-01"
}
```

### config.json - Customizable Data

```json
{
  "site": {
    "title": "{{SITE_TITLE}}",
    "description": "{{SITE_DESCRIPTION}}",
    "keywords": "{{SITE_KEYWORDS}}",
    "favicon": "{{FAVICON_URL}}"
  },
  "branding": {
    "logo": {
      "url": "{{LOGO_URL}}",
      "alt": "{{LOGO_ALT}}",
      "width": 150,
      "height": 50
    },
    "company_name": "{{COMPANY_NAME}}",
    "tagline": "{{TAGLINE}}"
  },
  "colors": {
    "primary": "#007bff",
    "secondary": "#6c757d",
    "accent": "#28a745",
    "background": "#ffffff",
    "text": "#333333",
    "heading": "#222222",
    "link": "#007bff",
    "link_hover": "#0056b3"
  },
  "typography": {
    "heading_font": "Poppins",
    "body_font": "Open Sans",
    "base_size": "16px"
  },
  "contact": {
    "email": "{{EMAIL}}",
    "phone": "{{PHONE}}",
    "address": {
      "street": "{{STREET}}",
      "city": "{{CITY}}",
      "state": "{{STATE}}",
      "zip": "{{ZIP}}",
      "country": "{{COUNTRY}}"
    }
  },
  "social": {
    "facebook": "{{FACEBOOK_URL}}",
    "twitter": "{{TWITTER_URL}}",
    "instagram": "{{INSTAGRAM_URL}}",
    "linkedin": "{{LINKEDIN_URL}}",
    "youtube": "{{YOUTUBE_URL}}"
  },
  "hero": {
    "title": "{{HERO_TITLE}}",
    "subtitle": "{{HERO_SUBTITLE}}",
    "background_image": "{{HERO_BG_IMAGE}}",
    "cta_text": "{{CTA_TEXT}}",
    "cta_link": "{{CTA_LINK}}"
  },
  "about": {
    "title": "{{ABOUT_TITLE}}",
    "description": "{{ABOUT_DESCRIPTION}}",
    "image": "{{ABOUT_IMAGE}}"
  },
  "services": [
    {
      "title": "{{SERVICE_1_TITLE}}",
      "description": "{{SERVICE_1_DESC}}",
      "icon": "{{SERVICE_1_ICON}}",
      "image": "{{SERVICE_1_IMAGE}}"
    }
  ],
  "gallery": [
    {
      "image": "{{GALLERY_1_IMAGE}}",
      "title": "{{GALLERY_1_TITLE}}",
      "category": "{{GALLERY_1_CATEGORY}}"
    }
  ],
  "testimonials": [
    {
      "name": "{{TESTIMONIAL_1_NAME}}",
      "role": "{{TESTIMONIAL_1_ROLE}}",
      "content": "{{TESTIMONIAL_1_CONTENT}}",
      "avatar": "{{TESTIMONIAL_1_AVATAR}}"
    }
  ],
  "footer": {
    "copyright": "© {{YEAR}} {{COMPANY_NAME}}. All Rights Reserved.",
    "powered_by": "oxsasa",
    "links": [
      {"text": "Privacy Policy", "url": "/privacy"},
      {"text": "Terms of Service", "url": "/terms"}
    ]
  },
  "analytics": {
    "google_analytics_id": "{{GA_ID}}",
    "facebook_pixel_id": "{{FB_PIXEL_ID}}"
  },
  "custom_css": "",
  "custom_js": ""
}
```

## CSS Variables Standard

All templates must use CSS custom properties for theming. Create a `variables.css` file:

```css
:root {
  /* Colors */
  --color-primary: #007bff;
  --color-secondary: #6c757d;
  --color-accent: #28a745;
  --color-background: #ffffff;
  --color-text: #333333;
  --color-heading: #222222;
  --color-link: #007bff;
  --color-link-hover: #0056b3;
  
  /* Typography */
  --font-heading: 'Poppins', sans-serif;
  --font-body: 'Open Sans', sans-serif;
  --font-size-base: 16px;
  --font-size-sm: 14px;
  --font-size-lg: 18px;
  --font-size-xl: 24px;
  --font-size-2xl: 32px;
  --font-size-3xl: 48px;
  
  /* Spacing */
  --spacing-xs: 0.25rem;
  --spacing-sm: 0.5rem;
  --spacing-md: 1rem;
  --spacing-lg: 1.5rem;
  --spacing-xl: 2rem;
  --spacing-2xl: 3rem;
  --spacing-3xl: 4rem;
  
  /* Border Radius */
  --radius-sm: 4px;
  --radius-md: 8px;
  --radius-lg: 16px;
  --radius-full: 9999px;
  
  /* Shadows */
  --shadow-sm: 0 1px 2px rgba(0, 0, 0, 0.05);
  --shadow-md: 0 4px 6px rgba(0, 0, 0, 0.1);
  --shadow-lg: 0 10px 15px rgba(0, 0, 0, 0.1);
  
  /* Transitions */
  --transition-fast: 150ms ease;
  --transition-normal: 300ms ease;
  --transition-slow: 500ms ease;
}
```

## HTML Template Placeholders

Use double curly braces for dynamic content that will be replaced:

```html
<!-- Site Title -->
<title>{{site.title}}</title>

<!-- Logo -->
<img src="{{branding.logo.url}}" alt="{{branding.logo.alt}}">

<!-- Company Name -->
<span class="company-name">{{branding.company_name}}</span>

<!-- Contact Info -->
<a href="mailto:{{contact.email}}">{{contact.email}}</a>
<a href="tel:{{contact.phone}}">{{contact.phone}}</a>

<!-- Social Links -->
<a href="{{social.facebook}}" target="_blank">Facebook</a>

<!-- Hero Section -->
<section class="hero" style="background-image: url('{{hero.background_image}}')">
  <h1>{{hero.title}}</h1>
  <p>{{hero.subtitle}}</p>
  <a href="{{hero.cta_link}}" class="btn">{{hero.cta_text}}</a>
</section>
```

## Footer Standard

All templates MUST include the oxsasa branding in the footer:

```html
<footer class="footer">
  <div class="container">
    <!-- Footer content here -->
    
    <div class="footer-bottom">
      <p class="copyright">{{footer.copyright}}</p>
      <p class="powered-by">
        Powered by <a href="https://oxsasa.com" target="_blank" rel="noopener">oxsasa</a>
      </p>
    </div>
  </div>
</footer>
```

## Data Attributes for Dynamic Elements

Use data attributes to mark elements that can be customized:

```html
<!-- Editable text -->
<h1 data-oxsasa-field="hero.title">Welcome to Our Site</h1>

<!-- Editable image -->
<img data-oxsasa-field="branding.logo.url" src="logo.png" alt="Logo">

<!-- Editable link -->
<a data-oxsasa-field="social.facebook" href="#">Facebook</a>

<!-- Editable background -->
<section data-oxsasa-bg="hero.background_image" class="hero">
```

## Template Categories

### 1. Restaurant Templates
- Menu sections with items and prices
- Reservation form
- Opening hours
- Location map

### 2. Portfolio Templates
- Project gallery
- Skills section
- Experience timeline
- Contact form

### 3. Business/Corporate Templates
- Services section
- Team members
- Client testimonials
- Case studies

### 4. E-commerce Templates
- Product listings
- Shopping cart
- Checkout flow
- Product categories

### 5. Landing Page Templates
- Hero section
- Features list
- Pricing tables
- Call-to-action sections

### 6. Dashboard Templates
- Sidebar navigation
- Data widgets
- Charts and graphs
- User management

### 7. Coming Soon Templates
- Countdown timer
- Email subscription
- Social links
- Background animation

## Responsive Breakpoints

Use consistent breakpoints across all templates:

```css
/* Mobile first approach */
/* Extra small devices (phones, less than 576px) */
/* Default styles */

/* Small devices (landscape phones, 576px and up) */
@media (min-width: 576px) { }

/* Medium devices (tablets, 768px and up) */
@media (min-width: 768px) { }

/* Large devices (desktops, 992px and up) */
@media (min-width: 992px) { }

/* Extra large devices (large desktops, 1200px and up) */
@media (min-width: 1200px) { }

/* Extra extra large devices (1400px and up) */
@media (min-width: 1400px) { }
```

## SEO Requirements

All templates must include:

```html
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="description" content="{{site.description}}">
  <meta name="keywords" content="{{site.keywords}}">
  
  <!-- Open Graph -->
  <meta property="og:title" content="{{site.title}}">
  <meta property="og:description" content="{{site.description}}">
  <meta property="og:image" content="{{branding.logo.url}}">
  <meta property="og:url" content="{{site.url}}">
  <meta property="og:type" content="website">
  
  <!-- Twitter Card -->
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="{{site.title}}">
  <meta name="twitter:description" content="{{site.description}}">
  <meta name="twitter:image" content="{{branding.logo.url}}">
  
  <!-- Favicon -->
  <link rel="icon" type="image/x-icon" href="{{site.favicon}}">
  
  <title>{{site.title}}</title>
</head>
```

## Performance Guidelines

1. **Images**: Use WebP format with fallbacks, lazy loading
2. **CSS**: Minify for production, use critical CSS
3. **JavaScript**: Defer non-critical scripts, minify for production
4. **Fonts**: Use font-display: swap, preload critical fonts

## Accessibility Requirements

1. All images must have alt text
2. Use semantic HTML elements
3. Ensure sufficient color contrast
4. Support keyboard navigation
5. Include ARIA labels where needed
6. Form inputs must have labels

## Checklist for Template Standardization

- [ ] Create template.json with metadata
- [ ] Create config.json with all customizable fields
- [ ] Add CSS variables in variables.css
- [ ] Replace hardcoded values with placeholders
- [ ] Add data-oxsasa-field attributes to editable elements
- [ ] Add oxsasa branding to footer
- [ ] Ensure responsive design
- [ ] Add SEO meta tags
- [ ] Test all pages
- [ ] Create thumbnail image
- [ ] Document any template-specific features

## Version History

- **1.0.0** (2024-01-01): Initial standard release
