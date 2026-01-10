# Cloudflare Pages Deployment Guide

## The Issue
Your app works on Vercel but gets stuck at "Loading Portfolio..." on Cloudflare Pages. This is a common deployment configuration issue.

## Solution Steps

### 1. Build Settings in Cloudflare Pages Dashboard
- **Build command**: `npm run build`
- **Build output directory**: `dist`
- **Node.js version**: `20` (or latest)

### 2. Environment Variables
Add these in Cloudflare Pages dashboard:
- `NODE_VERSION`: `20`
- `NPM_FLAGS`: `--prefer-offline`

### 3. Verify File Structure
Your `dist` folder should contain:
- `index.html` (with the loading screen)
- `assets/` folder with:
  - `index-[hash].js` (the main JavaScript bundle)
  - `index-[hash].css` (if any)

### 4. Common Cloudflare Pages Issues

#### Issue: JavaScript files not loading
- Check browser console for 404 errors on `/assets/index-*.js`
- Ensure the build created the `assets` folder

#### Issue: CORS errors
- Cloudflare Pages has strict CORS by default
- Make sure all assets are served from the same domain

#### Issue: SPA routing not working
- The `_redirects` file should be in the `public` folder
- Content: `/* /index.html 200`

### 5. Testing Checklist
- [ ] Build completes successfully
- [ ] `dist/index.html` exists
- [ ] `dist/assets/` folder exists with JS files
- [ ] Browser can access `/assets/index-*.js` without 404
- [ ] No CORS errors in console
- [ ] React app mounts (loading screen disappears)

## Quick Fix
If still having issues, try:

1. **Clear Cloudflare cache** after deployment
2. **Check build logs** in Cloudflare dashboard
3. **Verify environment variables** are set correctly
4. **Test with a simple static file** to ensure basic hosting works

## Fallback Debugging
Add this to your `index.html` to see what's happening:

```html
<script>
  console.log('HTML loaded');
  window.addEventListener('load', () => console.log('Window loaded'));
  
  // Check if JS is loading
  const script = document.createElement('script');
  script.src = '/assets/index-[your-hash].js';
  script.onload = () => console.log('JS loaded successfully');
  script.onerror = () => console.error('JS failed to load');
  document.head.appendChild(script);
</script>
```

Replace `[your-hash]` with the actual hash from your built file.