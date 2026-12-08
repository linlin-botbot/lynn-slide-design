// Lynn 簡報頁型庫 — v4：角色群封面／章節頁／封底（2026-12 定案）＋ v3 標題副標題、字級下限 20pt
// 用法：const H = require('./helpers.js'); const { p, base, circle, ... } = H.init();
// 需要專案裡裝有 pptxgenjs。畫布 = LAYOUT_WIDE（13.333 × 7.5 in）。
"use strict";
// pptxgenjs 從「工作專案」解析（skill 資料夾自己沒有 node_modules）
let pptxgen;
try { pptxgen = require("pptxgenjs"); }
catch (e) { pptxgen = require(require("path").join(process.cwd(), "node_modules", "pptxgenjs")); }

// ── 色盤（定案，勿改；角色見 SKILL.md）──────────────────
const C = {
  INK: "1A1A1A",   // 主色：深底、淺底文字
  BLUE: "4461E4",  // 重點：強調字、重點圓圈、大數字
  SKY: "71CFFA",   // 深底說明文字、eyebrow
  PALE: "E4FDB8",  // 淺底一般圓圈 / 色塊（配深字）
  LIME: "D8E63C",  // 深底大數字（只在深底）
  BG: "F7F7F7",    // 內容頁底
  MUTED: "67727E", // 次要文字
  WHITE: "FFFFFF",
  GREY2: "2E2E2E", // 深底裝飾圓
  GREY3: "2A2A2A", // 深底資訊卡
  PINK: "FF8AC8",  // 角色專用（封面、章節頁的半圓角色），不當文字或一般色塊
};
const F = "Noto Sans TC"; // 單一名稱。PPTX 不吃 font stack。字重只用 400 / 700（bold:true）。
// 字級下限：投影片上「給觀眾看」的文字一律 ≥20pt。
// 例外（不受此限）：imgSlot 的製作說明文字（給自己看、上線前會被真圖取代，不是簡報內容）、
// cover() 的頁尾credit小字（chrome，非訊息本體）。

