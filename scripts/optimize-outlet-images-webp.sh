#!/usr/bin/env bash
set -euo pipefail

# Converts outlet images to WebP (idempotent).
# - Scans assets/Outlet Images for jpg/jpeg/png.
# - Writes <original>.<ext>.webp next to the original (e.g. photo.jpg -> photo.webp).
# - Skips conversion when output webp exists and is newer than the source.
# - Safe with spaces/special characters in filenames.
#
# Dependencies (either):
# - cwebp (preferred; from libwebp)
# OR
# - ImageMagick (magick/convert) with WebP support

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
IN_DIR="${ROOT_DIR}/assets/Outlet Images"

QUALITY="${QUALITY:-82}"          # 0-100 (higher = larger & better)
METHOD="${METHOD:-6}"             # cwebp method 0-6 (higher = slower & better)
RESIZE_MAX="${RESIZE_MAX:-0}"     # 0 = keep size; otherwise longest side max px
VERBOSE="${VERBOSE:-1}"           # 1 = print progress
MAX_FILES="${MAX_FILES:-0}"       # 0 = unlimited; otherwise stop after N files processed (converted+skipped+failed)

if [[ ! -d "$IN_DIR" ]]; then
  echo "Input directory not found: $IN_DIR" >&2
  exit 1
fi

has_cwebp() { command -v cwebp >/dev/null 2>&1; }
has_magick() { command -v magick >/dev/null 2>&1 || command -v convert >/dev/null 2>&1; }

convert_with_cwebp() {
  local src="$1" dst="$2" tmp="$3"
  if [[ "$RESIZE_MAX" != "0" ]]; then
    # Use ImageMagick only for resizing before cwebp if requested.
    if ! has_magick; then
      echo "RESIZE_MAX set but ImageMagick not available. Install ImageMagick or unset RESIZE_MAX." >&2
      exit 1
    fi
    local resized
    resized="$(mktemp --suffix=.png)"
    if command -v magick >/dev/null 2>&1; then
      magick "$src" -auto-orient -resize "${RESIZE_MAX}x${RESIZE_MAX}>" "$resized"
    else
      convert "$src" -auto-orient -resize "${RESIZE_MAX}x${RESIZE_MAX}>" "$resized"
    fi
    cwebp -q "$QUALITY" -m "$METHOD" -quiet "$resized" -o "$tmp"
    rm -f "$resized"
  else
    cwebp -q "$QUALITY" -m "$METHOD" -quiet "$src" -o "$tmp"
  fi

  mv -f "$tmp" "$dst"
}

convert_with_magick() {
  local src="$1" dst="$2" tmp="$3"
  if command -v magick >/dev/null 2>&1; then
    if [[ "$RESIZE_MAX" != "0" ]]; then
      magick "$src" -auto-orient -resize "${RESIZE_MAX}x${RESIZE_MAX}>" -quality "$QUALITY" "$tmp"
    else
      magick "$src" -auto-orient -quality "$QUALITY" "$tmp"
    fi
  else
    if [[ "$RESIZE_MAX" != "0" ]]; then
      convert "$src" -auto-orient -resize "${RESIZE_MAX}x${RESIZE_MAX}>" -quality "$QUALITY" "$tmp"
    else
      convert "$src" -auto-orient -quality "$QUALITY" "$tmp"
    fi
  fi
  mv -f "$tmp" "$dst"
}

if ! has_cwebp && ! has_magick; then
  echo "Missing dependency. Install one of:" >&2
  echo "  - cwebp (libwebp), OR" >&2
  echo "  - ImageMagick (magick/convert) with WebP support" >&2
  exit 1
fi

echo "Optimizing outlet images under:"
echo "  $IN_DIR"
echo
echo "Settings:"
echo "  QUALITY=$QUALITY METHOD=$METHOD RESIZE_MAX=$RESIZE_MAX"
echo "  VERBOSE=$VERBOSE MAX_FILES=$MAX_FILES"
echo

converted=0
skipped=0
failed=0
processed=0

print_summary() {
  echo
  echo "Summary:"
  echo "  Processed: $processed"
  echo "  Converted: $converted"
  echo "  Skipped:   $skipped"
  echo "  Failed:    $failed"
}

on_interrupt() {
  echo
  echo "Interrupted (Ctrl+C)."
  print_summary
  exit 130
}

trap on_interrupt INT

while IFS= read -r -d '' src; do
  # Output: replace extension with .webp
  dst="${src%.*}.webp"

  # Idempotency: skip if dst exists and is newer than src
  if [[ -f "$dst" ]] && [[ "$dst" -nt "$src" ]]; then
    skipped=$((skipped + 1))
    processed=$((processed + 1))
    if [[ "$VERBOSE" == "1" ]]; then
      echo "[skip] ${src#$ROOT_DIR/}"
    fi
    if [[ "$MAX_FILES" != "0" ]] && [[ "$processed" -ge "$MAX_FILES" ]]; then
      echo "Reached MAX_FILES=$MAX_FILES. Stopping."
      break
    fi
    continue
  fi

  tmp="$(mktemp --suffix=.webp)"
  if [[ "$VERBOSE" == "1" ]]; then
    echo "[conv] ${src#$ROOT_DIR/}"
  fi
  if has_cwebp; then
    if convert_with_cwebp "$src" "$dst" "$tmp"; then
      converted=$((converted + 1))
    else
      failed=$((failed + 1))
      rm -f "$tmp" || true
      echo "Failed converting: $src" >&2
    fi
  else
    if convert_with_magick "$src" "$dst" "$tmp"; then
      converted=$((converted + 1))
    else
      failed=$((failed + 1))
      rm -f "$tmp" || true
      echo "Failed converting: $src" >&2
    fi
  fi

  processed=$((processed + 1))
  if [[ "$MAX_FILES" != "0" ]] && [[ "$processed" -ge "$MAX_FILES" ]]; then
    echo "Reached MAX_FILES=$MAX_FILES. Stopping."
    break
  fi
done < <(
  # jpg/jpeg/png only; skip existing webp
  find "$IN_DIR" -type f \( -iname "*.jpg" -o -iname "*.jpeg" -o -iname "*.png" \) -print0
)

echo
echo "Done."
print_summary

if [[ "$failed" -gt 0 ]]; then
  exit 2
fi

