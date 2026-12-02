# EC共通writer接続の隔離アダプター

開始HEAD: `222a63fc0119567d740b0d7e67c47c6fcd7811bc`（Draft #42）。

`operations-adapter.mjs` は手動数量、複数明細棚卸、既存制作タスク完了、選択無地入荷をSales-Manager #127の共通 `operation-client` / `executeOperation` に接続する。client注入による隔離compositionだけで、実HTML・既存manual設定null・60件の保護回帰を変更しない。直書きfallbackなし。

制作/材料/タスク、入荷/発注残はserver transactionで確定。order目的の制作で完成品を増やさない。未知数量/材料/制作方法は補完しない。stock目的の新規SKU作成、手動追加制作、シート入荷等の実UI移植は残工程。

同じ親にSales-Manager/T-shirts-Stock/Accessoriesを配置してSales内 `isolated/method-b/operations.test.mjs` を実行する。最終新規34 + 既存Emulator97 + 保護回帰60 = 191 PASS、FAIL0/SKIP0。詳細・raw証拠・未検証範囲は [Sales報告](https://github.com/ICELOLLYjp/Sales-Manager/blob/codex/ec-shared-writer-20261027/docs/EC_OPERATIONS_ISOLATED_20261202.md)。旧PHP fixture不足の20件は合格に含めない。

正式authority/独立restore anchor未確定。固定demo Emulator専用。実在庫接続・Rules変更・配備・mergeなし、追加月額固定費0円。