// ── 角色群（Lynn 2026-12 在 PowerPoint 用原生圖形拼的設計，座標照原檔抽出，勿手調）──
// 每列：[形狀, x, y, w, h, 填色, { rr: 圓角半徑(in), ang: [起, 迄](度), ln: [線色, 線寬pt] }]
// 白色小圓角條＝眼睛；粉紅半圓（PINK）是角色專用色。部分圖形超出右界 13.333，是刻意出血。
const MASCOT_COVER = [
    ["pie", 10.53, 0.992, 3.498, 3.498, "FF8AC8", {"ang": [90.0, 270.0]}],
    ["ellipse", 9.502, 1.675, 0.49, 0.49, "4461E4"],
    ["rect", 9.502, 1.92, 0.49, 0.805, "4461E4"],
    ["roundRect", 9.502, 2.113, 2.274, 2.938, "4461E4", {"rr": 0.787}],
    ["rect", 9.502, 2.113, 1.049, 2.938, "4461E4"],
    ["ellipse", 7.0, 3.389, 0.84, 0.84, "67727E"],
    ["rect", 7.0, 3.809, 0.84, 2.991, "67727E"],
    ["ellipse", 7.84, 2.218, 2.449, 2.449, "D8E63C"],
    ["rect", 7.84, 3.442, 2.449, 3.358, "D8E63C"],
    ["ellipse", 8.942, 3.075, 1.749, 1.749, "1A1A1A"],
    ["roundRect", 8.487, 4.614, 2.763, 2.186, "71CFFA", {"rr": 0.385}],
    ["ellipse", 8.479, 4.299, 1.154, 1.154, "71CFFA"],
    ["roundRect", 11.251, 4.614, 0.997, 2.186, "D8E63C", {"rr": 0.49}],
    ["ellipse", 8.059, 0.782, 0.42, 0.42, "D8E63C"],
    ["ellipse", 8.668, 1.293, 0.28, 0.28, "D8E63C"],
    ["ellipse", 11.006, 5.453, 0.525, 0.525, "FFFFFF"],
    ["roundRect", 10.691, 2.585, 0.189, 0.49, "FFFFFF", {"rr": 0.094}],
    ["roundRect", 11.107, 2.585, 0.189, 0.49, "FFFFFF", {"rr": 0.094}],
    ["roundRect", 10.289, 3.44, 0.101, 0.253, "FFFFFF", {"rr": 0.051}],
    ["roundRect", 10.052, 3.44, 0.101, 0.253, "FFFFFF", {"rr": 0.051}],
    ["roundRect", 8.741, 4.628, 0.101, 0.253, "FFFFFF", {"rr": 0.051}],
    ["roundRect", 8.977, 4.614, 0.101, 0.253, "FFFFFF", {"rr": 0.051}],
    ["arc", 11.97, 2.87, 1.16, 1.16, null, {"ang": [90.0, 270.0], "ln": ["FFFFFF", 1.25]}],
    ["arc", 11.68, 2.58, 1.74, 1.74, null, {"ang": [90.0, 270.0], "ln": ["FFFFFF", 1.25]}],
    ["arc", 11.39, 2.29, 2.32, 2.32, null, {"ang": [90.0, 270.0], "ln": ["FFFFFF", 1.25]}]
];
// 章節頁：封面角色群的右下特寫
const MASCOT_DIVIDER = [
    ["pie", 10.748, 1.164, 3.498, 3.498, "FF8AC8", {"ang": [90.0, 270.0]}],
    ["ellipse", 9.16, 3.246, 1.749, 1.749, "1A1A1A"],
    ["roundRect", 8.705, 4.785, 2.763, 2.186, "71CFFA", {"rr": 0.385}],
    ["ellipse", 8.697, 4.471, 1.154, 1.154, "71CFFA"],
    ["roundRect", 11.468, 4.785, 0.997, 2.186, "D8E63C", {"rr": 0.49}],
    ["ellipse", 11.223, 5.625, 0.525, 0.525, "FFFFFF"],
    ["roundRect", 10.909, 2.757, 0.189, 0.49, "FFFFFF", {"rr": 0.094}],
    ["roundRect", 11.325, 2.757, 0.189, 0.49, "FFFFFF", {"rr": 0.094}],
    ["roundRect", 10.506, 3.612, 0.101, 0.253, "FFFFFF", {"rr": 0.051}],
    ["roundRect", 10.27, 3.612, 0.101, 0.253, "FFFFFF", {"rr": 0.051}],
    ["roundRect", 8.958, 4.799, 0.101, 0.253, "FFFFFF", {"rr": 0.051}],
    ["roundRect", 9.195, 4.785, 0.101, 0.253, "FFFFFF", {"rr": 0.051}]
];
// 封底：無眼睛、無粉紅的縮小版
const MASCOT_CLOSING = [
    ["ellipse", 10.423, 1.55, 0.406, 0.406, "4461E4"],
    ["rect", 10.423, 1.753, 0.406, 0.667, "4461E4"],
    ["roundRect", 10.423, 1.913, 1.885, 2.436, "4461E4", {"rr": 0.652}],
    ["rect", 10.423, 1.913, 0.87, 2.436, "4461E4"],
    ["ellipse", 8.35, 2.971, 0.696, 0.696, "67727E"],
    ["rect", 8.35, 3.319, 0.696, 2.48, "67727E"],
    ["ellipse", 9.046, 2.0, 2.03, 2.03, "D8E63C"],
    ["rect", 9.046, 3.015, 2.03, 2.784, "D8E63C"],
    ["ellipse", 9.96, 2.71, 1.45, 1.45, "1A1A1A"],
    ["roundRect", 9.582, 3.986, 2.291, 1.812, "71CFFA", {"rr": 0.319}],
    ["ellipse", 9.582, 3.507, 0.957, 0.957, "71CFFA"],
    ["roundRect", 11.873, 3.986, 0.827, 1.812, "D8E63C", {"rr": 0.406}],
    ["pie", 8.857, 4.885, 1.827, 1.827, "4461E4", {"ang": [180.0, 360.0]}],
    ["ellipse", 8.524, 2.304, 0.348, 0.348, "D8E63C"],
    ["ellipse", 8.93, 1.869, 0.232, 0.232, "D8E63C"],
    ["ellipse", 12.004, 2.87, 0.812, 0.812, "71CFFA"],
    ["ellipse", 11.67, 4.682, 0.435, 0.435, "FFFFFF"]
];
function drawShapes(s, list) {
  list.forEach(([k, x, y, w, h, color, o]) => {
    o = o || {};
    const opt = { x, y, w, h };
    if (color) opt.fill = { color };
    else opt.fill = { type: "none" };
    if (o.ln) opt.line = { color: o.ln[0], width: o.ln[1] };
    if (o.rr) opt.rectRadius = o.rr;
    if (o.ang) opt.angleRange = o.ang;
    s.addShape(k, opt);
  });
}

