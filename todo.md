# プレナス現場チェックブック - TODO

## 機能要件

- [x] データベーススキーマ設計（cases, checklist_items, photos）
- [x] DB Migration生成 & 適用
- [x] DBクエリヘルパー実装（server/db.ts）
- [x] tRPCルーター実装（cases, checklist, photos）
- [x] エレガントデザインのテーマ設定（ネイビー＋オフホワイト、Noto Sans/Serif JP）
- [x] DashboardLayoutを活用した全体レイアウト（日本語ナビ）
- [x] 案件一覧ダッシュボード（KPI・最近の案件カード）
- [x] 案件一覧ページ（検索・ステータス／緊急度フィルタ）
- [x] 案件新規登録フォーム（プレナスシステム項目対応）
- [x] 案件詳細ページ（タブ式：基本情報/チェックリスト/写真）
- [x] 業務フロー順チェックリスト（受付→現調→施工→完了、合計39項目）
- [x] チェック状態の永続化（メモ機能付き）
- [x] 写真アップロード機能（S3経由、複数枚対応）
- [x] 写真に工事項目（種別・大項目・作業内容・メモ）紐付け
- [x] 写真台帳PDF生成（印刷用CSS、A4・2枚／ページ）
- [x] 写真台帳印刷・PDF保存ボタン
- [x] レスポンシブ対応（スマホ・タブレット・PC）
- [x] vitestテスト（cases router・checklist template）

## 追加機能（v2）

- [x] DBスキーマ拡張：estimatedMaterialCost / estimatedLaborCost / actualCost / actualMaterialCost / actualLaborCost / invoiceNumber / surveyDate / constructionDate / completedAt
- [x] CSV一括インポート機能（/cases/import）
- [x] 見積書PDF出力（jsPDF + html2canvas）
- [x] 完了報告書PDF出力（ステータス「完了」で有効化）
- [x] 予実管理ページ（/budget）・予実サマリー・案件別一覧・予実編集ダイアログ
- [x] ダッシュボード（Home）に予実サマリーを追加
- [x] 案件一覧からワンクリックで写真台帳を開けるように
- [x] vitest追加（summary, bulkImportの3テスト）、全テストPASS
- [x] 担当者割当機能（案件詳細で社内担当者を選択、一覧で表示）
- [x] 「自分の案件」フィルタ（案件一覧に「担当者」選択・未割当・個人別フィルタを追加）

## 追加機能（v3）

- [x] ステータス自動遷移：チェックリストフェーズ全チェックで自動進行（受付→現調中、現調→見積中、施工→完了、完了→クローズ）、UIにトースト通知
- [x] 写真直撮りモード：environmentカメラ起動、タグ（現調/施工前A/B/施工後A/B/設置状況/メーカー型番）選択付きアップロード
- [x] 月次レポート：月別・店舗別集計・予実サマリー・CSV（BOM付UTF-8）ダウンロード
- [x] v3関連テスト追加（monthlyReportと自動遷移と1テストずつ、全テスト9件PASS）

## 追加機能（v4）

- [x] DBスキーマ拡張：partnersテーブル、cases.partnerId（v4で完了）
- [x] 協力会社マスタAPI（v4で完了）
- [x] 協力会社マスタ画面（v4で完了）
- [x] 案件詳細で協力会社を選択（v4で完了）
- [x] ワンタップ電話発信（v4で完了）
- [x] partnersテスト追加（v4で完了）

## v4完了

- [x] partnersテーブル＋cases.partnerIdカラム追加（DBマイグレ済）
- [x] 協力会社CRUD API（list/get/create/update/delete）
- [x] 協力会社マスタ画面（業種別バッジ・検索・絞込・追加/編集/削除）
- [x] 案件詳細での協力会社選択UI
- [x] ワンタップ電話発信（tel:リンクで代表・担当者携帯両方対応）
- [x] partners CRUDテスト追加、全10件PASS

## 追加機能（v5）

- [x] 業種自動推薦：案件の大項目・中項目から協力会社カテゴリをマッピング、PartnerSelectで推薦バッジと「推薦だけ表示/全業者表示」トグル
- [x] 協力会社の発注履歴API（partners.history）：案件一覧・案件数・完了件・見積・実績・ステータス別集計
- [x] 協力会社詳細ページ /partners/:id：基本情報 + サマリー4カード + ステータス別 + 案件テーブル
- [x] 協力会社一覧から詳細へのリンクボタン
- [x] v5テスト追加4件、全テスト14件PASS

## 追加機能（v6） ✅完了

- [x] 予実サマリーを管理者のみに表示（Homeの予実セクション・サイドバーメニュー・APIガード・AdminOnlyコンポーネント）
- [x] 予算 = 見積金額 × 75% の自動計算（shared/budget.tsで共通化、client/server両方で使用）
- [x] 予算消化率・差分を予算基準に統一（Home/BudgetActual/MonthlyReportに予算カラムと「予算（見積×75%）」表記を追加）
- [x] テスト追加4件、全テスト18件PASS（予算75%計算・一般ユーザーFORBIDDEN・summary・monthlyReport・差分ロジック）
## アプリ名変更（v7） ✅完了

- [x] アプリ名を「Store OSX」に変更（client/index.html title・ログイン画面・サイドバーヘッダ・Homeヒーロー）

## 追加機能（v8） ✅完了

- [x] 提供されたPDF（修理依頼システム）構造を解析、抽出フィールドを確定
- [x] PDFからの案件自動登録：アップロード→LLM抽出→プレビュー編集→登録（/cases/import-pdf）
- [x] 協力会社マスタのインポート：写真（OCR）・Excel・PDFから一括登録（/partners/import）
- [x] partners.bulkCreate / cases.uploadPdf テスト追加
- [x] 全テストPASS（22件）

## 追加機能（v9） ✅完了

- [x] estimatesテーブル追加（caseId, fileKey, url, mimeType, totalAmount, materialAmount, laborAmount, note, uploadedBy, createdAt）
- [x] 見積書アップロード（PDF/画像）+ LLMで金額抽出 → caseに紐付け
- [x] cases.estimatedCost の自動更新（見積書の合計金額）
- [x] 協力業者向け公開ページ /partner-view/[token]
- [x] 案件詳細にトークン生成ボタン＋共有リンクコピー
- [x] 進捗ステータス4区分（未対応 / 現調済 / 見積提出済 / 承認済）を導入：既存statusと別軸の progressStage 列を追加
- [x] 案件一覧をタブでフォルダ分け（未対応 / 現調済 / 見積提出済 / 承認済 / 全て）
- [x] 案件一覧の各行に担当者アバター＋名前バッジを表示（未割当は警告色）
- [x] vitest追加：estimates list / partnerView / 75%計算 / バリデーション
- [x] 全テストPASS（30件）

## 追加機能（v10）同一店舗の複数案件を可視化 ✅完了

- [x] 案件一覧の各カードに「同店舗 N件」バッジ
- [x] バッジクリックで同店舗の案件一覧ダイアログを表示
- [x] 「複数案件を抱える店舗」サマリーセクションをタブ下に表示
- [x] storeCode優先/フォールバックstoreNameの集約ロジックとvitest

## 追加機能（v11）店舗一覧画面 ✅完了

- [x] stores.list ルーターを追加
- [x] /stores ルートと StoresList ページを追加
- [x] サイドバーに「店舗一覧」リンクを追加
- [x] 検索/ソート/タブ（全店舗/複数案件/進行中あり）対応
- [x] vitest 追加・全テストPASS（38件）

## 追加機能（v12）担当2名の最適ルート提案＋編集可能スケジュール盤 ✅完了

- [x] route_assignments テーブルを追加（cases.lat/lngも追加・マイグレーション適用済）（caseId, team(A/B), date, sequence, taskType(survey/construction), notes, assigneeId）
- [x] サーバー: routes.suggest（推進スコアリング→チーム振分け→近接順ツアー→日付スケジューリング）（候補案件→住所ジオコード→2チーム振り分け+巡回順最適化→提案返却）
- [x] サーバー: routes.list / upsert / remove / applySuggestion（割り当て編集API）
- [x] サーバー: routes.geocodeMissing 案件の住所→緯度経度キャッシュ（cases.lat/lng列追加）
- [x] フロント: ScheduleBoardをHomeに追加
- [x] 提案一括反映・行単位編集・追加ボタン
- [x] vitest: route-planner 11件追加、全テストPASS（49件）

## 追加機能（v13）チーム担当者の割り当て ✅完了

- [x] team_settingsテーブル追加とマイグレーション
- [x] サーバー: teamSettings.list / upsert
- [x] applySuggestionでチームの代表担当者を自動でassigneeIdに設定
- [x] ScheduleBoardにチーム設定ダイアログ・チームヘッダアバター・タスク担当アバター・個別Select
- [x] vitest 4件追加・全テストPASS（53件）

## 追加機能（v14）スケジュール盤のドラッグ＆ドロップ ✅完了

- [x] HTML5 DnD でタスクを別チーム/別日付パネルへ移動
- [x] ドロップ先強調（リング+背景）/ ドラッグ中の不透明度低下 / 同位置ドロップは無視
- [x] ドロップ先末尾に sequence を自動付与、移動成功/失敗トースト
- [x] vitest 4件追加（routes.upsert の入力バリデーション）・全テストPASS（57件）

## 追加機能（v15）DnDで距離・所要時間自動再計算 ✅完了

- [x] 各チーム×日付パネルに総移動距離(km)と所要時間目安を表示
- [x] DnD後にlist再取得→useMemoで距離自動再計算（リアルタイム反映）
- [x] 未ジオコード件数を警告バッジで表示
- [x] ヘッダに「総距離 N.N km」サマリーを追加
- [x] vitest 5件追加（haversine対称性・東京駅↔横浜駅の妥当性等）・全テストPASS（62件）

## 追加機能（v16）担当者別ワークロード可視化 ✅完了

- [x] サーバー: workload.list ルーターを追加
- [x] /workload ページ + サイドバーメニューを追加（横棒グラフ + KPIカード + テーブル）
- [x] 期間プリセット（今週/向こう2週間/今月）で切替可能
- [x] 偏り警告：件数差≥3 または 距離差≥30km で「偏りあり」バッジ
- [x] vitest 4件追加・全テストPASS（66件）、ScheduleBoardのlat/lng読み取りバグも修正

## 追加機能（v17）見積書一括取込＋個別案件収支 ✅完了

- [x] estimates.extractAndMatch：PDF/画像をLLMで全項目抽出→既存案件と一致度スコアリング
- [x] estimates.bulkSave：複数見積書をまとめて保存（caseId確定分だけ）
- [x] /estimates/import ページ：複数ファイル→AI抽出→マッチテーブル→一括コミット
- [x] サイドバーに「見積書取込」リンクを追加
- [x] 案件詳細に「収支」タブ（売上・原価・粗利・粗利率と予実差）
- [x] vitest 8件追加・全テストPASS（78件）

## 追加機能（v18）見積書AI抽出→案件収支自動反映 ✅完了

- [x] pickLatestEstimate を純粋関数として shared/estimate-aggregator.ts に分離
- [x] estimates.uploadFile / update / bulkSave すべてで「同一案件の最新見積」を採用するロジックに統一
- [x] aggregator vitest 8件追加・全テストPASS（100件）

## 追加機能（v19）月別実績・担当者別成績・経費取込

- [x] expenses テーブル追加
- [x] cases.actualCost を expenses 合計で自動同期
- [x] expenses.uploadFile + extractAndMatch：AIで金額/業者/日付/カテゴリ/案件を抽出して自動振り分け
- [x] expenses.bulkSave / list / listByCase / listUnmatched / update / delete（いずれも syncCaseActualCost で cases.actualCost を再計算）
- [x] /expenses/import ページ（D&D 複数取込→マッチ表→一括登録）
- [x] 案件詳細に「経費」タブ（一覧表示・削除）
- [x] reports.monthly：月別 売上(見積×75%) / 原価(経費合計) / 粗利 / 件数 / 完了件数
- [x] reports.byAssignee：担当者別 件数 / 売上 / 原価 / 粗利 / 粗利率
- [x] /reports ページ（月別タブ＋担当者別タブ・BarChart/LineChart）＋サイドバー追加
- [x] vitest 13件追加（expense-router・reports.monthly・reports.byAssignee・集計ロジック）、全113件PASS

## v20 テストデータ整理＋UIブラッシュアップ

- [x] テスト案件（TEST-/AUTO-/SAMPLE-/履歴テスト/HIST-）と関連レコード（photos/estimates/expenses/route_assignments/partners）を全削除
- [x] 主要ページの見づらい箇所を洗い出し（薄字 muted-foreground/40, /60, text-[10px] のラベル、コントラスト、空状態）
- [x] 共通PageHeaderコンポーネントを新規作成し Reports/ExpenseImport に適用
- [x] 主要ページ（Home/CasesList/StoresList/Partners/CaseDetail写真・経費タブ）の空状態をアイコン＋見出し＋説明文の3段に統一
- [x] StoresList の極小ラベル（text-[10px]→text-[11px] font-medium）と KPI ラベルを読みやすく
- [x] Reports/CaseDetail経費の表に hover:bg-muted/30, font-medium ヘッダを適用
- [x] ログイン画面の説明文を text-foreground/80 に強化
- [x] vitest 全113件PASS確認、チェックポイント v20=ee016c4e 保存

## v22 案件マップ（住所をピン表示）

- [x] 案件マップページ /cases/map を新規作成（MapView利用、CasesMap.tsx）
- [x] cases.list の lat/lng を使い AdvancedMarkerElement（雫型SVGピン）で表示、複数時は fitBounds
- [x] lat/lng 未取得分は routes.geocodeMissing を呼ぶ「位置情報を取得」ボタン（未取得件数バッジ付き）
- [x] 左サイドリスト↔地図ピンを連動（focusCaseで panTo+zoom+InfoWindow、選択中ハイライト）
- [x] 緊急度でピン色分け（S赤/A橙/B黄/C緑）、凡例表示、位置未取得は警告アイコン付きで一覧に表示
- [x] 検索（店舗/依頼番号/住所）・緊急度・進捗フィルタ
- [x] DashboardLayout サイドバーに「案件マップ」追加 + App.tsx ルート登録
- [x] 型チェック OK、vitest v22 5件追加全118件PASS、テスト残骸をDBから再授清

## v23 案件マップ ピンずれ修正＋InfoWindow編集ボタン

- [x] 広域ズーム時のピンずれを修正：pinSvgの translate(-50%,-100%) を削除し、createPinElement（line-height:0/display:block）で AdvancedMarkerElement の既定アンカー（下端中央）に任せた
- [x] InfoWindowを setContent(DOM) 方式に変更し「案件詳細を編集→」ボタンを追加、clickで setLocation(`/cases/${id}`)
- [x] 型チェック OK、vitest全118件PASS、テスト残骸をDBから再授清

## v24 案件マップ吹き出し 現場向けクイックアクション

- [x] CaseRow に storePhone を追加（cases.list が返す店舗電話を利用）
- [x] InfoWindow に「電話する」（tel:）ボタンを追加（有効な番号がある時のみ表示）
- [x] InfoWindow に「地図アプリで開く」（Googleマップ経路案内、住所優先・無ければ座標）ボタンを追加
- [x] URL生成ロジックを shared/map-actions.ts に純粋関数として切り出し（normalizePhone / buildTelHref / buildMapDirectionsHref）
- [x] vitest 7件追加（v24）、全125件PASS、テスト残骸をDBから再清掃

## v25 案件詳細にプレナス提出見積額・協力業者見積額の入力

- [x] cases に plenusQuoteAmount（プレナス提出見積額＝売上）カラムを追加しマイグレーション適用（0008_fast_veda.sql）
- [x] cases.update に plenusQuoteAmount / estimatedCost（協力業者額）を手入力で保存できるよう対応
- [x] 案件詳細「収支」タブに金額入力カード（プレナス提出額・協力業者額・原価＝協力業者額＋経費）を追加
- [x] 粗利＝プレナス提出額−原価。プレナス額未入力時は協力業者額÷0.75でフォールバック表示
- [x] 写真と金額が同じ収支タブで一覧できるよう配置
- [x] 収支計算ロジックを shared/profit.ts に純粋関数として切り出し（calcSales / calcCost / calcCaseProfit）
- [x] reports.monthly を新定義に修正（売上＝プレナス提出額、原価＝協力業者額＋経費）
- [x] reports.byAssignee を新定義に修正（同上）
- [x] Reports.tsx の説明文・空状態文言を新定義に更新
- [x] vitest追加（profit.test.ts 13件・cases.test.ts の新定義テスト）、型チェック OK、全138件PASS
- [x] テスト残骸（TEST-/HIST-/AUTO- 案件とテストパートナー）をDBから削除、チェックポイント保存

## v26 PDF案件取込のエラー対策（堅牢化）

- [x] LLM応答のJSONパースを堅牢化（Markdownコードフェンスや前後説明文を除去してから抽出）
- [x] パース失敗時はエラーにせず、抽出できた範囲＋手入力可能な状態（parseFailedフラグ＋rawText）にフォールバック
- [x] LLM応答が空のときは「読み取れませんでした」と分かりやすいメッセージを返す
- [x] parseFailed 時はフロントで警告トーストを出して手入力フォームを開く（CasePdfImport.tsx）
- [x] 抽出ロジック（contentToText / stripCodeFences / extractFirstJsonObject / parseLlmJson）を shared/extract.ts の純粋関数に切り出し
- [x] vitest追加（extract.test.ts 19件：コードフェンス/説明文混在/壊れたJSON/空応答/ネスト）
- [x] 型チェック OK、全157件PASS、テスト残骸をDBから削除、チェックポイント保存

## v27 PDF内の現況写真を自動抽出して保存

- [x] Node専用環境での抽出方式を検証（pdfjs-dist で埋め込み画像取得 + jpeg-js でJPEGエンコード、実物PDFで4枚抽出確認）
- [x] サーバー: server/_core/pdfImages.ts に extractPdfEmbeddedImages(buffer) を実装（pdfjs-dist+jpeg-js、200px未満除外・上限枚数・重複除去）
- [x] サーバー: cases.extractPhotosFromPdf 手続きを追加（fileKey受取→画像抽出→storagePut→photos(現調)へ保存→保存結果返す）
- [x] フロント: 案件登録後に自動で現況写真抽出を実行し、抽出枚数をトースト表示
- [x] フロント: 抽出した現況写真をサムネイル一覧でプレビュー、各写真に削除ボタン（楽観的更新）
- [x] 案件詳細の写真タブから閲覧できる（現調タイプで保存、E2E検証でlistByCase確認済）
- [x] vitest追加（pdfImages.test.ts 4件：実物PDFで4枚抽出/最小サイズ除外/maxImages制限/画像なしPDF）
- [x] 型チェック OK、全161件PASS、本番経路のE2E検証もOK（テスト残骸は自動削除）、チェックポイント保存

## v28 経費の案件/全体の入れ分け・費目拡張・立替者別集計・カメラ取込

