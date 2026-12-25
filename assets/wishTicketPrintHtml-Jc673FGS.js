function e(e){return e.replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`).replace(/"/g,`&quot;`).replace(/'/g,`&#39;`)}function t(t){let n=e=>typeof e==`number`&&Number.isFinite(e)?Math.max(0,Math.round(e)):0,r=e(t.childName.trim()||`宝贝`),i=e(t.dateKey),a=n(t.starBalance),o=[];for(let e of t.pendingTickets){if(o.length>=8)break;let r=new Date(e.redeemedAt),i=!Number.isFinite(e.redeemedAt)||Number.isNaN(r.getTime())?t.dateKey:`${r.getMonth()+1}月${r.getDate()}日`;o.push({kind:`pending`,title:e.title,costLabel:`已用 ${n(e.cost)} ★`,badge:`已撕下 · 待兑现`,sub:`${i} 撕下，快找爸爸妈妈盖章兑现吧！`})}for(let e of t.wishes)!e.enabled||o.length>=8||o.push({kind:`wish`,title:e.title,costLabel:`${n(e.cost)} ★`,badge:`星星心愿券`,sub:`攒够星星撕下来交给爸爸妈妈盖章兑现`});for(;o.length<8;)o.push({kind:`blank`,title:`爸爸妈妈手写心愿：________________`,costLabel:`____ ★`,badge:`空白惊喜券`,sub:`和宝贝一起商量一个温暖的现实小奖励填进来吧`});return`<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>呦呦魔法树屋 · ${r}的星星心愿券（A4 剪裁版）</title>
<style>
  @page { size: A4 portrait; margin: 10mm; }
  * { box-sizing: border-box; }
  body {
    margin: 0;
    padding: 18px 20px 20px;
    background: #ffffff;
    color: #3d2c1e;
    font-family: "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", system-ui, sans-serif;
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }
  .toolbar {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 12px;
    padding: 10px 14px;
    margin-bottom: 14px;
    border-radius: 12px;
    background: #fff7df;
    border: 1.5px solid #e6c678;
    font-size: 13px;
  }
  .toolbar button {
    border: 0;
    border-radius: 999px;
    padding: 7px 16px;
    background: #28be5c;
    color: #fff;
    font-weight: 700;
    cursor: pointer;
  }
  .sheet {
    max-width: 780px;
    margin: 0 auto;
    display: flex;
    flex-direction: column;
    gap: 12px;
  }
  .sheet-hdr {
    display: flex;
    justify-content: space-between;
    align-items: flex-end;
    gap: 12px;
    padding-bottom: 10px;
    border-bottom: 2.5px solid #e7cfa0;
  }
  .sheet-title {
    margin: 0;
    font-size: 22px;
    line-height: 1.25;
    color: #4a3421;
  }
  .sheet-sub {
    margin: 4px 0 0;
    font-size: 12.5px;
    color: #7c6248;
  }
  .sheet-meta {
    text-align: right;
    font-size: 12px;
    color: #6e5237;
    line-height: 1.5;
    white-space: nowrap;
  }
  .grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 14px;
  }
  .ticket {
    position: relative;
    border: 2.2px dashed #c89b44;
    border-radius: 16px;
    padding: 13px 14px 12px;
    background: #fffdf5;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    min-height: 214px;
    page-break-inside: avoid;
  }
  .ticket--pending {
    border-color: #df6c55;
    background: #fff7f4;
  }
  .ticket--blank {
    border-color: #b7a58d;
    background: #fdfcf9;
  }
  .cut-mark {
    position: absolute;
    top: -11px;
    left: 12px;
    background: #ffffff;
    padding: 0 4px;
    font-size: 12px;
    color: #a17a34;
    line-height: 1;
  }
  .ticket-top {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 8px;
    margin-bottom: 8px;
  }
  .badge {
    display: inline-block;
    padding: 3px 9px;
    border-radius: 999px;
    background: #fff2c4;
    border: 1.2px solid #dfae3a;
    font-size: 11px;
    font-weight: 700;
    color: #5c4128;
  }
  .ticket--pending .badge {
    background: #ffe1d9;
    border-color: #e3735d;
    color: #a63724;
  }
  .ticket--blank .badge {
    background: #f2ece1;
    border-color: #cbbba4;
    color: #6e5942;
  }
  .cost {
    font-size: 14px;
    font-weight: 800;
    color: #c47e0d;
    white-space: nowrap;
  }
  .ticket--pending .cost {
    color: #c94632;
  }
  .ticket-body {
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
    gap: 10px;
    flex: 1;
  }
  .ticket-main {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    gap: 8px;
    flex: 1;
    min-width: 0;
  }
  .ticket-title {
    font-size: 17px;
    font-weight: 800;
    line-height: 1.35;
    color: #3d2c1e;
    word-break: break-word;
  }
  .ticket-sub {
    font-size: 11.5px;
    line-height: 1.45;
    color: #7c6248;
  }
  .ticket-line {
    font-size: 11.5px;
    color: #5c4128;
    padding-top: 6px;
    border-top: 1px dotted #d7c39d;
  }
  .stamp-box {
    width: 68px;
    height: 68px;
    border-radius: 50%;
    border: 1.8px dashed #c89b44;
    background: #ffffff;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 2px;
    flex-shrink: 0;
    text-align: center;
    font-size: 10.5px;
    color: #8c6b3a;
  }
  .stamp-box strong {
    font-size: 12px;
    color: #5c4128;
  }
  .sheet-ftr {
    margin-top: 2px;
    padding-top: 8px;
    border-top: 1.5px dashed #dec89c;
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: 11.5px;
    color: #7c6248;
  }
  @media print {
    body { padding: 0; }
    .toolbar, .no-print { display: none !important; }
  }
