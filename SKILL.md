---
name: lynn-slide-design
description: Use when making slides in Lynn's style (dark bg, electric blue, lime, mascot cover) — 簡報, 課程簡報, 投影片, 講義, PPTX, Google Slides — or checking slide copy against its writing rules.
---

# Lynn 簡報設計規範（v4）
*風格＝近黑底 + 電光藍 + 萊姆點綴、角色群封面、深淺三明治。v2 經 64 頁課程簡報實戰驗證（2026-08），v4 換上角色群封面／章節頁／封底（2026-12）。*

**產線**：直接用 pptxgenjs 產出可編輯 `.pptx`（單一來源），不做 HTML 設計稿。
**頁型庫**：`templates/helpers.js` 是驗證過的座標與元件，**優先取用，別重造**。
**如果環境裡有內建 `pptx` skill，一併載入**——pptxgenjs 的防雷清單（hex 不帶 #、shadow 物件不共用、stacked chart 的 dataLabelPosition 等）在那邊，本檔不重複。

---

## 開工前先問（第一次使用時）

封面、封底會出現講師署名與聯絡方式。**開工前先問使用者**：

1. 講師姓名（封面頁尾、封底）
2. 職稱或單位（例：`企業 AI 導入顧問`）
3. 封底要放的聯絡管道（一個就好，通常是 Email）

沒拿到就用 `⚑ 講師名`、`⚑ 職稱`、`⚑ Email` 佔位，交付時提醒使用者替換。**不要自己編名字或信箱。**

## 色盤（定案，勿改）

| 色碼 | 角色 |
|---|---|
| `#1A1A1A` | **主色**：封面底、深色頁、淺底文字主色 |
| `#4461E4` | **重點**：強調字、重點圓圈、大數字、對照重點欄 |
| `#71CFFA` | 深底上的說明文字、eyebrow |
| `#E4FDB8` | 淺底的一般圓圈 / 色塊（配深字） |
| `#D8E63C` | 深底大數字（章節編號、練習頁時間）、封底聯絡方式——**只在深底** |
| `#F7F7F7` | 內容頁底 |
| `#67727E` | 次要文字 |
| `#FF8AC8` | **角色專用**：角色群裡的粉紅半圓。不當文字色、不當一般色塊 |

**硬規則**：
- **兩個黃綠（`#E4FDB8` / `#D8E63C`）不同頁出場**——亮的只在淺底、萊姆只在深底。同頁出現會打架。
- 淺色三色（黃綠 ×2、天藍）**只配深字**，永遠不當深底上的內文色（例外：天藍當深底說明文字是設計角色，OK）。
- 主色 `#1A1A1A` 別因「太黑」調亮——這組視覺的辨識度就在近黑。

## 版面語言

- **角色群**：封面、章節頁、封底右側的幾何角色（灰柱、萊姆拱門、藍色方塊、黑圓、天藍方塊、粉紅半圓，白色短直線是眼睛）。座標存在 `helpers.js` 的 `MASCOT_COVER` / `MASCOT_DIVIDER` / `MASCOT_CLOSING`，**由 `cover()` / `divider()` / `closingPage()` 自動畫上，不要手調座標、不要自己加畫新角色**。部分圖形超出右界是刻意出血。
- **圓形母題**：內容頁的裝飾語彙。淺底頁用小色圓當 icon 位、數字圈。**貫穿全份**，別中途換語彙。
- **禁止**：色條、邊條、footer bar、標題底線、頁碼 chrome——一律不畫（AI 簡報既視感的來源）。識別靠色盤、角色群和圓形母題，不靠框架元素。
- **深淺三明治**：深底＝封面、章節分段、練習、QA、封底；淺底＝內容頁。**每 8–12 頁要有一次深底頁**重置節奏，最長連續淺底段別超過 7 頁。
- **淺底頁的卡片**：白底 `#FFFFFF` + 陰影（helpers 的 `card()`），襯在 `#F7F7F7` 上。深底資訊卡用 `#2A2A2A`。
- **每頁至少一個視覺元素**（圓、卡、大數字），純文字頁不合格。
- **比重**：主色系佔六到七成，電光藍當唯一強調，黃綠是點綴——三色平分＝沒有主色。

## 字體與字級

- **一律 `Noto Sans TC`，單一名稱**（pptxgenjs 不吃 font stack）。字重**只用 400 / 700**（`bold:true`）——PPTX 格式表達不了 800/900，寫了會退回 700 造成預覽與交付不一致。
- 本機要裝 **static 版**（`NotoSansTC-Regular.ttf`、`NotoSansTC-Bold.ttf`，Google Fonts 下載包裡的 `static/` 資料夾）。**只裝 variable font 版的話，PowerPoint 只看得到 Thin**，會合成假粗體。
- 畫布 = `LAYOUT_WIDE`（13.333 × 7.5 in），字級直接寫 pt。**給觀眾看的字一律 ≥ 20pt**：

