#!/usr/bin/env bash
# Génère le film du hero « walk-in » (séquence d'images défilée au scroll).
# Produit : assets/video/frames/f_001..080.jpg  +  assets/video/chantier-poster.jpg
# Usage : bash build-hero-film.sh   (depuis la racine du projet ; nécessite ffmpeg)
#
# Les 4 étapes du chantier, dans l'ordre. Remplacez ces fichiers pour changer
# le film, puis relancez ce script.
set -euo pipefail
cd "$(dirname "$0")"

S0="assets/img/photos/projet-terrassement.png"   # 01 Début — terrassement / VRD
S1="assets/img/photos/construction.png"          # 02 Brique — gros œuvre
S2="assets/img/hero/finition.jpg"                # 03 Finition
S3="assets/img/hero/livre.jpg"                    # 04 Livré (clé en main)

OUT="assets/video"
FRAMES_DIR="$OUT/frames"
TMP="$(mktemp -d)"
trap 'rm -rf "$TMP"' EXIT

FPS=30; DUR=4.0; DN=120; XF=0.9     # 4 scènes de 4 s, fondus de 0,9 s

kb () { # src out zstart zend  -> clip Ken Burns (zoom lent)
  local z="$3+($4-$3)*on/$DN"
  ffmpeg -y -loglevel error -i "$1" -filter_complex \
  "[0:v]scale=1600:900:force_original_aspect_ratio=increase,crop=1600:900,\
   zoompan=z='$z':d=$DN:x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':s=1280x720:fps=$FPS,\
   setsar=1,format=yuv420p" -frames:v $DN -an "$2"
}
echo "• Scènes Ken Burns…"
kb "$S0" "$TMP/s0.mp4" 1.00 1.12
kb "$S1" "$TMP/s1.mp4" 1.10 1.20
kb "$S2" "$TMP/s2.mp4" 1.00 1.10
kb "$S3" "$TMP/s3.mp4" 1.00 1.09

echo "• Montage (fondus + étalonnage)…"
ffmpeg -y -loglevel error -i "$TMP/s0.mp4" -i "$TMP/s1.mp4" -i "$TMP/s2.mp4" -i "$TMP/s3.mp4" -filter_complex \
"[0][1]xfade=transition=fade:duration=$XF:offset=3.1[a];\
 [a][2]xfade=transition=fade:duration=$XF:offset=6.2[b];\
 [b][3]xfade=transition=fade:duration=$XF:offset=9.3[c];\
 [c]eq=contrast=1.06:saturation=1.06:brightness=-0.01,vignette=PI/4.6,format=yuv420p[v]" \
 -map "[v]" -c:v libx264 -preset slow -crf 23 -pix_fmt yuv420p -an "$TMP/film.mp4"

echo "• Extraction des images (80) + poster…"
rm -rf "$FRAMES_DIR"; mkdir -p "$FRAMES_DIR"
ffmpeg -y -loglevel error -i "$TMP/film.mp4" -vf "fps=6,scale=1152:648" -q:v 8 "$FRAMES_DIR/f_%03d.jpg"
ffmpeg -y -loglevel error -i "$TMP/film.mp4" -frames:v 1 -vf "scale=1600:900" -q:v 4 "$OUT/chantier-poster.jpg"

echo "✓ $(ls "$FRAMES_DIR" | wc -l) images dans $FRAMES_DIR/ + poster."
echo "  Si le nombre d'images change, mettez à jour FRAMES dans assets/js/main.js."