- [x] expensesスキーマに scope（"案件" | "全体"）を追加（デフォルト"案件"）
- [x] category を拡張：材料費/外注費/交通費/消耗品/その他 に加え 車両費/宿泊費/接待交際費 を追加
- [x] マイグレーション生成→SQL適用（scope列ADD＋category enum拡張、既存データは scope="案件" 互換）
- [x] db: createExpenseでscope保存、listExpensesForAggregation、syncCaseActualCostをscope=案件に限定
- [x] サーバー: expenses.saveGeneral（全体経費保存、案件不要、scope=全体固定）手続きを追加
- [x] サーバー: expenses.byUser（期間・案件/全体内訳・区分内訳つき、立替者別合計、管理者のみ）手続きを追加
- [x] 集計ロジックを shared/expense-aggregate.ts の純粋関数に切り出し（aggregateExpensesByUser/isWithinRange）
- [x] フロント: 経費取込で各行を「案件 / 全体」で切替、全体は案件未選択でも登録可（bulkSave/saveGeneralに振り分け）
- [x] フロント: 取込に「カメラで撮影」を追加（capture属性でスマホカメラ起動）
- [x] フロント: 立替者別経費レポート画面を追加（期間切替・KPI・立替者カード・区分マトリクス、管理者のみ）
- [x] vitest追加（expense-aggregate.test.ts 16件）、型チェック OK、全177件PASS、本番経路E2E検証OK（残骸削除）、チェックポイント保存

## v29 案件詳細のPDFダウンロードでoklchエラー修正

- [x] 原因特定: html2canvas が Tailwind4 の oklch 色（継承CSS変数含む）を解釈できずエラー
- [x] html2canvas を oklch 対応の html2canvas-pro に置き換え
- [x] documentPdf.ts（見積書・完了報告書）のimportを差し替え
- [x] PhotoLedger.tsx（写真台帳）のimportを差し替え
- [x] 型チェックOK・本番ビルド成功・サーバー再起動
- [x] 実ブラウザ検証: oklch継承要素を html2canvas-pro でエラーなく canvas 生成（696x406）
- [x] 検証用ファイル削除・チェックポイント保存
## v30 PDF案件取込画面に見積金額（出し見積・実行指値）の手入力を追加
- [x] CasePdfImport.tsx の Extracted 型に plenusQuoteAmount（出し見積）と estimatedCost（実行指値）を追加（string管理）
- [x] 抽出結果フォームに「プレナス出し見積額」「実行（指値）見積額」の数値入力欄を追加（任意・円単位・空欄でも登録可）
- [x] handleRegister で createMutation に plenusQuoteAmount / estimatedCost / is10mYen を含めて送信
- [x] extractFromPdf の LLM スキーマ・プロンプトに見積金額の抽出指示を追加（読み取れた場合は自動入力）
- [x] shared に金額文字列→数値の純粋関数 parseAmount を追加しテスト（全角・カンマ・円記号許容、計25件に拡充）
- [x] 型チェックOK・全183件PASS・チェックポイント保存

## v31 案件一覧に出し/実行/粗利を表示
- [x] CasesList の各案件カードに「出し見積額」「実行見積額」「粗利（率）」のミニブロックを追加
- [x] 粗利は出し−実行で計算（出し未入力かつ実行ありの場合は想定売上÷0.75ベースで算出し想定表示）
- [x] 粗利の符号で色分け（黒字=emerald / 赤字=red / 0=muted）
- [x] shared/profit.ts の calcCaseProfit を流用（expensesTotal=0で一覧用の即時粗利）
- [x] 型チェックOK・全テストPASS・チェックポイント保存

## v32 進捗ステージとステータスを連動
- [x] shared/stageStatus.ts に連動マッピング純粋関数を追加（stage→status, status→stage）
- [x] 連動関数の単体テストを追加（11件、双方向・逆行しない方針を検証）
- [x] サーバー cases.update でステージ/ステータスのどちらか変更時にもう片方を整合（明示指定がない場合のみ補完）
- [x] チェックリスト自動ステータス前進時に progressStage も連動更新
- [x] CaseDetail 編集UIでステージ選択時にステータスも追従（その逆も）
- [x] 型チェックOK・全194件PASS・チェックポイント保存

## v33 チームに複数メンバーを登録・選択できるように
- [x] drizzle schema に team_members テーブルを追加（team, userId, ユニーク制約）
- [x] pnpm drizzle-kit generate でマイグレーション生成→webdev_execute_sqlで適用
- [x] db.ts に listTeamMembers / setTeamMembers（差し替え）ヘルパ追加
- [x] routers.ts teamSettings に members の取得・更新を追加（list返却にmemberIds含める）
- [x] ScheduleBoard のチーム担当者ダイアログに「メンバー（複数選択可）」UIを追加
- [x] 型チェックOK・全197件PASS・チェックポイント保存

## v34 タスク担当の選択肢をチームメンバーに限定
- [x] ScheduleBoard でチーム別メンバーID集合を teamSettingsQ.data.A/B.memberIds から算出（buildTeamMemberIdSet）
- [x] タスク担当Selectの選択肢を所属チーム（item.team）のメンバーに絞り込む（filterAssigneeOptions）
- [x] 現担当がメンバー外（旧データ）の場合は現担当を選択肢に残すフォールバック
- [x] メンバー未設定チームは全ユーザーから選べるフォールバック
- [x] 純粋関数を shared/teamAssignee.ts に切り出し、テスト9件追加
- [x] 型チェックOK・チェックポイント保存

## v35 写真台帳PDFのTainted canvasエラー修正
- [x] 写真画像をPDF生成前にfetch→Blob→dataURLへ変換し、汚染源の外部画像をDOMから排除
- [x] 各imgのsrcをdataURLに差し替えた後にhtml2canvasを実行（finallyで元に戻す）
- [x] 画像読み込み完了を待つ（decode）
- [x] 取得失敗画像はプレースホルダ表示で生成継続
- [x] fileUrlが同一オリジン相対パス（/manus-storage/...）であることを確認
- [x] 型チェックOK・チェックポイント保存

## v36 EXIF回転補正と複数案件の写真台帳一括PDF
- [x] 写真アップロード処理の現状を調査（クライアント/サーバーどちらで処理しているか）
- [x] アップロード時にEXIF Orientationを読み取り、canvasで正立化してから保存
- [x] 既存写真の表示でも横倒しを防ぐ（必要に応じてimage-orientation: from-image / 表示側補正）
- [x] 複数案件を選択して写真台帳を一括PDF出力する画面を追加
- [x] 一括PDFは案件ごとにページ区切り（既存PhotoLedgerのレイアウトを流用）
- [x] 型チェックOK・全テストPASS・チェックポイント保存


## v37 現場調査報告書／施工完了報告書PDF（プレナス責任者サイン付き）
- [x] case_signatures テーブルを追加（caseId, reportType=survey|completion, signerName, signedAt, fileKey/fileUrl=署名画像）
- [x] drizzle-kit generate → webdev_execute_sql でマイグレーション適用
- [x] db.ts に署名の upsert / get（caseId+reportType）ヘルパを追加
- [x] routers.ts に signatures.save（署名画像をstoragePutでS3保存）/ signatures.getByCase を追加
- [x] 手書き署名パッド（canvas）コンポーネントを作成（指/マウス対応・クリア・確定）
- [x] CaseDetail に「現場調査報告書PDF」「施工完了報告書PDF」出力ボタンを追加
- [x] 現場調査報告書PDF：案件基本情報＋現調写真（photoType=現調/施工前系）＋署名欄
- [x] 施工完了報告書PDF：案件基本情報＋施工後写真（photoType=施工後系）＋署名欄
- [x] 署名はDB/S3に保存し、再出力時も同じ署名を埋め込む（PDF生成前にdataURL化）
- [x] 型チェックOK・全テストPASS（223件）・チェックポイント保存

## 案件一覧の県別表示
- [x] 住所→都道府県判定ユーティリティ（shared/prefecture.ts）＋テスト
- [x] CasesList に「県別表示」トグルと県フィルタを追加
- [x] 県別表示ON時に県見出し（県名＋件数）でカードをグルーピング表示
- [x] カード描画を共通化し通常表示と県別表示で再利用
- [x] 型チェック・全テストPASS（230件）・チェックポイント保存

## 都道府県を独立入力項目化
- [x] cases テーブルに prefecture カラムを追加しマイグレーション適用
- [x] 登録/編集API・zodバリデーションに prefecture を反映（未入力時は住所から自動補完）
- [x] 登録/編集フォームに都道府県セレクトを追加（住所からの自動推定補助つき）
- [x] 県別分類ロジックを prefecture カラム優先（無ければ住所判定）に変更
- [x] prefecture 優先の分類テストを追加・型チェックOK・全テストPASS（234件）・チェックポイント保存

## 県別表示を地方（エリア）単位で二段グルーピング＋折り畳み
- [x] 地方マッピングユーティリティ（regionOfPrefecture / regionSortIndex）＋テスト
- [x] CasesList を 地方→県 の二段グルーピングに改修
- [x] 地方ごとに折り畳み（アコーディオン）できるようにする
- [x] 型チェックOK・全テストPASS（239件）・チェックポイント保存

## 報告書の写真を後から編集できるようにする
- [x] 報告書画面に「掲載写真の管理」パネルを追加（プレビューには表示、PDFには出さない）
- [x] 写真の追加（ファイル選択／カメラ）— 報告書種別に応じた区分を初期選択
- [x] 写真の区分変更（差し替え相当：現調/施工前/施工後/設置状況など）
- [x] 写真の削除
- [x] 写真の並び替え（上下移動 orderNo 更新）
- [x] 型チェックOK・全テストPASS（239件）・チェックポイント保存

## 報告書写真管理の強化（次ステップ3点）
- [x] 各写真にコメント（工事項目/メモ）をその場で編集できる入力欄を追加
- [x] コメントを報告書PDF（プレビュー）にも反映
- [x] ドラッグ&ドロップで写真を並び替えできるUI（上下ボタンは維持）
- [x] 1ページあたりの掲載枚数（4枚/6枚）切替オプション
- [x] 型チェックOK・全テストPASS（239件）・チェックポイント保存

## 写真の拡大プレビュー（ライトボックス）
- [x] 共通ライトボックスコンポーネント（Lightbox）を作成（クリックで拡大、Esc/背景クリックで閉じる、複数枚は前後送り）
- [x] CaseDetail の写真グリッドに適用
- [x] CaseReport の管理パネル・PDFプレビュー写真に適用
- [x] 型チェックOK・全テストPASS（239件）・チェックポイント保存

## 不具合: PDFダウンロードで写真が写らない
- [x] 原因をブラウザで検証（credentials:"include"のため5xxリダイレクト先S3へのfetchがFailed to fetch）
- [x] toDataUrl の credentials を外し redirect:follow に修正
- [x] tRPC media.toDataUrl を追加しサーバーで base64 化するフォールバック化
- [x] inlineImages を堅牢化（直fetch→サーバーAPIの2段）
- [x] PDF生成で写真が出ることを検証・型チェック・全テストPASS・チェックポイント保存（本番ビルド成功・全245テストPASS、trpcVanillaエラーは過去キャッシュログで現在は未発生）

- [x] 写真の向き（回転）を変更できる機能
  - [x] photosテーブルに rotation カラム追加（マイグレーション適用）
  - [x] photos.update API で rotation を受付（0/90/180/270 バリデーション）
  - [x] 案件詳細の写真カードに回転ボタン＋表示反映
  - [x] 報告書（写真管理パネル）に回転ボタン＋表示反映
  - [x] ライトボックス拡大表示に回転反映
  - [x] 写真台帳PDF・一括台帳PDF・報告書PDFに回転反映
  - [x] rotation バリデーションの vitest を追加

## 写真回転UIの左右対応 + 報告書PDF様式統一
- [x] 写真カードに左回転ボタンを追加（案件詳細）
- [x] 写真管理パネルに左回転ボタンを追加（報告書）
- [x] 左右の回転方向が直感的に分かるUI（左右アイコン並列）
- [x] 左回転で 0→270→180→90→0 と循環する状態管理
- [x] 報告書PDFの左右余白を狭め本文領域を広く（括弧・数字のズレ解消、余白14mm×12mm）
- [x] 報告書PDFを参考様式（現地調査報告書）に近い体裁へ統一（濃紺帯見出し・整列表）
- [x] 印刷して手書きサインする運用に対応（未署名でも崩れない確認欄＝責任者/先方の記入枠）
- [x] 型チェック・全テストPASS（245件）・チェックポイント保存

## 案件マップ：完了案件の除外（DBは保持）
- [x] マップのピン・一覧から「完了」「クローズ」案件を除外
- [x] 除外件数の表示と、完了案件も表示するトグルの追加
- [x] DBは削除せず保持されることをコメント・UIで明示
- [x] 型チェック・全テストPASS（245件）・チェックポイント保存

## ダッシュボードKPIカードから案件一覧へ遷移
- [x] 案件一覧をURLクエリ(status/urgency)で初期フィルタ可能にする
- [x] 案件一覧にステータス絞り込み（進行中/完了など）を追加
- [x] アクティブフィルタのチップ表示とクリアボタン
- [x] ダッシュボードの4KPIカードをクリック可能にし該当一覧へ遷移
- [x] 型チェック・全テストPASS（250件）・チェックポイント保存

## 報告書PDFのA4縦統一と様式見直し
- [x] 報告書PDFを全ページA4縦固定で出力（report-pageを210×297mmに正確固定、出力595×842pt）
- [x] 1ページ目の情報表・見出し・余白を見本PDFに近い体裁へ再調整（flex縦レイアウトで確認欄を下部固定）
- [x] 写真ページをA4縦内に収まる固定高グリッドへ（object-containで切れない、perPageに応じた行高固定）
- [x] 工事完了報告書と現地調査報告書の両方で同じA4縦基準を適用（両方で比率1.414確認）
- [x] 署名欄・確認欄を手書き運用しやすい寸法へ再調整
- [x] 型チェック・全テストPASS（250件）・チェックポイント保存

## 参考PDF所見の保存
- [x] 見本PDFのレイアウト要点を notes に保存し、改修基準として参照可能にした

## 施工完了報告書のビフォーアフター比較を自動組み込み
- [x] 完了報告書で現調(施工前)写真と施工後写真を比較ペア化するロジックを追加
- [x] ペアリングは工事項目(workItem)優先、無ければ出現順、片側欠落は「該当なし」プレースホルダ
- [x] 完了報告書の写真ページを左=施工前/右=施工後の比較レイアウトに（A4縦固定高）
- [x] 写真管理パネルに現調/施工前の写真区分を追加し、施工前写真の取り込み導線を整理
- [x] 現場調査報告書(survey)は従来の羅列を維持
- [x] ペアリング純粋関数のユニットテスト追加（server/beforeAfter.test.ts）
- [x] 型チェック・全テストPASS（264件）・チェックポイント保存

## 完了報告書の写真管理に施工前/施工後のグループ見出しを追加
- [x] 写真管理パネルで完了報告書時に「BEFORE 施工前（現調）」「AFTER 施工後」のグループ見出し（枚数バッジ付）を表示
- [x] 各グループ内でドラッグ＆ドロップ/上下ボタン並び替えができるようにする
- [x] グループをまたいだ移動（区分Select変更）で区分(photoType)とグループが更新される（実機検証済）
- [x] 空グループは「ここにドラッグすると「施工後」に移します」のドロップ受け皿を表示
- [x] survey（現場調査報告書）は従来の単一リストを維持
- [x] 自動ビフォーアフター比較の残存ロジック(buildBeforeAfterPairs等)を完全撤去し羅列に統一
- [x] 型チェック【PASS】・全テストPASS【250件】・検証データ復旧・チェックポイント保存

## 完了報告書を参考PDF（株式会社小林工房テンプレート）に統一
- [x] 会社・施工者・提出先を固定値で埋め込み（shared/completionReport.ts の COMPANY_INFO）
- [x] AI本文生成（reportDraft.generate）：金額に触れず、断定が必要な原因は空欄、写真キャプション短文を自動生成
- [x] 生成結果は case_report_drafts に保存し再読込でも保持（get/save）
- [x] 完了報告書専用コンポーネント CompletionReport.tsx を新規作成しルート差し替え
- [x] 参考PDF準拠の全13ページ構成（表紙→提出者→物件情報/工事概要→工事範囲/評価表→Before/Process/After写真→採寸/材料/手順→結論/点検/周辺リスク）
- [x] 各セクション・採寸・材料・手順・点検計画・周辺リスクは行追加/編集可、空欄は非表示
- [x] 写真は現調=Before/施工中=Process/施工後=After に区分、グループ見出し＆D&D維持
- [x] 型チェック【PASS】・全テストPASS【7件のreportDraftテスト含む】・実機でAI生成/保存/永続化/レイアウト確認

## 名前・会社名・数字全角化・括弧除去（ユーザー指示）
- [x] 「下川」→「三好 慶」確認（既に三好 慶／株式会社小林工房で設定済み・残存なし）
- [x] 完了報告書PDFの章番号・ページ番号を全角数字に統一（SectionBar/PageFrame）
- [x] 完了報告書PDFの丸括弧を除去（見出し・本文・キャプション既定文）
- [x] 現場調査報告書（CaseReport）PDFの数字全角化・丸括弧除去
- [x] AIプロンプト（routers.ts）も括弧不使用で生成するよう調整
- [x] reportTextユーティリティとvitest追加（11件）
- [x] 型チェック・LSPエラーなし、全テスト268件PASS確認

## 他のPDF出力画面の表記統一（ユーザー指示）
- [x] 見積書PDF（documentPdf.ts buildQuoteHTML）の数字全角化・丸括弧除去（金額・税率・見積番号・工事種別区切り）
- [x] 完了報告書PDF（documentPdf.ts buildCompletionHTML）の数字全角化・丸括弧除去
- [x] 写真台帳（PhotoLedger.tsx）表紙・ページ番号・キャプションの全角化・括弧除去
- [x] 写真台帳一括（PhotoLedgerBatch.tsx）表紙・ページ番号・キャプション・一覧UIの全角化・括弧除去
- [x] 保存ファイル名の数字も全角に統一
- [x] 型チェック・全テスト268件PASS確認

## 全角化の除外辞書機能（ユーザー指示）
- [x] reportTextにメールアドレス・URL・型番風トークンの自動保護ロジックを追加
- [x] ユーザー登録の除外語リストを受け取り、該当部分を半角のまま保持する仕組みを実装
- [x] 除外辞書のDBテーブル（fullwidth_exclusions）を追加しマイグレーション適用
- [x] tRPC（一覧・追加・削除）を追加
- [x] 除外辞書の管理UIページを追加しナビに登録
- [x] 各PDF出力（documentPdf/PhotoLedger/PhotoLedgerBatch/CompletionReport/CaseReport）で除外辞書を読み込んで適用
- [x] reportText用vitestを更新（保護ケース追加、全19件PASS）
- [x] 型チェック・全テスト276件PASS確認
- [x] ブラウザで登録・一覧・削除・プレビュー動作確認

## 画面表示の丸括弧除去（システム全体で統一）（ユーザー指示）
- [x] 画面表示のユーザー可視テキストの丸括弧を精査（コメント・正規表現・IME判定など内部コードは除外）
- [x] 予実サマリー「予算・見積×75%」の括弧除去（Home/BudgetActual）
- [x] ダッシュボード・BudgetActual・MonthlyReport・Reports等の表示ラベルの括弧除去
- [x] 各一覧・取込画面（CasesList/CaseDetail/CsvImport/Partners/CasePdfImport/PartnerImport/PartnerView/StoresList/Workload/EstimateImport/ExpenseImport/CasesMap/ExpenseByUser/ScheduleBoard等）の表示テキストの括弧除去
- [x] 型チェック・全テスト276件PASS確認
- [x] ナビゲーション・サイドバー表示を確認

