# LIFE HUB — Muse / Dot 引き継ぎ

リポジトリ: https://github.com/nakacy0919-Git/life-hub  
公開Web: https://nakacy0919-git.github.io/life-hub/

## まず理解してほしいこと
LIFE HUBは静的なGitHub Pagesアプリ。Supabaseなどは使わない。教師・開発・家庭の実データはブラウザ内のlocalStorageに保存される。GitHub Pagesに含めたファイルはインターネットから読めるため、個人の予定、子供の学校名・個人情報、詳細な行動予定、成績、非公開情報、APIキー等を**絶対にコミットしない**。個人データのオンライン同期は未実装。家庭の情報を更新したい場合は、本人がエクスポートしたJSONを非公開の会話・ファイル上で編集し、本人がブラウザにインポートする。GitHubにJSONを置かない。

## 1. アプリの機能・デザインの変更
Museにこのリポジトリへの正規の書き込み権限がある場合、最新のmainを確認し、変更をテストしてからmainへコミット（またはPRを作成）する。GitHub Pagesの通常の公開設定で更新が反映される。個別にアクセス権を渡す必要がある場合はGitHubの標準機能を使う。認証トークンをフロントエンド、チャット、JSON、ソースに置かない。

### ファイル構成
- `teacher/index.html`, `creator/index.html`, `home/index.html`: 画面入口
- `assets/app.js`: 状態、フォーム、描画、カレンダー、家族予定・献立・締切
- `assets/styles.css`: 基本スタイル
- `assets/pro.css`: v2ダッシュボードのスタイル・レスポンシブレイアウト
- `assets/enhancements.js`: 天気・ICSインポート・公開用GitHub更新フィード
- `data/defaults.json`: 公開可能な初期例・テンプレート。初期化を行わない限り既存端末の編集を上書きしない。
- `data/online-updates.json`: 公開可能なオンライン更新専用。以下の形式。

変更後は `node --check assets/app.js`、`node --check assets/enhancements.js`、`node tests/state.cjs` を実行。公開後、3画面を実際に確認すること。ルートの`index.html`は教員画面に遷移。

## 2. 公開可能な更新をGitHubで自動配信
`data/online-updates.json` にエントリ追加またはrevisionの増加を行う。ブラウザ起動時・5分ごと・上部の更新ボタンで取得し、既存のローカルタスクと併存する。公開できる教材案・一般的なタスク・公開イベントのみを使用。次はデータ形式の**例**（実際には登録していない）。

```json
{
  "schemaVersion": 1,
  "updatedAt": "2027-01-08T08:00:00+09:00",
  "entries": [
    {"id":"reading-ui-idea","revision":1,"mode":"creator","collection":"ideas","item":{"title":"音読振り返りカード","detail":"学習の振り返りに使う公開可能な機能案"}},
    {"id":"generic-weekly-prep","revision":1,"mode":"teacher","collection":"tasks","item":{"title":"教材を見直す","detail":"一般的な授業準備タスク","priority":"今週","done":false}}
  ]
}
```

- `id`: 同じ項目では変更しない半角英数、ハイフン、アンダースコア（1〜50文字）。
- `revision`: 新規1、内容更新時に2、3…と必ず増加。過去revisionを再配信しない。
- `mode`: `teacher`, `creator`, `home`。
- `collection`: teacher: tasks/events/prep/links/deadlines; creator: projects/tasks/board/ideas/milestones; home: tasks/shopping/meals/events/deadlines。家庭用は一般テンプレートだけ。
- item: 対象collectionのフィールド（`data/defaults.json` と `schemas` を参照）。予定は `title,date,time,endTime,allDay,category,detail`。献立は `title,date,meal,detail`。
- ローカル側が同一項目を編集・削除した場合はローカルを優先する。フィードから項目を削除しても端末上の記録は自動削除しない。削除は本人がブラウザで行う。
- GitHub Pagesのビルドとキャッシュがあるため、公開完了後に次の取得で反映される。
- 最大400エントリ、重複IDを避ける。未確認の個人情報は入力しない。プライベートな情報を置くための構造ではない。

## 3. カレンダーと天気
- 教員・家庭のカレンダーから `.ics` をローカル読込可能。Google Calendar / Apple Calendar等からエクスポートしたカレンダーのコピー。繰り返し規則は開始日のみ、UTC時刻は端末の時刻に変換、日本時間以外のTZID指定は除外する場合がある。取り込み後は編集可能。リアルタイムGoogle Calendar同期ではない。
- 天気は固定の市レベルの岡崎市（概略座標）のOpen-Meteo 3日予報。位置情報アクセス不要。APIエラー時はキャッシュまたは取得不可表示。
