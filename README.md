# 47都道府県 高校入試過去問ポータル＆アーカイブ

全国47都道府県の高校入試（公立共通テスト／学力検査・私立推薦入試・私立一般入試）の公式過去問公開窓口を検索し、取得した過去問PDFをブラウザ内で**閲覧・2画面比較・整理・ZIP一括ダウンロード**できる静的Webアプリケーションです。

## 主な機能

1. **47都道府県 公立高校入試（共通テスト）完全カタログ**
   - 7地方区分 × 47都道府県の教育委員会公式過去問ページ・入試情報トップへの直接リンクを収録。
   - 公開年度傾向、英語リスニング資料の有無、著作権上の注意事項を確認可能。
   - 年度更新等で公式サイトURLが変わった場合は画面上からカスタムURLを上書き保存できます。
2. **私立高校（推薦入試・一般入試）対応**
   - 「公立（共通テスト）」「私立（推薦入試）」「私立（一般入試）」の区分タブを実装。
   - 任意の都道府県の志望私立高校を追加・管理し、過去問PDFと紐づけられます。
3. **ブラウザ内PDF管理 ＆ 2画面比較ビューア**
   - ドラッグ＆ドロップまたはファイル選択で、問題冊子・解答用紙・正答・リスニング音声を **IndexedDB** に永続保存。
   - ファイル名（例：`R7_東京都_数学_正答.pdf`）から年度・教科・種別を自動判定。
   - サイト内PDFビューアで単体閲覧に加え、**左に問題・右に正答を並べる2画面比較モード**を利用可能。
4. **単体ダウンロード ＆ 複数選択ZIP一括ダウンロード**
   - `都道府県_学校名_区分_年度_教科_種別.pdf` の整ったファイル名での単体ダウンロード。
   - 複数ファイルを選択して都道府県・学校・年度別にフォルダ整理された **ZIP一括ダウンロード**（JSZip）。
5. **体験用サンプルPDF生成 ＆ JSONバックアップ**
   - 「体験用サンプルPDFを追加」ボタンでその場で動作確認用の問題・正答PDFペアを生成可能。
   - 保存データ一式（PDF含む）をJSONでエクスポート／別PCへインポートできます。

---

## ローカルでの起動・開発方法

```bash
npm install
npm run dev
```

### テスト・ビルド・リンク確認

```bash
npm run typecheck    # TypeScript型チェック
npm run test         # 単体テスト (Vitest)
npm run build        # 本番静的ビルド (dist/ 出力)
npm run check-links  # 47都道府県の公式URL疎通確認
```

---

## GitHubにアップロードしてサイトを公開する手順（GitHub Pages）

本プロジェクトには `.github/workflows/deploy.yml` と相対パスビルド設定（`vite.config.ts` の `base: './'`）が組み込まれているため、**サーバー設定なしで GitHub Pages としてそのまま公開できます**。

1. GitHub 上で新しいリポジトリを作成します（例：`highschool-exam-archive`）。
2. このフォルダで Git を初期化し、`main` ブランチへプッシュします：
   ```bash
   git init
   git add .
   git commit -m "Initial commit: 47都道府県の高校入試過去問ポータル"
   git branch -M main
   git remote add origin https://github.com/<あなたのユーザー名>/<リポジトリ名>.git
   git push -u origin main
   ```
3. GitHub のリポジトリ画面で **Settings** → **Pages** を開きます。
4. **Build and deployment** の **Source** を **`GitHub Actions`** に変更します。
5. 自動実行された `Deploy to GitHub Pages` ワークフローが完了すると、`https://<あなたのユーザー名>.github.io/<リポジトリ名>/` でサイトが公開されます。

### 公開可能なPDFをサイトに最初から同梱したい場合
著作権上配布が許可されている自作資料や許諾済みPDFを `public/pdfs/` に配置し、`public/data/hosted-pdfs.json` の `items` 配列へメタデータを記述してプッシュすると、サイトを開いたすべての利用者がそのPDFを閲覧・ダウンロードできるようになります。

---

## 広告・アフィリエイト収益化の設定手順

本アプリには Google AdSense の広告表示枠、受験生向け過去問題集（Amazon・楽天）・学習サービス（ASP）のアフィリエイト枠、および審査対応用のプライバシーポリシー・免責事項・運営者情報モーダル、`public/ads.txt` テンプレートが組み込まれています。

1. **設定ファイルを編集する（`src/config/monetization.ts`）**
   - **Google AdSense を有効化する場合**：
     - `ADSENSE_CONFIG.clientId` に `ca-pub-xxxxxxxxxxxxxxxx` を設定
     - `ADSENSE_CONFIG.slots.workspaceBottom` と `footerTop` に取得した広告ユニットID（10桁数字）を設定
     - `ADSENSE_CONFIG.enabled` を `true` に変更
   - **アフィリエイトを有効化する場合**：
     - `AFFILIATE_CONFIG.amazonTag` に Amazon アソシエイトのトラッキングID（例：`yourname-22`）を設定
     - `AFFILIATE_CONFIG.rakutenAffiliateId` に楽天アフィリエイトIDを設定
     - `AFFILIATE_CONFIG.customOffers` の各項目に A8.net 等で発行した広告リンク URL を設定
   - **審査用 連絡先を設定する**：
     - `SITE_LEGAL_INFO.contactEmail` または `contactFormUrl` に問い合わせ先を設定
2. **`public/ads.txt` を更新する**
   - `public/ads.txt` 内の `pub-0000000000000000` をご自身の AdSense サイト運営者 ID に書き換えてコメント行（`#`）を外します。
   - ※ GitHub Pages の標準 URL（`https://<user>.github.io/<repo>/`）はサブディレクトリ配信のため、Google AdSense 等の申請には独自ドメインをルートに紐づけると審査・`ads.txt` 認識がスムーズです。
3. **GitHub にプッシュして反映する**
   - `git add .` → `git commit` → `git push origin main` を実行すると、GitHub Actions 経由で自動的に本番サイトへ反映されます。
