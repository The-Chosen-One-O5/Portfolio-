#!/bin/bash
set -e

echo "🚀 Starting build process for Cloudflare Pages..."

# Install dependencies
echo "📦 Installing dependencies..."
npm install

# Build the project
echo "🔨 Building project..."
npm run build

# Check if dist folder exists and has content
if [ ! -d "dist" ]; then
  echo "❌ Dist folder not created"
  exit 1
fi

if [ ! -f "dist/index.html" ]; then
  echo "❌ dist/index.html not found"
  exit 1
fi

echo "✅ Build completed successfully!"
echo "📁 Dist folder contents:"
ls -la dist/