function init() {
  const p = new pptxgen();
  p.layout = "LAYOUT_WIDE";
  let COUNT = 0;

  const base = (dark) => {
    COUNT++;
    const s = p.addSlide();
    s.background = { color: dark ? C.INK : C.BG };
    return s;
  };
  const circle = (s, x, y, d, color, txt, tcolor, fs) => {
    s.addShape("ellipse", { x, y, w: d, h: d, fill: { color } });
    if (txt) s.addText(txt, { x, y, w: d, h: d, align: "center", valign: "middle",
      fontFace: F, fontSize: fs || 20, bold: true, color: tcolor || C.WHITE, margin: 0 });
  };
  const card = (s, x, y, w, h, fill) => {
    const o = { x, y, w, h, rectRadius: 0.12, fill: { color: fill || C.WHITE } };
    // 每個 shadow 物件都要新建——pptxgenjs 會就地改寫傳入的物件
    if (!fill) o.shadow = { type: "outer", color: "B9BEC6", blur: 12, offset: 3, angle: 90, opacity: 0.35 };
    s.addShape("roundRect", o);
  };
  // 標題（＋可選副標題）。subSegs = [[文字,是否強調],...]（同 band 格式）或省略。
  // 有副標題時回傳「內容可以開始的 y」（2.35），方便呼叫端把其餘內容往下擺。
  const title = (s, t, subSegs, dark) => {
    s.addText(t, { x: 0.9, y: 0.55, w: 11.5, h: 0.7, fontFace: F, fontSize: 32, bold: true,
      color: dark ? C.WHITE : C.INK, margin: 0 });
    if (subSegs && subSegs.length) {
      s.addText(subSegs.map(([tx, hot]) => ({ text: tx,
        options: hot ? { bold: true, color: C.BLUE } : { color: dark ? C.SKY : C.MUTED } })),
        { x: 0.9, y: 1.35, w: 11.5, h: 0.85, fontFace: F, fontSize: 24, lineSpacingMultiple: 1.25, margin: 0 });
      return 2.35;
    }
    return 1.7;
  };
  // 底部結語（保留供未來用；本版預設用 title() 的副標題取代，不在頁尾放）
  const band = (s, segs, y) => {
    s.addText(segs.map(([t, hot]) => ({ text: t, options: hot ? { bold: true, color: C.BLUE } : { color: C.MUTED } })),
      { x: 0.9, y: y || 6.6, w: 11.5, h: 0.5, fontFace: F, fontSize: 20, margin: 0 });
  };
  // 數字圓圈列（淺頁）。hotIdx = 電光藍強調的列
  const numRows = (s, items, hotIdx, y0, dy) => {
    items.forEach(([t, d], i) => {
      const y = (y0 || 2.35) + i * (dy || 1.3);
      const hot = (hotIdx || []).includes(i);
      circle(s, 0.9, y, 0.62, hot ? C.BLUE : C.PALE, String(i + 1), hot ? C.WHITE : C.INK, 20);
      s.addText(t, { x: 1.8, y: y - 0.06, w: 9.6, h: 0.45, fontFace: F, fontSize: 22, bold: true, color: C.INK, margin: 0 });
      s.addText(d, { x: 1.8, y: y + 0.4, w: 9.6, h: 0.5, fontFace: F, fontSize: 20, color: C.MUTED, margin: 0 });
    });
  };
  // 章節分段頁（深底、萊姆大編號＋右下角色群特寫）。每 8–12 頁一次，重置節奏
  const divider = (num, name, desc) => {
    const s = base(true);
    s.addText(num, { x: 0.9, y: 2.1, w: 3.2, h: 1.6, fontFace: F, fontSize: 88, bold: true, color: C.LIME, margin: 0 });
    s.addText(name, { x: 0.92, y: 3.7, w: 7.5, h: 1.0, fontFace: F, fontSize: 40, bold: true, color: C.WHITE, margin: 0 });
    s.addText(desc, { x: 0.95, y: 4.75, w: 7.5, h: 0.6, fontFace: F, fontSize: 22, color: C.SKY, margin: 0 });
    drawShapes(s, MASCOT_DIVIDER);
    return s;
  };
  // 練習頁（深底）。deliver（產出物）不准空著——寫不出來代表練習沒設計好
  const exercisePage = (t, task, tn, tu, grp, deliver) => {
    const s = base(true);
    circle(s, 11.0, -0.9, 2.8, C.GREY2);
    s.addText("動手：" + t, { x: 0.9, y: 0.8, w: 10, h: 0.8, fontFace: F, fontSize: 32, bold: true, color: C.WHITE, margin: 0 });
    s.addText(task, { x: 0.9, y: 2.0, w: 7.2, h: 1.7, fontFace: F, fontSize: 20, color: C.SKY, lineSpacingMultiple: 1.35, margin: 0 });
    s.addText(tn, { x: 9.3, y: 1.7, w: 2.4, h: 1.9, fontFace: F, fontSize: 110, bold: true, color: C.LIME, align: "center", margin: 0 });
    s.addText(tu + " ｜ " + grp, { x: 9.0, y: 3.6, w: 3.0, h: 0.45, fontFace: F, fontSize: 20, color: C.SKY, align: "center", margin: 0 });
    card(s, 0.9, 4.5, 11.5, 1.8, C.GREY3);
    s.addText("產出物", { x: 1.3, y: 4.78, w: 3, h: 0.4, fontFace: F, fontSize: 20, bold: true, color: C.SKY, charSpacing: 2, margin: 0 });
    s.addText(deliver, { x: 1.3, y: 5.25, w: 10.6, h: 0.9, fontFace: F, fontSize: 20, color: C.WHITE, lineSpacingMultiple: 1.25, margin: 0 });
    return s;
  };
  // 章末重點頁（淺底、01 02 03 大編號）。每章結尾放一頁
  const recapPage = (points) => {
    const s = base(false);
    title(s, "這一章的重點");
    points.forEach((tx, i) => {
      const y = 2.1 + i * 1.55;
      s.addText("0" + (i + 1), { x: 0.9, y, w: 1.2, h: 0.7, fontFace: F, fontSize: 40, bold: true, color: C.BLUE, margin: 0 });
      s.addText(tx, { x: 2.4, y: y + 0.02, w: 9.9, h: 1.2, fontFace: F, fontSize: 22, color: C.INK, lineSpacingMultiple: 1.3, margin: 0 });
    });
    return s;
  };
  // QA / 休息等插頁（深底、大數字分鐘）
  const qaPage = (t, tn, desc) => {
    const s = base(true);
    circle(s, 9.6, 1.2, 3.4, C.GREY2);
    circle(s, 11.9, 5.2, 1.6, C.BLUE);
    s.addText(t, { x: 0.9, y: 2.3, w: 8, h: 1.0, fontFace: F, fontSize: 44, bold: true, color: C.WHITE, margin: 0 });
    s.addText(desc, { x: 0.93, y: 3.5, w: 7.6, h: 1.2, fontFace: F, fontSize: 20, color: C.SKY, lineSpacingMultiple: 1.4, margin: 0 });
    s.addText(tn, { x: 9.9, y: 2.2, w: 2.4, h: 1.6, fontFace: F, fontSize: 96, bold: true, color: C.LIME, align: "center", margin: 0 });
    s.addText("分鐘", { x: 9.9, y: 3.8, w: 2.4, h: 0.45, fontFace: F, fontSize: 20, color: C.SKY, align: "center", margin: 0 });
    return s;
  };
  // 名詞 / 工具卡頁（淺底、2 或 3 欄卡）。cards = [[名, 副標, 一句話, 情境, 圓色], ...]
  const termPage = (h1, cards) => {
    const s = base(false);
    title(s, h1);
    const n = cards.length, w = n === 2 ? 5.6 : 3.7, gap = n === 2 ? 6.0 : 3.95;
    cards.forEach(([nm, en, one, ctx, c], i) => {
      const x = 0.9 + i * gap;
      card(s, x, 1.8, w, 4.5);
      circle(s, x + 0.35, 2.15, 0.55, c, "", null, 0);
      s.addText(nm, { x: x + 1.1, y: 2.13, w: w - 1.3, h: 0.5, fontFace: F, fontSize: 24, bold: true, color: C.INK, margin: 0 });
      s.addText(en, { x: x + 1.1, y: 2.63, w: w - 1.3, h: 0.4, fontFace: F, fontSize: 20, color: C.MUTED, margin: 0 });
      s.addText(one, { x: x + 0.35, y: 3.35, w: w - 0.7, h: 1.15, fontFace: F, fontSize: 20, color: C.INK, lineSpacingMultiple: 1.25, margin: 0 });
      s.addText([{ text: "工作情境\n", options: { bold: true, fontSize: 20, color: C.BLUE } },
        { text: ctx, options: { fontSize: 20, color: C.MUTED } }],
        { x: x + 0.35, y: 4.65, w: w - 0.7, h: 1.5, fontFace: F, lineSpacingMultiple: 1.25, margin: 0 });
    });
    return s;
  };
  // 封面（深底、右側角色群）。footer 例：「講師名 ｜ 職稱 ｜ 2026.12.08」
  const cover = (org, mainTitle, sub, footer) => {
    const s = base(true);
    drawShapes(s, MASCOT_COVER);
    s.addText(org, { x: 0.9, y: 2.0, w: 6.2, h: 0.5, fontFace: F, fontSize: 20, color: C.SKY, charSpacing: 2 });
    s.addText(mainTitle, { x: 0.85, y: 2.5, w: 6.6, h: 1.3, fontFace: F, fontSize: 44, bold: true, color: C.WHITE, margin: 0 });
    s.addText(sub, { x: 0.9, y: 3.9, w: 6.4, h: 0.6, fontFace: F, fontSize: 22, color: "B8BDC6", margin: 0 });
    // footer：頁尾 credit（日期／單位署名），屬 chrome，不受 20pt 下限限制
    s.addText(footer, { x: 0.9, y: 6.3, w: 6.2, h: 0.5, fontFace: F, fontSize: 13, color: "8A9098", margin: 0 });
    return s;
  };
  // 封底（深底、右側角色群）。只放一個聯絡管道＋一句行動呼籲
  const closingPage = (thanks, cta, contact, nameLine) => {
    const s = base(true);
    drawShapes(s, MASCOT_CLOSING);
    s.addText(thanks, { x: 0.9, y: 2.2, w: 7.0, h: 1.1, fontFace: F, fontSize: 44, bold: true, color: C.WHITE, margin: 0 });
    s.addText(cta, { x: 0.92, y: 3.4, w: 7.0, h: 0.6, fontFace: F, fontSize: 24, color: C.SKY, margin: 0 });
    s.addText(contact, { x: 0.92, y: 4.4, w: 7.0, h: 0.6, fontFace: F, fontSize: 28, bold: true, color: C.LIME, margin: 0 });
    if (nameLine) s.addText(nameLine, { x: 0.92, y: 5.1, w: 7.0, h: 0.5, fontFace: F, fontSize: 20, color: "B8BDC6", margin: 0 });
    return s;
  };
  const pageCount = () => COUNT;
  return { p, C, F, base, circle, card, title, band, numRows, divider, exercisePage, recapPage, qaPage, termPage, cover, closingPage, pageCount };
}

module.exports = { init, C, F };
