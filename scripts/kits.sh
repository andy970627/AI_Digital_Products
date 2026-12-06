#!/usr/bin/env bash
# 重現兩組成品：每行「檔名 底色 seed 數量 圖案比例 間距」。成品在 out/kits/，不進 git。
set -euo pipefail
cd "$(dirname "$0")/.."
make_kit() {
  local kit=$1 motifs=$2; shift 2
  mkdir -p "out/kits/$kit"
  while read -r name bg seed count ratio gap; do
    [ -z "$name" ] && continue
    python3 scripts/pattern.py tile "$motifs" "out/kits/$kit/$name.jpg" --bg "$bg" --seed "$seed" --count "$count" --motif-ratio "$ratio" --gap "$gap"
  done
  python3 scripts/pattern.py preview out/kits/$kit/[0-9]*.jpg "out/kits/$kit/preview.jpg"
}
make_kit valentine out/motifs/valentine <<'T'
01-blush      #fbe3e8 11 70  0.10 50
02-cream      #fff4e6 12 60  0.11 60
03-wine       #7a2a3d 13 80  0.09 45
04-white      #ffffff 14 70  0.10 50
05-peach      #fde2d4 15 60  0.11 55
06-tiny       #fbe3e8 16 160 0.06 30
07-cream-big  #fff4e6 17 30  0.16 70
08-wine-tiny  #7a2a3d 18 150 0.06 30
09-butter     #fbefd4 19 70  0.10 50
10-mauve      #e9c4cf 20 70  0.10 50
T
make_kit spring out/motifs/spring <<'T'
01-cream      #fff8ec 21 70  0.10 50
02-sage       #dfe9d8 22 70  0.10 50
03-sky        #e3f0f6 23 70  0.10 50
04-butter     #fbf1d2 24 70  0.10 50
05-blush      #fbe6ea 25 70  0.10 50
06-tiny       #fff8ec 26 160 0.06 30
07-big        #dfe9d8 27 30  0.16 70
08-lilac      #ece4f4 28 70  0.10 50
09-peach      #fbe0cf 29 70  0.10 50
10-white      #ffffff 30 90  0.09 45
T
echo done
