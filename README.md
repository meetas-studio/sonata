# Stock Sonata

Hear the Market Move. 株価の動きを、音楽に。

株価の折れ線に沿ってボールが動き、価格の変化をピアノ・ハープ・ベルなどの音と景色で楽しむ、ブラウザ向けの実験的なアプリです。

## 現状

公開中の試作アプリです：https://sonata.meetas.com/

Metaは2026年10月26日、Apple・Microsoftは2026年3月26日の1日分デモを使用しています。2ヶ月分の試験データは含めていません。

リアルタイム株価の取得・自動更新は実装していません。投資判断を目的としたアプリではありません。音と動きの対応や音量などは調整中です。

## スクリーンショット

### PC版

![PC版：水辺のひかりを再生中](docs/screenshots/desktop.jpg)

### スマホ版

<img src="docs/screenshots/mobile.jpg" alt="スマホ版：透明な庭を再生中" width="360">

## 動かし方

Python 3 が入った環境で、このフォルダから実行します。

```sh
python -m http.server 8000 --directory dist
```

ブラウザで http://localhost:8000 を開き、「音と景色を再生」を押してください。音声の開始には操作が必要です。ビルドやAPIキーは不要です。

## 構成

- `dist/index.html`：画面、描画、再生処理
- `dist/instrument-samples.js`：埋め込み音源
- `dist/meta-prices.js`：従来のMetaデモデータ
- `dist/spirit-forest.js`：ハープなどの音楽処理
- `dist/*.png`：背景画像

## 出典・権利

画面内の音源クレジットは保持しています。詳細は `THIRD_PARTY_NOTICES.md` を参照してください。株価データや外部素材にはそれぞれの利用条件があり、リポジトリの公開はそれらの自由な再配布を許諾するものではありません。このリポジトリ全体に一括のオープンソースライセンスは設定していません。

## 保存した版

Sitesで配信中の版のソースを整理して保存したスナップショットです。Sitesの設定、認証情報、過去のGit履歴、作業用の一時ファイルは含めていません。

元ソースのコミット：`96f371d97685da77d2d996acfe1bd7858df6a48b`
