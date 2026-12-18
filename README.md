# 小車手記憶大獎賽

給幼兒在平板玩的寫實 3D 方程式賽車遊戲，用來練習視動整合：在駕駛艙視角裡閃避障礙物和其他賽車，跑進前三名才過關，同時記住路邊看板上的圖片。

## 放上 GitHub Pages

1. 建立新的 Public repository（例如 `racing-game`）。
2. 用「uploading an existing file」把所有檔案一次上傳（不需要資料夾）。
3. Settings → Pages → Deploy from a branch → `main` / `(root)` → Save。
4. 網址：`https://你的帳號.github.io/racing-game/`

## 共享看板圖片

上傳檔名以「看板-」開頭的圖片（JPG、PNG、WebP），所有打開網站的人都會看到。
例如 `看板-蘋果.jpg` 會顯示為「蘋果」；`看板-01-蘋果.jpg` 可以用數字排序。
`看板-貓咪範例.jpg` 是示範用，可以刪掉。建議每張圖小於 500 KB。
自訂網域時，請在 `pics.json` 列出檔名：`["看板-蘋果.jpg"]`。

## 注意

- 老師設定、遊玩紀錄和獎盃存在各裝置的瀏覽器裡，不會同步。
- Public repository 的圖片任何人都看得到，請不要放孩子的照片或名字。

## 素材來源

- 蔬果照片：Fruits-360（CC BY-SA 4.0，已調整亮度與留白）
- 貓、咖啡、火箭照片與草地、碎石材質：scikit-image 資料集
- 魚、酪梨、水壺、路燈、玩具車、收音機、相機、椅子：Khronos glTF Sample Assets（CC0）
- 樹木：以 ez-tree（MIT）產生；3D 引擎：three.js r147（MIT）
- 車隊與車手為原創設計
