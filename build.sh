#!/usr/bin/env bash
set -euo pipefail
rm -rf dist
mkdir -p dist/assets
npx tailwindcss -i assets/site.src.css -o dist/assets/site.css --minify
cp -R about terms privacy dist/
cp index.html 404.html dist/
cp assets/site.js dist/assets/
cp -R assets/fonts dist/assets/
cp callerbooth-logo.svg favicon.svg favicon.ico apple-touch-icon.png og-image.png robots.txt sitemap.xml CNAME dist/
