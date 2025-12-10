# Vercel Deployment Guide

This guide will help you deploy your portfolio to Vercel.

## Quick Start

### Prerequisites
- GitHub/GitLab/Bitbucket account
- Vercel account (sign up at [vercel.com](https://vercel.com))

### Step-by-Step Deployment

#### Method 1: Deploy via Vercel Dashboard (Recommended)

1. **Push your code to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin <your-repo-url>
   git push -u origin main
   ```

2. **Import to Vercel**
   - Go to [vercel.com/dashboard](https://vercel.com/dashboard)
   - Click "Add New Project"
   - Import your repository
   - Vercel will auto-detect settings from `vercel.json`

3. **Deploy**
   - Click "Deploy"
   - Wait for build to complete (~2-3 minutes)
   - Your site is live! 🎉

#### Method 2: Deploy via Vercel CLI

```bash
# Install Vercel CLI
npm i -g vercel

# Login
vercel login

# Deploy (from project root)
vercel

# Follow prompts:
# - Set up and deploy? Yes
# - Which scope? (select your account)
# - Link to existing project? No
# - Project name? (press enter for default)
# - Directory? (press enter for .)
# - Override settings? No

# For production deployment
vercel --prod
```

## Configuration

The project is pre-configured with `vercel.json`:

- **Build Command**: `VERCEL=1 npm run build`
- **Output Directory**: `dist/public`
- **Framework**: None (custom setup)
- **Functions**: Serverless functions in `api/` directory

## Environment Variables

Currently, no environment variables are required. If you need to add them:

1. Go to Vercel Dashboard → Your Project → Settings → Environment Variables
2. Add your variables
3. Redeploy

## API Routes

Your API routes are automatically deployed as serverless functions:

- `POST /api/contact` - Contact form submission
- `GET /api/portfolio` - Portfolio information

These are located in the `api/` directory and use Vercel's serverless function runtime.

## Troubleshooting

### Build Fails

1. Check build logs in Vercel Dashboard
2. Ensure all dependencies are in `package.json`
3. Verify `vercel.json` configuration

### API Routes Not Working

1. Check function logs in Vercel Dashboard
2. Verify API routes are in `api/` directory
3. Ensure `@vercel/node` is installed

### Static Files Not Loading

1. Verify `outputDirectory` in `vercel.json` matches build output
2. Check that `dist/public` contains built files
3. Ensure rewrites are configured correctly

## Post-Deployment

After deployment:

1. **Custom Domain** (optional):
   - Go to Project Settings → Domains
   - Add your custom domain
   - Follow DNS configuration instructions

2. **Analytics** (optional):
   - Enable Vercel Analytics in Project Settings
   - Track your site performance

3. **Environment Variables** (if needed):
   - Add any required environment variables
   - Redeploy to apply changes

## Continuous Deployment

Vercel automatically deploys on every push to your main branch:

- **Production**: Deploys from `main` branch
- **Preview**: Creates preview deployments for pull requests

## Support

- [Vercel Documentation](https://vercel.com/docs)
- [Vercel Discord](https://vercel.com/discord)
- Check build logs in Vercel Dashboard for specific errors

---

**Note**: The contact form uses in-memory storage. Messages are not persisted between function invocations. For production use, consider integrating with a database or email service.

