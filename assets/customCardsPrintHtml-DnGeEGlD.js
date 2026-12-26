function e(e){return e.replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`).replace(/"/g,`&quot;`).replace(/'/g,`&#39;`)}var t={hanzi:`汉字卡`,word:`词语卡`,english:`英语卡`};function n(e,t){let n=[...t].length;return e===`english`?n<=6?`word-en word-en--lg`:n<=11?`word-en word-en--md`:`word-en word-en--sm`:n===1&&/^\p{Script=Han}$/u.test(t)?`single-hanzi`:n<=3?`word-zh word-zh--lg`:n<=6?`word-zh word-zh--md`:`word-zh word-zh--sm`}function r(r){if(r.blank)return`
      <article class="card card--blank">
        <span class="cut" aria-hidden="true">✂</span>
        <div class="card-top">
          <span class="pill pill--blank">空白 DIY 卡</span>
          <span class="idx">No.${r.index}</span>
        </div>
        <div class="tianzige tianzige--blank" aria-hidden="true"></div>
        <div class="blank-hint">手写新字 / 词语：____________</div>
        <div class="dots">
          <span class="dot"></span><span class="dot"></span><span class="dot"></span>
          <span class="dot-label">读对 3 次涂满</span>
        </div>
      </article>`;let i=n(r.kind,r.text),a=e(r.text),o=e(r.hint),s=r.kind===`hanzi`?`pill pill--hanzi`:r.kind===`word`?`pill pill--word`:`pill pill--en`,c=i===`single-hanzi`?`<div class="tianzige"><span class="hanzi-glyph">${a}</span></div>`:`<div class="phrase-box"><span class="${i}">${a}</span></div>`;return`
    <article class="card card--${r.kind}">
      <span class="cut" aria-hidden="true">✂</span>
      <div class="card-top">
        <span class="${s}">${t[r.kind]}</span>
        <span class="idx">${r.hasVoice?`★ 爸妈原声`:`No.${r.index}`}</span>
      </div>
      ${c}
      <div class="hint">${o||`&nbsp;`}</div>
      <div class="dots">
        <span class="dot"></span><span class="dot"></span><span class="dot"></span>
        <span class="dot-label">读对 3 次涂满</span>
      </div>
    </article>`}function i(e){return e===`hanzi`||e===`word`||e===`english`?e:`hanzi`}function a(t){let n=e((t.childName||``).replace(/\s+/g,` `).trim()||`宝贝`),a=e((t.dateKey||``).trim()||`今日`),o=t.cards.map(e=>({kind:i(e.kind),text:(e.text||``).replace(/\s+/g,` `).trim(),hint:(e.hint||``).replace(/\s+/g,` `).trim(),hasVoice:!!e.hasVoice})).filter(e=>e.text.length>0).slice(0,30),s=o.map((e,t)=>({blank:!1,kind:e.kind,text:e.text,hint:e.hint,hasVoice:e.hasVoice,index:t+1})),c=Math.max(1,Math.ceil(Math.max(1,s.length)/12)),l=c*12;for(;s.length<l;)s.push({blank:!0,kind:`hanzi`,text:``,hint:``,hasVoice:!1,index:s.length+1});let u=[];for(let e=0;e<c;e+=1){let t=s.slice(e*12,(e+1)*12),i=e<c-1?`sheet sheet--break`:`sheet`;u.push(`
      <section class="${i}">
        <header class="hdr">
          <div>
            <h1>${n}的爸妈定制家庭闪卡</h1>
            <p class="sub">呦呦魔法树屋 · 贴墙认字 / 口袋抽认 A4 剪裁版（已录入 ${o.length} 张${c>1?` · 第 ${e+1}/${c} 页`:``}）</p>
          </div>
          <div class="meta">日期：${a}</div>
        </header>
        <div class="grid">
          ${t.map(r).join(``)}
        </div>
        <footer class="ftr">
          <span>✂ 沿虚线剪下贴在冰箱、房门或装进随身卡袋，早晚各抽 3 张玩「生活寻宝找字卡」</span>
          <span>100% 纯本地生成 · 黑白 / 彩打皆清晰</span>
        </footer>
      </section>`)}return{html:`<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>呦呦魔法树屋 · ${n}的爸妈定制家庭闪卡（A4 剪裁版）</title>
<style>
  @page { size: A4 portrait; margin: 10mm; }
  * { box-sizing: border-box; }
  body {
    margin: 0;
    padding: 16px 18px 20px;
    background: #fff;
    color: #3f2d1e;
    font-family: "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", ui-rounded, sans-serif;
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }
  .toolbar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    margin-bottom: 12px;
    padding: 10px 14px;
    border-radius: 14px;
    background: #fbf6eb;
    border: 1.5px solid #e2cfa9;
  }
  .toolbar span { font-size: 13px; color: #6d543c; }
  .toolbar button {
    border: 2px solid #488557;
    background: #67a976;
    color: #fff;
    font-weight: 700;
    font-size: 13px;
    padding: 7px 16px;
    border-radius: 999px;
    cursor: pointer;
  }
  .sheet {
    max-width: 784px;
    margin: 0 auto 18px;
  }
  .sheet--break {
    page-break-after: always;
    break-after: page;
  }
  .hdr {
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
    gap: 10px;
    padding-bottom: 8px;
    margin-bottom: 10px;
    border-bottom: 2px solid #d7bfa0;
  }
  .hdr h1 {
    margin: 0;
    font-size: 20px;
    line-height: 1.2;
    color: #3a2717;
  }
  .hdr .sub {
    margin: 3px 0 0;
    font-size: 11.5px;
    color: #775f47;
  }
  .hdr .meta {
    font-size: 11.5px;
    color: #6b5239;
    background: #fbf5e7;
    border: 1px solid #dfd0b4;
    border-radius: 999px;
    padding: 3px 10px;
    white-space: nowrap;
  }
  .grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 9px;
  }
  .card {
    position: relative;
    height: 214px;
    padding: 9px 10px 8px;
    border: 1.8px dashed #bfa684;
    border-radius: 14px;
    background: #fffdf8;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: space-between;
    break-inside: avoid;
    page-break-inside: avoid;
  }
  .card--hanzi { background: #f8fcf7; border-color: #84b48f; }
  .card--word { background: #fffbf1; border-color: #d6ad5a; }
  .card--english { background: #f6fbff; border-color: #7eb0d8; }
  .card--blank { background: #fcfaf5; border-color: #c7b8a1; }
  .cut {
    position: absolute;
    top: -9px;
    right: 8px;
    font-size: 11px;
    background: #fff;
    padding: 0 3px;
    color: #967c5f;
  }
  .card-top {
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 4px;
  }
  .pill {
    font-size: 10px;
    font-weight: 700;
    padding: 2px 7px;
    border-radius: 999px;
    border: 1px solid #d5c4a6;
    background: #fff;
    color: #5d442d;
  }
  .pill--hanzi { background: #e8f6ea; border-color: #93c49e; color: #2e673b; }
  .pill--word { background: #fdf1d2; border-color: #dfc078; color: #7c5418; }
  .pill--en { background: #e7f3fc; border-color: #93bfe2; color: #275b87; }
  .pill--blank { background: #f5efe3; border-color: #d7c7af; color: #7e6851; }
  .idx {
    font-size: 10px;
    font-weight: 600;
    color: #8b7257;
    white-space: nowrap;
  }
  .tianzige {
    position: relative;
    width: 96px;
    height: 96px;
    border: 1.8px solid #d39b81;
    border-radius: 8px;
    background: #fff;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .tianzige::before {
    content: "";
    position: absolute;
    left: 0;
    right: 0;
    top: 50%;
    border-top: 1px dashed #e6c6b3;
  }
  .tianzige::after {
    content: "";
    position: absolute;
    top: 0;
    bottom: 0;
    left: 50%;
    border-left: 1px dashed #e6c6b3;
  }
  .tianzige--blank {
    border-style: dashed;
    border-color: #ccb99d;
  }
  .hanzi-glyph {
    position: relative;
    z-index: 1;
    font-size: 56px;
    line-height: 1;
    font-weight: 700;
    color: #2f2014;
  }
  .phrase-box {
    width: 100%;
    min-height: 96px;
    display: flex;
    align-items: center;
    justify-content: center;
    text-align: center;
    padding: 4px 6px;
  }
  .word-zh {
    font-weight: 700;
    color: #2f2014;
    line-height: 1.25;
    word-break: break-word;
  }
  .word-zh--lg { font-size: 32px; }
  .word-zh--md { font-size: 24px; }
  .word-zh--sm { font-size: 18px; }
  .word-en {
    font-family: "Arial Rounded MT Bold", "Comic Sans MS", ui-rounded, sans-serif;
    font-weight: 700;
    color: #21496b;
    line-height: 1.2;
    overflow-wrap: anywhere;
  }
  .word-en--lg { font-size: 28px; }
  .word-en--md { font-size: 22px; }
  .word-en--sm { font-size: 17px; }
  .hint {
    width: 100%;
    text-align: center;
    font-size: 12.5px;
    font-weight: 600;
    color: #6a523b;
    line-height: 1.25;
    min-height: 16px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .blank-hint {
    font-size: 11px;
    color: #8c755d;
    text-align: center;
  }
  .dots {
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 5px;
    padding-top: 5px;
    border-top: 1px dotted #dfd0b8;
  }
  .dot {
    width: 12px;
    height: 12px;
    border-radius: 999px;
    border: 1.5px solid #ad9273;
    display: inline-block;
    background: #fff;
  }
  .dot-label {
    font-size: 10px;
    color: #876e54;
    margin-left: 2px;
  }
  .ftr {
    margin-top: 10px;
    padding-top: 7px;
    border-top: 1.5px dashed #d7c3a3;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    font-size: 10.5px;
    color: #7c644b;
  }
  @media print {
    body { padding: 0; }
    .toolbar, .no-print { display: none !important; }
    .sheet { max-width: none; margin: 0; }
  }
</style>
${t.autoPrint?`<script>window.addEventListener("load", () => { setTimeout(() => { window.print(); }, 220); });<\/script>`:``}
</head>
<body>
  <div class="toolbar no-print">
    <span>提示：打印时选择 A4 竖向、100% 原比例即可沿虚线剪裁贴墙或装袋抽认。</span>
    <button type="button" onclick="window.print()">立即打印 / 另存 PDF</button>
  </div>
  ${u.join(``)}
</body>
</html>`,pageCount:c,cardCount:o.length}}export{a as buildCustomCardsPrintHtml};