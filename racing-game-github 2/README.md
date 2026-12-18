# 小車手記憶大獎賽

給幼兒在平板玩的寫實 3D 方程式賽車遊戲，用來練習視動整合：在駕駛艙視角裡閃避障礙物和其他賽車，跑進前三名才過關，同時記住路邊看板上的圖片。

## 放上 GitHub Pages

1. 在 GitHub 建立一個新的 repository（例如 `racing-game`），設為 Public。
2. 把這個資料夾裡的**所有檔案**上傳到 repository 的最上層（index.html 要在最外面）。
3. 到 Settings → Pages，Source 選 `Deploy from a branch`，Branch 選 `main`、資料夾選 `/ (root)`，按 Save。
4. 等 1～2 分鐘，網址會是 `https://你的帳號.github.io/racing-game/`。

## 共享看板圖片

把圖片放進 `my-pics` 資料夾（JPG、PNG、WebP），所有打開網站的人都會看到。

- 檔名就是圖片名稱，例如 `蘋果.jpg`。開頭的數字會被忽略，例如 `01-蘋果.jpg`，方便排序。
- 新放進去的圖片會自動加入每條賽道的看板；老師可以在「老師設定」取消勾選。
- 建議每張圖小於 500 KB，載入比較快。
- `貓咪範例.jpg` 是示範用，可以刪掉。
- 用網頁上傳圖片：進入 `my-pics` 資料夾 → Add file → Upload files。
- 如果網址不是 `帳號.github.io/專案名稱` 的格式（例如自訂網域），請在 `my-pics/list.json` 列出檔名：`["蘋果.jpg","香蕉.jpg"]`。

## 注意

- 老師設定、遊玩紀錄和獎盃存在每台裝置的瀏覽器裡，不會在裝置之間同步。
- Public repository 的圖片任何人都看得到，請不要放孩子的照片或名字。
- 老師設定入口：首頁右上角「老師設定」要按住約 1 秒。

## 素材來源

- 蔬果照片：Fruits-360（CC BY-SA 4.0，已調整亮度與留白）
- 貓、咖啡、火箭照片與草地、碎石材質：scikit-image 資料集
- 魚、酪梨、水壺、路燈、玩具車、收音機、相機、椅子：Khronos glTF Sample Assets（CC0）
- 樹木：以 ez-tree（MIT）產生；3D 引擎：three.js r147（MIT）
- 車隊與車手為原創設計
