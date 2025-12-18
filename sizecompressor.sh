#!/bin/bash

# Optimize pizza images (most critical - these are huge!)
echo "Optimizing pizza images..."
for img in assets/pizza-images-jpeg/*.webp; do
    if [ -f "$img" ]; then
        echo "Optimizing: $img"
        cwebp -q 80 -resize 1200 0 "$img" -o "${img%.webp}_temp.webp"
        mv "${img%.webp}_temp.webp" "$img"
    fi
done

# Optimize hero image
echo "Optimizing hero image..."
cwebp -q 85 -resize 1920 0 assets/heroimage.webp -o assets/heroimage_temp.webp
mv assets/heroimage_temp.webp assets/heroimage.webp

# Optimize outlet images
echo "Optimizing outlet images..."
for img in assets/outlet-images/*.webp; do
    if [ -f "$img" ]; then
        cwebp -q 80 -resize 1200 0 "$img" -o "${img%.webp}_temp.webp"
        mv "${img%.webp}_temp.webp" "$img"
    fi
done

# Optimize graphics (already reasonable size, just compress)
echo "Optimizing graphics..."
for img in assets/graphics/*.webp; do
    if [ -f "$img" ]; then
        cwebp -q 85 "$img" -o "${img%.webp}_temp.webp"
        mv "${img%.webp}_temp.webp" "$img"
    fi
done

# Optimize Instagram feed images
echo "Optimizing Instagram feed images..."
for img in assets/moreimages/*.webp; do
    if [ -f "$img" ]; then
        cwebp -q 75 -resize 800 0 "$img" -o "${img%.webp}_temp.webp"
        mv "${img%.webp}_temp.webp" "$img"
    fi
done

echo "Done! Check file sizes now."