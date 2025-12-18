# Install cwebp
sudo apt-get install webp
# OR on macOS: brew install webp

# Then convert (from project root)
cd /home/aryan/Projects/boompizzabrandwebsite

# Pizza images
cd assets/pizza-images-jpeg
for file in *.jpg; do
  cwebp -q 85 "$file" -o "${file%.jpg}.webp"
done

# Outlet images
cd ../outlet-images
for file in *.jpg *.jpeg; do
  cwebp -q 85 "$file" -o "${file%.*}.webp"
done

# Hero images
cd ..
cwebp -q 85 heroimage.png -o heroimage.webp
cwebp -q 85 lefthand.png -o lefthand.webp
cwebp -q 85 righthand.png -o righthand.webp

# Graphics
cd graphics
for file in *.png; do
  cwebp -q 85 "$file" -o "${file%.png}.webp"
done

# Logos
cd ..
cwebp -q 85 logopng.png -o logopng.webp
cwebp -q 85 gastronomix-logo.png -o gastronomix-logo.webp
cwebp -q 85 swiggy.png -o swiggy.webp
cwebp -q 85 square_zomato_logo_new.png -o square_zomato_logo_new.webp
cwebp -q 85 Mushrooms-sm-768x768.png -o Mushrooms-sm-768x768.webp
cwebp -q 85 Pizza-dip-sm-768x768.png -o Pizza-dip-sm-768x768.webp