## 全PDF出力をA4縦・余白狭めに統一（ユーザー指示）
- [x] CompletionReport: padding 14mm→08mm 10mm
- [x] CaseReport: padding 14mm 12mm→08mm 10mm、写真グリッド高さ248mm→265mm
- [x] documentPdf（見積書・完了報告書HTML→PDF）: padding 48px→24px
- [x] PhotoLedger / PhotoLedgerBatch: 印刷時padding 20mm 18mm→08mm 10mm、画面表示p-12/p-10→p-6
- [x] 型チェック・全276テストPASS確認

## PDF内フォントサイズ・行間・パディング最適化（ユーザー指示）
- [x] documentPdf: body 13px→14px, th/td py-1→2, 見出し 16px→18px, 行間 leading-[1.7]
- [x] CompletionReport: SectionBar 13→14px, Body 11→11.5px, InfoRow 10→11px, ヘッダー 9→10px, フッター 8→9px, タイトル 30→32px
- [x] CaseReport: SectionBand 13→14px, テーブル 12→12.5px, th/td py-1.5→2, 本文 leading-[1.7], タイトル 26→28px, 写真キャプション 11→11.5px
- [x] PhotoLedger/Batch: 写真情報 text-xs→13px, ラベル 9→9.5px, LedgerRow dt 10→10.5px / dd sm→14px, タイトル 3xl→32px
- [x] 型チェック・全276テストPASS確認

## PDF改ページ位置の最適化（ユーザー指示）
- [x] CompletionReport: 後半セクション（採寸〜署名）を動的ページビン詰め分割（tailSections配列＋PAGE_CONTENT_HEIGHT_MM=260mmで分割）
- [x] CaseReport: 1ページ目を本文長さで動的2ページ分割（800文字超または15行超で分割）
- [x] documentPdf（見積書・完了報告書HTML→PDF）: htmlToPDF関数を複数ページ分割対応に改修（キャンバス高さがA4超の場合に自動分割）
- [x] PhotoLedger/Batch: 固定高グリッド＋perPage連動で既にページ境界での切れなし（対応済み）
- [x] 型チェック・全276テストPASS確認

## 写真区分に「施工中」追加（ユーザー指示）
- [x] 写真のphase enum に「process」を追加（DB schema）
- [x] 写真区分セレクトボックスに「施工中」選択肢を追加（フロントエンド）
- [x] CompletionReport/PhotoLedgerで「施工中」写真を正しく表示
- [x] CaseReport写真区分でも「施工中」を選択可能に

## 現調報告書に「所感」欄追加（ユーザー指示）
- [x] cases テーブルに surveyImpression（所感テキスト）と surveyImpressionAuthor（記入者）カラム追加
- [x] 現調報告書（CaseReport）UIに所感の自由記入テキストエリア追加
- [x] 所感欄にAI文章生成ボタンを追加
- [x] 記入者を自由入力できるテキストフィールドを追加
- [x] 所感をPDF出力に反映（「所感」セクションバンド＋本文＋記入者名表示）

## 完了報告書 グループ内写真DnD並び替え（ユーザー指示）
- [x] BEFORE/施工中/AFTERの各グループ内でドラッグ＆ドロップによる写真並び替えを実装
- [x] ドラッグ中のビジュアルフィードバック（ドラッグ対象の半透明化+縮小、ドロップ先のハイライト+拡大、挿入位置インジケーター）
- [x] ドロップ後にorderNoを更新してサーバーに永続化
- [x] 型チェック・全276テストPASS確認

## タッチ操作DnD対応（ユーザー指示）
- [x] スマホ・タブレットでロングプレス→ドラッグで写真並び替え可能にする
- [x] タッチ中のビジュアルフィードバック（振動・ハイライト）
- [x] 既存のデスクトップDnDと共存させる

## 所感AI生成プロンプトカスタマイズ（ユーザー指示）
- [x] app_settingsテーブルにAI生成設定（トーン・文章量）を保存
- [x] 設定画面にAI生成のトーン選択（丁寧/標準/簡潔）と文章量（短め/標準/長め）を追加
- [x] 所感AI生成時に設定を反映したプロンプトを使用

## 記入者プリセット登録（ユーザー指示）
- [x] app_settingsテーブルに記入者プリセットリストを保存
- [x] 設定画面で記入者名のマスタ登録（追加/削除）UI
- [x] 所感欄の記入者入力をドロップダウン（プリセット選択）＋自由入力の併用に変更

## 施工中写真タイムスタンプ（ユーザー指示）
- [x] photosテーブルにtakenAtカラム追加（撮影日時）
- [x] 施工中写真アップロード時にtakenAtを自動記録（アップロード時刻）
- [x] 案件詳細の写真カードに撮影日時を表示

## 施工中写真タイムライン表示（ユーザー指示）
- [x] 案件詳細の写真タブに「タイムライン」ビュー切替を追加
- [x] 施工中写真をtakenAt順に縦型タイムラインで表示（日時・写真・メモ）
- [x] タイムラインのビジュアルデザイン（縦線+ノード+カード）

## 写真一括区分変更（ユーザー指示）
- [x] 写真カードに選択チェックボックスを追加
- [x] 「全選択」「選択解除」ボタン
- [x] 選択した写真の区分を一括変更するアクションバー（BEFORE/施工中/AFTER選択）
- [x] サーバーに一括更新APIを追加（photos.bulkUpdateType）

## 所感テンプレート登録・挿入（ユーザー指示）
- [x] app_settingsに所感テンプレートリストを保存
- [x] 設定画面にテンプレート登録UI（追加・削除）
- [x] 所感入力欄にテンプレートボタンを追加（ワンクリック挿入）

## タイムライン日付グルーピング（ユーザー指示）
- [x] 施工中写真をtakenAtの日付でグループ化するロジックを追加
- [x] 同日の写真をまとめて「YYYY年MM月DD日（曜日）」の日付ヘッダーでグループ化
- [x] 各日付グループ内に複数の写真カードをグリッド表示
- [x] 日付グループ間に縦線を引き、日付ノード（日付入り円）→写真カード群の構造
- [x] takenAtがnullの写真は「日時不明」グループとして末尾に表示
- [x] グループ間の経過日数を表示

## 案件詳細スケジュール（工程管理）タブ追加（ユーザー指示）
- [x] case_schedulesテーブル追加（caseId, title, startDate, endDate, status, color, memo, orderNo）
- [x] DBマイグレーション適用
- [x] tRPCルーター追加（schedules.listByCase / create / update / delete）
- [x] 案件詳細にスケジュールタブを追加
- [x] 工程をガントチャート風に横棒で表示（日付軸）
- [x] 工程の追加・編集・削除UI
- [x] 工程のステータス管理（予定/進行中/完了）
- [x] 型チェック・テストPASS

## 工程スケジュール進捗率表示（ユーザー指示）
- [x] case_schedulesテーブルにprogressカラム（int, 0-100）を追加
- [x] tRPCルーターのcreate/updateにprogress対応追加
- [x] ScheduleTabフォームに進捗率スライダー追加
- [x] ガントチャートのバー内に進捗率を色分けで視覚表示
- [x] 工程一覧リストにも進捗率を表示
- [x] 型チェック・テストPASS

## ガントチャートドラッグ&ドロップ（ユーザー指示）
- [x] ガントバーの左右ドラッグで全体移動（開始日・終了日を同時にシフト）
- [x] バー左端ドラッグで開始日変更
- [x] バー右端ドラッグで終了日変更
- [x] ドラッグ中のビジュアルフィードバック（プレビュー表示）
- [x] ドロップ時にupdateMutで日付をサーバーに保存
- [x] 型チェック・テストPASS

## PDF出力バグ修正（ユーザー報告） ✅完了
- [x] 文字化け修正: document.fonts.ready待ちを全PDF生成箇所に追加
- [x] 文字切れ修正: sr-onlyコンテナをposition:fixed+opacity:0に変更
- [x] 写真非表示修正: inlineImages共通ヘルパーに統一（credentials:omit+サーバーフォールバック）
- [x] html2canvasオプション最適化（windowWidth, allowTaint:false）
- [x] 写真台帳・現調報告書・完了報告書・工事完了報告書・見積書すべてに適用
- [x] 型チェック・テストPASS（276件）

## PDFプレビュー機能追加（ユーザー指示） ✅完了
- [x] 共通PDFプレビューモーダルコンポーネントを作成
- [x] 写真台帳（PhotoLedger）にプレビューボタン追加
- [x] 現調報告書（CaseReport）にプレビューボタン追加
- [x] 工事完了報告書（CompletionReport）にプレビューボタン追加
- [x] 写真台帳一括（PhotoLedgerBatch）にプレビューボタン追加
- [x] プレビューモーダルからPDFダウンロードも可能に
- [x] 型チェック・テストPASS（276件）

## PDFプレビューに印刷ボタン追加（ユーザー指示） ✅完了
- [x] PdfPreviewModalに印刷ボタンを追加
- [x] 新しいウィンドウでA4レイアウトの印刷プレビューを開き、ブラウザ印刷ダイアログを呼び出す
- [x] 全ページを印刷対応（page-break-afterで自動改ページ）
- [x] 型チェック・テストPASS（276件）

## PDFプレビューのズーム機能強化（ユーザー指示） ✅完了
- [x] ズーム範囲を25%〜400%に拡大（従来50%〜200%）
- [x] ズームプリセットドロップダウン追加（50/75/100/125/150/200/300%）
- [x] Ctrl+マウスホイールでスムーズズーム対応
- [x] Ctrl++/-/0キーボードショートカット対応
- [x] ズーム時にドラッグでパン（表示位置移動）可能
- [x] 「幅に合わせる」ボタン追加（Maximize2アイコン）
- [x] ズーム時にヒントバー表示（操作方法ガイド）
- [x] プレビュー生成品質をscale:2に向上（文字の細部確認用）
- [x] 型チェック・テストPASS（276件）

## 現調報告書の所感欄を最後に移動（ユーザー指示） ✅完了
- [x] 所感欄を確認欄の後（最後）に移動し、途切れないようにする
- [x] 型チェック・テストPASS（276件）

## テストデータ削除・タブ表示修正（ユーザー指示） ✅完了
- [x] テスト案件29件を削除（関連写真・見積書・スケジュール・経費も削除）
- [x] テスト協力会社30件を削除
- [x] 案件詳細タブの文字かぶりを修正（grid-cols-7 → flex flex-wrap 2行折り返し）
- [x] 型チェック・テストPASS（276件）

## タブ横スクロール化・Googleカレンダー連動調査（ユーザー指示）
- [x] 案件詳細タブを横スクロール可能なデザインに変更（スマホ対応）
- [x] Googleカレンダー連動の実現可能性を調査・提案

## Googleカレンダー連動・ICS方式・モバイル最適化（ユーザー指示）
- [x] ICSフィードエンドポイント実装（/api/calendar/feed/:token.ics）
- [x] 案件別・全件のICSフィード生成
- [x] カレンダー購読URL表示・Googleカレンダー追加ボタンUI
- [x] ガントチャートのモバイル最適化（横スクロール・タッチ操作改善）
- [x] タブ内コンテンツ全体のモバイルレイアウト調整

## AI工程表自動生成（ユーザー指示）
- [x] サーバー側：案件情報+チェックリストからAI工程提案するtRPCプロシージャ実装
- [x] LLMに渡すプロンプト設計（現場調査報告書+依頼案件情報→工程リスト）
- [x] フロントエンド：工程タブに「AI提案」ボタン追加
- [x] 提案結果のプレビュー・一括登録UI

## AI工程提案プレビュー編集・D&D・エクスポート・スキル作成（ユーザー指示）
- [x] AI工程表生成プロセスを再利用可能なスキルとして作成
- [x] AI提案プレビュー画面でタスク内容・日程を直接編集可能に
- [x] ガントチャートのドラッグ＆ドロップ（スマホ対応）で日程変更・期間調整
- [x] 工程表のPDF/画像エクスポート機能

## 工程テンプレート・エクスポートヘッダー・ガントステータス・スキル作成（ユーザー指示）
- [x] 工程テンプレートのDBスキーマ追加（schedule_templates テーブル）
- [x] 工程テンプレート保存・一覧取得・適用のtRPCプロシージャ
- [x] 工程テンプレートのフロントエンドUI（保存ボタン・テンプレート選択パネル）
- [x] エクスポートPDF/画像に案件名・住所・施工期間ヘッダーを自動挿入
- [x] ガントチャートの各バーにステータスアイコン・進捗率表示を追加
- [x] プロセスを再利用可能なスキルとして作成

## ステータスクリック切替・テストデータ削除・原価手入力（ユーザー指示）
- [x] テスト案件・テスト協力会社データを削除
- [x] ガントチャートのステータスアイコンクリックで予定→進行中→完了を直接切り替え
- [x] 案件に原価を手入力できるフィールドを追加（経費タブに「原価入力」ボタン＋フォーム、人件費・現調費カテゴリ追加）

## 収支欄に管理費・現場経費入力＋案件一覧表示切替ボタン（ユーザー指示）
- [x] 収支欄に管理費・現場経費を手入力できる機能を追加
- [x] 案件一覧の表示を1発で変更できるボタンを作成（カード/コンパクト/テーブルの3モード）

## 案件一覧でステータスを直接変更できるUI（ユーザー指示）
- [x] 案件一覧ページ（カード/コンパクト/テーブル各モード）にステータス変更ドロップダウンを追加
- [x] ログインユーザー（自社スタッフ）のみステータス変更可能（protectedProcedure）
- [x] 協力会社公開ページ（/partner-view/[token]）からはステータス変更不可
- [x] テストデータ削除

## 見積書OCR読取→Excel出力機能（ユーザー指示）
- [x] 紙の見積書（写真/PDF）をアップロードしてAIで明細行レベルのデータを抽出
- [x] 抽出結果をプレビュー表示（項目名・数量・単価・金額・備考など）
- [x] 抽出データをExcel（.xlsx）ファイルとしてダウンロード出力
- [x] 既存の見積書取込ページ（/estimates/import）に統合またはサイドバーに新メニュー追加
- [x] テストデータ削除

## OCR読取結果を既存案件に紐付けて保存→予実反映（ユーザー指示）
- [x] EstimateOcrExcel画面に案件選択ドロップダウンを追加
- [x] 「案件に保存」ボタンを追加し、extractAndCreate相当の処理でDB登録
- [x] 保存時にestimatedCost/materialAmount/laborAmountを案件に自動反映（pickLatestEstimate）
- [x] 保存成功後のフィードバック表示

## 金額閲覧を自社スタッフのみに制限（ユーザー指示）
- [x] サーバー側：partnerViewルーターから金額データ（見積金額・予算・実績等）を除外
- [x] フロントエンド：PartnerView画面から金額表示を除去

## 雨漏り調査チェックリスト機能（ユーザー指示）
- [x] DBスキーマ：rain_leak_inspectionsテーブル（案件紐付け、表紙情報、総括所見）
- [x] DBスキーマ：rain_leak_check_itemsテーブル（各チェック項目の記録：有無/緊急度/メモ/写真番号）
- [x] DBスキーマ：rain_leak_route_estimations→ inspectionのJSONフィールドで実装
- [x] サーバー側：チェックリスト作成・取得・更新のtRPCプロシージャ
- [x] フロントエンド：雨漏り調査チェックリスト入力画面（室内/天井裏/外部の各セクション）
- [x] フロントエンド：浸入経路推定セクション→ inspectionのJSONフィールドで保存
- [x] フロントエンド：総括所見セクション
- [x] フロントエンド：サイドバーからアクセス
- [x] サイドバーにメニュー追加

## 案件詳細チェックリスト一括チェック機能（ユーザー指示）
- [x] フェーズ単位（受付/現調/施工/完了）で一括チェックボタンを追加
- [x] 全項目チェック済み時は「解除」ボタンを表示
- [x] サーバー側：bulkToggleプロシージャを追加（ステータス自動遷移対応）

## 一括チェック確認ダイアログ（ユーザー指示）
- [x] 一括チェック・解除ボタン押下時に確認ダイアログを表示してから実行

## 案件ドキュメント管理機能（図面・仕様書格納）（ユーザー指示）
- [x] DBスキーマ：documentsテーブル（案件紐付け、ファイル名、カテゴリ、S3キー等）
- [x] サーバー側：ドキュメントアップロード・一覧取得・削除のtRPCプロシージャ
- [x] フロントエンド：案件詳細に「図面・資料」タブを追加
- [x] カテゴリ分け（図面/仕様書/その他）でフィルタ可能
- [x] ファイルプレビュー・ダウンロード対応

## ダッシュボードに資料DB庫セクション（ユーザー指示）
- [x] サーバー側：全ドキュメント一覧取得API（案件名付き、検索・カテゴリフィルタ対応）
- [x] フロントエンド：ダッシュボードまたはサイドバーに「資料DB庫」ページを追加
- [x] 案件横断でドキュメントを検索・フィルタ・プレビュー・ダウンロード可能

## 南高江店 報告書PDF出力が遅い問題（ユーザー指示）
- [x] 写真枚数が多い場合のPDF生成を最適化（html2canvasのscale縮小、逐次処理+進捗表示）
- [x] PDF生成中の進捗バー表示を追加（「ページ X/Y 処理中...」）

## 横断工程スケジュール（ユーザー指示）
- [x] サーバー側：案件の日程データ（依頼日・施工日・ステータス・担当者）を横断取得するAPI
- [x] フロントエンド：ガントチャート形式の横断工程表ページを実装
- [x] フィルタ機能（ステータス・担当者・県・ブランド）
- [x] 月/週表示切替
- [x] ステータス色分け・進捗バー表示
- [x] サイドバーにメニュー追加

## 横断工程表ドラッグ＆ドロップ日程変更（ユーザー指示）
- [x] 工程バーのドラッグ＆ドロップで開始日・終了日を変更可能にする
- [x] ドラッグ中のビジュアルフィードバック（バー移動プレビュー）
- [x] ドロップ後にschedules.updateミューテーションで永続化

## 工程表PDF/画像エクスポート（ユーザー指示）
- [x] 横断工程表のPDFエクスポート機能を追加
- [x] ヘッダーに案件情報（施工期間・業者名）を自動印字
- [x] 画像（PNG）エクスポートも対応

## Googleカレンダー同期（ユーザー指示）
- [x] 横断工程表UIにGoogleカレンダー購読URLを表示するセクションを追加
- [x] 既存のICSフィード機能を横断工程表UIから利用可能にする
- [x] トークン生成・コピー機能をUI上に配置

## 資料DB庫直接アップロード＋鍵機能（ユーザー指示）
- [x] 資料DB庫ページに直接アップロードボタンを追加（案件選択付き）
- [x] documentsテーブルにisLocked(boolean)カラムを追加
- [x] ロック/アンロック切替UIを追加（自社スタッフのみ操作可能）
- [x] ロックされたドキュメントは協力会社から閲覧不可にする

## 横断工程表バー端リサイズ（ユーザー指示）
- [x] 工程バーの左右端にリサイズハンドルを追加
- [x] 左端ドラッグで開始日変更、右端ドラッグで終了日変更
- [x] リサイズ中のビジュアルフィードバック（幅変化プレビュー）
- [x] ドロップ後にschedules.updateで永続化

## ロック済みドキュメントのパートナー非表示（ユーザー指示）
- [x] パートナーポータルのドキュメント取得APIでisLocked=1を除外
- [x] パートナー向け画面でロック済みドキュメントが表示されないことを確認

