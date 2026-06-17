#!/bin/bash
# Deploy Cilles GFD site to Google Cloud Storage
# Usage: bash deploy.sh

set -e

BUCKET="gs://cilles-gfd"

echo "Deploying to $BUCKET..."

gcloud storage rsync . "$BUCKET" \
  --recursive \
  --cache-control="no-cache, no-store, must-revalidate" \
  --exclude='.git/|.DS_Store|deploy.sh|CLAUDE.md|README.md|images/.gitkeep'

# Force cache-control on all objects (rsync only sets it on transferred files)
echo "Updating cache headers..."
gsutil ls -r "$BUCKET/" | grep -v '/$' | grep -v ':$' | xargs gsutil setmeta -h "Cache-Control:no-cache, no-store, must-revalidate"

echo ""
echo "Done. Live at: https://storage.googleapis.com/cilles-gfd/index.html"
