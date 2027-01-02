# お年玉抽選ルーレットアプリ(フロント)

React + TypeScript + Vite。2人で開発している。説明は日本語で書く。

## コマンド

- `npm run dev`: 開発サーバーを起動
- `npm run build`: 型チェックとビルド
- `npm run lint`: ESLint
- `npm run test`: テスト(Vitest + Testing Library)

## 構成

- `src/components`: 共通の部品
- `src/pages`: 画面
- `src/types`: 型
- `src/mocks`: 仮のデータ

まだないフォルダは、必要になったときに作る。

## 書き方

- 部品のフォルダ名は小文字にする(例: `components/header/Header.tsx`)
- コンポーネント名はパスカルケース、変数と関数はキャメルケース
- スタイルはCSS Modulesで書く。MUIは使わない
- 色とフォントは `src/index.css` のCSS変数を使う
- ライブラリを追加する前に確認する

## 仕様

- 画面や機能を作る前に README.md の仕様を読む
- 当たったものはルーレットから消える
- 金額は抽選後に表示する
- 確率の合計が100%のときだけ保存できる

## Git

- ブランチ名は `feature/` か `fix/` で始め、ケバブケースにする(例: `feature/add-dev-rules`)
- mainに直接pushせず、PRを出す