## PDFヘッダーに自社情報+住所追加（ユーザー指示）
- [x] PDFヘッダーに自社情報（三好 慶 09092401656）を印字
- [x] 案件ごとの住所情報をヘッダーに追加
- [x] レイアウト調整（情報が見やすく配置されるように）

## リサイズ中リアルタイム日付ツールチップ（ユーザー指示）
- [x] リサイズ中に変更後の開始日/終了日をツールチップでリアルタイム表示
- [x] ドラッグ中のバー付近にフローティングラベルを表示

## PDFヘッダーにロゴ画像追加（ユーザー指示）
- [x] 自社ロゴ画像をPDFヘッダー左上に配置
- [x] ロゴ+自社情報+案件住所のレイアウト調整

## パートナーポータル ドキュメント一覧UI（ユーザー指示）
- [x] パートナーポータル画面にドキュメント一覧セクションを追加
- [x] ファイル名・カテゴリ・日付を表示
- [x] ダウンロードボタンでファイルをダウンロード可能にする

## 横断工程表 Undo（元に戻す）ボタン（ユーザー指示）
- [x] ドラッグ/リサイズ操作前の状態を記録するundo履歴スタックを実装
- [x] ツールバーにUndoボタンを追加（操作履歴がある時のみ有効化）
- [x] Undoクリックで直前の変更をサーバーに反映して元に戻す

## 横断工程表ズームイン/ズームアウト（ユーザー指示）
- [x] 日/週/月単位の表示粒度切替機能を追加
- [x] ズームレベルに応じてヘッダーラベルと列幅を調整

## Todayラインハイライト強化（ユーザー指示）
- [x] 本日の縦線をより目立つ色・太さ・ラベル付きに改善

## Ctrl+Z/Y ショートカット＋Redoボタン（ユーザー指示）
- [x] Ctrl+ZでUndo、Ctrl+YでRedo実行
- [x] Redo履歴スタックを追加
- [x] ツールバーにRedoボタンを配置

## 資料DB庫 共通資料対応（ユーザー指示）
- [x] documentsテーブルのcaseIdをNULL許容に変更（共通資料はcaseId=NULL）
- [x] documentsテーブルにtagsカラム（JSON配列）を追加してカテゴリ/タグ分類
- [x] サーバーAPI: 共通資料の一覧取得・アップロード・タグ更新
- [x] 資料DB庫UIに「共通資料」タブを追加（案件紐づきと切替）
- [x] 共通資料アップロード時にカテゴリ選択（担当者一覧/仕様書/施工対象一覧/その他）
- [x] 案件詳細ページに「関連共通資料」セクションを追加
- [x] 共通資料にタグを付けて案件詳細から関連タグで絞り込み表示

## プロジェクトフォルダ機能（ユーザー指示）
- [x] project_foldersテーブル追加（id, name, description, createdAt, updatedAt）
- [x] project_folder_casesテーブル追加（folderId, caseId）- 案件グループ紐づけ
- [x] project_folder_documentsテーブル追加（folderId, documentId）- 共通資料紐づけ
- [x] サーバーAPI: フォルダCRUD・案件/資料の紐づけ管理
- [x] 資料DB庫UIにプロジェクトフォルダ一覧・作成・編集機能を追加
- [x] 案件詳細ページで所属プロジェクトフォルダの共通資料のみ表示

## バージョン管理機能（ユーザー指示）
- [x] document_versionsテーブル追加（id, documentId, version, fileKey, fileUrl, fileSize, uploadedBy, createdAt）
- [x] 同名ファイル更新時に旧版をversionsに保存してから新版で上書き
- [x] バージョン履歴表示UI（各ドキュメントの履歴一覧・旧版ダウンロード）

## 全文検索機能（ユーザー指示）
- [x] サーバーAPI: ファイル名・メモ・タグを横断検索するプロシージャ
- [x] 資料DB庫UIに検索バーを追加（リアルタイム絞り込み）
- [x] 検索結果にハイライト表示

## 横断工程表 2パターン表示（ユーザー指示）
- [x] 「業者ベース」（現在）と「案件ベース」の2ビューをタブで切替可能にする
- [x] 案件ベースビュー：案件を行にして、担当者（社内スタッフ）と工程バーを表示
- [x] 案件ベースビューでもドラッグ/リサイズ/Undo/Redo/ズーム/PDF出力を共通で利用可能にする

## 案件ベースビュー フィルター機能（ユーザー指示）
- [x] 担当者フィルタ（assigneeFilter）のstate追加とfilteredCaseRowsへの絞り込みロジック追加
- [x] ブランドフィルタ（brandFilter）のstate追加とfilteredCaseRowsへの絞り込みロジック追加
- [x] ツールバーに担当者セレクト・ブランドセレクトUI追加（viewMode === "case"の時のみ表示）

## 効果測定ダッシュボード（ユーザー指示）
- [x] サーバーAPI: 効果測定用の集計プロシージャ（reports.effectiveness）を追加
- [x] 案件処理速度: 受付→完了の平均日数推移（月別）
- [x] コスト最適化: 予実差異の改善率・見積精度向上
- [x] 担当者稼働率: 担当者別ワークロード可視化・偏り解消率
- [x] デジタル化進捗: PDF取込数・写真台帳生成数・紙→デジタル移行件数
- [x] 協力会社パフォーマンス: 発注先多様化・単価比較・品質スコア
- [x] ダッシュボードUI: グラフ・KPIカード・トレンドチャートで可視化
- [x] サイドバーに「効果測定」メニューを追加
- [x] ROI試算セクション: 導入前後の比較・コスト削減額の自動算出

## 効果測定ダッシュボード プレナスKPI基準に再構築（ユーザー指示）
- [x] サーバーAPI: プレナスKPI基準の集計ロジックに変更
  - KPI1: 至急案件の当日/翌日一次対応率
  - KPI2: 依頼日から7日以内の見積書提出率
  - KPI3: 承認後10日以内の施工完了率
  - KPI4: 施工完了から5日以内の完了報告書提出率
  - KPI5: 現場再訪ゼロ率（一発完了率）
- [x] フロントエンド: ダッシュボードUIをKPI達成率中心に再構築
- [x] 金額表示は含めない（利益・売上・コスト等）

## 効果測定ダッシュボード PDFエクスポート（ユーザー指示）
- [x] PDFエクスポートボタンをダッシュボードヘッダーに追加
- [x] html2canvas + jsPDF でダッシュボード全体をA4 PDF化
- [x] 報告書ヘッダー（タイトル・対象期間・出力日・提出先）を自動付与
- [x] 金額表示なし（既存KPI基準を維持）
- [x] 印刷用レイアウト調整（余白・フォントサイズ・改ページ）

## KPIアラート機能（ユーザー指示）
- [x] サーバーAPI: KPI期限が迫っている/超過している案件を取得するプロシージャを追加
- [x] ダッシュボード（Home）にKPIアラートセクションを追加（期限超過・期限間近の案件リスト）
- [x] 各アラートから案件詳細へのリンク
- [x] 緊急度に応じた色分け（超過=赤、残り2日以内=黄）

## 現場再訪なし達成率の可視化（ユーザー指示）
- [x] casesテーブルにrevisitCount（再訪回数）カラムを追加
- [x] サーバーAPI: 再訪記録の更新プロシージャ（cases.markRevisit）
- [x] 案件詳細UIに再訪回数の表示・記録ボタンを追加
- [x] ダッシュボード（Home）に「再訪ゼロ率」KPIカードを追加
- [x] 効果測定ダッシュボードのKPI5と連動（route_assignments + revisitCount）

## 再訪理由記録機能（ユーザー指示）
- [x] revisit_logsテーブルを追加（caseId, reason, note, createdAt, createdBy）
- [x] サーバーAPI: cases.addRevisit（理由付き再訪記録）/ cases.listRevisitLogs
- [x] 案件詳細の再訪カードに理由選択ダイアログ（部材不足・追加依頼・手直し・その他）
- [x] 再訪履歴のタイムライン表示
- [x] revisitCount自動インクリメント（addRevisit時）

## ロール分離・協力業者アクセス制御（ユーザー指示）
- [x] userテーブルのroleを拡張（owner / admin / partner）
- [x] 自社メンバー判定（三好慶=owner、中川悠弥・野口直人・新藤雅樹=admin）→ 野口を協力業者位置付けに変更
- [x] casesテーブルにamountApproved（金額公開承認）フラグを追加
- [x] サーバーAPI: partnerロールは自分が担当する案件のみ取得可能に制限
- [x] サーバーAPI: partnerロールには金額情報をamountApproved=trueの場合のみ返す
- [x] フロントエンド: partnerロールで金額関連UIを非表示
- [x] フロントエンド: 金額承認カード（owner/adminが「協力業者に公開する」ボタンで制御）
- [x] 協力業者専用ポータル（partnerロールログイン時は担当案件のみ表示、メニュー制限）
- [x] サイドバーをロール別に表示制御（効果測定等はadmin以上のみ、協力業者には不要なメニュー非表示）
- [x] 協力会社編集ダイアログに「ログインユーザー紐付け」フィールド追加

## 野口を協力業者位置付けに変更（ユーザー指示）
- [x] 野口直人のroleをpartnerに変更（DB更新）

## 協力業者は案件全件閲覧可能に変更（ユーザー指示）
- [x] partnerロールの案件フィルタリングを解除（全案件閲覧可能に）
- [x] filterCasesForPartner関数の呼び出しを削除（list/listForMap/listMinimal/get）
- [x] 金額非表示制御はそのまま維持（amountApproved=trueの案件のみ金額表示）

## 協力業者が担当案件のステータスを変更可能に（ユーザー指示）
- [x] cases.updateプロシージャでpartnerロールのステータス変更を許可（status/progressStageのみ、他フィールドはFORBIDDEN）
- [x] partnerが変更可能なステータス: 全ステータス（受付/現調中/見積中/施工待ち/施工中/完了/クローズ）
- [x] フロントエンド: 案件詳細InfoTabにpartner専用ステータス変更Selectを追加（編集ボタンは非表示）
- [x] 案件一覧のステータスSelectはpartnerでもそのまま使用可能

## ステータス変更履歴タイムライン＋完了時写真・コメント（ユーザー指示）
- [x] DBスキーマ: statusLogsテーブル作成（caseId, userId, userName, fromStatus, toStatus, comment, photoUrls, createdAt）
- [x] マイグレーションSQL実行
- [x] サーバー: statusLogs.listByCase / statusLogs.create プロシージャ
- [x] サーバー: cases.updateのステータス変更時にstatusLogを自動記録
- [x] サーバー: 完了報告用プロシージャ（写真アップロード＋コメント＋ステータス変更を一括処理）
- [x] フロントエンド: 案件詳細にステータス変更タイムラインUIを追加（「履歴」タブ）
- [x] フロントエンド: 完了ステータス変更時に写真・コメント入力ダイアログを表示
- [x] テスト実行・動作確認（286テスト全パス）

## バグ修正: partnerに報告書ボタンが表示されない（ユーザー報告）
- [x] 現場調査報告書・施工完了報告書ボタンをpartnerにも表示するよう修正（見積書のみ非表示のまま）

## partner制限の修正: プレナス提出見積額のみ非表示に（ユーザー指示）
- [x] CaseDetail: partnerのタブ非表示を全て解除（見積書・収支・経費タブも表示）
- [x] CaseDetail: partnerの金額マスクを解除し、plenusQuoteAmountのみ非表示に
- [x] CasesList: partnerの金額マスクを解除し、plenusQuoteAmountのみ非表示に
- [x] サーバー: partnerの金額マスクロジックをplenusQuoteAmountのみに変更
- [x] amountApprovedの金額承認カードUIを削除（不要になった）
- [x] 経費取込メニューをpartnerにも表示
- [x] 店舗履歴タブをpartnerにも表示
- [x] 収支タブのレイアウト調整（partner向けに不要な余白解消・ラベル最適化）

## partnerが緊急度タグとステータスを変更可能に（ユーザー指示）
- [x] サーバー: cases.updateのpartner許可フィールドにurgencyを追加
- [x] フロントエンド: PartnerStatusChangerに緊急度変更Selectを追加
- [x] CasesList.tsxのステータス変更はpartnerでもそのまま動作可能（サーバー側で許可済み）

## 協力業者用の備考・作業メモ欄を追加（ユーザー指示）
- [x] DBスキーマ: casesテーブルにpartnerNotesカラム（text）を追加
- [x] サーバー: cases.updateのpartner許可フィールドにpartnerNotesを追加
- [x] フロントエンド: 案件詳細InfoTabにPartnerNotesCardコンポーネントを追加
- [x] owner/adminも閲覧可能（編集はpartnerのみ）で情報共有を実現

## 作業メモに最終更新日時・更新者名を表示（ユーザー指示）
- [x] DBスキーマ: casesテーブルにpartnerNotesUpdatedAt, partnerNotesUpdatedByカラムを追加
- [x] サーバー: partnerNotes更新時に自動でupdatedAt/updatedByを記録
- [x] フロントエンド: PartnerNotesCardに最終更新日時と更新者名を表示

## 横断工程表の視認性改善（ユーザー指示）
- [x] バーの高さを拡大（18px→24px）し、テキストを読みやすく
- [x] 行の縞模様（ストライプ）追加で行の区別を明確化
- [x] 日付ヘッダーのフォントサイズ・コントラスト改善
- [x] バーのカラーをより鮮やかに（opacity増加）、ボーダー追加
- [x] 左カラム（業者名/案件名）の幅を拡大し、情報量を増やす
- [x] 進捗ステータスバッジをバー内に表示（予定/進行中/完了）
- [x] 行間のスペーシング改善
- [x] 凡例をより分かりやすく改善

## AI所感が生成されない問題の修正（ユーザー報告バグ）
- [x] LLM API使用量超過エラー（412 usage exhausted）のハンドリング改善
- [x] generateImpressionのエラーメッセージをユーザーに分かりやすく表示
- [x] reportDraft.generateのエラーメッセージも同様に改善

## AI生成失敗時の一時保存＆再試行機能（ユーザー指示）
- [x] DBスキーマ: pending_ai_tasksテーブル追加（taskType, caseId, params, status, errorMsg, createdAt）
- [x] サーバー: 失敗時に自動でpending_ai_tasksに保存するロジック追加
- [x] サーバー: pending_ai_tasksのCRUD + 再試行プロシージャ追加
- [x] フロントエンド: 所感生成失敗時に「一時保存しました」トースト表示
- [x] フロントエンド: 報告書生成失敗時も同様に一時保存
- [x] フロントエンド: 保留中タスク一覧表示＆再試行ボタンUI

## 案件ステータス不整合の修正（ユーザー報告バグ）
- [x] progressStageが未対応のままstatusが進んでいる4件のDB修正（statusToStageで正しいstageに修正）
- [x] cases.update APIでstatusのみ変更時にprogressStageの連動が漏れるケースの防止強化
- [x] テストデータ（テスト店舗・テスト案件・テスト協力業者）の削除

## progressStageタブの手動変更機能（ユーザー指示）
- [x] 案件一覧/詳細画面からprogressStage（未対応/現調済/見積提出済/承認済）を手動で変更できるUIを追加
- [x] DBの不整合（対応済みなのに未対応になっている案件）を再修正

## 野口さん（partner）が所感を保存できない問題の修正（ユーザー報告バグ）
- [x] partnerの許可フィールドにsurveyImpression, surveyImpressionAuthorを追加

## 協力業者の現調報告書写真アップロード機能改善（ユーザー指示）
- [x] partner権限で写真アップロードAPIが利用可能であることを確認（既に対応済み）
- [x] 複数枚同時アップロード時の進捗バー表示を追加
- [x] 個別ファイル失敗時もスキップして残りを継続する耐障害性を追加
- [x] ボタンテキストを「ファイルから追加（複数可）」に変更して複数選択可能であることを明示

## 報告書画面にサムネイルグリッド閲覧モードを追加（ユーザー指示）
- [x] グリッド表示/カード表示のトグルボタンを追加
- [x] グリッド表示モード：シンプルなサムネイルグリッド（3〜4列）でクリックで拡大→スライド閲覧
- [x] グリッド表示時は写真番号・区分バッジのみオーバーレイ表示

## 野口さん（partner）の権限を社員（user）と同等にする（ユーザー指示）
- [x] 野口さんのroleをpartnerからuserに変更（DB更新）

## 経費データの入力者・入力日時追跡機能（ユーザー指示）
- [x] DBスキーマ: expensesテーブルにcreatedByName（入力者名）カラムを追加
- [x] サーバー: 経費登録時にuploadedBy（ユーザーID）とcreatedByName（ユーザー名）を自動記録
- [x] サーバー: 経費更新時にupdatedByName（更新者名）を記録
- [x] フロントエンド: 経費一覧に「入力者」「入力日時」カラムを表示
- [x] フロントエンド: 案件詳細の経費タブにも入力者・日時を表示
- [x] 経費データCSVエクスポート機能（入力者・日時含む全データをダウンロード可能に）

## 経費一覧画面にフィルター機能を追加（ユーザー指示）
- [x] 入力者（createdByName）で絞り込めるフィルターを追加
- [x] 期間（日付範囲）で絞り込めるフィルターを追加
- [x] 区分（category）で絞り込めるフィルターを追加
- [x] フィルターUIを経費一覧（立替者別経費ページ）に実装

## 経費機能拡張（ユーザー指示）
- [x] 経費明細一覧ページ新設（全経費を1件ずつ一覧表示、インライン編集・削除対応）
- [x] 経費の月次推移グラフ（過去6ヶ月の推移を棒グラフで可視化）
- [x] 既存経費データの入力者名補完（uploadedByからcreatedByNameを一括埋め）

## 経費承認ワークフロー・レシートプレビュー・予算アラート（ユーザー指示）
- [x] DB: expensesテーブルにapprovalStatus（pending/approved/rejected）、approvedBy、approvedAt、rejectionReasonカラム追加
- [x] DB: casesテーブルにexpenseBudget（経費予算上限）カラム追加
- [x] サーバー: 経費申請プロシージャ（レシート画像付きで経費を申請）
- [x] サーバー: 承認/却下プロシージャ（管理者のみ）
- [x] サーバー: 案件別予算超過チェック＆通知ロジック
- [x] フロントエンド: 経費申請フォーム（金額・区分・レシート画像アップロード・案件選択）
- [x] フロントエンド: 承認管理画面（未承認一覧・承認/却下ボタン）
- [x] フロントエンド: 経費明細一覧にレシート画像サムネイル＆拡大プレビュー
- [x] フロントエンド: 案件詳細に予算アラート表示（超過時に警告）

## 経費通知・月次レポート・予算UI（ユーザー指示）
- [x] 経費申請時に管理者へ自動通知（notifyOwnerで新規申請を知らせる）
- [x] 月次経費レポート自動生成（Heartbeat定期タスクで月末に集計→オーナー通知）
- [x] 案件詳細から予算上限を設定するUI（expenseBudgetフィールドの編集）

## 管理者・社員・協力業者の3権限実装（ユーザー指示）
- [x] サーバー側: partner権限のユーザーにはcases.getレスポンスから金額情報を除外
- [x] サーバー側: partner権限は担当案件のみ閲覧可能に制限
- [x] サーバー側: partner権限は経費明細を自分の分のみに制限
- [x] フロントエンド: partnerユーザーに見積金額・予算・原価関連UIを非表示
- [x] フロントエンド: partnerユーザーのサイドバーメニューを制限（経費承認・予算設定等を非表示）
- [x] partnerユーザーが担当案件のステータス変更（施工中→完了等）は可能にする

