# Rave Folio - Portfolio Website

A modern, responsive portfolio website built with React, TypeScript, Three.js, and Vite. Features a stunning 3D hero section, smooth animations, and a contact form.

## 🚀 Tech Stack

- **Frontend**: React 18, TypeScript, Vite
- **3D Graphics**: Three.js, React Three Fiber, Drei
- **Styling**: Tailwind CSS, Framer Motion
- **UI Components**: Radix UI, shadcn/ui
- **Backend**: Vercel Serverless Functions
- **Form Handling**: React Hook Form, Zod

## 📦 Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Type check
npm run check
```

## 🌐 Deployment on Vercel

This project is configured for easy deployment on Vercel.

### Prerequisites

1. A Vercel account ([sign up here](https://vercel.com))
2. Git repository (GitHub, GitLab, or Bitbucket)

### Deployment Steps

#### Option 1: Deploy via Vercel Dashboard

1. **Import your project**:
   - Go to [Vercel Dashboard](https://vercel.com/dashboard)
   - Click "Add New Project"
   - Import your Git repository

2. **Configure project**:
   - Vercel will auto-detect the settings from `vercel.json`
   - Build Command: `VERCEL=1 npm run build`
   - Output Directory: `dist/public`
   - Install Command: `npm install`

3. **Deploy**:
   - Click "Deploy"
   - Wait for the build to complete
   - Your site will be live!

#### Option 2: Deploy via Vercel CLI

```bash
# Install Vercel CLI globally
npm i -g vercel

# Login to Vercel
vercel login

# Deploy (from project root)
vercel

# For production deployment
vercel --prod
```

### Environment Variables

Currently, no environment variables are required. If you need to add database connections or API keys in the future:

1. Go to your Vercel project settings
2. Navigate to "Environment Variables"
3. Add your variables
4. Redeploy the project

### Project Structure

```
├── api/                 # Vercel serverless functions
│   ├── contact.ts      # Contact form API endpoint
│   └── portfolio.ts    # Portfolio info API endpoint
├── client/             # React frontend application
│   ├── src/
│   │   ├── components/ # React components
│   │   ├── data/       # Portfolio data
│   │   └── ...
│   └── index.html
├── server/             # Express server (for local dev)
├── shared/             # Shared TypeScript schemas
├── vercel.json         # Vercel configuration
└── package.json
```

## 🛠️ Development

### Local Development

The project includes a full Express server for local development:

```bash
npm run dev
```

This starts both the Express server and Vite dev server.

### API Endpoints

- `POST /api/contact` - Submit contact form
- `GET /api/portfolio` - Get portfolio information

### Customization

1. **Update Portfolio Data**: Edit `client/src/data/portfolio.ts`
2. **Modify Styling**: Update `client/src/index.css` and `tailwind.config.ts`
3. **Add Components**: Create new components in `client/src/components/`

## 📝 Notes

- The contact form uses in-memory storage (messages are not persisted)
- For production, consider integrating with a database or email service
- The 3D hero section requires WebGL support in the browser

## 📄 License

MIT License

## 👤 Author

Vaishanvi Kumari - Full Stack Developer

---

Made with ❤️ using React & Three.js

