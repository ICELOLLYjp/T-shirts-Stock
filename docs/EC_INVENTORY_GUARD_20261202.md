# EC共存在庫保護 — 2026-12-02

既存Draftの共通A1 moduleに、reservation marker/ledgerが存在する正本を旧writerで変更しない拒否を追加した。3repoで同一内容。旧配備版/Rules/Adminを遮断した証拠ではなく、予約管理開始後の通常業務API移行は未完了。実在庫・配備・Rules・費用・merge変更なし。

T-shirtsでは結果照会/再試行の409でUNKNOWN intentを消さない修正と、shared欠落時の端末データによる自動初期化停止を追加。Accessoriesは共通moduleのみ。通常の予約未導入fixtureの機能は回帰確認。

3repo合成試験合計60 PASS / 0 FAIL / 0 SKIP。Firestore Emulator・実ブラウザ・独立restore anchorの確認は今回未実施。正式ledger/authority/gate/restore anchorは未確定で推測していない。

経路表、mainとの差、全試験ログ、公開までの残工程、Work読取/切替/切戻しパケットは [Sales-Manager作業記録](https://github.com/ICELOLLYjp/Sales-Manager/blob/codex/ec-shared-writer-20261027/docs/EC_INVENTORY_GUARD_20261202.md) を参照。
