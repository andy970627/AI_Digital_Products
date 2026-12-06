#!/usr/bin/env bash
# 重現各組成品（可只跑一組：bash scripts/kits.sh easter）：每行「檔名 底色 seed 數量 圖案比例 間距」。成品在 out/kits/，不進 git。
set -euo pipefail
cd "$(dirname "$0")/.."
ONLY=${1:-}
make_kit() {
  local kit=$1 motifs=$2; shift 2
  if [ -n "$ONLY" ] && [ "$ONLY" != "$kit" ]; then cat >/dev/null; return; fi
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
make_kit stpatrick out/motifs/stpatrick <<'T'
01-cream      #fff6e0 31 70  0.10 50
02-mint       #e3f2dc 32 70  0.10 50
03-forest     #2f5e3f 33 80  0.09 45
04-white      #ffffff 34 70  0.10 50
05-gold       #f8e7b8 35 60  0.11 55
06-tiny       #fff6e0 36 160 0.06 30
07-big        #e3f2dc 37 30  0.16 70
08-forest-tiny #2f5e3f 38 150 0.06 30
09-sky        #e3f0f6 39 70  0.10 50
10-sage       #cfe3c6 40 70  0.10 50
T
make_kit easter out/motifs/easter <<'T'
01-blush      #fbe6ea 41 70  0.10 50
02-mint       #e2f3ea 42 70  0.10 50
03-sky        #e3f0f6 43 70  0.10 50
04-butter     #fbf1d2 44 70  0.10 50
05-lilac      #ece4f4 45 70  0.10 50
06-tiny       #fff8ec 46 160 0.06 30
07-big        #e2f3ea 47 30  0.16 70
08-peach      #fbe0cf 48 70  0.10 50
09-white      #ffffff 49 90  0.09 45
10-cream      #fff8ec 50 70  0.10 50
T
echo done
