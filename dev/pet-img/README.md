# 画像のペット（作業中・未公開）

Tenさん提供の画像を「動作ごとの基本の絵」にしてペットを動かす仕組み。全20種類の画像がそろってから、1回のバージョンアップでアプリに入れる（2026-12-21 Tenさんの指示）。

- `pet-code.js` … 切り出し元（v2.38.1 の index.html の [A] 絵 1498〜2016行目 ＋ [B] 動き 2386〜2791行目）
- `pet-img.part.js` … 画像ペットの本体（PET_IMG_DEF にペットごとのポーズ情報を追加していく）
- `thumbs.part.js` … 種類えらび用の小さな見本画像（PET_THUMB）
- `pets/<key>.js` … ペットごとの画像（例 `dog0` ＝犬-1 柴犬）。むかえたペットの分だけ読みこむ
- `poses/<key>/` … 切りぬいた元画像（clean.py で効果線などを取りのぞいたもの）
- `patch3.py` … `python3 patch3.py pet-code.js pet-img.part.js thumbs.part.js 出力.js` で組みこみ済みのペット部分を作る

採用済み：dog0（犬-1 柴犬）