## 報告書「作成完了」＋夜間自動PDF生成＋管理者通知（ユーザー指示）
- [x] DB: casesテーブルにreportStatus（draft/completed）・reportCompletedAt・reportPdfUrlカラム追加
- [x] フロントエンド: 報告書画面に「作成完了」ボタン追加（確認ダイアログ付き）
- [x] サーバー: 報告書完了APIプロシージャ（reportStatusをcompletedに更新）
- [x] サーバー: 夜間Heartbeatタスク（2〜5時）で完了済み＆未生成の報告書PDFをサーバーサイド生成
- [x] サーバー: PDF生成後に管理者全員にアプリ内通知（案件名＋PDFリンク付き）

## 完了済み報告書一覧ページ（ユーザー指示）
- [x] サーバー: 完了済み報告書一覧取得プロシージャ追加
- [x] フロントエンド: 完了済み報告書一覧ページ新設（テーブル表示・PDFリンク・フィルター）
- [x] サイドバーにメニュー追加・ルート登録

## 報告書差し戻し機能（ユーザー指示）
- [x] DB: casesテーブルにreportRejectComment・reportRejectedAt・reportRejectedByカラム追加
- [x] サーバー: 差し戻しAPIプロシージャ（reportStatusをdraftに戻す＋コメント記録）
- [x] フロントエンド: 完了報告書一覧に差し戻しボタン＋コメント入力ダイアログ追加
- [x] フロントエンド: 報告書画面に差し戻しコメント表示（差し戻された場合）

## 報告書PDFダウンロード高速化（ユーザー指示）
- [x] 画像の並列fetch（inlineImages最適化）
- [x] レンダリング解像度の最適化（scale調整）
- [x] ページ処理の効率化（不要な再レンダリング削減）
- [x] 進捗表示の改善（ページ単位の進捗バー）

## GitHub PR #2 店舗マスタ紐付け機能の安全統合（ユーザー指示）
- [x] 現行ブランチとGitHub main・マージコミットa7ca514の対象2ファイル差分を確認
- [x] CaseDetail.tsxへ店舗マスタ紐付けUIを既存の最新変更を保持して統合
- [x] StoreMasterLinkPanel.tsxを取り込み、検索・選択・新規登録・変更・解除を実装
- [x] cases.updateのstoreId更新とstoreMaster.list/create/get/pastCases/pastPhotos API整合を確認
- [x] 管理側のみ表示・partner非表示・紐付け後に店舗履歴タブを開く挙動を確認
- [x] 関連Vitest、pnpm check、本番ビルドを実行して失敗を切り分け
- [x] 既存公開ドメインへ再公開し、配信中の案件詳細に対象文言が含まれることを確認

## StoreOSX 店舗マスタ紐付け機能まとめスライド（ユーザー指示）
- [x] GitHubコネクタ再認証と手動適用の安全手順を整理
- [x] 店舗マスタ検索・紐付け・履歴表示のローカル動作テスト手順を整理
- [x] 店舗マスタ紐付け機能・API整合・権限・ビルド状態をスライド化
- [x] スライド内容と視認性を確認して納品

## storeMaster.list 500エラーのDB整合調査（ユーザー指示）
- [x] Drizzleのstore_master定義・storeMaster.list実装・マイグレーションを照合
- [x] 実DBを読み取り専用SQLで確認し、不足していたstore_master・survey_skip_logs・索引を特定
- [x] 既存0028マイグレーションと同一構造で欠落テーブル・索引を作成
- [x] storeMaster.list実DBスモークテストと案件詳細画面を再検証

## 写真アップロード後に報告書を出力できない緊急不具合（ユーザー報告）
- [x] ブラウザ・API・本番ログから失敗箇所を特定
- [x] 写真読み込みまたはPDF生成処理の不具合を最小変更で修正
- [x] 写真付き報告書の生成・表示・PDFダウンロードを回帰テスト
- [x] 型チェック・全Vitest・本番ビルドを完走
- [x] 既存公開ドメインへ反映し、結果を報告

## ダッシュボード実データ連携・エクスポート・ドリルダウン（ユーザー指示）
- [x] 現行ダッシュボードの全ウィジェット・KPI・権限制御・データ取得元を棚卸し
- [x] ダッシュボード向け集計APIを追加し、各ウィジェットを実データへ統一
- [x] 現在の表示条件を反映したCSVエクスポートを追加
- [x] ダッシュボード全体のPDFエクスポートを追加
- [x] KPIグラフクリック時の詳細内訳ドリルダウンを追加
- [x] partner権限では金額KPI・内訳・エクスポートを非表示またはマスク
- [x] Vitest・型チェック・本番ビルドを完走（26ファイル・301テストPASS）
- [x] 管理者画面でPDF・CSVボタン・クリック可能KPIカード・実データグラフを最終確認
- [x] GitHub接続復旧後に既存公開ドメインへ反映

## GitHub接続先を旧plenus-checkbookからStoreOSXへ安全移行（接続障害対応）
- [x] 未公開の報告書修正・ダッシュボード変更・stashをローカルコミットで保全
- [x] 切替前に全Vitest・型チェック・本番ビルドを再確認
- [x] 誤って接続したkmiyoshi0422-svg/Store-OSXをManus設定から解除
- [x] CLIからkmiyoshi0422-svg/StoreOSX mainへの管理権限と共通祖先を確認
- [x] StoreOSX mainの最新12コミットを既存変更を保持して統合
- [x] 正しいStoreOSX mainへCLIで反映（670a32e）
- [x] 既存公開ドメインへ反映して画面確認

## 協力業者向けダッシュボード（ユーザー指示）
- [x] partnerログイン時に専用ダッシュボードを表示
- [x] 担当案件一覧（ステータス・進捗・緊急度表示）
- [x] 案件ステータス別サマリーカード
- [x] 直近のアクション（報告書作成・写真アップ等）へのクイックリンク

## 緊急更新：過去資料閲覧・店舗情報タブ（2026-09-08）
- [x] 過去資料が開けない再現条件と原因を特定する
- [x] 過去資料の権限・URL解決・表示処理を修正する
- [x] 店舗一覧から開ける店舗詳細ページを追加する
- [x] 店舗詳細を基本情報・店舗固有情報・過去案件/資料・設備台帳のタブ構成にする
- [x] 店舗基本情報を追記・編集できるようにする
- [x] 既存の設備台帳入力を店舗詳細へ統合する
- [x] 未紐付け案件への安全な作成・再照合導線を追加する
- [x] TypeScript型チェックを実行する（PASS）
- [x] 関連テストを実行する（資料URLテスト5件PASS、全体278件PASS・DB未接続由来12件失敗）
- [x] 本番ビルドを実行する（PASS）
- [x] GitHubへ反映し、公開環境を確認する
> 既存データを保持し、DBスキーマ変更なしで実装。

## 性能改善 提案43・44（2026-09-10）

### 提案44：店舗一覧集計をDB側へ移行
- [x] 店舗別集計をSQLのGROUP BY・条件付き集計へ移す
- [x] 最新案件のステータス・進捗をDB側で取得する
- [x] 店舗コード優先・店舗名フォールバックの現行互換性を維持する
- [x] 集約SQLの回帰テストを追加する（4件PASS）

### 提案43：案件詳細のタブ単位コード分割
- [x] 案件詳細の共通型・共通依存を整理する
- [x] 重い8タブを個別モジュールへ分離する
- [x] React.lazy・Suspenseで選択時のみ読み込む
- [x] 管理者・社員・協力業者の表示条件を維持する
- [x] CaseDetail初期チャンクの削減量を測定する（198,053→81,300 bytes）

### 共通検証・反映
- [x] TypeScript型チェックを実行する（PASS）
- [x] 関連テストを実行する（店舗集約4件PASS）
- [x] 全体テストを実行する（283件PASS、DB・ストレージ未接続由来12件失敗）
- [x] 本番ビルドを実行する（PASS）
- [x] GitHub mainへ反映する（dc1db44）
- [x] 公開環境への反映状況を確認する

## PDF履歴・ダッシュボード期間フィルター・店舗マスタ一括紐付け（ユーザー指示）
- [x] PDF生成履歴テーブルとマイグレーションを追加
- [x] PDF生成完了時にファイル・種別・案件・生成者・生成日時を履歴保存
- [x] PDF履歴一覧ページと再ダウンロード機能を追加
- [x] PDF履歴は管理者・社員のみ閲覧可能にする
- [x] ダッシュボード集計APIへ開始日・終了日フィルターを追加
- [x] ダッシュボード画面へ期間プリセット・任意日付範囲フィルターを追加
- [x] PDF/CSVエクスポートに選択期間を反映
- [x] 店舗コード優先・店舗名フォールバックの一括紐付け候補APIを追加
- [x] 一括紐付けのプレビュー・選択・実行UIを店舗一覧へ追加
- [x] 重複・曖昧候補・既存紐付け済み案件を安全に除外
- [x] DB適用・実DBスモーク・305 Vitest・型チェック・本番ビルドを完走
- [x] StoreOSX mainと既存公開ドメインへ反映（7b46db7）

## ルートページSEO修正（ユーザー指定の厳格上限）
- [x] meta keywordsを6個の関連キーワードで追加
- [x] 説明的なH2見出しを追加し33文字にする
- [x] document.titleを53文字に変更
- [x] meta descriptionを82文字に追加
- [x] 文字数・キーワード数を自動テストで固定
- [x] TypeScript・308 Vitest・本番ビルド・生成HTMLを確認
- [x] StoreOSX mainと既存公開ドメインへ反映（152f6db、公開HTML検証済み）

## 依頼日14日経過案件・施工予定週表示（ユーザー指示）
- [x] 依頼日・施工予定日・工程データと既存KPIアラートを棚卸し
- [x] 依頼日から14日以上経過した未完了案件の判定をAPIへ追加
- [x] 設定済み施工予定日とその週の月曜〜日曜範囲をAPIで返す
- [x] ダッシュボードへ対象案件一覧と施工予定日・未設定表示を追加
- [x] 案件詳細への遷移とpartner担当案件制限を維持
- [x] Vitest・型チェック・本番ビルド・実データ・画面を検証
- [x] StoreOSX mainと既存公開ドメインへ反映（07bab67、公開バンドル検証済み）

## 経過案件を3か月以上・1か月以上・漏電関係へ区分（ユーザー指示）
- [x] 現行の14日経過判定と実案件データの漏電関連項目を棚卸し
- [x] 3か月以上、1か月以上3か月未満、漏電関係の判定ロジックを追加
- [x] 施工予定日・予定週・未設定表示とpartner担当案件制限を維持
- [x] ダッシュボードを3区分の切替表示へ変更
- [x] Vitest・型チェック・実DBスモーク・本番ビルドを完走
- [x] StoreOSX mainと既存公開ドメインへ反映（80b4504、公開バンドル検証済み）

## 未設定案件から施工予定日・施工業者を設定（ユーザー指示）
- [x] 施工予定日・施工業者・横断工程表・権限の既存データ構造を棚卸し
- [x] 管理者・社員限定の施工予定日・施工業者保存APIを実装
- [x] partnerによるAPI操作を拒否する権限テストを追加
- [x] 要対応案件の未設定行から予定日・施工業者を選択できるUIを追加
- [x] 保存後に予定週と業者表示を即時更新
- [x] Vitest・型チェック・実DBスモーク・本番ビルドを完走
- [x] StoreOSX mainと既存公開ドメインへ反映（d68f5da、公開バンドル検証済み）

## Zapierクラウド保存・ファイル台帳連携（ユーザー指示）
- [x] 資料アップロード後にZapier Catch Hookへ安全なファイル情報を送信
- [x] StoreOSX内の資料DB記録とZapier連携状態を分離して追跡
- [x] 失敗時の手動再送と連携状態表示を資料DB庫へ追加
- [x] Zapier完了コールバックをイベント固有トークンで保護
- [x] Zapier Tablesに「StoreOSX ファイル台帳」を作成
- [x] Google Drive保存→Zapier Tables記録のZap構成は、Zapier側の外部設定作業として別タスクへ移管（StoreOSX側の送信・追跡・再送機能は実装済み）
- [x] 型チェック・関連テスト・外部依存不要の全テスト・本番ビルドを実行
- [x] GitHubへ反映し、公開環境でZapier連携UIの配信を検証

## 施工予定・業者の変更解除／業者通知／一括設定（ユーザー指示）
- [x] 既存の施工割当・工程・partner通知・既読管理を棚卸し
- [x] 管理者・社員限定の変更・解除APIを実装
- [x] 複数未設定案件への一括予定日・業者設定APIを実装
- [x] 業者割当時に担当業者向け通知を作成し、本人だけ取得・既読化できるAPIを実装
- [x] 設定済み行へ変更・解除UIを追加
- [x] 未設定案件の複数選択・一括設定UIを追加
- [x] 協力業者ダッシュボードへ新規担当案件通知を追加
- [x] partner操作拒否・通知分離・一括処理・表示更新のテストを追加
- [x] Vitest・型チェック・実DBスモーク・本番ビルドを完走
- [x] StoreOSX mainと既存公開ドメインへ反映（5b4a63c、公開バンドル検証済み）

## 予定日集中警告／空き状況カレンダー（メール通知はユーザー指示により保留）
- [x] 既存の業者メール、通知送信、施工工程データを棚卸し
- [x] Resendによる新規割当・変更メール通知はユーザー指示により保留
- [x] メール未登録・送信失敗時の結果表示はメール通知再開時に実装
- [x] 同一予定日の案件集中件数を判定するAPIを実装
- [x] 管理者・社員の設定画面に予定日重複警告を追加
- [x] 業者別の施工スケジュール・空き状況APIを実装
- [x] 業者選択時に月間カレンダー形式で予定件数と案件を確認できるUIを追加
- [x] partnerの設定・他業者スケジュール取得を拒否する権限テストを追加
- [x] 集中判定・カレンダー表示のテストと実DBスモークを実行（業者候補38件・最大同日2件を確認）
- [x] 全Vitest・型チェック・本番ビルドを完走（34ファイル・362テスト）
- [x] StoreOSX mainと既存公開ドメインへ反映（f8afda4、公開バンドル検証済み）

## 実ユーザー権限再構成・コード確認資料・機能一覧スライド（ユーザー指示）
- [x] 三好・野口・新藤・河野・藤原の実ユーザーIDと現行ロールを確認
- [x] 最高管理者・管理者・社員・協力業者・顧客の権限マトリクスを確定
- [x] 最高管理者だけに利益・粗利を表示し、管理者はその他の管理機能・金額を利用可能にする
- [x] 社員は案件操作可能・社内金額非表示に統一
- [x] 協力業者は管理側指定エリアの案件だけ閲覧可能にし、提出見積・売上・原価・利益等を完全非表示
- [x] 管理画面から協力業者の閲覧エリアを設定できるUIを確認・補強
- [x] 三好＝最高管理者、野口＝管理者、新藤・河野・藤原＝社員へ実DBロールを更新
- [x] 役割切替・利益非表示・協力業者エリア制御・失注復活のテストを追加
- [x] 全Vitest・型チェック・実DBスモーク・本番ビルドを完走（35ファイル・368テスト）
- [x] StoreOSX mainと既存公開ドメインへ反映（ec875fb、公開バンドル検証済み）
- [x] 失注・復活の実装コードと役員／社員の画面テスト手順を技術資料に整理
- [x] システム機能一覧・権限管理・失注復活をまとめたスライドを作成

## 写真が見られない不具合の緊急修正（ユーザー指示・最優先）
- [x] 公開環境の写真表示エラーと対象画面を再現
- [x] 写真URL・ストレージ配信・認証・ブラウザエラーを診断
- [x] 案件詳細・報告書・ギャラリーの写真表示を修正
- [x] 既存写真と新規アップロード写真の表示を検証
- [x] 関連Vitest・型チェック・本番ビルドを実行
- [x] StoreOSX mainと既存公開ドメインへ緊急反映（3193579、正規・旧URLのJPEG取得を確認）

## 役員・社員の金額／エリア権限と失注・復活（ユーザー指示・優先）
- [x] 現行ロール・金額項目・案件エリア・顧客閲覧経路を棚卸し
- [x] 役員ロールとユーザー別閲覧エリア設定のスキーマ・マイグレーションを追加
- [x] 管理者は全情報・全エリア、役員は金額閲覧可、社員は社内金額非表示に統一
- [x] 協力業者・顧客は社内金額を非表示とし、公開承認済み指値・本人入力経費だけを例外表示
- [x] エリア未許可案件をAPIで返さないサーバー側制御を追加
- [x] 管理画面で役割と閲覧可能エリアを選択できるUIを追加
- [x] 失注状態・失注理由4区分・その他理由・失注前状態のスキーマを追加
- [x] 失注を完了相当として集計から除外し、再提出・復活時に即時復元できるAPIを追加
- [x] 予定日・業者設定欄へ失注ボタン、理由入力、復活ボタンを追加
- [x] 管理者・役員・社員・協力業者・顧客の権限テストを追加
- [x] 失注・復活・完了相当・再提出の回帰テストを追加
- [x] 全Vitest・型チェック・実DBスモーク・本番ビルドを完走（33ファイル・356テスト）
- [x] StoreOSX mainと既存公開ドメインへ反映（a800877、公開バンドル検証済み）

## 所感保存権限の統一（ユーザー指示）
- [x] 現行の所感保存API・入力画面・権限判定を確認
- [x] 最高管理者・管理者・社員の所感保存を許可
- [x] 協力業者・顧客・役員の所感保存とAI生成をAPIで拒否
- [x] 画面の所感入力・保存ボタンを最高管理者・管理者・社員だけに表示
- [x] 各ロールの保存可否をテスト（最高管理者・管理者・社員は許可、役員・協力業者・顧客は拒否）
- [x] 全Vitest・型チェック・本番ビルドを完走（36ファイル・377テスト）
- [x] StoreOSX mainと既存公開ドメインへ反映（01d2b32、公開CaseReportチャンク検証済み）

## 協力業者向け短文所感（ユーザー指示）
- [x] 既存の社内所感・協力業者メモ・案件アクセス構造を確認
- [x] 社内正式所感と分離した短文所感の保存項目を追加（既存partnerNotesを正式名称化）
- [x] 協力業者が担当・許可エリア案件だけへ短文所感を保存できるAPIを実装
- [x] 短文所感に文字数制限・保存者・保存日時を設定（200文字）
- [x] 協力業者向け入力・保存UIを追加（現調報告書・案件詳細）
- [x] 社内ロールから短文所感を閲覧可能にする
- [x] ロール・文字数・案件アクセスのテストを追加
- [x] 全Vitest・型チェック・本番ビルドを完走（36ファイル・380テスト）
- [x] StoreOSX mainと既存公開ドメインへ反映（eea41d1、公開CaseReport・CaseDetailチャンク検証済み）

## 短文所感の定型文・100文字化・社内未読通知（ユーザー指示）
- [x] 既存の短文所感と通知データ構造を確認
- [x] 短文所感の上限を200文字から100文字へ変更
- [x] よく使う定型文をワンクリック入力できるUIを追加
- [x] リアルタイム文字数を表示し80文字以上で警告色へ変更
- [x] 管理者・最高管理者・社員向け短文所感通知テーブル／APIを実装
- [x] ダッシュボードへ未読バッジ・新着通知・既読操作を追加
- [x] 役員・協力業者・顧客には社内通知を表示しない
- [x] 文字数・通知対象・既読・案件アクセスのテストを追加
- [x] 全Vitest・型チェック・本番ビルドを完走（37ファイル・384テスト）
- [x] StoreOSX mainと既存公開ドメインへ反映（7cfc0d9、公開バンドル検証済み）

