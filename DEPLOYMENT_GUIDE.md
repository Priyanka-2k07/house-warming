# Deployment Guide

This guide explains how to deploy your housewarming invitation website to various hosting platforms.

## Table of Contents

1. [Vercel (Recommended)](#vercel-recommended)
2. [Netlify](#netlify)
3. [GitHub Pages](#github-pages)
4. [Other Options](#other-options)

---

## Vercel (Recommended)

Vercel is the easiest and fastest way to deploy your invitation website.

### Method 1: Deploy via Vercel CLI

1. Install Vercel CLI:
   ```bash
   npm install -g vercel
   ```

2. Build your project:
   ```bash
   npm run build
   ```

3. Deploy:
   ```bash
   vercel
   ```

4. Follow the prompts to complete deployment

### Method 2: Deploy via Vercel Website

1. Create a [Vercel account](https://vercel.com/signup)
2. Install Git and push your project to GitHub:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin YOUR_GITHUB_REPO_URL
   git push -u origin main
   ```
3. Go to [Vercel Dashboard](https://vercel.com/dashboard)
4. Click "Import Project"
5. Import your GitHub repository
6. Vercel will auto-detect Vite and configure everything
7. Click "Deploy"

**Your site will be live in seconds!**

---

## Netlify

Netlify is another excellent free hosting option.

### Method 1: Drag and Drop

1. Build your project:
   ```bash
   npm run build
   ```

2. Go to [Netlify Drop](https://app.netlify.com/drop)
3. Drag the `dist` folder to the drop zone
4. Done! Your site is live

### Method 2: Connect to Git

1. Push your project to GitHub
2. Go to [Netlify](https://app.netlify.com)
3. Click "Add new site" → "Import an existing project"
4. Choose your Git provider and repository
5. Build settings:
   - Build command: `npm run build`
   - Publish directory: `dist`
6. Click "Deploy site"

---

## GitHub Pages

GitHub Pages is free hosting directly from your GitHub repository.

### Setup

1. Install `gh-pages` package:
   ```bash
   npm install --save-dev gh-pages
   ```

2. Update `vite.config.ts`:
   ```typescript
   export default defineConfig({
     plugins: [react()],
     base: '/YOUR_REPO_NAME/', // Add this line
   })
   ```

3. Add deployment scripts to `package.json`:
   ```json
   {
     "scripts": {
       "predeploy": "npm run build",
       "deploy": "gh-pages -d dist"
     }
   }
   ```

4. Deploy:
   ```bash
   npm run deploy
   ```

5. Enable GitHub Pages:
   - Go to your repository on GitHub
   - Settings → Pages
   - Source: Deploy from branch
   - Branch: `gh-pages` → `/(root)`
   - Save

Your site will be live at: `https://YOUR_USERNAME.github.io/YOUR_REPO_NAME/`

---

## Other Options

### Firebase Hosting

1. Install Firebase CLI:
   ```bash
   npm install -g firebase-tools
   ```

2. Login:
   ```bash
   firebase login
   ```

3. Initialize:
   ```bash
   firebase init hosting
   ```

4. Build and deploy:
   ```bash
   npm run build
   firebase deploy
   ```

### Render

1. Push your project to GitHub
2. Go to [Render](https://render.com)
3. Create a new "Static Site"
4. Connect your repository
5. Build command: `npm run build`
6. Publish directory: `dist`
7. Deploy

### Railway

1. Push your project to GitHub
2. Go to [Railway](https://railway.app)
3. Click "New Project"
4. Select "Deploy from GitHub repo"
5. Choose your repository
6. Add these settings:
   - Build Command: `npm run build`
   - Start Command: `npm run preview`

---

## Custom Domain

After deployment, you can add a custom domain:

### Vercel
1. Go to your project settings
2. Navigate to "Domains"
3. Add your custom domain
4. Update your DNS records as instructed

### Netlify
1. Go to Site settings → Domain management
2. Add custom domain
3. Configure DNS as instructed

### GitHub Pages
1. Add a `CNAME` file in the `public` folder with your domain
2. Configure DNS with your domain provider:
   - Type: `CNAME`
   - Name: `www` or `@`
   - Value: `YOUR_USERNAME.github.io`

---

## Post-Deployment Checklist

After deploying, verify:

- ✅ All sections load correctly
- ✅ Images display properly
- ✅ Countdown timer works
- ✅ Google Maps link opens correctly
- ✅ Share buttons function
- ✅ Animations work smoothly
- ✅ Site is responsive on mobile
- ✅ WhatsApp share has correct URL
- ✅ Music toggle works (if music file is added)

---

## Sharing Your Invitation

Once deployed, share your invitation:

1. **WhatsApp:** Use the built-in share button
2. **SMS:** Copy and send the link
3. **Email:** Send the link with a personal message
4. **QR Code:** Generate a QR code pointing to your URL using [QR Code Generator](https://www.qr-code-generator.com/)

---

## Troubleshooting

### Site shows 404 errors
- Check the `base` path in `vite.config.ts`
- Ensure the build directory is set correctly

### Images not loading
- Make sure images are in the `public` folder
- Check file paths (case-sensitive on some hosts)
- Verify images were included in the build

### Animations not working
- Check browser console for errors
- Ensure JavaScript is enabled
- Try a different browser

### Share button URL is wrong
- Update the deployment URL in ShareButtons component
- Redeploy after fixing

---

## Performance Tips

1. **Optimize Images:** Use WebP format and compress images
2. **Enable Caching:** Most platforms do this automatically
3. **CDN:** Vercel and Netlify include CDN by default
4. **Lazy Loading:** Images load as needed automatically

---

## Support

If you encounter issues:

1. Check the hosting platform's documentation
2. Verify build logs for errors
3. Test locally first with `npm run build && npm run preview`

Happy hosting! 🚀
