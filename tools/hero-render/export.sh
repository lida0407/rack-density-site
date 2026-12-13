#!/bin/sh
set -eu
cd "$(dirname "$0")"
dest=../../public/hero
mkdir -p "$dest"
if [ "$#" -eq 0 ]; then set -- dc homelab calculator dc-row dc-services homelab-patch homelab-tower; fi
for scene do
  case "$scene" in dc|homelab|calculator|dc-row|dc-services|homelab-patch|homelab-tower) ;; *) echo "Unknown scene $scene" >&2; exit 1 ;; esac
  ./render "$scene" "$scene.png" 1500 15
  for size in 2x 1x thumb; do
    case "$size" in 2x) width=1500 ;; 1x) width=750 ;; thumb) width=160 ;; esac
    cwebp -quiet -q 85 -alpha_q 90 -resize "$width" 0 "$scene.png" -o "$dest/$scene-$size.webp"
    wc -c "$dest/$scene-$size.webp"
  done
done
