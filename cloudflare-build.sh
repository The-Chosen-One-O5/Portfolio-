#!/bin/bash
set -e

echo "🚀 Starting Cloudflare Pages deployment build..."

# Set Node.js version for Cloudflare
export NODE_VERSION=20

echo "📦 Installing dependencies..."
npm ci --only=production

echo "🔨 Building for production..."
npm run build

echo "🔍 Verifying build output..."
if [ ! -d "dist" ]; then
  echo "❌ Dist directory not found!"
  exit 1
fi

if [ ! -f "dist/index.html" ]; then
  echo "❌ dist/index.html not found!"
  exit 1
fi

if [ ! -d "dist/assets" ]; then
  echo "❌ dist/assets directory not found!"
  exit 1
fi

echo "📁 Dist directory contents:"
ls -la dist/

echo "✅ Build completed successfully!"