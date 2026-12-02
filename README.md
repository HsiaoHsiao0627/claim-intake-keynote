# 理賠案件預測與防詐系統｜決賽簡報

8 分鐘、18 頁的動態簡報（外加 2 頁 Q&A 備用）。React + Vite + Framer Motion，1920×1080 固定舞台，為大型會議廳的投影設計。

隊伍：理賠玲錯誤，一定喬到斌果　｜　東吳大學　資管四A 蕭姵萱　×　財精三A 蔡盛棋

## 線上版

**https://hsiaohsiao0627.github.io/claim-intake-keynote/**

push 到 `main` 會自動 build 並部署（`.github/workflows/deploy.yml`）。現場用這個網址就不必在筆電上跑 dev server，臨時換機器或用手機熱點也能開。

加 `?static=1` 同樣可以關掉動畫輸出 PDF。

## 本機執行

```bash
npm install
npm run dev
```

| 用途 | 網址 |
| --- | --- |
| **正式播放（有動畫）** | `http://localhost:5173/` |
| 單頁靜態檢視 | `http://localhost:5173/?static=1` |
| 全部 20 頁平鋪（列印用） | `http://localhost:5173/?print=1` |

## 輸出 PDF

`?print=1` 會把 20 頁垂直平鋪，每頁剛好 1920×1080、動畫全部攤平成最終狀態。瀏覽器直接 Ctrl-P 就能存成 PDF，或用 headless Chrome：

```powershell
Start-Process -FilePath "C:\Program Files\Google\Chrome\Application\chrome.exe" -ArgumentList @("--headless=new","--disable-gpu","--no-sandbox","--user-data-dir=C:\Windows\Temp\chromepdf1","--no-pdf-header-footer","--virtual-time-budget=30000","--print-to-pdf=C:\Windows\Temp\deck-export.pdf","http://localhost:5173/?print=1") -Wait -NoNewWindow
```

輸出為 1440×810 pt（16:9）、文字可選取。輸出路徑不能有空白，`Start-Process` 會把含空白的參數拆開，Chrome 會誤判成多個網址而失敗——先輸出到 `C:\Windows\Temp` 再搬走。

`?static=1` 會關閉所有動畫、把每頁攤平成最終狀態，控制列會顯示「靜態模式」標籤。看到那個標籤就代表動畫是被刻意關掉的。

## 操作

| 鍵 | 作用 |
| --- | --- |
| `空白鍵` / `→` | 推進一個段落；該頁段落跑完才換頁 |
| `←` / `Backspace` | 倒退一個段落 |
| `↑` `↓` | 整頁跳轉 |
| `R` | 重播本頁 |
| `N` | 講稿抽屜（含配速與逐段提示） |
| `G` | 18 頁總覽 |
| `F` | 全螢幕 |
| `H` | 固定隱藏控制列 |

控制列與游標在滑鼠靜止 2.2 秒後自動淡出。

## 結構

```
ACT 1  問題        P1–P5    0:00–1:28
ACT 2  系統怎麼運作  P6–P9    1:28–3:38   ← 系統架構圖在 P7
ACT 3  實機三案      P10–P12  3:38–5:28
ACT 4  實證與規模    P13–P18  5:28–8:00
備用   Q&A           P19–P20  不計入 8 分鐘
```

備用頁：P19 資料切分表、P20 效益數字的計算式與假設。被追問時才跳過去（按 `G` 總覽選取）。

每頁的配速、段落數與講稿都在 `src/data/slidesData.ts`。

## 設計系統

色票與字體取自產品 demo（`public/demo/tpl_motion_demo.html`），讓簡報與系統畫面看起來是同一件作品。

| 用途 | 色值 |
| --- | --- |
| 頁面底色 | `#FAF9F5` 象牙白 |
| 區塊填色 | `#F0EEE6` 米色 |
| 主文字 | `#141413` |
| 次文字 | `#73726C` |
| 分隔線 | `#E3DED3` |
| 強調色 | `#D97757` 陶土 |
| 系統 UI 綠 | `#0F5C56` |

**配色規則**：陶土是簡報的顏色，墨綠只在真實系統畫面裡出現 —— 觀眾會自己學到綠色代表「那是真的在跑的東西」。唯一例外是 P9 三色分流，那頁的顏色本身就是內容。

字體全部使用宋體（Noto Serif TC → Source Han Serif TC → SimSun）。控制列與講稿抽屜維持無襯線，因為那是給講者看的介面，不會投出去。

字級以 1920×1080 舞台為基準，標題 84px、內文 30–40px，**全場沒有任何一個字小於 24px**。

## 實機畫面

P10–P12 右側不是截圖，是把產品 demo 用 iframe 嵌進來，透過它的 `window.__demo` API 驅動，每頁持續輪播該案件的完整片段：

| 頁 | 案件 | 輪播區間 |
| --- | --- | --- |
| P10 | 文件齊全 → 自動放行 | 9 – 43 秒 |
| P11 | 失能 7 級 → 轉人工 | 44.5 – 68.5 秒 |
| P12 | 不在承保範圍 → 擋下 | 69.5 – 90 秒 |

P9 右側則是凍結的單格畫面，用來佐證三位代理人各自寫下的判斷。

`public/demo/tpl_motion_demo.html` 是 `claim-intake-v2` 的 demo 複本，只加了一項修改：`?still` 參數（凍結播放、隱藏控制列）。畫面上的秒數維持原始值，簡報的時間以 demo 為準，不是反過來。原始檔未更動。

## 資料與免責

簡報引用的理賠資料為某產物保險的真實資料，個人資料已去識別化；demo 畫面中的姓名、保單號碼、金額與引用均為虛構示範資料。

數字口徑：
- 單件初審時間以 demo 實測為準（第三人責任險 1 分 48 秒 – 2 分 23 秒），對照人工初審 3 小時。
- 70% 與 45,000 小時為**預估／模擬值**，不是量測值；計算式與假設列在 P20。
- 關鍵未知數是**自動放行率／轉人工率**，尚未量測。P15 的「零漏放」需與該比率一併判讀。

待補：P8 兩個險種的實際條號與判決字號目前以類別標籤呈現（保單條款／失能鑑定／民事判例等），尚未填入真實編號。

## 技術

- React 18 + TypeScript + Vite 6
- Framer Motion（段落動畫）
- 舞台固定 1920×1080，依視窗等比縮放
- `src/components/MotionPrimitives.tsx` 的 `Build` / `BuildMask` 由 `step` 驅動，不吃計時器 —— 動畫跟著講者的節奏走，不會跑在講者前面
