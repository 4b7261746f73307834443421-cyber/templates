# Oxsasa Template Management System

A full-stack MERN (MongoDB, Express, React, Node.js) application for managing, customizing, and deploying HTML templates.

## Features

- 🎨 **34+ Premium Templates** - Browse and preview a collection of professionally designed HTML templates
- ✏️ **Easy Customization** - Customize colors, fonts, logos, content, and more through an intuitive interface
- 🚀 **One-Click Deploy** - Deploy customized templates to GitHub Pages instantly
- 🌐 **Custom Domains** - Connect your own domain or use a free oxsasa subdomain
- 💳 **Subscription Plans** - Free, Monthly, Annual, and Yearly plans with Stripe integration
- 📱 **Responsive Design** - All templates and the dashboard are fully responsive

## Tech Stack

### Backend
- Node.js with Express
- TypeScript
- MongoDB with Mongoose
- JWT Authentication
- Stripe for payments
- Simple-git for GitHub deployments

### Frontend
- React 18
- TypeScript
- Tailwind CSS
- Zustand for state management
- React Router v6
- Axios for API calls

## Getting Started

### Prerequisites

- Node.js 18+
- MongoDB
- GitHub account with personal access token
- Stripe account (for payments)

### Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/oxsasa-template-system.git
cd oxsasa-template-system
```

2. Install dependencies:
```bash
npm run install:all
```

3. Configure environment variables:

Create `server/.env` file:
```env
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://localhost:27017/oxsasa
JWT_SECRET=your-super-secret-jwt-key
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:3000
GITHUB_TOKEN=your-github-personal-access-token
GITHUB_USERNAME=your-github-username
STRIPE_SECRET_KEY=your-stripe-secret-key
STRIPE_WEBHOOK_SECRET=your-stripe-webhook-secret
TEMPLATES_PATH=../standardized-templates
```

4. Start the development servers:
```bash
npm run dev
```

The API will be available at `http://localhost:5000` and the client at `http://localhost:3000`.

## Project Structure

```
oxsasa-template-system/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/     # Reusable components
│   │   ├── pages/          # Page components
│   │   ├── services/       # API services
│   │   ├── store/          # Zustand stores
│   │   ├── types/          # TypeScript types
│   │   └── styles/         # CSS styles
│   └── ...
├── server/                 # Express backend
│   ├── src/
│   │   ├── config/         # Configuration files
│   │   ├── controllers/    # Route controllers
│   │   ├── middleware/     # Express middleware
│   │   ├── models/         # Mongoose models
│   │   ├── routes/         # API routes
│   │   ├── services/       # Business logic
│   │   └── types/          # TypeScript types
│   └── ...
├── docs/                   # Documentation
│   └── TEMPLATE_STANDARD.md
└── standardized-templates/ # Processed templates
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user
- `PUT /api/auth/profile` - Update profile
- `PUT /api/auth/password` - Change password

### Templates
- `GET /api/templates` - Get all templates
- `GET /api/templates/:id` - Get template by ID
- `GET /api/templates/:id/config` - Get template config
- `GET /api/templates/categories` - Get all categories

### Deployments
- `GET /api/deployments` - Get user's deployments
- `POST /api/deployments` - Create new deployment
- `PUT /api/deployments/:id` - Update deployment
- `DELETE /api/deployments/:id` - Delete deployment
- `POST /api/deployments/:id/domain` - Set custom domain

### Subscriptions
- `GET /api/subscriptions/plans` - Get all plans
- `GET /api/subscriptions/current` - Get current subscription
- `POST /api/subscriptions/checkout` - Create checkout session
- `POST /api/subscriptions/cancel` - Cancel subscription

## Template Standardization

All templates follow a standardized structure defined in `docs/TEMPLATE_STANDARD.md`. Each template includes:

- `template.json` - Template metadata
- `config.json` - Default configuration
- Standardized CSS variables for colors and typography
- Oxsasa branding in footer

## Subscription Plans

| Plan | Price | Templates | Custom Domain |
|------|-------|-----------|---------------|
| Free | $0 | 1 | No |
| Monthly | $9.99/mo | 5 | Yes |
| Annual | $99.99/yr | 10 | Yes |
| Yearly Business | $199.99/yr | Unlimited | Yes |

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License.

## Support

For support, email support@oxsasa.com or open an issue on GitHub.

---

Made with ❤️ by oxsasa
