# LIFE HUB v2

教員・開発研究・家庭向けの個人用ダッシュボード。GitHub Pagesで動く静的Webアプリ。データベースやサーバーは不要。

- `teacher/` 教員用：時間割、ToDo、授業準備、週間・月間カレンダー、提出状況、締切、連絡下書き、外部教材。
- `creator/` 開発研究：プロジェクト進捗、タスク、アイデア、3列ボード、マイルストーン。
- `home/` 家庭用：家族予定、献立（朝昼夕・夕食の写真付き提案16品）、学校予定、習い事・送迎、提出物、買い物、家族ToDo、メモ、週末の予定。
- 全画面モード、端末保存、JSONのバックアップ・復元、教員/家庭カレンダーのICS読込。
- 大きな日付・時計、岡崎市の3日天気予報（Open-Meteo、通信失敗時はキャッシュ/取得不可表示）。
- GitHubから公開可能な更新を取り込むMuse/Dot用フィード。詳しくは [MUSE_HANDOFF.md](MUSE_HANDOFF.md)。

家庭用の献立欄にある「夕食を探す」から、気分や食材で16品を絞り込み、写真から選択できます。献立登録と買い物リストへの材料追加はそれぞれ明示的に実行し、端末内に保存します。料理写真はAI生成イメージで、調理時間は目安です。

## 起動
`python3 -m http.server 8000` をリポジトリのルートで実行、`http://localhost:8000/teacher/` を開く。GitHub Pagesは設定 > Pages > Deploy from a branch > main / (root) で公開。

## テスト
`node --check assets/app.js && node --check assets/enhancements.js && node tests/state.cjs`。PlaywrightとChromiumが利用可能な環境では `BASE_URL=http://localhost:8000 node tests/smoke.cjs` でブラウザ操作テスト。

## プライバシーとデータ
- GitHub Pagesの公開ファイルは誰でも読める可能性がある。`data/defaults.json` は公開可能な初期例、`data/online-updates.json` は公開できる更新に限定。家族や生徒の個人情報・成績・行動予定・APIキーは絶対にコミットしない。
- 本人が入力したデータは端末内localStorageのみに保存。他端末には自動同期しない。端末共有時は個人情報を入力しない。認証・暗号化は未実装。
- 「設定」からJSONを書き出して別端末で取り込み可能。インポートは全画面のローカルデータを置き換えるため事前バックアップ推奨。
- GitHubの公開用フィードを起動時、5分ごと、手動で読込。ローカル編集・削除を優先し、個人データをGitHubへ送信しない。
- 生徒への公開、ログイン、個人データ同期、Google Calendarのライブ同期、Dot/Museへのアカウント権限付与は未実装。MuseからのGitHub更新は正規のリポジトリ書込権限が必要。