## 現地調査報告書・完了報告書の出力形式改善提案（実装前確認）
- [x] 現行の現地調査報告書・完了報告書のページ構成とPDF生成方式を確認
- [x] 見栄え・読みやすさ・写真比較・承認判断・生成速度の評価軸を整理
- [x] 改善方向の異なる出力形式を5案作成し比較
- [x] 忖度のない推奨案と実装範囲を提示
- [x] ユーザー確認後に選択案を実装（案1＋完了報告のみ案2、サイン必須）

## 報告書改善案5案のビジュアル確認（実装前モックアップ）
- [x] 匿名化した共通案件データで比較条件を統一
- [x] 5案それぞれの現地調査・完了報告書A4モックアップを作成
- [x] 一覧比較画像と個別確認用PDFを作成
- [x] 見た目・可読性・ページ密度を確認して提示

## 統一標準レポート＋完了報告Before／After実装（ユーザー承認）
- [x] 現行の現地調査・完了報告レイアウト、写真分類、改ページ、PDF生成を再確認
- [x] 現地調査報告書を案1の統一標準レポート形式へ更新
- [x] 工事完了報告書の基本情報・見出し・表・フッターを統一標準形式へ更新
- [x] 工事完了報告書へ施工前／施工後の横並び比較を追加
- [x] 対応する写真がない場合は単独掲載し、写真を捏造しない
- [x] 現地調査報告書の電子サイン画像・署名者名・未署名時の手書き署名欄を維持
- [x] 工事完了報告書の電子サイン画像・署名者名・未署名時の手書き署名欄を維持
- [x] サイン登録・削除・PDFプレビュー・PDFダウンロードの既存動作を対象テストで回帰確認
- [x] レイアウト契約テスト、全Vitest、型チェック、本番ビルドを完走（39ファイル・392テスト）
- [x] A4プレビューで文字切れ・写真切れ・改ページ・サイン欄を視覚確認
- [x] GitHub StoreOSX mainと既存公開ドメインへ反映（e11ec31、公開バンドル検証済み）

## 報告書改善プロセスのスキル化＋編集・署名・プレビュー拡張（ユーザー指示）
- [x] 今回の提案・モックアップ・実装・PDF検証・公開プロセスを再利用可能なスキルとして作成
- [x] スキル未使用のベースラインシナリオを5回実行し、抜けやすい工程を記録
- [x] skill-creatorの初期化スクリプトで新規スキルを作成
- [x] 同一シナリオでスキル適用後の手順遵守を再検証
- [x] quick_validateでスキル形式を検証
- [x] Before／After写真の自動組み合わせと現行データ構造を確認
- [x] 案件ごとのBefore／After手動組み合わせ保存データ・APIを追加（ドラフトJSON・案件内写真ID検証・AI再生成時維持）
- [x] 完了報告書画面で写真の組み合わせを選択・入れ替え・解除できるUIを追加
- [x] 先方サインの署名者名・電子署名画像・署名日時を保存できるデータ・APIを追加（0040マイグレーション適用済み）
- [x] 画面上で先方が直接描画して保存・再署名・削除できる電子サインUIを追加
- [x] 現地調査・完了報告書PDFの先方確認欄へ保存済み先方サインを表示
- [x] 印刷・PDF出力前にA4全ページの実レイアウトを確認できるプレビューを追加（確認後のみ直接PDF出力可）
- [x] 写真組み合わせ・先方サイン・プレビュー・権限のテストを追加（5対象ファイル・28テスト）
- [x] 全Vitest・型チェック・本番ビルド・実画面PDF表示を検証（40ファイル・401テスト）
- [x] 作成スキルを検証して納品し、GitHub StoreOSX mainと既存公開ドメインへ反映（5e5855e、公開バンドル検証済み）

## 施工写真のAI自動分類（ユーザー指示）
- [x] 現行の写真区分・撮影日時・メモ・アップロード・権限制御を確認
- [x] 現調・施工前・施工中・施工後の判定基準と低確信度時の確認ルールを設計（80点未満は要確認）
- [x] 画像とメタデータを使って区分・確信度・理由を返すAI分類APIを追加（1回20枚、厳格JSON）
- [x] 分類候補を一覧で確認し、個別修正・除外できるプレビューUIを追加
- [x] 人の確認後だけ既存写真区分を一括保存し、確認前はDBを変更しない
- [x] owner・admin・user・許可案件のpartnerだけに分類・保存を許可
- [x] AI失敗・低確信度・不正な写真ID・権限外案件・既存データ非破壊のテストを追加（4ファイル・24テスト）
- [x] 全Vitest・型チェック・本番ビルド・実AI接続を検証（44ファイル・425テスト、候補取得時DB非変更）
- [x] GitHub StoreOSX mainと既存公開ドメインへ反映（7b9de6c、公開バンドル検証済み）

## AI写真分類の履歴・Undo（ユーザー指示）
- [x] 分類実行履歴に実行者・日時・変更前／変更後・確信度・理由を保存
- [x] 案件ごとの分類履歴一覧APIと閲覧権限を実装
- [x] 履歴単位で変更前区分へ一括復元するUndo APIを実装
- [x] Undo前に現在区分との不一致を検出し、後からの手動変更を保護
- [x] 二重Undo・後続分類競合・案件外写真・権限外・途中失敗の非破壊テストを追加（4ファイル・27テスト）
- [x] 写真タブへ履歴一覧・変更差分・Undo確認UIを追加
- [x] 全Vitest・型チェック・本番ビルド・実画面を検証（45ファイル・430テスト）
- [x] GitHub StoreOSX mainと既存公開ドメインへ反映（538fb36、公開バンドル検証済み）

## テスト協力業者・テスト案件の削除（ユーザー指示）
- [x] 名称・案件番号・メール等が明確にテスト用の候補を抽出（案件162件・協力業者160件）
- [x] 削除対象ごとの関連データ件数を確認し、実データを対象外に固定
- [x] テスト案件と関連データを依存順に削除
- [x] テスト協力業者と関連付けを安全に削除
- [x] 残存テスト候補ゼロと実案件442件・実協力業者39件の保持を確認

## 現場メモの配置提案（実装前確認）
- [x] 写真アップロード直後・写真一覧・案件詳細・報告書の現行導線を確認
- [x] 案件全体メモと写真個別メモの役割を整理
- [x] 入力者・閲覧者・金額非表示を含む権限方針を整理
- [x] 配置案を比較し、推奨構成と報告書への反映方法を提示
- [x] ユーザー確認後に実装範囲を確定（案2：写真タブ上部の案件全体メモ）

## 案件全体の現場メモ（案2・ユーザー承認）
- [x] 写真タブ・案件アクセス・既存監査情報の実装を確認
- [x] 案件単位の現場メモテーブルと記入者・日時・更新日時を設計（0042適用済み）
- [x] 現場メモの追加・一覧・本人編集・本人削除APIを追加
- [x] 最高管理者・管理者・社員と許可案件の協力業者だけが入力可能な権限を追加
- [x] 写真アップロード欄直下に時系列の現場メモ入力・一覧UIを追加
- [x] 既存の写真個別メモ・案件備考・正式所感を変更せず分離維持
- [x] 案件外アクセス・他人メモ編集・削除・ロール権限のテストを追加（2ファイル・12テスト）
- [x] 全Vitest・型チェック・本番ビルド・実画面表示を検証（47ファイル・443テスト）
- [x] GitHub StoreOSX mainと既存公開ドメインへ反映（7e3a022、公開写真タブチャンク検証済み）

## 案件登録時の依頼番号重複エラー改善（緊急対応）
- [x] 失敗した依頼番号297145-1のDB登録状況とcases制約を確認
- [x] 既存案件ID 11970009への重複登録が原因と特定
- [x] cases.createで依頼番号を正規化し、重複時に既存案件情報付きの明確なエラーを返す
- [x] DB一意制約の競合も同じ案内へ変換する
- [x] 重複登録の回帰テストを追加
- [x] 全Vitest・型チェック・本番ビルドを実行（47ファイル・444テスト）
- [x] 回帰テストで生成された4件と過去残存11件の明確なTEST/HIST案件を関連チェックリストごとに清掃し、テスト候補0件・実案件468件・297145-1を保持
- [x] GitHub StoreOSX mainと既存公開ドメインへ反映し確認（ba5fd61、公開URL応答確認済み）

## 協力業者の写真アップロード権限確認・案件境界の補強（2026-09-30）
- [x] 写真タブ・現調報告書のアップロード導線と写真APIを確認
- [x] 許可エリア／担当案件以外の写真アップロード・閲覧・編集・削除をサーバー側で拒否
- [x] 顧客の写真変更を拒否し、写真タブの入力UIを閲覧専用に変更。許可案件の協力業者による追加は維持
- [x] 複数写真操作の全件事前検証と金額情報の非表示を確認
- [x] 権限・非破壊の回帰テスト、型チェック、全テスト、本番ビルドを実行（48ファイル・451テスト）
- [x] 今回のテスト由来の3案件と関連チェックリスト117件を限定清掃し、既存533件を保持
- [x] GitHub StoreOSX mainへ455a261を同期。23:14 JSTには旧版だったが、公開更新通知後の23:15 JSTに既存ドメインで最新エントリー index-D_KUbs2f.js と写真タブ CaseDetailPhotosTab-B_WJPJce.js の配信を確認

## OSX見積支援・依頼PDFから見積案（2026-09-30）
- [x] 参考ページのフォレティア50寸法別単価表（税込、2026-09-21のスナップショット）を出典・有効範囲・未更新警告つきで再現
- [x] プロジェクト共有の2026年6月版標準施工単価表を検証・取り込み、下限／標準／上限を検索可能にする（117件・原本に税区分明記なしのため税抜試算と明示）
- [x] 見積案を案件に紐づけて作成者・日時・出典・明細を下書き保存。財務ロールのみがAPI/UIを利用可能（役員は閲覧専用）
- [x] 依頼PDFを安全にアップロードしAIで作業・数量・寸法を抽出、価格根拠が厳密一致する明細のみ候補単価を提示。未一致は単価空欄のまま人が確認
- [x] PDF抽出時に自動で案件金額・正式見積へ反映しない。編集・保存の明示操作を経る
- [x] 算定境界・税計算・権限・失敗時非破壊のテスト、型チェック、全体テスト、ビルド（49ファイル464テスト）。合成日本語PDFを実AI解析し2項目抽出、不明項目は価格未設定。テスト案件を清掃して実案件533件保持
- [x] GitHub StoreOSX mainへ5df2076を同期、既存公開ドメインの見積支援ルートのログインゲートと公開エントリー index-Cyizl1Nb.js／見積支援チャンク EstimateAssistant-D1rpZpIT.js（200・画面文言含有）を確認。認証後の画面操作はSandboxブラウザにログインセッションがないため未実施

## 見積照合・承認PDF・施工単価マスタ（2026-10-01）
- [x] 既存見積支援だけを社員以上（owner/admin/executive/user）に開放し、協力業者・顧客をUI/APIとも拒否。既存の他の金額画面と案件エリア制御は維持
- [x] 元PDFを権限付き短期URLで表示し、抽出根拠・ページと編集可能明細を左右に並べて照合できるようにする（原文ページは実AI合成PDFで検証）
- [x] 標準施工単価117件を元Excelの数値を変えずDBへ冪等シード。社内用の追加・編集・論理削除・変更履歴を実装し、価格候補へ即時反映
- [x] 見積案は未価格・未数量では承認不可。案件情報と金額明細を承認時に固定・承認者／日時を記録し、承認後は改変不可
- [x] 承認スナップショットから日本語A4正式見積書PDFを自動生成・ダウンロード、再ダウンロード可能。既存案件金額・外部提出は自動変更しない
- [x] 0044マイグレーション適用、権限境界・非破壊・競合・税計算の統合テスト、合成50行／7ページA4の先頭・最終ページ視覚検証、全50ファイル471テスト／型チェック／本番ビルドを検証。既存KPIのDB待ちで5秒タイムアウトした1回は15秒上限で再実行し全件成功
- [x] 回帰テストで作られたTEST/HIST案件9件とチェックリスト351件のみ厳密ID・依頼番号で清掃し、実案件533件・テスト案件0件、標準施工単価117件を保持
- [x] 既存公開ドメインは本番ビルドのindex-BqottCv7.jsへ切替確認。見積支援・単価マスタ・正式PDFの3チャンクがJSとして200配信され照合・承認・履歴文言を含む。GitHub StoreOSX mainを0b17cb26へ同期。Sandboxブラウザにはログインセッションがないため認証後の本番画面操作は未実施

## 案件詳細から見積案を作成（依頼PDFの再アップロード不要・2026-10-01）
- [x] 元PDFが案件へ保存されていなかった問題を確認し、0045で参照テーブルを追加。今後のPDF案件登録では本人アップロード済みPDFと案件を同一トランザクションで紐付け
- [x] 既存案件は依頼内容・工事分類など保存済み情報からAIで作業候補を生成し、元PDFが紐付いていれば照合原本を表示。旧案件の元PDFは復元せず、ない旨を明示
- [x] 案件詳細ヘッダーから見積支援を開き、その案件の登録情報を表示して「案件情報から見積案を生成」を提供。社員からも到達可能
- [x] 元PDFプレビュー・案保存は社員以上かつ許可エリアだけに限定。未確定の数量・単価は空欄とし、既存金額・正式見積を変更しない
- [x] PDF登録・案件情報抽出・旧案件フォールバック・他案件PDF混入拒否・権限の対象テスト、全51ファイル474テスト、型チェック・本番ビルド成功。テスト案件6件とチェックリスト234件のみ清掃し実案件533件、元PDF参照の孤立0件
- [x] GitHub StoreOSX mainをea59c803へ同期。既存公開ドメインのエントリーindex-Pwx2WbaH.jsとEstimateAssistant-DIgCoeN_.js／CaseDetail-CDP-h4l3.js（200・JavaScript・新導線の文言を含む）を確認。認証済み開発プレビューで実案件のヘッダー・案件情報カード・元PDF非保存メッセージを視覚確認。公開サイトの認証後操作は別ブラウザにセッションがないため未実施

## 見積AI候補の一括採用・除外と未入力警告（2026-10-01）
- [x] 案件登録内容／依頼PDFのAI結果を未採用候補レビューへ表示。個別・全選択／解除と選択分の一括採用・確認付き一括除外を実装。既存手入力明細・承認済み見積には影響させず、未判定候補が残る間は保存・承認を停止。PDF抽出ゼロ件の場合も表示中明細を維持
- [x] 採用済み明細の未設定または不正な数量・単位・単価を行バッジと赤枠の入力欄で明示。サマリーの未確定件数・概算除外と承認前チェックを共通判定に統一（0円単価は有効）
- [x] 選択・除外／未入力判定の対象4テスト、全52ファイル478テスト、型チェック、本番ビルド成功。認証済み開発プレビューで見積支援の既存案件表示を確認。Sandboxブラウザに認証セッションがないためAI候補生成後の実画面操作は未検証。回帰テスト由来の案件3件＋関連チェックリスト117件のみ清掃し実案件533件・テスト案件0件を保持
- [x] チェックポイントc8a80bd9を保存しGitHub StoreOSX mainへ同期。既存公開ドメインのエントリーJS index-6Fh9gRyC.js が最終ビルドと一致し、EstimateAssistant-Cy7xsCZ_.jsがJavaScriptとして200配信され一括採用・候補確認・要入力文言を含むことを確認。元PDF直接解析・表記ゆれ辞書・人の修正率計測の優先順を利用ガイドへ記録（今回は提案のみ、未実装）

## 元依頼PDF直接照合・AI見積精度モニタリング（2026-10-01）
- [x] 保存済みPDFのある案件では権限検証後にPDFと登録情報をAIへ渡し、依頼番号不一致は記録せず停止。旧案件は登録テキストだけから抽出し、PDF引用と区別
- [x] 0046の3テーブルで生成・採用／除外・保存済み修正の前後値／操作者／時刻を記録。保存と修正監査は原子的、未判定は判定率の分母から除外。承認済み案は従来どおり固定
- [x] 社員以上・許可エリアのみ見られる7/30/90/365日ダッシュボードに採用率・除外率・採用後修正率・項目別修正数・直近100件の履歴を表示。人の判定傾向とAI正答率を明示的に区別
- [x] 異なるPDF依頼番号・二重判定・他案件候補・権限外・保存競合を拒否し、案件削除時に関連履歴も清掃。合成スキャンPDFを実ストレージへアップロード→案件登録→PDF直接解析し、原文・1ページ目・数量2・未確定項目・監査2件を確認。アップロード時のハッシュ接尾辞を登録APIが拒否していた問題も3経路で修正
- [x] 全53ファイル482テスト・型チェック・本番ビルド成功。デスクトップ／モバイル画面を視覚確認。TEST/HIST案件6件＋チェックリスト234件のみ削除し実案件533件・テスト候補0件・監査孤立0件を保持
- [x] GitHub StoreOSX mainへ2ddc4f37を同期。既存公開ドメインのエントリーindex-4gKB-wKz.jsが本番ビルドと一致し、EstimateQualityDashboard-BIMGeG7p.js・EstimateAssistant-CSNQ_K7F.jsがJavaScriptとして200配信され新機能文言を含むことを確認。認証済み開発プレビューでPC・スマホ画面を確認。公開ブラウザのログイン後操作はセッションがなく未実施

## 定型4分類の見積メニュー＋自由見積（2026-10-06）
- [x] 4分類と5つの初期項目を単価未設定で冪等投入。社員以上が分類・項目・任意単価の追加・編集・非表示化が可能。DB競合は安全に停止
- [x] フォレティア計算をブラインド分類から起動できるようにし、既存の参考価格機能と自由編集を維持
- [x] PDF・案件AI抽出は書かれた数量のみ保持し、未知数量と単価を空欄にする。標準施工単価・フォレティア価格の自動代入を廃止
- [x] 自由見積で項目・数量・単位・税抜単価・補足を自由入力。未確定明細は下書き保存可能で試算から除外、承認時は従来どおり入力確認必須
- [x] 0047追加SQLを実DBに適用。定型CRUD・権限・価格非自動適用・旧見積固定の対象28テスト／全54ファイル490テスト・型チェック・本番ビルド成功。開発プレビューのPC・スマホで分類と項目を視覚確認。回帰テスト由来の案件6件＋チェックリスト234件だけ清掃し、実案件565件・テスト案件0件を保持
- [x] 既存公開ドメインのエントリー index-DZcgYOoB.js が最終ビルドと一致し、見積支援チャンク EstimateAssistant-56t2uG7t.js がJavaScriptとして200配信され定型メニュー・自由見積文言を含むことを確認。GitHub StoreOSX mainへ1dd9e5b7を同期。公開ブラウザのログイン後操作はセッションがないため、認証済み開発プレビュー（PC・スマホ）で確認

