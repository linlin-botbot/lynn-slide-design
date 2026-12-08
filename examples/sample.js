const { init } = require("../templates/helpers.js");
const H = init();
H.cover("主辦單位", "AI 浪潮與企業轉型", "從「動嘴指揮」到「智慧治理」新時代", "講師名 ｜ 職稱 ｜ 2026.XX.XX");
H.divider("01", "看懂浪潮", "AI 從「回答問題」走到「代你解題」");
const s = H.base(false); const y = H.title(s, "內容頁範例", [["副標題一句話，", false], ["重點用藍色", true]]);
H.numRows(s, [["第一點", "說明文字"], ["第二點", "說明文字"], ["第三點", "說明文字"]], [1], y);
H.closingPage("謝謝", "來信說明部門與流程，回你盤點清單", "you@example.com", "講師名 ｜ 職稱");
H.p.writeFile({ fileName: "sample.pptx" }).then(() => console.log("pages", H.pageCount()));