| 元素 | pt |
|---|---|
| 封面大標 | 44 |
| 封面副標 | 22 |
| 分段頁章節名 | 40（編號 88、說明 22） |
| 內容頁主標 | 32 |
| 內容頁副標題 | 24（強調段藍粗體） |
| 列表項標題 | 22 |
| 敘述內文（下限） | **≥ 20** |
| 大數字 | 88–130 |
| eyebrow・卡片小標 | 20 |
| 封面頁尾署名 | 13（唯一例外，屬 chrome） |

- 行距：多行敘述 `lineSpacingMultiple: 1.25–1.4`；大標不設（單行）。
- 20pt 放不下 → 刪字或拆頁，不要縮字。

## 頁型庫（`templates/helpers.js`）

```js
const { init } = require("<skill 路徑>/templates/helpers.js");
const H = init();
// { p, C, F, base, circle, card, title, band, numRows, divider, exercisePage,
//   recapPage, qaPage, termPage, cover, closingPage, pageCount }
// ... 組頁 ...
H.p.writeFile({ fileName: "deck.pptx" });
```

工作專案裡要先 `npm install pptxgenjs`（helpers 從目前資料夾的 `node_modules` 找）。

| 函式 | 頁型 | 用途 |
|---|---|---|
| `cover(org, title, sub, footer)` | 封面（深） | 主辦單位 eyebrow + 大標 + 副標 + 頁尾署名（`講師名 ｜ 職稱 ｜ 日期`），右側角色群 |
| `divider(num, name, desc)` | 章節分段（深） | 萊姆大編號 + 右下角色特寫，每 8–12 頁一次 |
| `closingPage(thanks, cta, contact, nameLine)` | 封底（深） | 謝詞 + 一句行動呼籲 + 一個聯絡管道 + 署名，右側角色群 |
| `title(s, t, subSegs, dark)` | 標題＋副標題 | `subSegs = [[文字, 是否強調], ...]`；回傳內容起始 y（有副標 2.35、沒有 1.7） |
| `numRows(s, items, hotIdx, y0, dy)` | 數字圓圈列（淺） | 重點清單、步驟、原則；hotIdx 藍圈強調 |
| `termPage(h1, cards)` | 2–3 欄卡（淺） | 名詞卡、工具卡、角色卡 |
| `exercisePage(t, task, 分鐘, 單位, 分組, 產出物)` | 練習（深） | **產出物不准空著** |
| `recapPage([三條重點])` | 章末重點（淺） | 每章結尾必放 |
| `qaPage(t, 分鐘, desc)` | QA / 休息（深） | 大數字分鐘 |
| `band(s, [[文字, 是否強調]], y)` | 底部結語 | 保留備用；預設改用 `title()` 的副標題收重點 |
| `base / circle / card` | 積木 | 自組版面時用 |

自組新版面時守住：齊左 x=0.9、右界 x=12.4、卡片間距 0.35–0.45。

## 課程體裁（做課程簡報時）

- 骨架：封面 → 講師 → 帶走什麼 → 流程 → 約定 → 各章（分段 → 內容 → 練習 → recap）→ QA → 行動承諾 → 封底。
- **每章要有出口**（recap 或結語收束）；**教做法的章節後面接練習頁**。
- 練習頁欄位：任務 / 時間 / 分組 / **產出物**——寫不出產出物＝練習沒設計好。
- **數字紀律**：來源衝突先求證；**真實專案的成效數字不編造**，質性描述或留空給使用者填。
- 截圖：可以放真截圖、**不准畫假介面**；裁到重點區域；角落標日期（介面會改版）。

## 書寫規範（產出文案一律遵守）

1. 中文字、中文標點一律全形；唯獨**括號用半形 `( )`、前後加半形空格**。
2. 英文、數字半形；中英文接續處加半形空格。
3. 概數成數用國字（「五成」）；百分比半形（`35%`）；金額 `10 萬` / `NT$5,000`。
4. **AI 產品名大小寫**：`ChatGPT`、`OpenAI`、`Claude`、`Anthropic`、`Gemini`、`GitHub Copilot`、`Midjourney`、`Hugging Face`、`n8n`、`Zapier`、`Perplexity`。不確定先問，勿臆測。
5. **術語一致**：首次出現「中文 ( 英文 )」，之後全篇統一——提示詞（不用「咒語」「指令」）、`LLM`、`Agent`（不譯）、`RAG`、`token`（不譯）、微調、幻覺、脈絡長度。**開場問一句客戶內部有無既定用語，有就整份覆蓋。**
6. **不要 AI 腔**：避開對仗金句、自問自答式標題、自創成語、沒有根據的說法。

