import{A as e,B as t,C as n,H as r,I as i,R as a,S as o,T as s,V as c,W as l,g as u,h as d,j as f,l as p,p as m,u as h,v as g,y as _}from"./vendor-vue-DLbVINql.js";import{b as v,k as ee}from"./index-CS4ymUMg.js";import{t as y}from"./brand-c6a0G0sN.js";import{t as te}from"./digits-CTDzFiE3.js";import{_ as b,h as x,x as S}from"./data-curriculum-CV4va2vD.js";import{t as C}from"./pinyinTrace-CrXQj-qA.js";import{S as w}from"./audio-Cx69UeD4.js";import{t as T}from"./random-781Vx6lG.js";import{i as E,r as D,t as O}from"./bedtimeBooks-Cx6uBFUd.js";import{a as k,i as A,t as j}from"./decodableBooks-B6CLUE90.js";import{i as M,r as N,t as P}from"./englishReaders-Dk31gCyC.js";import{o as ne}from"./types-BMkRIkTq.js";function F(e){return e.replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`).replace(/"/g,`&quot;`)}function I(e){return e===`junior`?`小班（3~4岁）`:e===`middle`?`中班（4~5岁）`:`大班（5~7岁）`}function L(e,t,n){return`<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8" />
<title>${F(e)}</title>
<style>
  @page { size: A4 portrait; margin: 10mm 11mm; }
  * { box-sizing: border-box; }
  html, body {
    margin: 0; padding: 0;
    background: #fff; color: #3d2c1e;
    font-family: "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif;
    -webkit-print-color-adjust: exact; print-color-adjust: exact;
  }
  .page {
    width: 188mm; max-width: 100%;
    height: 277mm; margin: 0 auto;
    display: flex; flex-direction: column; gap: 3.5mm;
    overflow: hidden;
  }
  .hdr {
    display: flex; align-items: flex-end; justify-content: space-between;
    border-bottom: 1.8px solid #d4a36a; padding-bottom: 2.5mm;
  }
  .hdr h1 { margin: 0; font-size: 16.5pt; letter-spacing: 0.4px; color: #4a311c; }
  .hdr .sub { margin: 1mm 0 0; font-size: 9pt; color: #7a6148; }
  .hdr .meta { text-align: right; font-size: 9pt; color: #6a523b; line-height: 1.5; }
  .tip-bar {
    background: #fff8ea; border: 1.2px solid #e2be89; border-radius: 6px;
    padding: 2.2mm 3.5mm; font-size: 8.8pt; color: #5b432c; line-height: 1.45;
  }
  .ftr {
    margin-top: auto; padding-top: 2mm; border-top: 1px dashed #d8be98;
    display: flex; justify-content: space-between; align-items: center; gap: 4mm;
    font-size: 8.5pt; color: #8c7258; white-space: nowrap;
  }
  .cut-grid {
    flex: 1; display: grid; grid-template-columns: repeat(3, 1fr);
    grid-template-rows: repeat(4, 1fr); gap: 3.5mm;
  }
  .cut-card {
    border: 1.6px dashed #b98b56; border-radius: 10px;
    padding: 3mm; display: flex; flex-direction: column;
    align-items: center; justify-content: space-between;
    position: relative; background: #fffdf8;
  }
  .cut-card--pair { background: #f6fbf8; border-color: #62ab82; }
  .cut-tag {
    align-self: flex-start; font-size: 7.5pt; padding: 0.6mm 2mm;
    border-radius: 999px; background: #f8e9cb; color: #6b4a2b; font-weight: 700;
  }
  .cut-card--pair .cut-tag { background: #daf2e3; color: #276846; }
  .big-hz {
    font-family: "KaiTi", "STKaiti", "BiauKai", serif;
    font-size: 46pt; line-height: 1; font-weight: 700; color: #3f2814;
  }
  .pair-py { font-size: 16pt; font-weight: 700; color: #2a704c; letter-spacing: 0.6px; }
  .pair-word { font-size: 20pt; font-weight: 700; color: #3f2814; margin-top: 1mm; }
  .cut-hint { font-size: 8pt; color: #8c7258; }
  .board-wrap { flex: 1; display: flex; flex-direction: column; gap: 3mm; min-height: 0; }
  .board-grid {
    flex: 1; display: grid; grid-template-columns: repeat(4, 1fr);
    grid-template-rows: repeat(6, 1fr); gap: 2.6mm;
  }
  .tile {
    border: 1.5px solid #c99d66; border-radius: 9px; padding: 2mm 2.4mm;
    display: flex; flex-direction: column; justify-content: space-between;
    background: #fffdf7; position: relative;
  }
  .tile--start { background: #e8f7ee; border-color: #4f9e73; }
  .tile--goal { background: #fff1d0; border-color: #d99726; }
  .tile--bonus { background: #eef6fd; border-color: #639fd4; }
  .tile-top { display: flex; justify-content: space-between; align-items: center; font-size: 7.5pt; color: #8a6d50; font-weight: 700; }
  .tile-main { font-size: 12.5pt; font-weight: 700; color: #3f2814; text-align: center; line-height: 1.25; }
  .tile-sub { font-size: 7.5pt; color: #6e553d; text-align: center; }
  .no-print { text-align: center; padding: 6px; background: #fff4dd; font-size: 12px; color: #6b4a2b; }
  @media print { .no-print { display: none; } }
</style>
</head>
<body>
  ${n?`<div class="no-print">正在呼出打印窗口（若未弹出请按 Ctrl/Cmd + P · 建议缩放选 100%）</div>`:``}
  ${t}
  ${n?`<script>window.addEventListener("load", () => setTimeout(() => window.print(), 220));<\/script>`:``}
</body>
</html>`}function re(e){let t=e.items.slice(0,6),n=[];t.forEach((e,t)=>{n.push(`
      <div class="cut-card">
        <span class="cut-tag">✂ 汉字卡 #${t+1}</span>
        <div class="big-hz">${F(e.char)}</div>
        <div class="cut-hint">剪下来反扣桌面 · 翻牌找朋友</div>
      </div>
    `),n.push(`
      <div class="cut-card cut-card--pair">
        <span class="cut-tag">✂ 词语配对 #${t+1}</span>
        <div style="text-align:center">
          <div class="pair-py">${F(e.pinyin)}</div>
          <div class="pair-word">${F(e.word)}</div>
        </div>
        <div class="cut-hint">找出配对的汉字大卡！</div>
      </div>
    `)});let r=`
  <div class="page">
    <div class="hdr">
      <div>
        <h1>呦呦学堂 · 亲子识字剪贴配对卡（12 张）</h1>
        <p class="sub">线上 10 分钟 + 线下 20 分钟 · ${F(I(e.band))}定制</p>
      </div>
      <div class="meta">
        <div>宝贝：<b>${F(e.childName)}</b></div>
        <div>日期：____ 月 ____ 日</div>
      </div>
    </div>
    <div class="tip-bar">
      <b>亲子玩法（零屏幕玩 15 分钟）：</b>
      沿虚线剪下 12 张小卡，反扣在餐桌上轮流翻两张！翻出「汉字卡」与对应的「词语配对卡」并大声读出来，就能收走这对卡牌；也可以爸妈念词、宝贝抢拍汉字卡！
    </div>
    <div class="cut-grid">${n.join(``)}</div>
    <div class="ftr">
      <span>呦呦学堂（mgis.top）· 亲子离线剪贴桌游卡</span>
      <span>本页字池：${F(t.map(e=>e.char).join(` · `))}</span>
    </div>
  </div>`;return L(`呦呦学堂-识字剪贴配对卡-${e.childName}`,r,e.autoPrint)}function ie(e){let t=e.band===`junior`,n=e.band===`senior`,r=[{num:`起点`,main:`树屋出发 🏡`,sub:`石头剪刀布走 1~2 步`,cls:`tile--start`},{num:`2`,main:t?`数 3 个果子`:`5 可以分成 2 和 ?`,sub:t?`拍手数三下`:`答对再进 1 格`},{num:`3`,main:n?`9 + 4 = ?`:`3 + 2 = ?`,sub:n?`凑十法：9+1+3`:`脱指想一想`},{num:`4`,main:`幸运松果 ★`,sub:`抱抱爸爸妈妈进 1 格`,cls:`tile--bonus`},{num:`5`,main:t?`比大小：4 和 2`:`6 可以分成 3 和 ?`,sub:t?`谁更多？`:`好朋友对对碰`},{num:`6`,main:n?`8 + 5 = ?`:`4 + 3 = ?`,sub:n?`8 找 2 凑成 10`:`大数装脑里`},{num:`7`,main:`小鹿加油站`,sub:`学小鹿跳 2 下！`,cls:`tile--bonus`},{num:`8`,main:t?`5 可以分成 1 和 ?`:`7 可以分成 4 和 ?`,sub:`用生活物品说一说`},{num:`9`,main:n?`7 + 6 = ?`:`8 − 3 = ?`,sub:n?`7 找 3 凑成 10`:`倒着数一数`},{num:`10`,main:`10 的好朋友`,sub:`说出 10 = 6 + ?`,cls:`tile--bonus`},{num:`11`,main:t?`找出 2 个圆形`:`8 可以分成 5 和 ?`,sub:t?`看看客厅里！`:`不掰手指秒答`},{num:`12`,main:n?`13 − 5 = ?`:`6 + 4 = ?`,sub:n?`破十法：10−5+3`:`凑成满十啦`},{num:`13`,main:`林间小风`,sub:`笑一笑休息 1 回合`,cls:`tile--bonus`},{num:`14`,main:t?`2 + 2 = ?`:`9 可以分成 4 和 ?`,sub:`大声报出答案`},{num:`15`,main:n?`9 + 7 = ?`:`9 − 4 = ?`,sub:n?`9 找 1 凑成 10`:`说说怎么算的`},{num:`16`,main:`树屋彩虹桥`,sub:`答对 10=7+? 飞进 2 格`,cls:`tile--bonus`},{num:`17`,main:t?`5 − 2 = ?`:`10 可以分成 8 和 ?`,sub:`小脑瓜转得快`},{num:`18`,main:n?`15 − 8 = ?`:`5 + 5 = ?`,sub:n?`破十法秒算`:`双五凑成十`},{num:`19`,main:`夸夸时间 ✦`,sub:`夸对方一句前进 1 格`,cls:`tile--bonus`},{num:`20`,main:t?`1 + 4 = ?`:`7 可以分成 2 和 ?`,sub:`冲刺倒计时！`},{num:`21`,main:n?`8 + 7 = ?`:`10 − 6 = ?`,sub:n?`8 找 2 凑成 10`:`想 6 的好朋友`},{num:`22`,main:t?`4 可以分成 2 和 ?`:`9 可以分成 6 和 ?`,sub:`快到宝箱啦`},{num:`23`,main:`终极口诀关`,sub:`齐念一遍凑十歌！`,cls:`tile--bonus`},{num:`终点`,main:`黄金树屋宝箱 🏆`,sub:`恭喜通关！奖励亲子拥抱`,cls:`tile--goal`}].map(e=>`
      <div class="tile ${e.cls??``}">
        <div class="tile-top"><span>#${F(e.num)}</span><span>${e.num===`终点`?`★`:`→`}</span></div>
        <div class="tile-main">${F(e.main)}</div>
        <div class="tile-sub">${F(e.sub)}</div>
      </div>`).join(``),i=`
  <div class="page">
    <div class="hdr">
      <div>
        <h1>呦呦学堂 · 树屋分合与凑十亲子桌游棋盘</h1>
        <p class="sub">两枚纽扣 + 猜拳 / 骰子 · ${F(I(e.band))}无屏幕桌游</p>
      </div>
      <div class="meta">
        <div>小玩家：<b>${F(e.childName)}</b></div>
        <div>搭档：爸爸 / 妈妈</div>
      </div>
    </div>
    <div class="tip-bar">
      <b>桌游规则（零道具开玩 20 分钟）：</b>
      找两颗硬币、瓶盖或积木当棋子放在「起点」；轮流猜拳（赢走 2 格、平走 1 格）或掷骰子前进，踩到数字格答出分合/算式即可稳稳站住，先抵达 24 号「黄金树屋宝箱」者获胜！
    </div>
    <div class="board-wrap">
      <div class="board-grid">${r}</div>
    </div>
    <div class="ftr">
      <span>呦呦学堂（mgis.top）· 树屋亲子数感桌游</span>
      <span>凑十歌：一九 · 二八 · 三七 · 四六 · 五五凑成一双手</span>
    </div>
  </div>`;return L(`呦呦学堂-树屋亲子数感桌游棋盘-${e.childName}`,i,e.autoPrint)}function R(e){return e.replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`).replace(/"/g,`&quot;`)}function z(e,t=0){let n=[];for(let r=0;r<5;r++){let i=2+r*24;n.push(`<rect x="${i}" y="2" width="24" height="24" fill="#fffdf8" stroke="#8a6c4e" stroke-width="1.4" />`);let a=i+12;r<e?n.push(`<circle cx="${a}" cy="14" r="7.2" fill="#e07a5f" stroke="#7c3e2a" stroke-width="1.2" />`):r<e+t&&n.push(`<circle cx="${a}" cy="14" r="7.2" fill="#e8f6f2" stroke="#2a8a7e" stroke-width="1.8" stroke-dasharray="2.5 1.5" />`)}return`<svg width="124" height="28" viewBox="0 0 124 28" xmlns="http://www.w3.org/2000/svg">${n.join(``)}</svg>`}function B(e,t,n){let r=[],i=n===`+`?e+t:e;for(let a=0;a<10;a++){let o=a%5,s=Math.floor(a/5),c=2+o*20,l=2+s*20;r.push(`<rect x="${c}" y="${l}" width="20" height="20" fill="#fffdf8" stroke="#8a6c4e" stroke-width="1.3" />`);let u=c+10,d=l+10;if(n===`+`)a<e?r.push(`<circle cx="${u}" cy="${d}" r="6" fill="#e07a5f" stroke="#7c3e2a" stroke-width="1.1" />`):a<i&&r.push(`<circle cx="${u}" cy="${d}" r="6" fill="#e8f6f2" stroke="#2a8a7e" stroke-width="1.6" stroke-dasharray="2.2 1.4" />`);else if(a<e){let n=a>=e-t;r.push(`<circle cx="${u}" cy="${d}" r="6" fill="${n?`#f4efe6`:`#e07a5f`}" stroke="${n?`#9a8a78`:`#7c3e2a`}" stroke-width="1.1" />`),n&&r.push(`<line x1="${u-6.5}" y1="${d+6.5}" x2="${u+6.5}" y2="${d-6.5}" stroke="#c2523e" stroke-width="1.8" stroke-linecap="round" />`)}}return r.push(`<line x1="2" y1="22" x2="102" y2="22" stroke="#5b3e22" stroke-width="1.8" />`),`<svg width="104" height="44" viewBox="0 0 104 44" xmlns="http://www.w3.org/2000/svg">${r.join(``)}</svg>`}function V(e,t,n){let r=n===`left`?``:String(t),i=n===`right`?``:String(t);return`<svg width="118" height="84" viewBox="0 0 118 84" xmlns="http://www.w3.org/2000/svg">
    <line x1="59" y1="34" x2="29" y2="54" stroke="#8a6c4e" stroke-width="2" stroke-linecap="round" />
    <line x1="59" y1="34" x2="89" y2="54" stroke="#8a6c4e" stroke-width="2" stroke-linecap="round" />
    <circle cx="59" cy="20" r="17" fill="#fef4dc" stroke="#c8922d" stroke-width="2" />
    <text x="59" y="26" text-anchor="middle" font-size="16" font-weight="700" fill="#4b341c">${e}</text>
    <circle cx="29" cy="64" r="16" fill="${n===`left`?`#fff`:`#edf7f2`}" stroke="${n===`left`?`#cc7256`:`#4a9878`}" stroke-width="2" ${n===`left`?`stroke-dasharray="4 2.5"`:``} />
    ${r?`<text x="29" y="70" text-anchor="middle" font-size="15" font-weight="700" fill="#2b5e4a">${r}</text>`:``}
    <circle cx="89" cy="64" r="16" fill="${n===`right`?`#fff`:`#edf7f2`}" stroke="${n===`right`?`#cc7256`:`#4a9878`}" stroke-width="2" ${n===`right`?`stroke-dasharray="4 2.5"`:``} />
    ${i?`<text x="89" y="70" text-anchor="middle" font-size="15" font-weight="700" fill="#2b5e4a">${i}</text>`:``}
  </svg>`}function H(e,t,n=!1){let r=10-e,i=t-r,a=e+t;return`<svg width="212" height="104" viewBox="0 0 212 104" xmlns="http://www.w3.org/2000/svg">
    <!-- 顶行算式 -->
    <text x="34" y="28" text-anchor="middle" font-size="22" font-weight="700" fill="#3a2a1a">${e}</text>
    <text x="68" y="27" text-anchor="middle" font-size="19" font-weight="700" fill="#7c6348">+</text>
    <text x="106" y="28" text-anchor="middle" font-size="22" font-weight="700" fill="#2a8a7e">${t}</text>
    <text x="140" y="27" text-anchor="middle" font-size="19" font-weight="700" fill="#7c6348">=</text>
    <rect x="158" y="5" width="42" height="30" rx="6" fill="#fffdf8" stroke="#cc7256" stroke-width="1.8" />
    ${n?`<text x="179" y="27" text-anchor="middle" font-size="18" font-weight="700" fill="#b89f86">${a}</text>`:``}

    <!-- 小数下方人字形分解线 -->
    <line x1="102" y1="34" x2="82" y2="52" stroke="#2a8a7e" stroke-width="1.8" stroke-linecap="round" />
    <line x1="110" y1="34" x2="132" y2="52" stroke="#2a8a7e" stroke-width="1.8" stroke-linecap="round" />

    <!-- 分解出的两个空框：左凑十补数，右剩余数 -->
    <rect x="66" y="53" width="30" height="24" rx="5" fill="#fff" stroke="#2a8a7e" stroke-width="1.6" stroke-dasharray="3.5 2" />
    <rect x="118" y="53" width="30" height="24" rx="5" fill="#fff" stroke="#8a6c4e" stroke-width="1.6" stroke-dasharray="3.5 2" />
    ${n?`<text x="81" y="70" text-anchor="middle" font-size="14" font-weight="700" fill="#82b8af">${r}</text>`:``}
    ${n?`<text x="133" y="70" text-anchor="middle" font-size="14" font-weight="700" fill="#b89f86">${i}</text>`:``}

    <!-- 凑十 U 形连线桥（连接大数与左侧补数，桥底标 10） -->
    <path d="M 34 35 L 34 90 L 81 90 L 81 78" fill="none" stroke="#d4932a" stroke-width="1.8" stroke-linejoin="round" />
    <rect x="44" y="80" width="28" height="19" rx="9" fill="#fef4dc" stroke="#d4932a" stroke-width="1.5" />
    <text x="58" y="94" text-anchor="middle" font-size="12" font-weight="700" fill="#7c4e12">10</text>
  </svg>`}function U(){let e=T([2,3,4,5,3,4,2,5]).slice(0,6),t=T([[1,1],[1,2],[2,1],[2,2],[1,3],[3,1],[2,3],[3,2],[1,4],[4,1]]).slice(0,6);return{titleSuffix:`小班（3~4 岁）· 5 格阵一眼识数与涂色合数`,guide:`家长伴读提示：先别让宝贝一根根掰手指！请宝贝眨眨眼睛“一眼看出来”5 格阵里有几颗圆点，再把答案写进虚线框里。`,contentHtml:`
      <div class="sec-title">第一关 · 5 格阵一眼识数（看一眼说出有几颗圆点，填进方框）</div>
      <div class="grid-2">${e.map((e,t)=>`
      <div class="card">
        <span class="idx">${t+1}</span>
        ${z(e)}
        <span class="arrow">→</span>
        <div class="blank-box"></div>
      </div>`).join(``)}</div>
      <div class="sec-title">第二关 · 双色 5 格阵合起来（实心点 + 虚线圆，合起来一共几颗？）</div>
      <div class="grid-2">${t.map(([e,t],n)=>`
      <div class="card card-col">
        <div class="card-top">
          <span class="idx">${n+1}</span>
          ${z(e,t)}
        </div>
        <div class="eq">${e} + ${t} = <span class="eq-box"></span></div>
      </div>`).join(``)}</div>`,footerTip:`餐桌脱指小游戏：水果盘里放 2~5 颗蓝莓或小番茄，让宝贝先一眼猜有几颗，再一起笑着点数验证！`}}function W(){let e=T([[10,3],[10,4],[10,6],[10,2],[10,5],[9,4],[9,6],[8,3],[8,5],[7,4],[7,2],[6,4]]).slice(0,6),t=T([[5,2,`+`],[5,4,`+`],[6,3,`+`],[7,2,`+`],[4,3,`+`],[6,4,`+`],[8,3,`-`],[9,4,`-`],[7,2,`-`],[10,3,`-`]]).slice(0,6);return{titleSuffix:`中班（4~5 岁）· 分与合樱桃树 & 10 格阵脱指算`,guide:`家长伴读提示：练熟 6~10 的分与合是彻底告别掰手指的钥匙；做 10 格阵时引导宝贝把“大数装进脑里”，看着格子一眼得出答案！`,contentHtml:`
      <div class="sec-title">第一关 · 樱桃树分与合（想一想，填出空圆圈里的好朋友数字）</div>
      <div class="grid-3">${e.map(([e,t],n)=>{let r=n%2==0?`right`:`left`;return`
      <div class="bond-card">
        <span class="idx-corner">${n+1}</span>
        ${V(e,t,r)}
        <div class="bond-hint">${e} 可以分成 ${r===`left`?`□`:t} 和 ${r===`right`?`□`:t}</div>
      </div>`}).join(``)}</div>
      <div class="sec-title">第二关 · 10 格阵接着数（上排满 5 格做锚点，画斜线表示拿走哦）</div>
      <div class="grid-2">${t.map(([e,t,n],r)=>`
      <div class="card card-col">
        <div class="card-top">
          <span class="idx">${r+1}</span>
          ${B(e,t,n)}
        </div>
        <div class="eq">${e} ${n===`+`?`+`:`−`} ${t} = <span class="eq-box"></span></div>
      </div>`).join(``)}</div>`,footerTip:`凑十好朋友儿歌：一九一九好朋友 · 二八二八手拉手 · 三七三七真亲密 · 四六四六一起走 · 五五凑成一双手！`}}function G(){let e=T([[9,4],[9,6],[9,7],[9,5],[8,5],[8,6],[8,7],[8,4],[7,5],[7,6],[7,4],[6,5]]).slice(0,6),t=T([`7 + <span class="eq-box-sm"></span> = 10`,`4 + <span class="eq-box-sm"></span> = 10`,`10 − 3 = <span class="eq-box-sm"></span>`,`10 − 8 = <span class="eq-box-sm"></span>`,`12 + 5 = <span class="eq-box-sm"></span>`,`16 − 4 = <span class="eq-box-sm"></span>`,`14 − 8 = <span class="eq-box-sm"></span>`,`15 − 7 = <span class="eq-box-sm"></span>`,`13 − 6 = <span class="eq-box-sm"></span>`,`11 + 7 = <span class="eq-box-sm"></span>`]).slice(0,8);return{titleSuffix:`大班（5~7 岁）· 20 以内凑十法分解桥 & 脱指流畅心算`,guide:`凑十法四步口诀：看大数、分小数、凑成十、加剩数！（第 1 题附浅色描红示范，请沿分解桥填好 2 个拆分数再写总数）`,contentHtml:`
      <div class="sec-title">第一关 · 20 以内凑十法标准分解桥（先凑成 10，再加剩下的数）</div>
      <div class="grid-2">${e.map(([e,t],n)=>`
      <div class="bridge-card">
        <span class="idx-corner">${n===0?`例1`:String(n+1)}</span>
        ${H(e,t,n===0)}
      </div>`).join(``)}</div>
      <div class="sec-title">第二关 · 凑十好朋友 & 20 以内脱指流畅热身（不掰手指，看谁又准又稳）</div>
      <div class="grid-2 fluency-grid">${t.map((e,t)=>`
      <div class="fluency-item">
        <span class="idx">${t+1}</span>
        <span class="fluency-eq">${e}</span>
      </div>`).join(``)}</div>`,footerTip:`凑十好朋友提醒：1+9=10 · 2+8=10 · 3+7=10 · 4+6=10 · 5+5=10（每天 1 张，坚持 2 周彻底告别掰手指！）`}}function ae(e,t,n,r){let i=t===`junior`?U():t===`middle`?W():G();return`<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<title>${y}脱指心算数感练习纸 - ${R(e)}</title>
<style>
  @page { size: A4 portrait; margin: 10mm 11mm; }
  * { box-sizing: border-box; }
  body {
    margin: 0;
    font-family: "PingFang SC", "Hiragino Maru Gothic ProN", "Microsoft YaHei", sans-serif;
    color: #3a2a1a;
    background: #fff;
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }
  .toolbar { text-align: center; margin: 10px 0; }
  .toolbar button {
    padding: 8px 22px;
    font-size: 14px;
    border-radius: 999px;
    border: 2px solid #2a8a7e;
    background: #c7efe4;
    color: #1f3c36;
    font-weight: 700;
    cursor: pointer;
  }
  .sheet {
    max-width: 188mm;
    margin: 0 auto;
    padding: 2mm 0;
  }
  .head {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    border-bottom: 2px solid #c9b99a;
    padding-bottom: 3mm;
    margin-bottom: 3mm;
  }
  .head h1 { margin: 0; font-size: 16.5pt; color: #5b3e22; letter-spacing: 0.3px; }
  .head .info { font-size: 10pt; color: #6b5843; }
  .guide {
    background: #fef8e7;
    border: 1.2pt solid #e3c17a;
    border-radius: 8px;
    padding: 2.5mm 3.5mm;
    font-size: 9.5pt;
    color: #6b4a20;
    line-height: 1.45;
    margin-bottom: 4mm;
  }
  .sec-title {
    font-size: 11pt;
    font-weight: 700;
    color: #2a6e63;
    border-left: 3.5pt solid #3ea393;
    padding-left: 2.5mm;
    margin: 4mm 0 3mm;
  }
  .grid-2 {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 3.2mm;
  }
  .grid-3 {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 3mm;
  }
  .card {
    border: 1.2pt solid #dcc9a8;
    border-radius: 10px;
    padding: 3mm 3.5mm;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 2mm;
    background: #fffefb;
    page-break-inside: avoid;
  }
  .card-col {
    flex-direction: column;
    align-items: center;
    gap: 2.2mm;
    padding: 3mm 3mm 2.8mm;
  }
  .card-top {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 2.5mm;
    width: 100%;
  }
  .idx {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 18px;
    height: 18px;
    border-radius: 999px;
    background: #f5ebd6;
    border: 1px solid #d4b98c;
    font-size: 9pt;
    font-weight: 700;
    color: #6b4a2b;
    flex-shrink: 0;
  }
  .idx-corner {
    position: absolute;
    top: 2mm;
    left: 2.5mm;
    font-size: 8.5pt;
    font-weight: 700;
    color: #8a6c4e;
    background: #f8f1e2;
    border: 1px solid #dfd0b4;
    border-radius: 999px;
    padding: 0.4mm 2mm;
  }
  .arrow { font-size: 14pt; color: #9c7d5e; font-weight: 700; }
  .blank-box {
    width: 13mm;
    height: 13mm;
    border: 1.4pt dashed #cc7256;
    border-radius: 6px;
    background: #fff;
    flex-shrink: 0;
  }
  .eq {
    font-size: 14.5pt;
    font-weight: 700;
    color: #3a2a1a;
    display: inline-flex;
    align-items: center;
    gap: 2mm;
  }
  .eq-box {
    display: inline-block;
    width: 12mm;
    height: 9mm;
    border: 1.4pt solid #cc7256;
    border-radius: 5px;
    background: #fff;
  }
  .eq-box-sm {
    display: inline-block;
    width: 10.5mm;
    height: 8mm;
    border: 1.3pt solid #cc7256;
    border-radius: 5px;
    vertical-align: middle;
    background: #fff;
  }
  .bond-card {
    position: relative;
    border: 1.2pt solid #dcc9a8;
    border-radius: 10px;
    padding: 3.5mm 2mm 2.5mm;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 1.5mm;
    background: #fffefb;
    page-break-inside: avoid;
  }
  .bond-hint { font-size: 8.8pt; color: #7a6249; }
  .bridge-card {
    position: relative;
    border: 1.2pt solid #dcc9a8;
    border-radius: 10px;
    padding: 3mm 2mm 2mm;
    display: flex;
    align-items: center;
    justify-content: center;
    background: #fffefb;
    page-break-inside: avoid;
  }
  .fluency-grid { gap: 2.5mm 4mm; }
  .fluency-item {
    border: 1.1pt solid #e3d5bc;
    border-radius: 8px;
    padding: 2.2mm 3.5mm;
    display: flex;
    align-items: center;
    gap: 3mm;
    background: #fffefb;
  }
  .fluency-eq {
    font-size: 13pt;
    font-weight: 700;
    color: #3a2a1a;
    display: inline-flex;
    align-items: center;
    gap: 1.6mm;
  }
  .footer-tip {
    margin-top: 4.5mm;
    padding: 2.6mm 3.5mm;
    border-radius: 8px;
    background: #eef7f3;
    border: 1.2pt dashed #62ad94;
    font-size: 9.2pt;
    color: #255948;
    text-align: center;
    font-weight: 600;
  }
  .brand-foot {
    margin-top: 3mm;
    text-align: center;
    font-size: 8.5pt;
    color: #9c866d;
  }
  @media print { .toolbar { display: none; } }
</style>
</head>
<body>
  <div class="toolbar"><button onclick="window.print()">立即打印 / 另存为 PDF</button></div>
  <div class="sheet">
    <div class="head">
      <h1>${y} · 脱指心算数感纸</h1>
      <div class="info">姓名：${R(e)} &nbsp;&nbsp; 日期：${n}</div>
    </div>
    <div class="guide"><strong>${R(i.titleSuffix)}</strong><br/>${R(i.guide)}</div>
    ${i.contentHtml}
    <div class="footer-tip">${R(i.footerTip)}</div>
    <div class="brand-foot">${y}（mgis.top）· 100% 本地离线生成 · 每天 5 分钟温柔启蒙</div>
  </div>
  ${r?`<script>window.addEventListener('load', () => setTimeout(() => window.print(), 250))<\\/script>`:``}
</body>
</html>`}function K(e){return e.replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`).replace(/"/g,`&quot;`)}function q(e){if(typeof window>`u`)return e;try{return new URL(e,window.location.href).href}catch{return e}}function J(e){let t=[...e];for(let e=t.length-1;e>0;e--){let n=Math.floor(Math.random()*(e+1)),r=t[e];t[e]=t[n],t[n]=r}return t}var Y=[[1,2,3,4],[3,4,1,2],[2,1,4,3],[4,3,2,1]],X=[[1,2,3,4,5,6],[4,5,6,1,2,3],[2,3,1,5,6,4],[5,6,4,2,3,1],[3,1,2,6,4,5],[6,4,5,3,1,2]],Z={1:{name:`苹果`,svg:`<svg viewBox="0 0 36 36" width="24" height="24" aria-hidden="true"><path d="M18 10c0-3 2-5 4-5" stroke="#5b3e22" stroke-width="2.2" fill="none" stroke-linecap="round"/><ellipse cx="22.5" cy="8.5" rx="3.4" ry="2" fill="#8bc994" stroke="#5b3e22" stroke-width="1.3"/><path d="M18 11c-6-2-11 3-10 10 1 7 6 10 10 8 4 2 9-1 10-8 1-7-4-12-10-10z" fill="#f3a68c" stroke="#5b3e22" stroke-width="2"/></svg>`},2:{name:`星星`,svg:`<svg viewBox="0 0 36 36" width="24" height="24" aria-hidden="true"><polygon points="18,4 22.2,12.6 31.6,13.9 24.8,20.5 26.4,29.8 18,25.3 9.6,29.8 11.2,20.5 4.4,13.9 13.8,12.6" fill="#fbe08a" stroke="#5b3e22" stroke-width="2" stroke-linejoin="round"/></svg>`},3:{name:`小鱼`,svg:`<svg viewBox="0 0 36 36" width="24" height="24" aria-hidden="true"><path d="M9 18c4-7 13-8 19-3l4-4v14l-4-4c-6 5-15 4-19-3z" fill="#9cd8eb" stroke="#5b3e22" stroke-width="2" stroke-linejoin="round"/><circle cx="14.5" cy="17" r="1.7" fill="#5b3e22"/></svg>`},4:{name:`树叶`,svg:`<svg viewBox="0 0 36 36" width="24" height="24" aria-hidden="true"><path d="M7 27C8 14 16 7 29 7c0 13-7 21-20 22l-2-2z" fill="#99d4a2" stroke="#5b3e22" stroke-width="2" stroke-linejoin="round"/><path d="M9 26L23 13" stroke="#5b3e22" stroke-width="1.8" stroke-linecap="round"/></svg>`}};function Q(){let e=J([1,2,3,4]),t=J([J([0,1]),J([2,3])]).flat(),n=J([J([0,1]),J([2,3])]).flat();return t.map(t=>n.map(n=>e[Y[t][n]-1]))}function oe(){let e=J([1,2,3,4,5,6]),t=J([J([0,1]),J([2,3]),J([4,5])]).flat(),n=J([J([0,1,2]),J([3,4,5])]).flat();return t.map(t=>n.map(n=>e[X[t][n]-1]))}function $(e,t){let n=e.length,r=[];for(let e=0;e<n;e++)for(let t=0;t<n;t++)r.push([e,t]);let i=J(r),a=e.map(e=>[...e]),o=0;for(let[e,n]of i){if(o>=t)break;let r=a[e].filter(e=>e!==null).length,i=a.filter(e=>e[n]!==null).length;r<=2||i<=2||(a[e][n]=null,o+=1)}return a}function se(e,t,n){return e===null?`<span class="blank"></span>`:t===`icon`&&n===4?Z[e]?.svg??String(e):`<span class="num">${e}</span>`}function ce(e,t){let n=e.size===6?3:2,r=e.puzzle.map((t,r)=>`<tr>${t.map((t,i)=>`<td class="sc${(i+1)%n===0&&i<e.size-1?` br`:``}${(r+1)%2==0&&r<e.size-1?` bb`:``}${t===null?` empty`:` given`}">${se(t,e.mode,e.size)}</td>`).join(``)}</tr>`).join(``),i=e.mode===`icon`?`<div class="legend">${[1,2,3,4].map(e=>`<span class="lg-item">${Z[e].svg}<i>${Z[e].name}</i></span>`).join(``)}</div>`:`<div class="legend"><span>可用数字：${Array.from({length:e.size},(e,t)=>t+1).join(` · `)}</span></div>`;return`
    <section class="pcard">
      <div class="phead">
        <span class="pbadge">第 ${t+1} 关</span>
        <strong>${K(e.title)}</strong>
        <span class="psub">${K(e.subtitle)}</span>
      </div>
      <table class="sgrid sgrid-${e.size}"><tbody>${r}</tbody></table>
      ${i}
    </section>
  `}function le(e){let{childName:t,band:n,dateKey:r,autoPrint:i}=e,a=n===`junior`?`小班启蒙（3~4岁 · 4×4 萌趣图案）`:n===`middle`?`中班进阶（4~5岁 · 4×4 图案+数字）`:`大班衔接（5~7岁 · 4×4 + 6×6 挑战）`,o=n===`junior`?[(()=>{let e=Q();return{title:`果果 4×4 热身`,subtitle:`空 4 格`,size:4,mode:`icon`,solution:e,puzzle:$(e,4)}})(),(()=>{let e=Q();return{title:`树屋 4×4 找规律`,subtitle:`空 4 格`,size:4,mode:`icon`,solution:e,puzzle:$(e,4)}})(),(()=>{let e=Q();return{title:`小鹿 4×4 观察力`,subtitle:`空 5 格`,size:4,mode:`icon`,solution:e,puzzle:$(e,5)}})(),(()=>{let e=Q();return{title:`数字 1~4 初体验`,subtitle:`空 4 格`,size:4,mode:`number`,solution:e,puzzle:$(e,4)}})()]:n===`middle`?[(()=>{let e=Q();return{title:`萌趣图案 4×4`,subtitle:`空 5 格`,size:4,mode:`icon`,solution:e,puzzle:$(e,5)}})(),(()=>{let e=Q();return{title:`数字 1~4 基础`,subtitle:`空 5 格`,size:4,mode:`number`,solution:e,puzzle:$(e,5)}})(),(()=>{let e=Q();return{title:`数字 1~4 进阶`,subtitle:`空 6 格`,size:4,mode:`number`,solution:e,puzzle:$(e,6)}})(),(()=>{let e=Q();return{title:`数字 1~4 闯关王`,subtitle:`空 7 格`,size:4,mode:`number`,solution:e,puzzle:$(e,7)}})()]:[(()=>{let e=Q();return{title:`4×4 快速热身`,subtitle:`空 6 格`,size:4,mode:`number`,solution:e,puzzle:$(e,6)}})(),(()=>{let e=Q();return{title:`4×4 逻辑提速`,subtitle:`空 7 格`,size:4,mode:`number`,solution:e,puzzle:$(e,7)}})(),(()=>{let e=oe();return{title:`6×6 大班六宫格 A`,subtitle:`2×3 宫 · 空 11 格`,size:6,mode:`number`,solution:e,puzzle:$(e,11)}})(),(()=>{let e=oe();return{title:`6×6 大班六宫格 B`,subtitle:`2×3 宫 · 空 13 格`,size:6,mode:`number`,solution:e,puzzle:$(e,13)}})()],s=o.map((e,t)=>{let n=e.solution.map(t=>t.map(t=>e.mode===`icon`?Z[t].name[0]:String(t)).join(``)).join(` / `);return`<span><b>关${t+1}:</b> ${K(n)}</span>`}).join(``);return`<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8" />
<title>${y} · A4 儿童数独闯关纸 - ${K(t)}</title>
<style>
  @page { size: A4 portrait; margin: 11mm; }
  * { box-sizing: border-box; }
  body { margin: 0; font-family: "PingFang SC", "Microsoft YaHei", "KaiTi", sans-serif; color: #3a2a1a; background: #fff; }
  .toolbar { text-align: center; padding: 10px 12px; background: #fdf6e3; border-bottom: 1px dashed #d6c5a5; display: flex; justify-content: center; gap: 10px; flex-wrap: wrap; }
  .toolbar button { padding: 7px 18px; font-size: 13.5px; border-radius: 999px; border: 2px solid #488251; background: #93cf9b; color: #2b2116; font-weight: 700; cursor: pointer; }
  .toolbar .sec { background: #fff8e6; border-color: #c8a870; }
  @media print { .toolbar { display: none; } }
  .sheet { max-width: 188mm; margin: 0 auto; padding: 3mm 0; display: flex; flex-direction: column; gap: 4mm; }
  .head { display: flex; justify-content: space-between; align-items: baseline; gap: 4mm; border-bottom: 2px solid #b99763; padding-bottom: 3mm; }
  .head h1 { margin: 0; font-size: 15.5pt; color: #5b3e22; white-space: nowrap; }
  .head .meta { font-size: 9.5pt; color: #6b5843; white-space: nowrap; }
  .rule { background: #fffaf0; border: 1.4pt dashed #d3a63b; border-radius: 8px; padding: 2.5mm 4mm; font-size: 9.4pt; color: #5b3e22; display: flex; justify-content: space-between; align-items: center; gap: 4mm; }
  .rule .rule-stars { white-space: nowrap; flex-shrink: 0; }
  .grid2 { display: grid; grid-template-columns: 1fr 1fr; gap: 5mm; }
  .pcard { border: 1.5pt solid #d9c49d; border-radius: 12px; padding: 3.5mm; display: flex; flex-direction: column; align-items: center; gap: 2.8mm; page-break-inside: avoid; background: #fffdf9; }
  .phead { width: 100%; display: flex; align-items: center; gap: 2mm; font-size: 10.5pt; }
  .pbadge { background: #fbe49b; border: 1pt solid #c99b2e; border-radius: 999px; padding: 1px 7px; font-size: 9pt; font-weight: 700; color: #5b3e22; }
  .psub { margin-left: auto; font-size: 8.8pt; color: #7b6852; }
  .sgrid { border-collapse: collapse; border: 2.4pt solid #5b3e22; background: #fff; }
  .sgrid td.sc { border: 0.8pt solid #b8a384; text-align: center; vertical-align: middle; padding: 0; }
  .sgrid-4 td.sc { width: 17mm; height: 17mm; }
  .sgrid-6 td.sc { width: 12mm; height: 12mm; }
  .sgrid td.br { border-right: 2.2pt solid #5b3e22 !important; }
  .sgrid td.bb { border-bottom: 2.2pt solid #5b3e22 !important; }
  .sgrid td.given { background: #fbf4e4; }
  .sgrid td.empty { background: #ffffff; }
  .sgrid-4 .num { font-size: 18pt; font-weight: 800; color: #3a2a1a; }
  .sgrid-6 .num { font-size: 13pt; font-weight: 800; color: #3a2a1a; }
  .legend { display: flex; align-items: center; justify-content: center; gap: 8px; flex-wrap: wrap; font-size: 8.8pt; color: #6b5843; }
  .lg-item { display: inline-flex; align-items: center; gap: 2px; }
  .lg-item svg { width: 15px; height: 15px; }
  .lg-item i { font-style: normal; }
  .stamp { display: flex; justify-content: space-between; align-items: center; border-top: 1.2pt dashed #cbb692; padding-top: 2.5mm; font-size: 9.5pt; color: #6b5843; }
  .stars { letter-spacing: 3px; font-size: 13pt; color: #c99b2e; }
  .ans { border-top: 1pt dotted #c5b69a; padding-top: 2.5mm; font-size: 7.8pt; color: #8c7b66; transform: rotate(180deg); text-align: center; display: flex; flex-wrap: wrap; justify-content: center; gap: 8px 14px; }
</style>
</head>
<body>
  <div class="toolbar">
    <button onclick="window.print()">立即打印 / 另存为 PDF</button>
    <button class="sec" onclick="location.reload()">随机换一套新题</button>
  </div>
  <div class="sheet">
    <div class="head">
      <h1>${y} · 儿童逻辑数独闯关纸</h1>
      <div class="meta">小侦探：${K(t)} &nbsp;｜&nbsp; ${K(a)} &nbsp;｜&nbsp; ${r}</div>
    </div>
    <div class="rule">
      <span><strong>小鹿口诀：</strong>每一行（háng）、每一列、每一粗线小宫格里，图案或数字都只能出现 1 次！</span>
      <span class="rule-stars">完成涂色：☆ ☆ ☆ ☆</span>
    </div>
    <div class="grid2">
      ${o.map((e,t)=>ce(e,t)).join(``)}
    </div>
    <div class="stamp">
      <span>小鹿呦呦成长印章：□ 独立思考 &nbsp; □ 认真检查 &nbsp; □ 挑战成功！</span>
      <span class="stars">★ ★ ★ ★</span>
    </div>
    <div class="ans" aria-label="家长核对参考答案（倒置排版）">
      <span>【参考答案（倒看核对）】</span>
      ${s}
    </div>
  </div>
  ${i?`<script>window.addEventListener('load', () => setTimeout(() => window.print(), 280))<\\/script>`:``}
</body>
</html>`}function ue(){let e=j.map(e=>({key:`decodable:${e.id}`,source:`decodable`,id:e.id,title:e.title,badge:`自己读 · L${e.tier}`})),t=O.map(e=>({key:`bedtime:${e.id}`,source:`bedtime`,id:e.id,title:e.title,badge:`晚安绘本 · L${e.level}`})),n=P.map(e=>({key:`english:${e.id}`,source:`english`,id:e.id,title:`${e.title} · ${e.zhTitle}`,badge:`英语 CVC · ${e.vowelBadge}`}));return[...e,...t,...n]}function de(e,t){let n=`panel panel-${e.kind}${t?` inv`:``}`;return e.kind===`cover`?`<div class="${n}">
      <div class="p-inner cover-inner">
        <div class="cv-brand">${y} · 口袋折页小绘本</div>
        ${e.imgUrl?`<div class="cv-img"><img src="${K(e.imgUrl)}" alt="" /></div>`:``}
        <div class="cv-title">${e.isEnglish?K(e.heading||``):`《${K(e.heading||``)}》`}</div>
        <div class="cv-sub">${K(e.text||``)}</div>
        <div class="cv-reader">${K(e.meta||``)}</div>
      </div>
    </div>`:e.kind===`back`?`<div class="${n}">
      <div class="p-inner back-inner">
        <div class="bk-seal">★ 呦呦魔法树屋 ★</div>
        <div class="bk-title">这本口袋小书读完啦！</div>
        <div class="bk-meta">${K(e.text||``)}</div>
        <div class="bk-box">
          <div class="bk-box-t">单张 A4 折书 3 步法</div>
          <div>1. 沿中间虚线横竖对折出 8 格</div>
          <div>2. 沿中央粗虚线（✂）剪开中间 2 格</div>
          <div>3. 对折后向内推成十字，折成 8 页小书</div>
        </div>
        <div class="bk-foot">${K(e.meta||``)}</div>
      </div>
    </div>`:e.kind===`activity`?`<div class="${n}">
      <div class="p-inner act-inner">
        <div class="pg-top"><span>${K(e.heading||``)}</span><span class="pg-no">${K(e.pageNo||``)}</span></div>
        <div class="act-q">${K(e.text||``)}</div>
        <div class="act-canvas"><span>在这里画一画你最喜欢的画面吧 ✎</span></div>
        <div class="act-note">${K(e.extraNote||``)}</div>
      </div>
    </div>`:`<div class="${n}">
    <div class="p-inner page-inner">
      <div class="pg-top"><span>${K(e.heading||``)}</span><span class="pg-no">${K(e.pageNo||``)}</span></div>
      ${e.imgUrl?`<div class="pg-img"><img src="${K(e.imgUrl)}" alt="" /></div>`:``}
      <div class="pg-text-wrap">
        <div class="pg-text${e.isEnglish?` pg-text-en`:``}">${K(e.text||``)}</div>
        ${e.subText?`<div class="pg-sub">${K(e.subText)}</div>`:``}
      </div>
    </div>
  </div>`}function fe(e){let{childName:t,bookKey:n,dateKey:r,autoPrint:i}=e,[a,o]=n.split(`:`),s=`呦呦的魔法小书`,c,l=[],u;if(a===`english`){let e=P.find(e=>e.id===o)??P[0];s=`${e.title}（${e.zhTitle}）`,c={kind:`cover`,heading:e.title,isEnglish:!0,text:`${e.zhTitle} · ${e.vowelBadge}`,imgUrl:q(N(e)),meta:`Little Reader: ${t} · ${r}`};let n=e.pages.slice(0,5).map((t,n)=>({kind:`page`,pageNo:`${n+1} / 6`,heading:t.heading,text:t.en,subText:t.zh,isEnglish:!0,imgUrl:q(M(e,n))})),i={kind:`activity`,pageNo:`6 / 6`,heading:`Phonics 拼读词宝藏 & 小画板`,text:`CVC Words: ${e.targetWords.join(` · `)}`,extraNote:`本册自然拼读：${e.vowelBadge} · 爸爸妈妈点赞签名：________`};l=[...n,i],u={kind:`back`,text:`I can read! 本册自然拼读核心词：${e.targetWords.slice(0,6).join(` · `)}`,meta:`${y}（mgis.top）· 英语 CVC 屏下口袋书`}}else if(a===`bedtime`){let e=O.find(e=>e.id===o)??O[0];s=e.title,c={kind:`cover`,heading:e.title,text:e.subtitle,imgUrl:q(D(e.id)),meta:`小小读者：${t} · ${r}`};let n=e.pages.slice(0,4).map((t,n)=>({kind:`page`,pageNo:`${n+1} / 6`,heading:t.heading,text:t.text,imgUrl:q(E(e.id,n))})),i={kind:`activity`,pageNo:`5 / 6`,heading:`今晚亲子悄悄话`,text:e.coReadingQuestion,extraNote:`复述引导：${e.retellPrompt}`},a={kind:`activity`,pageNo:`6 / 6`,heading:`核心字宝藏 & 小画板`,text:`本册认字：${e.focusChars.join(`  `)}`,extraNote:`爸爸妈妈陪读签名：______________`};l=[...n,i,a],u={kind:`back`,text:`晚安好梦！本册收录「${e.focusChars.slice(0,6).join(`、`)}」等温暖汉字。`,meta:`${y}（mgis.top）· 亲子屏下共读纪念`}}else{let e=j.find(e=>e.id===o)??j[0];s=e.title,c={kind:`cover`,heading:e.title,text:e.subtitle,imgUrl:q(A(e)),meta:`小小读者：${t} · ${r}`},l=Array.from({length:6},(t,n)=>{let r=e.pages[n];return r?{kind:`page`,pageNo:`${n+1} / 6`,heading:r.heading,text:r.text,imgUrl:q(k(e,n))}:{kind:`activity`,pageNo:`${n+1} / 6`,heading:`小小故事大王`,text:e.retellPrompt,extraNote:`本册核心字：${e.focusChars.join(` `)}`}}),u={kind:`back`,text:`我能自己读完啦！核心生字：${e.focusChars.join(` · `)}`,meta:`${y}（mgis.top）· 亲子屏下共读纪念`}}let d=[l[5],l[4],l[3],l[2]],f=[u,c,l[0],l[1]];return`<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8" />
<title>${y} · A4 绘本折页迷你书《${K(s)}》</title>
<style>
  @page { size: A4 landscape; margin: 6mm; }
  * { box-sizing: border-box; }
  body { margin: 0; font-family: "KaiTi", "STKaiti", "PingFang SC", "Microsoft YaHei", sans-serif; color: #3a2a1a; background: #fff; }
  .toolbar { text-align: center; padding: 10px 14px; background: #fdf6e3; border-bottom: 1px dashed #d6c5a5; font-family: "PingFang SC", "Microsoft YaHei", sans-serif; font-size: 13px; color: #5b3e22; display: flex; align-items: center; justify-content: center; gap: 12px; flex-wrap: wrap; }
  .toolbar button { padding: 7px 18px; font-size: 13.5px; border-radius: 999px; border: 2px solid #488251; background: #93cf9b; color: #2b2116; font-weight: 700; cursor: pointer; }
  @media print { .toolbar { display: none; } }
  .zine-wrap { width: 285mm; height: 196mm; margin: 2mm auto; position: relative; display: grid; grid-template-columns: repeat(4, 1fr); grid-template-rows: 1fr 1fr; border: 0.8pt dashed #ccb999; }
  .cut-line { position: absolute; left: 25%; right: 25%; top: 50%; border-top: 2pt dashed #cc5544; z-index: 5; pointer-events: none; }
  .cut-line::before { content: "✂ 仅沿中间这两格粗红虚线剪开 ✂"; position: absolute; left: 50%; top: -9px; transform: translateX(-50%); background: #fff; padding: 0 6px; font-size: 7.5pt; font-family: "PingFang SC", sans-serif; color: #cc5544; font-weight: 700; white-space: nowrap; }
  .panel { border: 0.6pt dashed #d8c8ae; padding: 3.2mm; overflow: hidden; display: flex; }
  .panel.inv .p-inner { transform: rotate(180deg); }
  .p-inner { width: 100%; height: 100%; border: 1.2pt solid #e0cba6; border-radius: 8px; padding: 3mm; display: flex; flex-direction: column; justify-content: space-between; background: #fffdf8; overflow: hidden; }
  .cover-inner { text-align: center; background: linear-gradient(180deg, #fffaf0 0%, #f5fced 100%); border-color: #8bc994; }
  .cv-brand { font-size: 8pt; font-family: "PingFang SC", sans-serif; color: #488251; font-weight: 700; }
  .cv-img { width: 100%; height: 42mm; border-radius: 6px; overflow: hidden; border: 1pt solid #dec49c; background: #f8f1e2; }
  .cv-img img, .pg-img img { width: 100%; height: 100%; object-fit: cover; display: block; }
  .cv-title { font-size: 13pt; font-weight: 700; color: #4c3219; line-height: 1.2; }
  .cv-sub { font-size: 7.8pt; font-family: "PingFang SC", sans-serif; color: #6e5a44; line-height: 1.35; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
  .cv-reader { font-size: 8pt; font-family: "PingFang SC", sans-serif; color: #5b3e22; border-top: 0.8pt dashed #d5c1a0; padding-top: 1.5mm; }
  .page-inner { gap: 2mm; }
  .pg-top { display: flex; justify-content: space-between; align-items: center; font-size: 8pt; font-family: "PingFang SC", sans-serif; color: #7a6349; border-bottom: 0.6pt dashed #e6d8be; padding-bottom: 1mm; }
  .pg-no { background: #fbf1d4; border-radius: 999px; padding: 0 5px; font-weight: 700; color: #5b3e22; }
  .pg-img { width: 100%; height: 46mm; border-radius: 6px; overflow: hidden; border: 0.9pt solid #e0cba6; background: #f8f1e2; flex-shrink: 0; }
  .pg-text-wrap { flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 1mm; text-align: center; padding: 0 1mm; }
  .pg-text { font-size: 11pt; line-height: 1.48; color: #332211; }
  .pg-text-en { font-family: "Trebuchet MS", "Segoe UI", "PingFang SC", sans-serif; font-size: 11.5pt; font-weight: 700; line-height: 1.32; color: #2f2012; }
  .pg-sub { font-family: "PingFang SC", "Microsoft YaHei", sans-serif; font-size: 7.8pt; line-height: 1.3; color: #7b6650; }
  .act-inner { gap: 2mm; text-align: center; }
  .act-q { font-size: 9pt; font-family: "PingFang SC", sans-serif; color: #4c3219; line-height: 1.45; }
  .act-canvas { flex: 1; border: 1.2pt dashed #c9b592; border-radius: 6px; display: flex; align-items: center; justify-content: center; font-size: 8pt; color: #a8967d; background: #fff; }
  .act-note { font-size: 7.6pt; font-family: "PingFang SC", sans-serif; color: #6b5843; line-height: 1.35; }
  .back-inner { text-align: center; justify-content: space-between; background: #fffaf0; }
  .bk-seal { font-size: 9pt; font-family: "PingFang SC", sans-serif; font-weight: 700; color: #488251; }
  .bk-title { font-size: 12pt; font-weight: 700; color: #5b3e22; }
  .bk-meta { font-size: 8.5pt; font-family: "PingFang SC", sans-serif; color: #6b5843; line-height: 1.4; }
  .bk-box { border: 1pt dashed #c99b2e; border-radius: 6px; padding: 2.2mm; text-align: left; font-size: 7.4pt; font-family: "PingFang SC", sans-serif; color: #5b3e22; line-height: 1.5; background: #fff; }
  .bk-box-t { font-weight: 700; text-align: center; margin-bottom: 1mm; color: #a86220; }
  .bk-foot { font-size: 7.2pt; font-family: "PingFang SC", sans-serif; color: #8c7b66; }
</style>
</head>
<body>
  <div class="toolbar">
    <button onclick="window.print()">横向打印 / 另存 PDF（选 A4 横向 · 无缩放）</button>
    <span>折书秘诀：打印单张 A4 → 横竖对折出 8 格 → 沿中央红色剪刀线剪一刀 → 推成十字折成 8 页口袋绘本！</span>
  </div>
  <main class="zine-wrap">
    <div class="cut-line" aria-hidden="true"></div>
    ${d.map(e=>de(e,!0)).join(``)}
    ${f.map(e=>de(e,!1)).join(``)}
  </main>
  ${i?`<script>window.addEventListener('load', () => setTimeout(() => window.print(), 450))<\\/script>`:``}
</body>
</html>`}var pe={"data-pet-avoid":``,class:`flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5`},me={class:`min-w-0 flex-1`},he={class:`font-display text-lg sm:text-xl text-ink-900 inline-flex items-center gap-1.5`},ge={key:0,"data-copybook-junior-tip":``,class:`rounded-2xl bg-butter-200/65 border border-butter-400/75 px-3 py-1.5 text-xs font-display text-ink-900 leading-relaxed`},_e={class:`grid grid-cols-2 sm:grid-cols-3 gap-x-2.5 gap-y-3 sm:gap-x-3 sm:gap-y-3.5`},ve=[`aria-label`],ye={class:`sm:hidden`},be={class:`hidden sm:inline`},xe={key:1,"data-math-worksheet-options":``,class:`rounded-2xl bg-mint-200/35 border border-mint-400/70 p-3 flex flex-col gap-2`},Se={class:`grid grid-cols-3 gap-1.5 sm:gap-2`},Ce={class:`sm:hidden`},we={class:`hidden sm:inline`},Te={class:`sm:hidden`},Ee={class:`hidden sm:inline`},De={class:`sm:hidden`},Oe={class:`hidden sm:inline`},ke={class:`text-[11.5px] sm:text-xs text-ink-600 leading-relaxed`},Ae={class:`text-coral-600`},je={key:2,"data-mini-book-options":``,class:`rounded-2xl bg-butter-200/35 border border-butter-400/75 p-3 flex flex-col gap-2`},Me={class:`font-display text-xs sm:text-sm text-ink-900 flex items-center gap-1.5`},Ne={"data-mini-book-filter-bar":``,class:`grid grid-cols-4 gap-1.5`,role:`tablist`,"aria-label":`按绘本馆筛选折页迷你书`},Pe=[`data-mini-book-cat`,`aria-selected`,`onClick`],Fe={class:`sm:hidden`},Ie={class:`hidden sm:inline`},Le=[`value`],Re={key:3,"data-unwritten-hanzi-preview":``,class:`rounded-2xl bg-coral-200/25 border border-coral-300/75 p-3 flex flex-col gap-2`},ze={class:`flex items-center justify-between gap-2 flex-wrap`},Be={class:`font-display text-xs sm:text-sm text-ink-900 inline-flex items-center gap-1.5`},Ve={key:0,"data-unwritten-wrong-badge":``,class:`px-2 py-0.5 rounded-full bg-coral-200/90 border border-coral-400/80 font-display text-[11px] text-coral-700 whitespace-nowrap`},He={key:1,class:`text-[11px] font-display text-ink-500 whitespace-nowrap`},Ue={class:`grid grid-cols-6 sm:grid-cols-12 gap-1.5`},We={class:`text-[9.5px] font-sans text-ink-500 leading-none`},Ge={class:`font-display text-base sm:text-lg leading-tight`},Ke={key:0,class:`absolute -top-1 -right-1 px-1 rounded-full bg-coral-500 text-white text-[9px] font-display leading-[13px]`},qe={key:4,class:`flex flex-col sm:flex-row items-stretch sm:items-center gap-2 py-0.5`},Je={key:5,class:`flex gap-1.5 overflow-x-auto no-scrollbar py-0.5`},Ye=[`onClick`],Xe={key:6,class:`grid grid-cols-2 sm:flex gap-2 py-0.5`},Ze={key:7,class:`grid grid-cols-2 sm:flex gap-2 py-0.5`},Qe={key:8,role:`status`,class:`text-xs sm:text-sm font-display text-mint-700`},$e=s({__name:`ParentPrintWorkshopPanel`,props:{profile:{}},setup(s,{expose:T}){let E=s,D=ee(),O=t(D.ageBand===`junior`?`digits`:`hanzi-unwritten`),k=t(D.ageBand),A=ue(),j=t(`all`),M={all:A.length,decodable:A.filter(e=>e.source===`decodable`).length,bedtime:A.filter(e=>e.source===`bedtime`).length,english:A.filter(e=>e.source===`english`).length},N=d(()=>j.value===`all`?A:A.filter(e=>e.source===j.value)),P=t(A[0]?.key??`decodable:youyou-wind-mill`);i(N,e=>{e.length>0&&!e.some(e=>e.key===P.value)&&(P.value=e[0].key)});let F=t(x[0]),I=t(`first`),L=t(`first`),R=t(``),z=t(``),B=t(null),V=new Map(b.map(e=>[e.char,e])),H=d(()=>{let e=(E.profile.wrongBook??[]).filter(e=>e.subject===`hanzi`&&!e.graduated).slice().sort((e,t)=>t.wrongCount-e.wrongCount),t=new Set,n=[];for(let r of e){let e=!1;for(let i of r.answer){let r=V.get(i);r&&!t.has(r.char)&&(t.add(r.char),n.push(r),e=!0)}if(!e)for(let e of r.prompt){let r=V.get(e);if(r&&!t.has(r.char)){t.add(r.char),n.push(r);break}}}return n}),U=d(()=>new Set(H.value.map(e=>e.char))),W=d(()=>{let e=new Set(E.profile.hanziWritten??[]),t=new Set,n=[],r=e=>{for(let r of e){if(n.length>=12)return;t.has(r.char)||(t.add(r.char),n.push(r))}};return r(H.value),r(b.filter(t=>!e.has(t.char))),r(b),n}),G=d(()=>W.value.filter(e=>U.value.has(e.char)).length);function K(){O.value=`hanzi-unwritten`,w(`tap`),B.value?.scrollIntoView({behavior:`smooth`,block:`start`})}T({focusHanziUnwritten:K});let q=d(()=>O.value===`math-nofinger`?`生成并打印数感纸`:O.value===`hanzi-cards`?`生成并打印剪贴卡`:O.value===`math-board`?`生成并打印桌游盘`:O.value===`sudoku`?`生成并打印数独纸`:O.value===`mini-book`?`生成并打印折页小绘本`:`生成并打印字帖`);i(()=>D.ageBand,e=>{k.value=e});let J=d(()=>(z.value||E.profile.realName||E.profile.name||`小豆豆`).trim().slice(0,12)||`小豆豆`);function Y(e){return e.replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`).replace(/"/g,`&quot;`)}function X(){let e=E.profile;w(`tap`),R.value=``;let t=``,n=``;if(O.value===`name`){let e=J.value;z.value.trim()&&D.setRealName(z.value.trim());let r=[...e].filter(e=>/\p{Script=Han}/u.test(e)).slice(0,6),i=r.length?r:[...e].slice(0,6);t=`宝贝专属姓名田字格描红 ·「${e}」（先练单字笔顺，再整行连写姓名）`,n=`${i.map((e,t)=>{let n=b.find(t=>t.char===e),r=Array.from({length:8},(t,n)=>`<div class="cell tzg">${n===0?`<span class="ch model">${Y(e)}</span>`:n<=3?`<span class="ch ghost">${Y(e)}</span>`:``}</div>`).join(``);return`
          <div class="row">
            <div class="meta">
              <div class="py">${Y(n?.pinyin||`第 ${t+1} 字`)}</div>
              <div class="wd">单字精练</div>
            </div>
            <div class="cells">${r}</div>
          </div>`}).join(``)}<div style="border-top: 1.5px dashed #d6c5a5; margin: 4mm 0;"></div>${Array.from({length:4},(e,t)=>{let n=Array.from({length:8},(e,n)=>{let r=i[n%i.length],a=t===0?`model`:t<=2?`ghost`:``;return`<div class="cell tzg">${a?`<span class="ch ${a}">${Y(r)}</span>`:``}</div>`}).join(``);return`
        <div class="row">
          <div class="meta">
            <div class="py">姓名连写</div>
            <div class="wd">${t===0?`范字`:t<=2?`描红`:`独立写`}</div>
          </div>
          <div class="cells">${n}</div>
        </div>`}).join(``)}`}else if(O.value===`hanzi-unwritten`||O.value===`hanzi-group`){let e=O.value===`hanzi-unwritten`?W.value:b.filter(e=>e.group===F.value).slice(0,12),r=e.length?e:b.slice(0,12),i=U.value,a=O.value===`hanzi-unwritten`?r.filter(e=>i.has(e.char)).length:0;t=O.value===`hanzi-unwritten`?a>0?`汉字田字格描红 · 智能精选待练 12 字（已优先纳入错题本 ${a} 字）`:`汉字田字格描红 · 智能精选待练 12 字`:`汉字田字格描红 ·「${F.value}」`,n=r.map(e=>{let t=O.value===`hanzi-unwritten`&&i.has(e.char),n=Array.from({length:8},(t,n)=>`<div class="cell tzg">${n===0?`<span class="ch model">${Y(e.char)}</span>`:n<=3?`<span class="ch ghost">${Y(e.char)}</span>`:``}</div>`).join(``);return`
          <div class="row">
            <div class="meta">
              <div class="py">${Y(e.pinyin)}</div>
              <div class="wd">${Y(e.word)}${t?` · <b style="color:#c45a47">错题</b>`:``}</div>
            </div>
            <div class="cells">${n}</div>
          </div>`}).join(``)}else if(O.value===`digits`)t=`数字 0~10 与算术符号 · 标准日字格描红`,n=te.map(e=>{let t=Array.from({length:8},(t,n)=>`<div class="cell rzg">${n===0?`<span class="ch model digit">${Y(e.symbol)}</span>`:n<=3?`<span class="ch ghost digit">${Y(e.symbol)}</span>`:``}</div>`).join(``);return`
        <div class="row">
          <div class="meta">
            <div class="py">${Y(e.name)}</div>
            <div class="wd">${Y(e.gridBadge)}</div>
          </div>
          <div class="cells">${t}</div>
        </div>`}).join(``);else if(O.value===`pinyin`){let e=I.value===`first`?C.slice(0,13):C.slice(13);t=I.value===`first`?`拼音基础字母 · 标准四线三格描红（上半本 · 13 个）`:`拼音基础字母 · 标准四线三格描红（下半本 · 13 个）`,n=e.map(e=>{let t=Array.from({length:7},(t,n)=>`<div class="cell fourline">${n===0?`<span class="ch model pyfont">${Y(e.symbol)}</span>`:n<=3?`<span class="ch ghost pyfont">${Y(e.symbol)}</span>`:``}</div>`).join(``);return`
          <div class="row">
            <div class="meta">
              <div class="py">${Y(e.symbol)}</div>
              <div class="wd">${Y(e.example)}</div>
            </div>
            <div class="cells">${t}</div>
          </div>`}).join(``)}else if(O.value===`english`){let e=L.value===`first`?S.slice(0,13):S.slice(13);t=L.value===`first`?`英语 ABC 大小写 · 标准四线三格描红（A–M 上半本）`:`英语 ABC 大小写 · 标准四线三格描红（N–Z 下半本）`,n=e.map(e=>{let t=`${e.upper}${e.lower}`,n=Array.from({length:6},(e,n)=>`<div class="cell fourline enline">${n===0?`<span class="ch model enfont">${Y(t)}</span>`:n<=2?`<span class="ch ghost enfont">${Y(t)}</span>`:``}</div>`).join(``);return`
          <div class="row">
            <div class="meta">
              <div class="py">${Y(e.upper)} ${Y(e.lower)}</div>
              <div class="wd">${Y(e.word)} · ${Y(e.zh)}</div>
            </div>
            <div class="cells">${n}</div>
          </div>`}).join(``)}let r=O.value===`math-nofinger`,i=O.value===`hanzi-cards`,a=O.value===`math-board`,o=O.value===`sudoku`,s=O.value===`mini-book`,c=ne(),l=e.realName?.trim()||e.name,u=u=>{if(r)return ae(l,k.value,c,u);if(o)return le({childName:l,band:k.value,dateKey:c,autoPrint:u});if(s)return fe({childName:l,bookKey:P.value,dateKey:c,autoPrint:u});if(i){let t=new Set(e.hanziKnown??[]),n=k.value===`junior`?b.slice(0,36):k.value===`middle`?b.slice(0,84):b,r=new Set,i=[];for(let e of[H.value,n.filter(e=>!t.has(e.char)),n.filter(e=>t.has(e.char))])for(let t of e)r.has(t.char)||(r.add(t.char),i.push(t));return re({childName:l,band:k.value,items:i,autoPrint:u})}return a?ie({childName:l,band:k.value,autoPrint:u}):`<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8" />
<title>${y}描红字帖 - ${Y(e.name)}</title>
<style>
  @page { size: A4 portrait; margin: 12mm; }
  * { box-sizing: border-box; }
  body { margin: 0; font-family: "KaiTi", "STKaiti", "PingFang SC", "Microsoft YaHei", sans-serif; color: #3a2a1a; background: #fff; }
  .sheet { max-width: 186mm; margin: 0 auto; padding: 4mm 0; }
  .head { display: flex; justify-content: space-between; align-items: baseline; border-bottom: 2px solid #c9b99a; padding-bottom: 4mm; margin-bottom: 4mm; }
  .head h1 { margin: 0; font-size: 18pt; color: #5b3e22; }
  .head .info { font-size: 10.5pt; color: #6b5843; }
  .sub { font-size: 10pt; color: #7b6852; margin-bottom: 4mm; }
  .row { display: flex; align-items: center; gap: 3mm; margin-bottom: 3.2mm; page-break-inside: avoid; }
  .meta { width: 22mm; text-align: center; flex-shrink: 0; }
  .meta .py { font-size: 11pt; font-weight: 700; color: #2a8a7e; }
  .meta .wd { font-size: 9pt; color: #7b6852; margin-top: 1px; }
  .cells { display: flex; gap: 2mm; flex: 1; }
  .cell { width: 18mm; height: 18mm; border: 1.2pt solid #cc7256; position: relative; display: flex; align-items: center; justify-content: center; }
  .cell.tzg::before { content: ""; position: absolute; left: 50%; top: 0; bottom: 0; border-left: 0.7pt dashed #e3b2a1; }
  .cell.tzg::after { content: ""; position: absolute; top: 50%; left: 0; right: 0; border-top: 0.7pt dashed #e3b2a1; }
  .cell.rzg { width: 15mm; height: 18mm; border-color: #5390bd; }
  .cell.rzg::after { content: ""; position: absolute; top: 50%; left: 0; right: 0; border-top: 0.7pt dashed #a3c8e4; }
  .cell.fourline { width: 21mm; height: 16mm; border: none; border-top: 0.9pt solid #7aaed1; border-bottom: 0.9pt solid #7aaed1; background: linear-gradient(to bottom, transparent 32%, #d88c7a 32%, #d88c7a 35%, rgba(251, 241, 212, 0.35) 35%, rgba(251, 241, 212, 0.35) 65%, #d88c7a 65%, #d88c7a 68%, transparent 68%); }
  .cell.enline { width: 24.5mm; }
  .ch { position: relative; z-index: 1; font-size: 13.5mm; line-height: 1; font-family: "KaiTi", "STKaiti", serif; }
  .ch.digit { font-family: "PingFang SC", "Comic Sans MS", sans-serif; font-size: 12mm; font-weight: 600; }
  .ch.pyfont { font-family: "Comic Sans MS", "PingFang SC", sans-serif; font-size: 10.5mm; }
  .ch.enfont { font-family: "Comic Sans MS", "Quicksand", "PingFang SC", sans-serif; font-size: 9.8mm; letter-spacing: 0.4mm; transform: translateY(-0.6mm); }
  .ch.model { color: #3a2a1a; }
  .ch.ghost { color: #d5cbb8; }
  .toolbar { text-align: center; margin: 12px 0; }
  .toolbar button { padding: 8px 20px; font-size: 14px; border-radius: 999px; border: 2px solid #488251; background: #93cf9b; color: #2b2116; font-weight: 700; cursor: pointer; }
  @media print { .toolbar { display: none; } }
</style>
</head>
<body>
  <div class="toolbar"><button onclick="window.print()">立即打印 / 另存为 PDF</button></div>
  <div class="sheet">
    <div class="head">
      <h1>${y} · 描红字帖</h1>
      <div class="info">姓名：${Y(e.name)} &nbsp;&nbsp; 日期：${c}</div>
    </div>
    <div class="sub">${Y(t)}（先看黑色范字，再沿浅色底字描红，最后在空格里独立写端正）</div>
    ${n}
  </div>
  ${u?`<script>window.addEventListener('load', () => setTimeout(() => window.print(), 250))<\\/script>`:``}
</body>
</html>`},d=r?`A4 脱指心算数感纸`:o?`A4 儿童数独闯关纸`:s?`A4 绘本折页迷你书`:i?`A4 识字剪贴配对卡`:a?`A4 树屋亲子桌游棋盘`:`A4 描红字帖`,f=window.open(``,`_blank`,`width=900,height=1100`);if(f){f.document.open(),f.document.write(u(!0)),f.document.close(),R.value=`已打开 ${d}打印窗口，可直接打印或另存为 PDF！`;return}let p=document.createElement(`iframe`);p.setAttribute(`aria-hidden`,`true`),p.style.cssText=`position:fixed;right:0;bottom:0;width:0;height:0;border:0;visibility:hidden;`,document.body.appendChild(p);let m=p.contentDocument,h=p.contentWindow;!m||!h?(p.remove(),R.value=`当前浏览器暂不支持直接唤起打印，请用系统浏览器打开后再试。`):(m.open(),m.write(u(!1)),m.close(),h.addEventListener(`afterprint`,()=>{window.setTimeout(()=>p.remove(),500)},{once:!0}),window.setTimeout(()=>{try{h.focus(),h.print()}catch{}window.setTimeout(()=>p.remove(),3e4)},180),R.value=`已通过当前页面直接唤起 ${d}打印 / 另存 PDF！`)}return(t,i)=>(e(),_(`section`,{ref_key:`workshopSectionEl`,ref:B,class:`kid-card p-4 sm:p-5 flex flex-col gap-3.5`},[u(`div`,pe,[u(`div`,me,[u(`h2`,he,[n(v,{name:`pen`,size:20,class:`shrink-0`}),i[20]||=u(`span`,null,`A4 字帖 · 数感纸 · 亲子桌游`,-1)]),i[21]||=u(`p`,{class:`text-xs sm:text-sm text-ink-400 mt-0.5 text-balance`},[o(` 线上 10 分钟 + 线下 20 分钟！离线生成字帖、`),u(`span`,{class:`whitespace-nowrap`},`脱指心算数感纸`),o(`、数独闯关纸与绘本折页迷你书 `)],-1)]),u(`button`,{type:`button`,"data-print-worksheet-btn":``,class:`hidden sm:inline-flex kid-btn kid-btn--mint !min-h-11 !px-5 !text-sm sm:!text-base shrink-0 w-auto`,onClick:X},[n(v,{name:`book`,size:16}),u(`span`,null,l(q.value),1)])]),c(D).ageBand===`junior`?(e(),_(`p`,ge,` 小班建议：3~4 岁小手精细肌肉仍在发育，推荐先打印「脱指心算数感纸（小班 5 格阵）」看点识数，或「识字剪贴配对卡 / 分合桌游盘」全家零屏幕互动，保护兴趣不强求工整哦。 `)):g(``,!0),u(`div`,_e,[u(`button`,{type:`button`,class:r([`kid-btn !min-h-10 !px-2.5 !text-xs sm:!text-sm`,O.value===`name`?`kid-btn--butter`:`kid-btn--ghost`]),onClick:i[0]||=e=>{O.value=`name`,z.value=s.profile.realName||s.profile.name,c(w)(`tap`)}},` 宝贝姓名专属帖 `,2),u(`button`,{type:`button`,"data-worksheet-hanzi-unwritten":``,class:r([`kid-btn relative !min-h-10 !px-2.5 !text-xs sm:!text-sm whitespace-nowrap`,O.value===`hanzi-unwritten`?`kid-btn--coral`:`kid-btn--ghost`]),onClick:i[1]||=e=>{O.value=`hanzi-unwritten`,c(w)(`tap`)}},[i[22]||=u(`span`,null,`待练汉字 (12字)`,-1),H.value.length>0?(e(),_(`span`,{key:0,"data-worksheet-wrong-badge":``,class:`absolute -top-2 -right-1.5 px-1.5 h-4 rounded-full bg-butter-200 border border-coral-500 font-display text-[10px] leading-none text-coral-700 inline-flex items-center justify-center shadow-2xs`,"aria-label":`含错题本 ${H.value.length} 个生字`},`错`+l(H.value.length),9,ve)):g(``,!0)],2),u(`button`,{type:`button`,class:r([`kid-btn !min-h-10 !px-2.5 !text-xs sm:!text-sm`,O.value===`hanzi-group`?`kid-btn--coral`:`kid-btn--ghost`]),onClick:i[2]||=e=>{O.value=`hanzi-group`,c(w)(`tap`)}},` 按阶段选汉字 `,2),u(`button`,{type:`button`,class:r([`kid-btn !min-h-10 !px-2.5 !text-xs sm:!text-sm`,O.value===`digits`?`kid-btn--island`:`kid-btn--ghost`]),onClick:i[3]||=e=>{O.value=`digits`,c(w)(`tap`)}},` 数字 0~10 日字格 `,2),u(`button`,{type:`button`,class:r([`kid-btn !min-h-10 !px-2.5 !text-xs sm:!text-sm`,O.value===`pinyin`?`kid-btn--sky`:`kid-btn--ghost`]),onClick:i[4]||=e=>{O.value=`pinyin`,c(w)(`tap`)}},` 拼音四线三格 `,2),u(`button`,{type:`button`,class:r([`kid-btn !min-h-10 !px-2.5 !text-xs sm:!text-sm`,O.value===`english`?`kid-btn--plum`:`kid-btn--ghost`]),onClick:i[5]||=e=>{O.value=`english`,c(w)(`tap`)}},` 英语 ABC 四线三格 `,2),u(`button`,{type:`button`,"data-worksheet-math-nofinger":``,class:r([`kid-btn !min-h-10 !px-2.5 !text-xs sm:!text-sm whitespace-nowrap`,O.value===`math-nofinger`?`kid-btn--mint`:`kid-btn--ghost`]),onClick:i[6]||=e=>{O.value=`math-nofinger`,c(w)(`tap`)}},[n(v,{name:`sparkle`,size:14,class:`shrink-0`}),i[23]||=u(`span`,null,`脱指心算数感纸`,-1)],2),u(`button`,{type:`button`,"data-worksheet-hanzi-cards":``,class:r([`kid-btn !min-h-10 !px-2.5 !text-xs sm:!text-sm whitespace-nowrap`,O.value===`hanzi-cards`?`kid-btn--butter`:`kid-btn--ghost`]),onClick:i[7]||=e=>{O.value=`hanzi-cards`,c(w)(`tap`)}},[...i[24]||=[u(`span`,null,`识字剪贴配对卡`,-1)]],2),u(`button`,{type:`button`,"data-worksheet-math-board":``,class:r([`kid-btn !min-h-10 !px-2.5 !text-xs sm:!text-sm whitespace-nowrap`,O.value===`math-board`?`kid-btn--island`:`kid-btn--ghost`]),onClick:i[8]||=e=>{O.value=`math-board`,c(w)(`tap`)}},[...i[25]||=[u(`span`,null,`分合凑十桌游盘`,-1)]],2),u(`button`,{type:`button`,"data-worksheet-sudoku":``,class:r([`kid-btn !min-h-10 !px-2.5 !text-xs sm:!text-sm whitespace-nowrap`,O.value===`sudoku`?`kid-btn--coral`:`kid-btn--ghost`]),onClick:i[9]||=e=>{O.value=`sudoku`,c(w)(`tap`)}},[n(v,{name:`puzzle`,size:14,class:`shrink-0`}),i[26]||=u(`span`,null,`儿童数独闯关纸`,-1)],2),u(`button`,{type:`button`,"data-worksheet-mini-book":``,class:r([`kid-btn col-span-2 sm:col-span-2 !min-h-10 !px-2.5 !text-xs sm:!text-sm whitespace-nowrap`,O.value===`mini-book`?`kid-btn--mint`:`kid-btn--ghost`]),onClick:i[10]||=e=>{O.value=`mini-book`,c(w)(`tap`)}},[n(v,{name:`book`,size:14,class:`shrink-0`}),u(`span`,ye,`A4 绘本折页书（`+l(c(A).length)+` 册中英任选）`,1),u(`span`,be,`A4 绘本折页迷你书（`+l(c(A).length)+` 册中英任选 · 折成口袋纸质书）`,1)],2)]),O.value===`math-nofinger`||O.value===`hanzi-cards`||O.value===`math-board`||O.value===`sudoku`?(e(),_(`div`,xe,[u(`div`,Se,[u(`button`,{type:`button`,"data-math-sheet-band":`junior`,class:r([`kid-btn !min-h-9 !px-1 sm:!px-2.5 !text-[11px] sm:!text-xs whitespace-nowrap`,k.value===`junior`?`kid-btn--mint`:`kid-btn--ghost`]),onClick:i[11]||=e=>{k.value=`junior`,c(w)(`tap`)}},[u(`span`,Ce,l(O.value===`math-nofinger`?`小班·5格阵`:O.value===`sudoku`?`小班·4×4图`:`小班定制`),1),u(`span`,we,l(O.value===`math-nofinger`?`小班 · 5格阵`:O.value===`sudoku`?`小班 · 4×4 萌趣图`:`小班（3~4岁）`),1)],2),u(`button`,{type:`button`,"data-math-sheet-band":`middle`,class:r([`kid-btn !min-h-9 !px-1 sm:!px-2.5 !text-[11px] sm:!text-xs whitespace-nowrap`,k.value===`middle`?`kid-btn--sky`:`kid-btn--ghost`]),onClick:i[12]||=e=>{k.value=`middle`,c(w)(`tap`)}},[u(`span`,Te,l(O.value===`math-nofinger`?`中班·分合`:O.value===`sudoku`?`中班·4×4数`:`中班定制`),1),u(`span`,Ee,l(O.value===`math-nofinger`?`中班 · 分合十格`:O.value===`sudoku`?`中班 · 4×4 图+数`:`中班（4~5岁）`),1)],2),u(`button`,{type:`button`,"data-math-sheet-band":`senior`,class:r([`kid-btn !min-h-9 !px-1 sm:!px-2.5 !text-[11px] sm:!text-xs whitespace-nowrap`,k.value===`senior`?`kid-btn--island`:`kid-btn--ghost`]),onClick:i[13]||=e=>{k.value=`senior`,c(w)(`tap`)}},[u(`span`,De,l(O.value===`math-nofinger`?`大班·凑十桥`:O.value===`sudoku`?`大班·6×6`:`大班定制`),1),u(`span`,Oe,l(O.value===`math-nofinger`?`大班 · 凑十法桥`:O.value===`sudoku`?`大班 · 4×4+6×6`:`大班（5~7岁）`),1)],2)]),u(`p`,ke,[O.value===`sudoku`?(e(),_(m,{key:0},[o(` 一页 4 关随机生成（`+l(k.value===`junior`?`4×4 苹果/星星/小鱼/树叶萌趣数独`:k.value===`middle`?`4×4 图案+数字进阶闯关`:`2 关 4×4 提速 + 2 关 6×6 大班六宫格挑战`)+`），附页底倒印参考答案与小鹿点赞印章，黑白/彩打皆清晰！ `,1)],64)):O.value===`hanzi-cards`?(e(),_(m,{key:1},[i[29]||=o(` 智能精选当前班型最值得巩固的 6 个汉字`,-1),H.value.length>0?(e(),_(m,{key:0},[i[27]||=o(`（已自动置顶错题本 `,-1),u(`b`,Ae,l(Math.min(6,H.value.length)),1),i[28]||=o(` 个生字）`,-1)],64)):g(``,!0),i[30]||=o(`，生成 12 张虚线剪裁卡（6 张楷体汉字大卡 + 6 张拼音词语卡），剪下来即可在餐桌上玩翻翻配对与听词抢拍，零屏幕玩 15 分钟！ `,-1)],64)):O.value===`math-board`?(e(),_(m,{key:2},[o(` 单页 A4 24 格蛇形树屋冒险棋盘，按小/中/大班自动定制分合与凑十任务格！找两颗纽扣当棋子、猜拳决定步数，全家不看屏幕也能开心玩转 20 分钟数感桌游。 `)],64)):(e(),_(m,{key:3},[o(l(k.value===`junior`?`含 6 题 5 格阵一眼识数 + 6 题双色 5 格阵涂色合数，不掰手指建立 5 以内一眼数量表象。`:k.value===`middle`?`含 6 题 6~10 樱桃树分与合 + 6 题 10 格阵「大数装脑里」接着数加减，告别从 1 掰手指。`:`含 6 题 20 以内标准凑十法分解桥（第 1 题附浅色描红示范）+ 8 题凑十好朋友与 20 以内脱指秒算。`)+` 每次打印自动随机换新题，黑白/彩打均清晰！ `,1)],64))])])):g(``,!0),O.value===`mini-book`?(e(),_(`div`,je,[u(`label`,Me,[n(v,{name:`book`,size:14,class:`text-mint-700 shrink-0`}),u(`span`,null,`挑一册印成 A4 折页口袋书（共 `+l(c(A).length)+` 册）：`,1)]),u(`div`,Ne,[(e(!0),_(m,null,f([{id:`all`,short:`全部·${M.all}`,full:`全部 ${M.all} 册`},{id:`decodable`,short:`自己读·${M.decodable}`,full:`自己读 · ${M.decodable}`},{id:`bedtime`,short:`晚安·${M.bedtime}`,full:`晚安绘本 · ${M.bedtime}`},{id:`english`,short:`英语·${M.english}`,full:`英语 CVC · ${M.english}`}],t=>(e(),_(`button`,{key:t.id,type:`button`,role:`tab`,"data-mini-book-cat":t.id,"aria-selected":j.value===t.id,class:r([`min-h-8 px-1 sm:px-2.5 py-1 rounded-full border-2 font-display text-[10.5px] sm:text-xs whitespace-nowrap transition-all active:scale-95 text-center inline-flex items-center justify-center`,j.value===t.id?t.id===`english`?`bg-sky-200 border-sky-500 text-sky-700 shadow-2xs`:t.id===`bedtime`?`bg-plum-200 border-plum-500 text-plum-600 shadow-2xs`:t.id===`decodable`?`bg-mint-200 border-mint-500 text-mint-700 shadow-2xs`:`bg-butter-200 border-butter-500 text-ink-900 shadow-2xs`:`bg-cream-50/90 border-cream-300 text-ink-600 hover:border-butter-400`]),onClick:e=>{j.value=t.id,c(w)(`tap`)}},[u(`span`,Fe,l(t.short),1),u(`span`,Ie,l(t.full),1)],10,Pe))),128))]),a(u(`select`,{"onUpdate:modelValue":i[14]||=e=>P.value=e,"data-mini-book-select":``,"aria-label":`选择要制作折页迷你书的绘本`,class:`w-full rounded-xl border-2 border-butter-400 bg-cream-50 px-3 py-2 text-xs sm:text-sm font-display text-ink-900 focus:outline-none focus:border-mint-500`},[(e(!0),_(m,null,f(N.value,t=>(e(),_(`option`,{key:t.key,value:t.key},` 【`+l(t.badge)+`】`+l(t.source===`english`?t.title:`《${t.title}》`),9,Le))),128))],512),[[p,P.value]]),i[31]||=u(`p`,{class:`text-[11.5px] sm:text-xs text-ink-600 leading-relaxed`},` 采用经典单张 A4 横向 8 格折页排版（自动带原版手绘水彩插画、中缝裁剪提示线与封底 3 步折纸图解；支持中文桥梁书、晚安绘本与英语 CVC 自然拼读全系列），打印一折一剪即可变成装进小书包的纸质绘本！ `,-1)])):g(``,!0),O.value===`hanzi-unwritten`?(e(),_(`div`,Re,[u(`div`,ze,[u(`span`,Be,[n(v,{name:`pen`,size:14,class:`text-coral-600 shrink-0`}),i[32]||=u(`span`,null,`本次田字格描红预览（12 字）`,-1)]),G.value>0?(e(),_(`span`,Ve,` 已置顶错题本 `+l(G.value)+` 字 `,1)):(e(),_(`span`,He,` 自动挑选尚未描红过的汉字 `))]),u(`div`,Ue,[(e(!0),_(m,null,f(W.value,t=>(e(),_(`div`,{key:t.char,class:r([`relative rounded-xl border py-1 px-0.5 flex flex-col items-center justify-center text-center`,U.value.has(t.char)?`bg-coral-200/60 border-coral-400 text-ink-900`:`bg-cream-50/95 border-cream-300 text-ink-900`])},[u(`span`,We,l(t.pinyin),1),u(`span`,Ge,l(t.char),1),U.value.has(t.char)?(e(),_(`span`,Ke,`错`)):g(``,!0)],2))),128))])])):g(``,!0),O.value===`name`?(e(),_(`div`,qe,[a(u(`input`,{"onUpdate:modelValue":i[15]||=e=>z.value=e,type:`text`,maxlength:`12`,placeholder:`输入要打印的宝贝大名（如：林呦呦）`,"aria-label":`A4 姓名帖打印姓名`,class:`flex-1 rounded-xl border-2 border-butter-400 bg-cream-50 px-3 py-1.5 text-sm font-display text-ink-900 focus:outline-none focus:border-island-400`},null,512),[[h,z.value]]),i[33]||=u(`span`,{class:`text-xs text-ink-500 shrink-0`},`上方单字田字格 + 下方 4 行姓名连写`,-1)])):O.value===`hanzi-group`?(e(),_(`div`,Je,[(e(!0),_(m,null,f(c(x),(t,n)=>(e(),_(`button`,{key:t,type:`button`,class:r([`kid-btn !min-h-8 !px-3 !py-0.5 !text-xs shrink-0`,F.value===t?`kid-btn--mint`:`kid-btn--ghost`]),onClick:e=>{F.value=t,c(w)(`tap`)}},l(n+1)+`.`+l(t),11,Ye))),128))])):O.value===`pinyin`?(e(),_(`div`,Xe,[u(`button`,{type:`button`,class:r([`kid-btn !min-h-9 !px-2.5 sm:!px-3.5 !py-1 !text-xs whitespace-nowrap`,I.value===`first`?`kid-btn--sky`:`kid-btn--ghost`]),onClick:i[16]||=e=>{I.value=`first`,c(w)(`tap`)}},` 上半本（前 13 个） `,2),u(`button`,{type:`button`,class:r([`kid-btn !min-h-9 !px-2.5 sm:!px-3.5 !py-1 !text-xs whitespace-nowrap`,I.value===`second`?`kid-btn--sky`:`kid-btn--ghost`]),onClick:i[17]||=e=>{I.value=`second`,c(w)(`tap`)}},` 下半本（后 13 个） `,2)])):O.value===`english`?(e(),_(`div`,Ze,[u(`button`,{type:`button`,class:r([`kid-btn !min-h-9 !px-2.5 sm:!px-3.5 !py-1 !text-xs whitespace-nowrap`,L.value===`first`?`kid-btn--plum`:`kid-btn--ghost`]),onClick:i[18]||=e=>{L.value=`first`,c(w)(`tap`)}},` 上半本（Aa – Mm） `,2),u(`button`,{type:`button`,class:r([`kid-btn !min-h-9 !px-2.5 sm:!px-3.5 !py-1 !text-xs whitespace-nowrap`,L.value===`second`?`kid-btn--plum`:`kid-btn--ghost`]),onClick:i[19]||=e=>{L.value=`second`,c(w)(`tap`)}},` 下半本（Nn – Zz） `,2)])):g(``,!0),u(`button`,{type:`button`,"data-print-worksheet-btn-mobile":``,class:`sm:hidden kid-btn kid-btn--mint !min-h-11 !px-5 !text-sm w-full`,onClick:X},[n(v,{name:`book`,size:16}),u(`span`,null,l(q.value),1)]),R.value?(e(),_(`p`,Qe,l(R.value),1)):g(``,!0)],512))}});export{$e as default};