</style>
</head>
<body>
  <div class="toolbar no-print">
    <span>提示：建议使用 A4 竖版纸打印（黑白 / 彩打皆清晰），沿虚线剪下贴在冰箱上！</span>
    <button type="button" onclick="window.print()">打印 / 存 PDF</button>
  </div>
  <main class="sheet">
    <header class="sheet-hdr">
      <div>
        <h1 class="sheet-title">★ ${r}的魔法树屋星星心愿券</h1>
        <p class="sheet-sub">✂ 沿虚线剪下贴在冰箱或书桌旁 · 把坚持学习的好习惯变成温暖的现实陪伴！</p>
      </div>
      <div class="sheet-meta">
        <div>当前可用星星：<strong>${a} ★</strong></div>
        <div>生成日期：${i}</div>
      </div>
    </header>
    <section class="grid">
      ${o.map((t,n)=>`
        <article class="${t.kind===`pending`?`ticket ticket--pending`:t.kind===`blank`?`ticket ticket--blank`:`ticket`}">
          <span class="cut-mark" aria-hidden="true">✂</span>
          <div class="ticket-top">
            <span class="badge">${e(t.badge)} · No.${n+1}</span>
            <span class="cost">${e(t.costLabel)}</span>
          </div>
          <div class="ticket-body">
            <div class="ticket-main">
              <div class="ticket-title">${e(t.title)}</div>
              <div class="ticket-sub">${e(t.sub)}</div>
              <div class="ticket-line">兑现日期：______ 月 ______ 日</div>
            </div>
            <div class="stamp-box">
              <span>爸妈兑现</span>
              <strong>盖章 ✓</strong>
            </div>
          </div>
        </article>`).join(``)}
    </section>
    <footer class="sheet-ftr">
      <span>呦呦魔法树屋（mgis.top）· 100% 免费纯本地亲子工具</span>
      <span>兑换心愿不扣除累计成就星星 ★</span>
    </footer>
  </main>
  ${t.autoPrint?`<script>window.addEventListener("load", () => { setTimeout(() => { window.print(); }, 220); });<\/script>`:``}
</body>
</html>`}export{t as buildWishTicketPrintHtml};