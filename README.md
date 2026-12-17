# Ride in peace 51.04 通勤排行榜

## 部署到 Netlify

1. 解壓縮後，將 public、netlify、netlify.toml、package.json、package-lock.json 放在同一個 GitHub 儲存庫的根目錄。可用 GitHub 網頁的 Add file → Upload files 上傳，保留資料夾結構。
2. 在 Netlify 選 Add new project → Import an existing project，選擇 GitHub 與該儲存庫。保留根目錄的 netlify.toml 設定，按 Deploy。
3. 部署完成後，用同一個正式網址分享給玩家。開啟首頁應出現「公開榜前 100 名」。在網址後加 /.netlify/functions/scores 可檢查連線，新站會回傳 []。
4. 更新時繼續部署到同一個 Netlify 專案。Netlify Blobs 的 commute-v1 儲存區隨站台保留。建立新站會有不同排行榜。

單獨上傳 HTML 或把 public 拖到 Netlify Drop 會缺少後端。此版本需要 Functions 與 Blobs，不必自行提供資料庫金鑰。使用量依 Netlify 方案計費。

## 遊玩與資料

輸入公開暱稱，按 W 加速，S 煞車，A、D 轉向，停穩後 R 後退。第十個街區的綠色光柱是打卡車格。完成時自動登錄。連線異常請在結算頁按重試，同一筆成績不重複登錄。

每局時限為起點到目的地的直線公尺數 × 3.6 ÷ 50 × 3 秒。依剩餘毫秒由多至少排名，顯示到百分之一秒，負數表示遲到。同分依先登錄者在前。保留前 100 次成績，同名可以多次上榜。罰款與遲到扣薪分開計算，皆不影響排名。

暱稱、剩餘時間、罰款及隨機成績編號可公開讀取，請避免輸入真名。這是休閒榜，伺服器會檢查格式、數值範圍和重複編號，但不驗證整段騎乘過程，不適合有獎競賽。

## 手機橫向操作

手機開啟網頁後橫放。左下圓形搖桿左右拖動，幅度越大轉向越快，放手後停止轉向並保持車頭方向。右下為喇叭、倒車、油門。行進中按倒車可煞車，停穩後放開即可停車，繼續按住則會後退。支援同時轉向和加油。
