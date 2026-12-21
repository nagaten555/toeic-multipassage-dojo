# 画像のペット（作業中・未公開）

Tenさん提供の画像を「動作ごとの基本の絵」にしてペットを動かす仕組み。全20種類の画像がそろってから、1回のバージョンアップでアプリに入れる（2026-12-21 Tenさんの指示）。

- `pet-code.js` … 切り出し元（v2.38.1 の index.html の [A] 絵 1498〜2016行目 ＋ [B] 動き 2386〜2791行目）
- `pet-img.part.js` … 画像ペットの本体（PET_IMG_DEF にペットごとのポーズ情報を追加していく）
- `thumbs.part.js` … 種類えらび用の小さな見本画像（PET_THUMB）
- `pets/<key>.js` … ペットごとの画像（例 `dog0` ＝犬-1 柴犬）。むかえたペットの分だけ読みこむ
- `poses/<key>/` … 切りぬいた元画像（clean.py で効果線などを取りのぞいたもの）
- `clean2.py` … 画像の切りぬき（`python3 clean2.py '<画像のglob>' <出力フォルダ> <効果線が強い番号>`）。`base9.py` は小さい元絵を拡大して切りぬく例
- `mkpet.py` … `python3 mkpet.py <key> <posesフォルダ> <k> <見本の番号> [番号:ks ...]` で pets/<key>.js と見本画像を作る（ks＝その絵だけの拡大率）
- `patch3.py` … `python3 patch3.py pet-code.js pet-img.part.js thumbs.part.js 出力.js` で組みこみ済みのペット部分を作る

採用済み：dog0（犬-1 柴犬）
組みこみ済み（Tenさん確認待ち）：dog1（犬-2 ラブラドール、10枚）、dog2（犬-3 ゴールデン、11枚）。最後の番号＝基本のイラストは小さい元絵の拡大
