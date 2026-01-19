#!/bin/bash

# Script to compress PNG images in assets/pizza-images-png/
# First creates backups, then compresses using pngquant

# Set the directory containing images
IMAGE_DIR="assets/pizza-images-png"
BACKUP_DIR="${IMAGE_DIR}/backup"

# Check if pngquant is installed
if ! command -v pngquant &> /dev/null; then
    echo "Error: pngquant is not installed."
    echo "Please install it using: sudo apt-get install pngquant (Ubuntu/Debian) or brew install pngquant (macOS)"
    exit 1
fi

# Check if the image directory exists
if [ ! -d "$IMAGE_DIR" ]; then
    echo "Error: Directory '$IMAGE_DIR' does not exist."
    exit 1
fi

# Create backup directory if it doesn't exist
if [ ! -d "$BACKUP_DIR" ]; then
    echo "Creating backup directory: $BACKUP_DIR"
    mkdir -p "$BACKUP_DIR"
fi

# Counter for processed files
processed=0
skipped=0

echo "Starting compression process..."
echo "Backup directory: $BACKUP_DIR"
echo ""

# Loop through all PNG files in the directory
for image in "$IMAGE_DIR"/*.png; do
    # Check if file exists (handles case when no PNG files are found)
    if [ ! -f "$image" ]; then
        continue
    fi
    
    # Get the filename without path
    filename=$(basename "$image")
    backup_path="${BACKUP_DIR}/${filename}"
    
    # Skip if already backed up (optional safety check)
    if [ -f "$backup_path" ]; then
        echo "⚠️  Backup already exists for: $filename (skipping backup, will compress)"
    else
        # Create backup
        echo "📦 Backing up: $filename"
        cp "$image" "$backup_path"
        
        if [ $? -ne 0 ]; then
            echo "❌ Failed to backup: $filename"
            skipped=$((skipped + 1))
            continue
        fi
    fi
    
    # Compress the original image
    echo "🗜️  Compressing: $filename"
    pngquant --quality=65-80 --ext .png --force "$image"
    
    if [ $? -eq 0 ]; then
        echo "✅ Successfully compressed: $filename"
        processed=$((processed + 1))
    else
        echo "❌ Failed to compress: $filename"
        skipped=$((skipped + 1))
    fi
    
    echo ""
done

# Summary
echo "=========================================="
echo "Compression complete!"
echo "Processed: $processed files"
if [ $skipped -gt 0 ]; then
    echo "Skipped/Failed: $skipped files"
fi
echo "Backups saved in: $BACKUP_DIR"
echo "=========================================="
