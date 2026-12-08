# lynn-slide-design

Lynn 的簡報風格 skill：近黑底、電光藍、萊姆點綴，封面、章節頁和封底放幾何角色群。Claude 會照這套規範，用 pptxgenjs 產出**可編輯的 `.pptx`**。

| 封面 | 章節頁 |
|---|---|
| ![封面](previews/cover.png) | ![章節頁](previews/divider.png) |
| **內容頁** | **封底** |
| ![內容頁](previews/content.png) | ![封底](previews/closing.png) |

## 安裝

### Claude Code

```bash
git clone https://github.com/linlin-botbot/lynn-slide-design.git ~/.claude/skills/lynn-slide-design
```

裝好後開一個新對話，說「用 lynn-slide-design 幫我做一份簡報」就會套用。

### claude.ai（網頁版／桌面 App）

1. 到 [Releases](https://github.com/linlin-botbot/lynn-slide-design/releases/latest) 下載 `lynn-slide-design.zip`（不要用綠色 Code 按鈕的 Download ZIP，資料夾名稱會多 `-main`，上傳會失敗）
2. 到 claude.ai 的 **Customize → Skills**（舊版介面是 Settings → Capabilities），按「+」上傳這個 zip
3. 要先開啟「程式碼執行與檔案建立」；Team／Enterprise 方案要由管理員開放 Skills

## 第一次使用

Claude 會先問你三件事：**講師姓名、職稱、封底要放的聯絡方式**。這些會出現在封面頁尾和封底。沒填的話會用 `⚑` 佔位，交付前記得換掉。

## 需要的環境

- **字型**：Noto Sans TC 的 **static 版**（從 [Google Fonts](https://fonts.google.com/noto/specimen/Noto+Sans+TC) 下載，安裝 `static/` 資料夾裡的 `NotoSansTC-Regular.ttf`、`NotoSansTC-Bold.ttf`）。只裝 variable 版的話，PowerPoint 會顯示成極細字。
- **Claude Code 使用者**：工作資料夾要有 Node.js，並執行 `npm install pptxgenjs`。
- **交給 Windows 使用者之前**：在 PowerPoint 勾選「在檔案中內嵌字型」再存檔。

## 檔案

- `SKILL.md`：設計規範（色盤、字級、頁型、書寫規則、QA 流程）
- `templates/helpers.js`：頁型庫（封面、章節頁、封底、內容頁、練習頁等）
- `examples/sample.js`：四頁範例，`node examples/sample.js` 會產出 `sample.pptx`