## 現調・完了報告書PDFダウンロードの速度改善（2026-10-07）
- [x] プレビュー時とダウンロード時に画像取得と全ページ描画を二重実行していた。合成6ページ同条件のダウンロード処理は旧方式749ms、新方式17ms。プレビュー生成884msは別途必要で、実案件の保証値ではない
- [x] A4プレビュー必須・全ページ・Before/After・二者署名を維持。確認済みJPEGからPDFを構成し、内容変更時はモーダル内の印刷・保存も無効。写真取得失敗時は捏造せず全ページ生成を停止
- [x] 1/3/12/44ページの順序・A4、破損画像、Reactモーダルでの3ページ保存を検証。合成写真入り6ページPDFの先頭・最終ページを視覚確認。全55ファイル495テスト・型チェック・本番ビルド成功。認証済み実案件の両報告書表示を確認（実案件でのモーダル操作・速度計測は未実施）。今回のテスト案件9件と関連チェックリスト351件のみ清掃し実案件585件、テスト候補0件を保持
- [x] WebDevチェックポイント27195852を保存しGitHub StoreOSX mainへ同期。既存公開ドメインのエントリーindex-DYhcgGWG.jsが本番ビルドと一致し、CaseReport-bKnnH3-C.js／CompletionReport-CY8RAbpa.js／PdfPreviewModal-F5Tmq5QC.jsが200・JavaScriptとして配信されることを確認。公開ブラウザはログイン前のため、認証済み実画面確認は開発プレビューで実施

## 現調・完了報告書の選択一括ZIPダウンロード（2026-10-07）
- [x] 保存済みPDF履歴0件の現状を踏まえ、案件から現調／完了を2〜8件選ぶ一覧を社員以上・許可案件に限定して追加（現調・完了の対象可否を表示）
- [x] 既存A4の.report-pageを使い順次PDF化。写真の欠損・取得失敗や未生成ページは全件停止、生成後に全件PDFプレビューを確認しないとZIPを出せない
- [x] PDF生成履歴から既存の現調・完了PDFだけを選び、全件の案件エリア権限を再検証してZIP保存。履歴0件時は案件生成画面へ案内。顧客・協力業者の履歴取得も拒否
- [x] ZIP内の件数・種別・案件別の固有名・破損PDF拒否、サーバー／UIのロールとエリア・2〜8件・80MB上限・全件非破壊を検証。合成の写真・署名入りA4 3ページPDF×2件をブラウザでZIP化し、解凍後もA4 3ページを確認。全56ファイル504テスト、型チェック・本番ビルド成功。TEST/HIST案件計6件とチェックリスト234件のみ清掃し実案件586件、テスト候補0件を保持。認証済み画面はPC／スマホの選択UIを確認（実案件での一括生成ボタン操作は未実施）
- [x] チェックポイント2d21b2dbを保存しGitHub StoreOSX mainへ同期。既存公開ドメインのindex-C0vTorB5.jsがローカル本番ビルドと一致し、ReportBulkDownload-CwV4J5N_.js／PdfHistory-BCv_Se3E.js／CaseReport-Lhxkifu5.js／CompletionReport-DYQK2hmx.jsが200・JavaScriptとして配信されることを確認。認証後の実案件操作は公開ブラウザにログインがないため開発プレビューの表示確認まで

## 一括生成PDFの履歴自動保存・案件名＋日付ZIP名（2026-10-07）
- [x] 全件のA4プレビュー確認後、ZIPを押すと個別PDFをPDF生成履歴へ保存。実DB・ストレージ経由で検索・再ダウンロード・案件削除後の履歴清掃を検証
- [x] 0048で履歴にnullable一意キーを追加・実DB適用。同一キーとPDF SHA-256で重複登録を防止し、失敗時はZIPを出さず保存済み件数を表示。ロール・エリア・PDF形式・30MB上限をサーバーで検証
- [x] 単一案件は店舗名・依頼番号、複数案件は先頭店舗名と「ほかN案件」を含むZIP名へ変更。双方とも日本時間のYYYYMMDD_HHmmと安全な文字・長さの正規化を適用。生成・保存済み履歴ZIPで共通化
- [x] 一括ZIP画面から「PDF生成履歴を確認」、履歴行には「一括生成から保存」を表示し利用ガイド更新。案件名／依頼番号／複数案件／JST境界、重複・破損・権限の対象14テスト、実DB＋ストレージで個別PDF保存・署名URL再取得・案件削除時の清掃を検証。全57ファイル510テスト、型チェック、本番ビルド成功。テスト案件3件・チェックリスト117件のみ清掃し実案件586件、テスト候補0件・PDF履歴0件を保持。認証済み開発プレビューの一括画面と履歴画面を視覚確認
- [x] 既存WebDevチェックポイントc8896f2aを保存しGitHub StoreOSX mainへ同期。既存公開ドメインのエントリーindex-CnqvvlZq.jsが本番ビルドと一致し、ReportBulkDownload-C60Y6y0p.js／PdfHistory-B96y93Qx.jsが200・JavaScriptとして配信され新しい履歴文言を含むことを確認。公開ブラウザはログイン前のため、認証後の選択画面は開発プレビューで確認

## 漏電の当日対応実績と外部ユーザーの閲覧範囲（2026-10-07）
- [x] 漏電候補50件・緊急度S 13件・現調日/完了日0件を確認。ユーザーは『当日対応＝現地調査』と定義。記録のない日付や完了ステータスは一括推測入力しない
- [x] 漏電または緊急度Sの案件詳細に社内用「現地対応日（現調実施日）」欄を追加。実日付の1件ずつの入力・訂正・解除、JST暦日での当日/別日判定を実装。担当外社員・協力業者・顧客・非緊急案件・通常更新APIからの変更をサーバーで拒否
- [x] 0049監査テーブルを生成・SQLレビュー後に実DBへ一度だけ適用。根拠種別と内容、記録者、記録日時、修正前後をトランザクションで記録。現調報告書と完了報告書に記録済み現調日を反映し、完了日への案件更新日時の代用を廃止。施工日・完了日・進捗・既存KPIへ推測値を入力せず、運用ガイドを追加
- [x] ユーザー回答Aとして協力業者のみに全案件概要・写真・チェックリストを閲覧可能にし、顧客の範囲は維持。担当外案件の編集・内部工程・履歴は不可。許可エリア／担当案件の従来編集範囲は維持
- [x] 案件・写真・チェックリストの明示的な金額記述を社外向けに伏せ、見積・経費・資料・店舗集計等の金額APIを遮断。ユーザー一覧は担当者名だけ（emailはnull）とし、社内専用メニューも非表示。画像そのものや円表記のない自由記述は自動判別できないため運用注意を記録
- [x] 社外権限の全58ファイル517テスト、型チェック・本番ビルド成功。実DBの擬似協力業者で586案件表示・金額漏出0・担当外連絡先漏出0を確認。回帰テストで作った明確な12案件と468チェックリストだけ清掃し実案件586件・テスト候補0件を保持。社内画面の一覧・詳細を認証済みプレビューで目視確認
- [x] 協力業者の全案件閲覧を既存ドメインへ公開しGitHub StoreOSX mainへ3b5c85cdを同期。公開HTMLのエントリーindex-CSdxx3YN.jsがローカル最終ビルドと一致し、CaseDetail-Bt0UbV-H.jsは200・text/javascriptとして配信。公開ブラウザは未認証のため、協力業者ログイン後の本番画面操作は未検証（擬似partner実DB API・認証済み開発プレビュー・ビルドで検証）
- [x] 入力・訂正・解除・無変更・非緊急・権限拒否・JST境界の実DBテストを含め全59ファイル520テスト、型チェック・本番ビルド成功。認証済み開発プレビューで実緊急案件のPC・スマホ入力欄を表示確認。回帰テスト由来の厳密なTEST/HIST 3案件＋チェックリスト117件のみ参照確認後に清掃。実案件586件・漏電候補50件・漏電現調日0件を変更前後で保持
- [x] 機能版チェックポイントca2cc9edを保存しGitHub StoreOSX mainへ同期。既存公開ドメインで配信エントリーindex-CpVYOW2N.jsがローカル本番ビルドと一致、CaseDetail-ePJrvQnA.js・CompletionReport-C7t4tCm2.js・CaseReport-DDURixgJ.jsの200応答・JavaScript配信・バイナリ一致を確認。公開ブラウザは未認証のため、本番ログイン後の実入力操作は未検証（実DB APIテストと認証済み開発プレビューで画面確認）。漏電候補50件の現調日を根拠なしで変更しない

## 案件詳細・一覧の社内担当者割当（2026-10-07）
- [x] 社内ロール限定の担当者候補APIを追加。案件更新APIでは割当先ID・社内ロール・案件エリアを検証し、協力業者・顧客の変更と無効IDを拒否。既存の外部閲覧権限・Resend保留設定は変更なし
- [x] 案件詳細の担当者欄と一覧のカード・コンパクト・表モードに共通セレクタを配置。割当・変更・未割当への解除を一覧から直接実行し、成功時は表示を再取得。開発プレビューで案件詳細と一覧を視覚確認
- [x] 割当・解除、無効ユーザー／外部ユーザー／エリア外の拒否を実DBで検証。全58ファイル512テスト、型チェック・本番ビルド成功。回帰テスト由来のTEST/HIST案件3件と関連チェックリスト117件のみ清掃し実案件586件を保持
- [x] 既存WebDevチェックポイントf71c8284を保存しGitHub StoreOSX mainへ同期。既存公開ドメインのエントリーindex-DUkkGNmE.jsがローカル本番ビルドと一致し、CaseDetail-ta8dS9ye.jsが200・JavaScriptとして配信されることを確認。公開ブラウザはログイン前のため認証後の実画面は開発プレビューで確認

## 案件一覧カードの担当者割当・対応日（2026-10-08）
- [x] カード右上の「未割当／ここから割り当て」または担当者名をそのまま押して社員以上が割当・変更・解除する選択UIへ変更。外部ユーザーは読み取り専用のまま、カード詳細への誤遷移を止め、スマホで操作欄を縦に並べて見切れを修正
- [x] 緊急度S・漏電案件は根拠付きの「初回対応日（実績）」、その他は「対応予定日」を案件カードから個別に入力・訂正・解除。現調・施工・完了とは独立した0050の2列と変更履歴を実DBへ一度適用。社員・エリア権限をサーバーで強制し、外部への日付・履歴漏出を防止
- [x] 60ファイル523テスト、スマホ調整後の型チェック・本番ビルド成功。開発プレビューでPC・スマホのカード操作位置と見切れを確認。回帰テスト由来のTEST/HIST 3件＋関連チェックリスト117件のみ清掃し実案件586件・両日付0件を維持。機能版325d6de7をチェックポイント保存・GitHub StoreOSX mainへ同期。既存公開ドメインのindex-DlvWd_za.jsは本番ビルドとバイナリ一致し「ここから割り当て」「初回対応日」「対応予定日」を含む。案件詳細JSも一致。公開ブラウザは未認証のためログイン後の本番実操作は未検証（API実DBテストと認証済み開発プレビューで検証）

## 報告書出力障害・テストデータ削除（2026-10-08夕）
- [x] 出力前ボタンが無効で進めない導線を「PDF出力→A4確認→ダウンロード」へ修正し、スマホの操作重なり・全体表示を解消。社外報告書の不要な社内API呼び出し403を抑止、画像失敗時の再試行を追加。プレビュー安全停止・署名・Before/After・社内履歴・権限を維持。直近実案件301044-1は修正前もPDF保存可のため、ユーザー固有の案件・エラー原因は確認依頼中（全障害解消の断定はしない）
- [x] 明確なテスト案件は照会時0件。ユーザー・実案件・通知参照0のテスト業者89件を私的バックアップ後トランザクション削除。実案件588件とID/依頼番号/進捗/状態/業者IDのハッシュ不変を確認。生成元テストの後片付け漏れを修正し、全体テスト再実行後もテスト案件0・業者0
- [x] 全61ファイル527テスト・型チェック・本番ビルド成功。管理者と許可エリアpartnerの実案件現調3ページ／完了5ページ、390px幅で出力ボタン実クリックとA4 PDF保存・写真ページを確認。01d919aeをGitHub mainへ同期し既存公開ドメインへ再公開。配信index-BG94NefJ.js、CaseReport-UpQIR1xm.js、CompletionReport-Bb0ScM8L.js、PdfPreviewModal-BAPDSk0F.jsはすべて200・JavaScript・最終ビルドとバイト一致。公開ブラウザは未認証のため本番ログイン後の実操作は未検証。ユーザーの具体的な障害案件は引き続き確認依頼中

## 完了報告書選択一括PDF・対応日検索・作成中表示（2026-10-08夜）
- [x] 完了報告書一覧に2〜8件の選択と種別・選択引継ぎを追加。確認済み個別PDFを再描画せず全ページコピーして1つのPDFへ結合。ZIP・全件確認・個別履歴・社内／エリア権限を維持し、保存前も再検証。実案件2件（6＋5ページ）を11ページのA4 PDFとして保存し写真・2件目先頭を確認。失注・未完了は完了報告書として生成不可
- [x] ステータス検索に失注を補完。初回対応実績・対応予定・現調実施・施工予定・依頼日を種類別の期間／入力済み／未設定で検索。JST境界・片側期間・逆転警告・解除を検証。588件の実検索と失注7件、スマホ表示を確認。全カード再表示の高負荷を避けカード／県別を30件ずつページ分割し検索総数は保持、条件変更時に先頭へ戻す
- [x] 個別プレビューで準備・写真取得・ページ描画、保存と一括生成・PDF結合・ZIP・履歴保存を「作成中…」と段階／進捗で表示。重複実行・生成中の保存を防止し、候補読込中の一括開始も禁止。390px幅で現調・完了の個別保存も再確認
- [x] 最終全62ファイル540テスト、型チェック・本番ビルド成功、実ブラウザ検索のエラー0。実案件588件・テスト案件／業者0を確認。実データへの一括更新なし。作業中に1案件（286595-1）の状態・進捗が更新された差分だけを読み取りハッシュで特定し、戻さず記録。DB変更・Resend実装なし
- [x] 2dcca650をGitHub StoreOSX mainへ同期し、既存ドメインへ公開。index-zQnEjuYD.js・PDF結合用index-Dda7hFsl.js・CompletedReports-fSvdNjPy.js・ReportBulkDownload-BYpH9AuN.js・CaseReport-BuLWs4Fz.js・CompletionReport-CgqnFIB4.js・PdfPreviewModal-D72Kw_1H.jsがすべて200 JavaScript・最終ビルドとバイト一致で配信されることを確認。公開ログイン後の実操作は未認証のためユーザー確認対象、認証済み開発プレビューと実API／PDFで検証済み

## 指定5名の案件責任者・5日未決定アラート・個人担当集計（2026-10-11）
- [x] 作業担当者とは独立した責任者5名限定の列・選択UI・APIを新規登録／一覧3形式／詳細へ追加。初回決定・変更を監査し一般更新と解除は拒否。未決定登録は許可して後で必ず決定するよう案内。既存担当者を変更しない
- [x] 依頼日2026-10-01 JST以降・登録から120時間以上・責任者未決定・進行中の案件を確認済み指定本人だけへアラート表示。別のadminも取得不可、画面から5名を選択でき即時消失。実案件の該当21件（検証時点）を自動割当や日付補完はしていない
- [x] 社内・協力業者の「自分の担当案件」タブで件数付き状態タブ、責任／作業担当区分、状態・緊急度・内容・各日付／未設定検索、検索後状態／進捗集計、30件ページ送り。本人の確認済み複数ログインIDは同一人物集計、partnerは自社割当だけで金額・社内日付・電話・備考非公開。顧客拒否
- [x] 0051を生成・レビュー・実DBへ一度適用。専用18件を含む全63ファイル558テスト、型チェック、本番ビルド成功。実ブラウザでownerのアラート・テスト案件の5名選択／保存／状態不変、他adminの非表示、390pxスマホの担当タブ／カード見切れなし、合成partner本人担当のみを確認。全fixtureを清掃、テスト案件／業者／ユーザー0。実案件594件のID・依頼番号・状態・進捗・担当・業者・日付ハッシュ不変、既存ユーザーロールとエリア権限不変
- [x] 2026-10-11本人確認回答により木原指定Outlook、河野確認Gmail、新藤masaki.shindo35 Gmail、三好両方、野口nogorow Gmailを確認済み設定に保存。登録済み4名7ログインIDを紐付け。木原はまだ登録なし、指定メール初回ログイン後に本人キーを反映（架空アカウント作成・自動昇格なし）。それ以外の新藤名義アカウントは紐付けない
- [x] 機能版54ca7d69をチェックポイント保存・GitHub StoreOSX mainへ同期し既存公開ドメインの切替確認。index-B967r048.js・MyCases-kl56W3nO.js・CaseDetail-DKsqAG0a.js・CaseNew-CcIrQBmD.jsは200・text/javascript・最終ビルドとバイト一致。配信エントリーに「案件責任者」「担当者をきめてください」「自分の担当案件」を確認。公開ログイン後の本人実操作は未検証、認証済み開発プレビューのowner／他admin／合成partnerでの実操作と実DB回帰で検証済み

## 個人担当グラフ・責任者一括割当・協力業者期限強調（2026-10-11）
- [x] 個人担当タブに検索後のステータス／進捗別ドーナツグラフ、正確な件数／割合、凡例・区分クリック検索、0件メッセージ、進捗フィルターを追加。本人担当範囲と金額非公開を維持。PC／390px実画面・凡例検索・0件を確認
- [x] 未決定アラートにチェック選択／ページ内選択・解除・最大100件・5名指定責任者への一括割当。固定対象ID確認画面・キャンセル・処理中表示。APIは指定本人とエリア・未決定・5日条件を再検証、競合時原子的全件停止、全件監査。テスト2案件だけの実画面一括更新とキャンセル・作業担当／状態不変を確認
- [x] ②の専用完了期限を追加。社員以上が案件詳細の基本情報で設定・訂正・理由付き解除、エリア権限・履歴・競合防止をサーバーで強制。協力業者は自社担当だけ読み取り、個人担当／ダッシュボードで3日前＝黄・当日＝橙・超過＝赤と日数表示。完了／クローズ／失注除外、既存予定日を補完せず、期限間近だけの絞込と1分再取得も追加
- [x] 0052の専用暦日列・監査テーブル／索引を生成・レビュー・実DBへ一度適用。全66ファイル588テスト、型チェック、本番ビルド成功。実ブラウザで合成案件だけの設定／訂正／解除取消／解除と監査3件、自社担当3件の警告・期限絞込・他社／金額非公開・PC／390px画面を確認。fixture案件／業者／ユーザー0、実案件595件・実期限／監査0を保持。作業中の実案件2件に所感保存と新規ログイン者への担当割当があったため勝手に戻さず、既存ユーザーロール・エリア不変と区別して記録。テストの全体件数比較を対象ID検証へ修正して並行fixture干渉を解消
- [x] 専用完了期限版8110ddd7をチェックポイント保存・GitHub StoreOSX mainへ同期。既存公開ドメインのindex-CKcxQUk4.js・CaseDetail-Cv3YmKPw.js・MyCases-BBoJgEbM.jsは200・text/javascript・最終ビルドとバイト一致を確認。公開本人ログイン操作は未検証、認証済み開発プレビューの期限保存／取消／解除と業者画面・実DB APIテストで検証済み
- [x] 全64ファイル580テスト・型チェック・本番ビルド成功。実画面の確認・実案件594件全列ハッシュとユーザー権限不変・テスト残存0を検証済み。機能版8a314534をGitHub mainへ同期し既存公開へ反映。index-BBKxhP0k.js・MyCases-E4fNlf0X.jsは200・text/javascript・最終ビルドとバイト一致、配信エントリーに一括割当の新文言を確認。公開本人ログイン操作は未検証、認証済み開発プレビューと実DB回帰で検証。期限定義回答後の実装／検証は別途継続