## 身分與聯絡

- 講師署名、職稱、聯絡方式一律用使用者給的（見「開工前先問」）。
- 合講課程：封面與封底列出共同講師（如 `講師 A ｜ 講師 B`），聯絡窗口只放一個。
- 封底只放一個聯絡管道 + 一句行動呼籲（例：「來信說明部門與流程，回你盤點清單」）。

## 產出與轉檔（單一來源）

> **🔒 交付檔一律可編輯 `.pptx`，嚴禁把投影片截圖成圖片交付。** 這保護的是母檔可維護性——半年後改一頁不用重做整份。

1. **產出**：pptxgenjs 腳本 → `.pptx`（母檔）。
2. **QA 出圖**（macOS＋PowerPoint）。注意三件事：
   - 檔案放一般資料夾——PowerPoint 的 AppleScript 開不了 `/private/tmp` 或隱藏資料夾（`.xxx`）裡的檔，會回 -9074。
   - **按檔名指定簡報，絕不用 `active presentation`**——使用者可能正開著別的簡報，用 active 會匯出錯檔，甚至把對方沒存的簡報關掉。
   - 先確認檔案存在再 open（開不存在的檔會讓 PowerPoint 卡住）；同名檔若已開著，先關掉自己產的那份再開。
   ```bash
   osascript -e 'with timeout of 150 seconds
   tell application "Microsoft PowerPoint"
     open POSIX file "<絕對路徑>/deck.pptx"
     delay 5
     set pres to presentation "deck.pptx"
     save pres in POSIX file "<絕對路徑>/deck.pdf" as save as PDF
     close presentation "deck.pptx" saving no
   end tell
   end timeout'
   # 出圖（沒裝 pymupdf 可用：uv run --with pymupdf python ...）
   python3 -c "import pymupdf; d=pymupdf.open('deck.pdf'); [pg.get_pixmap(dpi=96).save('pg-%02d.png'%(i+1)) for i,pg in enumerate(d)]"
   ```
   匯出後確認 PDF 頁數等於腳本產出的頁數。
3. **視覺 QA 必做**：逐頁看圖——溢出、重疊、對比（白字壓亮色？）、黃綠同頁、角色群壓到文字。**沒看過的稿不要交。**
4. **交付前嵌入字型**（Windows 端多半沒有 Noto Sans TC）：PowerPoint 開啟 → 偏好設定 → 儲存 → 勾「在檔案中內嵌字型」→ 另存。pptxgenjs 做不到這步。
5. **Google 簡報**：`.pptx` 上傳 Drive → 「用 Google 簡報開啟」。`Noto Sans TC` 在 Google 字體庫裡，不會被換。

## 常見錯誤

- **手調或重畫角色群** → 一律用 `cover()` / `divider()` / `closingPage()` 內建的座標。
- **標題或副標寫太長壓到角色群** → 封面文字區寬 6.6 in、章節頁 7.5 in，超過就縮短文案。
- **黃綠同頁**（`#E4FDB8` + `#D8E63C`）→ 分家：亮的淺底、萊姆深底。
- **粉紅拿去當強調色** → `#FF8AC8` 只屬於角色，強調一律電光藍。
- **白字壓在黃綠 / 天藍色塊上** → 不可讀，一律深字。
- **字級低於 20pt** → 刪字或拆頁，不要縮字。
- **字重寫 800/900 或 font stack** → PPTX 表達不了 / 只認單一名稱。400/700、`Noto Sans TC`。
- **只裝 variable font** → PowerPoint 只剩 Thin。裝 static 檔。
- **畫色條 / footer bar / 標題底線** → 本風格禁用。
- **連續淺底超過 7 頁** → 插深底頁（分段 / 練習 / QA）重置節奏。
- **練習頁產出物空著** → 補上，或刪掉這頁練習。
- **編造成效數字或講師資料** → 只能來自使用者，寧可留 ⚑ 佔位。
- **QA 用 `active presentation`** → 會動到使用者開著的其他簡報。按檔名指定。
- **跳過視覺 QA 直接交** → 每次都會漏掉一兩個。
- **忘了嵌字型就給 Windows 使用者** → 會被換成微軟正黑體。