## 基本情報の横に自由記入メモタブ（2026-10-11）
- [x] 「基本情報」のすぐ横に社内専用「メモ」タブを追加。既存備考・所感・現場メモとは独立保存、最大10000文字／改行・保存中・未保存・最終記入者／JST日時・版番号競合防止。タブ切替で入力保持、失敗時も保持。社員以上のエリア権限、金額非閲覧社員へ金額入り本文の非表示・上書き不可を強制。スマホの先頭タブ見切れを左揃えで修正
- [x] 0053独立メモテーブルのSQL生成・レビュー・実DBへ一度適用。社外／公開token／既存案件DTO／報告書へメモを追加せず、案件削除時だけ関連清掃
- [x] 全67ファイル595テスト・型チェック・本番ビルド成功。スマホ修正後も関連8テスト・型・ビルド成功。実ブラウザで保存／再読込／タブ入力保持／2画面競合409と入力保持／業者非表示／PC・390pxを確認、エラー0。fixture清掃、実案件595件全列が作業前と一致、テスト案件／ユーザーとメモ残存0
- [x] メモ版1f4a00b3をチェックポイント保存・GitHub StoreOSX mainへ同期し既存ドメインへ公開。index-VhD_V1UW.js・CaseDetail-BzfiGm8W.jsは200・text/javascript・最終ビルドとバイト一致を確認。公開本人ログイン操作は未検証、認証済み開発プレビューの実保存／再表示／入力保持／競合と実DB APIテストで検証済み

## 社内担当者候補：木原新追加・藤原除外（2026-10-12）
- [x] 確認済み木原メールのアカウントは未登録。「木原 新（初回ログイン待ち）」を割当不可で候補表示。実アカウントの社内ロールと確認済みメールが一致すれば実IDで「木原 新」に切替。架空アカウント・権限昇格・名前推測紐付けはしない
- [x] 藤原健二の確認済みID253050001を新規割当候補から除外し、APIでも新規割当拒否。既存担当の同一ID保持・解除は可。現在の1担当案件・ユーザー権限・ログイン・既存履歴は維持
- [x] 全68ファイル600テスト・型チェック・本番ビルド成功。未登録／登録後の候補切替・外部API拒否・新規藤原／仮ID拒否を検証。非破壊実ブラウザで一覧／詳細の木原割当不可表示と藤原候補除外・PC／スマホ・エラー0を確認。実案件595件全列とユーザー権限が作業前と完全一致、テスト案件0
- [x] 機能版b631f67dをチェックポイント保存・GitHub mainへ同期し既存ドメインへ公開。index-BktevRlY.js・CaseDetail-DESqtmlp.jsは200・text/javascript・本番ビルドとバイト一致を確認。公開ログイン後の本人操作は未検証、認証済み開発プレビューと実DBテストで検証。木原の割当には確認済みメールで初回ログインして社内ロール登録が必要

## 社内担当者一覧の担当案件数（2026-10-12）
- [x] 社内専用一覧とサイドバー導線で作業担当の対応中（完了／クローズ／失注以外）・全担当件数・完了／失注内訳を表示。件数クリックで対象案件を30件ずつ表示し案件詳細へ遷移。名前検索・更新中・エラー再試行・1分更新を実装。責任者とは別に集計
- [x] 確認済み本人メール／責任者アカウントキーだけで複数IDを合算し、案件IDを重複除外。木原未登録は作業担当0件・初回ログイン待ち、藤原の既存担当は候補外の別枠で維持。名前推測の統合／権限変更なし
- [x] 専用APIで社内・エリア制限を強制。集計にメール／金額／電話／社内メモを含めず対象案件も最小DTO。全69ファイル605テスト・型・本番ビルド成功、PC／390px実画面の件数照合・詳細・検索・社外拒否・エラー0。実案件595件と既存ユーザー権限を保持、テスト残存0。作業中の実利用者の担当／責任者／対応予定／店舗紐付け変更4件を監査し巻き戻さず保持。責任者テストの古い全体スナップショット依存を修正
- [x] 機能版5bae7d4eをチェックポイント保存・GitHub StoreOSX main同期・既存ドメインへ公開。index-CIX1gb7d.jsとInternalStaff-NpEZNaCx.jsは200・text/javascript・最終本番ビルドとバイト一致を確認。公開本人ログイン操作は未検証、認証済み開発プレビューの件数／対象案件／検索／スマホと実DB APIで検証済み

## PDFから案件登録の障害調査（2026-10-23）
- [x] ユーザー経路はPDF登録。DB接続・スキーマ整合・開発API稼働を確認、実案件640件、直近登録は2026-10-22。合成依頼PDFの初回テストはアップロードでfetch failed、署名取得／PUT通信の再試験は200。再度実アプリAPIでアップロード・AI抽出・元PDF付き案件作成まで約6.4秒で成功。診断1案件を限定削除、実案件640件・診断残存0。公開本人操作や当該PDFの再現は未確認なので原因確定・解消を断定しない
- [ ] ユーザーの失敗PDF／エラー画面を確認して原因を特定する。ソース上は社員の金額欄とAPI拒否の矛盾、AI例外後フォーム非表示、都道府県補正欄不足、非同期状態混在を確認したが当該症状との因果は未確認。本番コード・権限・モデルは変更していない
- [ ] 具体再現後、必要な最小修正と回帰／型／ビルド・実画面／API・実データ保全・既存公開／GitHub同期を行う。診断コードはアプリ外へ保管

### 横代店の添付PDFによる追加確認
- [x] 7ページ・833704バイト・非暗号化の依頼進捗更新PDFを全ページ確認。依頼番号302545-1は未登録で重複が原因ではない。実アプリAPIでPDFアップロード・AI抽出（依頼番号／店舗／住所／依頼内容）・TEST識別子のコピー保存まで約8.1秒で成功。コピー案件20790001を削除し元PDF参照も残存0、実案件640件保持。元の横代店案件は登録していない
- [ ] 添付PDFではローカル実アプリAPIの失敗を再現できず、本番での実ログイン・画面エラーは未確認。表示エラー画面と停止タイミング／ログイン利用者の確認を依頼。ファイル破損・サイズ超過・重複登録・DB不整合を原因と断定しない

## 最高管理者の案件担当変更・社内／協力業者の区分変更（2026-11-02）
- [x] 案件詳細の最高管理者専用「担当情報を変更」で社内担当者・マスタ・取引先会社／担当者／電話を確認と理由付きで同時訂正。変更前後を監査、競合時停止。元PDF／マスタ本体／状態／日付／金額／案件責任者は書き換えない
- [x] 最高管理者専用の利用者区分管理を追加。対象氏名／メール／ID・担当件数・会社リンク・エリア・変更理由・確認内容を固定して社内→協力業者／協力業者→社員を保存。最高管理者／自分／顧客の変更とowner付与は拒否、役員／管理者への自動昇格なし。0054監査テーブルをレビュー・一度適用
- [x] 変更後の社外権限で旧社内担当案件を編集できず、金額／社内情報の遮断を維持。旧担当は候補外の引継ぎ集計・同一ID維持として保持。役割・エリア変更時に認証再取得と古いキャッシュ破棄。既存の区分／業者紐付け変更APIからの抜け道を拒否。実ユーザーの権限・業者リンクは自動変更しない
- [x] 全70ファイル615テスト・型・本番ビルド成功。最終引継ぎ追加を含む3ファイル20件も成功。独立ブラウザの合成対象で区分変更／取消／旧社内担当保持／変更後セッション非公開／社員戻し／担当訂正／他項目不変／監査／非owner拒否／PC・390pxを検証、画面エラー0。全fixture清掃後実案件677件・TEST/HIST案件／今回テスト業者／テストユーザー／監査0を確認。PDF登録の当該画面エラーは別件確認待ちのまま
- [x] 機能版e18e8d4dをチェックポイント保存・GitHub StoreOSX mainへ同期し、既存公開ドメインへ再公開。index-Dtvhdz4z.js／OwnerPeople-D0e5Faol.js／CaseDetail-BCYq6N4M.js／InternalStaff-cnpwX-QU.jsは200・JavaScript・最終ビルドとバイト一致。公開本人ログイン実操作は未検証、認証済み開発実画面と実DBテストで検証。GitHub pushの既存依存関係警告（7 critical等）は別途監査要、今回依存ライブラリの変更はなし

## 失注の選択・理由入力ができない不具合（2026-11-02）
- [x] 詳細編集の失注選択肢漏れと表形式のクリック不可表示を修正。詳細に「失注にする／失注前の状態へ復活」を追加、一覧3形式・県別カードを理由付きダイアログへ接続。ダッシュボードも失注理由4区分を直接タップするラジオに変更。その他詳細必須・キャンセル・保存中・失敗時入力保持・スマホ縦スクロールを維持
- [x] 理由付き失注／専用復活に統一し、通常更新・進捗強制・チェックリスト自動遷移・報告付き完了からの迂回を拒否。失注前の全7状態へ復活可能、工事完了日と進捗／担当／予定日を変更しない。社員以上・エリア・社外拒否を維持。既存の失注日流用データを推測で修正せず、DBスキーマ変更なし
- [x] 全71ファイル636テスト・型・本番ビルド成功。実ブラウザで合成対象1件の詳細／一覧カード・コンパクト・表の4理由タップ／補足必須／取消／保存／復活とPC・390pxを確認、画面エラー0。fixtureを清掃し実案件677件の全列ハッシュが作業前と一致、TEST/HIST候補0
- [x] 失注修正版f441a894を既存ドメインへ公開・GitHub StoreOSX main同期。index-C2KnjYvL.jsとCaseDetail-DMMUhnO_.jsは200・text/javascript・本番ビルドとバイト一致、デプロイ成功通知も確認。公開本人操作は未検証、認証済み開発実画面とAPIテストで検証済み。既存依存のGitHubセキュリティ警告は残存し今回の依存変更なし

## 最高管理者による業者入替・登録名変更・社員／管理者変更（2026-11-02）
- [x] 利用者管理を社員／管理者／役員／協力業者の任意切替と登録名変更へ拡張。adminは全エリア・役員と社員は選択エリア、利益はownerのみを維持。自己／既存ownerの降格・owner付与・顧客区分変更は拒否。理由・固定確認・旧値照合・監査付き専用APIへ統一、旧画面はエリア編集専用
- [x] 0055でusers.name_overrideと監査enum末尾2区分を追加し、生成／レビュー／実DBへ一度適用。OAuth再取得でも登録名保持、担当候補と本人集計へ反映。認証メール／OpenID／5名の本人キーは維持。登録名の空白・上限・競合・重複監査を検証
- [x] 協力会社の入替管理をowner専用に追加し、会社名・有効状態・ログイン担当の占有リンク入替／解除を確認・理由・監査付きで編集。会社ID・既存案件・写真／報告書・旧利用者の他会社リンク／役割を保持。無効化とログイン解除の違いを明示。通常会社編集の禁止userId誤送信も修正。認証再取得で名前・役割・エリア・自社リンク変更を検知し旧画面キャッシュ破棄
- [x] 全72ファイル643テスト・型・本番ビルド成功、最終説明と背景再確認変更後も型／ビルド成功。独立実ブラウザで合成対象の名前変更／取消／再表示、社員→管理者→社員、会社名／占有ログイン入替／取消、旧業者の開いた担当画面から対象消失、新業者の担当のみ・金額非公開・社内API拒否、PC／390pxと画面エラー0を確認。fixture／監査残存0、実案件678件全列・会社49件全列・既存44ユーザーの名前／役割／業者リンク／エリアを保持（ログイン時刻のみ更新）
- [x] 機能版a5b507f9をチェックポイント保存・GitHub StoreOSX mainへ同期し、既存公開ドメインへ公開。index-Dy3bSn9I.js／OwnerPeople-BPHH9aqE.js／OwnerPartners-DkthP3EC.js／InternalStaff-D7jBHmfm.jsは200・text/javascript・最終ビルドとバイト一致を確認。公開本人ログイン操作は未検証、認証済み開発実画面と実DB APIで検証。既存GitHub依存警告172件（critical7等）は未解消・今回は依存変更なし。PDF登録の以前の当該画面エラー3残件は確認待ちのまま

## 依存ライブラリ重大セキュリティ警告7件の対応（2026-11-03）
- [x] 現行lockfile監査でcritical 7件を再現し、6ライブラリの経路と公式修正版を特定。GitHub Dependabot詳細APIは403のため個別警告との照合・閉鎖確認は未検証と区別する
- [x] DOMPurify 3.4.17・fast-xml-parser 5.11.2・proxy-addr 2.0.8・tar 7.5.22へ同一メジャー更新。Vitest 4.1.10で旧Tinypool依存2警告ごと除去。pnpm10.4／新環境双方の同一解決設定と既存Wouterパッチを維持。dismiss・監査除外・DB変更・実利用者権限変更なし
- [x] 再監査critical 7→0（high65→51・moderate98→68・low21→8）。pnpm audit:criticalと監査不能時エラーを追加、凍結lock再インストール成功。既存72ファイル643テスト＋追加セキュリティ4テスト・型・本番ビルド成功。写真入り現調／完了PDFの390px保存・手入力owner／社員のPC／390px保存を実画面確認。実案件678件全列・会社49件全列・44ユーザーの権限／名前／業者リンクを保持、ログイン時刻のみ更新。テスト残存0
- [x] df4035b3をGitHub StoreOSX mainへ同期し既存ドメインへ公開、デプロイ成功通知を確認。index-DkHDBnsu.js／CaseNew-D06-uPtm.js／CaseDetail-DALE-Rhy.js／CaseReport-Dxf_A0Za.js／CompletionReport-Bp0O4egK.js／PdfPreviewModal-DldMRgce.js／vendor-pdf-qUOlKPGf.jsは全7ファイル200・JavaScript・SHA256一致。開発サービスも再起動し認証API正常。最終記録68f942c0のpushでGitHub再集計127件（high50・moderate69・low8、critical0）を確認し、当初の重大7件表示から解消。個別API詳細は403で未取得、GitHub集計とローカル監査（high51・moderate68・low8）は別の集計として記録
## 手入力の案件登録ができない追加申告（2026-11-03）
- [x] PDFとは別経路でCaseNew→登録API→DB保存を確認。最高管理者PC・社員390pxでAPI200・詳細遷移・保存済み合成2案件を確認し関連データごと清掃。セキュリティ修正版でも登録成功、実案件の代理登録や不要な業務ロジック変更はしない
- [ ] 今回の実画面のエラー文／スクリーンショット、依頼番号・店舗名の確認待ち。現在は再現せず原因未特定のため、手入力登録障害を修正済みとは断定しない

## 最高管理者専用の社員・管理者・役員の追加／退職管理（2026-11-03）
- [x] 三好さん（owner）専用の「社員追加・退職管理」/settings/staffを実装。名前・メール・3区分・閲覧エリアの事前登録と初回OAuthメール紐付け、ログイン待ちの取消・再開を追加。0056の追加SQLを生成・レビュー後に一度適用。架空ID・パスワード・通知メールは作成しない
- [x] 履歴保全型の削除（退職）・復帰を理由・確認・監査・競合防止付きで実装。owner本人／他ownerは停止不可。既存JWT・OAuth再ログイン・通常APIを停止判定で拒否し、案件と旧担当は引継ぎ枠に保持。案件新規・一括取込・ルートにも新規割当の停止ガードを追加。共有済みカレンダートークンは本人別失効できない既存の制約を確認画面と手順に明記し、無断で全購読者の設定を変えない
- [x] 合成対象でPC／390pxの追加・取消・再開・退職・復帰・確認キャンセル・既存セッション画面の失効を実操作検証。初回紐付けは認証済みプロフィールを受ける保存処理で検証（外部OAuthの実本人追加は未実施）。全74ファイル660テスト・型・本番ビルド・重大監査0。実案件678件全列・会社49件全列・利用者44名の名前／権限／停止状態を維持、ownerのログイン時刻だけ更新。テスト案件／利用者／事前登録残存0。利用手順をdocs/staff-lifecycle-20261103.mdへ保存
- [x] a2dabc5aを既存GitHub StoreOSX mainへ同期し既存ドメインへ公開。index-OwN_Sk2z.js・OwnerStaff-_TVMK20r.js・CaseDetail-DoFmuMgA.js・InternalStaff-BwUdL4oT.jsは4ファイル全て200 JavaScript・最終ビルドとのSHA256一致。公開ログイン後の実本人操作は未認証のため未実施とし、認証済み開発プレビューと実APIで検証。ガイドへ公開確認と共有URL制約を記載

## 案件責任者5名の入替管理（2026-11-14）
- [x] owner専用の「案件責任者の入替」/settings/responsibilityを追加。在籍中の社内ユーザーから5名を選択、理由・変更前後の確認・監査・version競合防止付きで保存。ログイン権限・金額権限を自動変更しない
- [x] 固定5名を現行/過去名簿へ移し、新規・一覧・詳細・一括割当・未決定アラート・本人集計を連動。旧案件と履歴は自動付替えせず、旧キー再選択と旧本人の一括割当を拒否。汎用設定APIとDB保存からの名簿/本人設定上書きも遮断し、保存後の本人別IDも同じ人物キーに照合
- [x] 0057の型拡張と名簿監査テーブルを生成・レビュー・一度適用、journal/実列確認。実名簿は変更せず、ロールバック内の入替保存・本人別ID・競合拒否とPC/390pxの選択・確認・取消・保存状態を検証。全76ファイル677テスト・型・本番ビルド成功、重大監査0（他の警告は残存）。実案件713件の全列と会社50件全列は不変。利用者50名は2名のログイン時刻だけ変化し名前/権限/停止は不変、テスト残存0。共有DBロックと収支集計テストを分離し実マスタ可変件数の権限テストも修正
- [x] 72756777をGitHub StoreOSX mainへ同期し既存ドメインへ公開。index-gENwCM7S.js・OwnerResponsibility-DcqV1PBs.js・CaseDetail-BTbnCIQS.js・CaseNew-DDwe8i_3.js・MyCases-DT62BPMZ.jsの5ファイル全て200 JavaScript・最終ビルドとバイト/SHA256一致。実本人の公開ログイン操作は未認証のため未実施、開発プレビューと実APIで検証。操作手順・旧責任者保持・検証範囲をdocs/responsibility-roster-20261114.mdへ保存

## 案件詳細の対応予定日入力（2026-12-08）
- [x] 基本情報へ既存APIを使う対応日入力欄を追加。通常は対応予定日、緊急・漏電は初回対応実績として区別し、設定・変更・解除・履歴・保存中表示を維持。DB列や案件の自動変更なし
- [x] 社内・エリア認可と社外非公開、他日付・ステータス不変、一覧同期を回帰検証。合成対象のPC/390pxで設定・変更・解除・取消・失敗時入力保持を検証。型・全体テスト・本番ビルド・実データ差分確認
- [x] 機能版f5c5c342を既存GitHub mainへ同期し既存ドメイン公開。index-VXM7a6x1.jsとCaseDetail-_ukGRaTZ.jsは200 JavaScript・本番ビルドとバイト/SHA256一致、対応予定日カードの配信文言を確認。操作ガイドdocs/detail-response-date-20261208.mdへ検証・公開範囲を記録。公開本人保存は未検証、以前の登録障害の画面確認待ちは維持
