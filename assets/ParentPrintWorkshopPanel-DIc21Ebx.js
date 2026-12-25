import{A as e,B as t,C as n,D as r,E as i,F as a,H as o,I as s,P as c,R as l,S as u,T as d,V as f,g as p,h as m,k as h,l as ee,p as g,u as te,v as _,y as v,z as y}from"./vendor-vue-Cbj9la1F.js";import{b,k as ne,m as re}from"./index-CDa3EpVX.js";import{t as x}from"./brand-c6a0G0sN.js";import{t as ie}from"./digits-CTDzFiE3.js";import{_ as S,h as ae,x as oe}from"./data-curriculum-CV4va2vD.js";import{t as se}from"./offlineParentGames-DqmVQT2w.js";import{t as ce}from"./pinyinTrace-CrXQj-qA.js";import{S as C,b as le}from"./audio-BZnPny9v.js";import{t as w}from"./random-781Vx6lG.js";import{a as T,o as ue}from"./types-BMkRIkTq.js";import{r as de}from"./parentInsight-Cc6fotRg.js";import{a as fe,i as E,t as D}from"./bedtimeBooks-Cj4JVYiM.js";import{a as O,i as k,t as A}from"./decodableBooks-GiImy78h.js";import{i as pe,r as j,t as M}from"./englishReaders-Dk31gCyC.js";function N(e){return e.replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`).replace(/"/g,`&quot;`)}function P(e){return e===`junior`?`小班（3~4岁）`:e===`middle`?`中班（4~5岁）`:`大班（5~7岁）`}function F(e,t,n){return`<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8" />
<title>${N(e)}</title>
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
</html>`}function me(e){let t=e.items.slice(0,6),n=[];t.forEach((e,t)=>{n.push(`
      <div class="cut-card">
        <span class="cut-tag">✂ 汉字卡 #${t+1}</span>
        <div class="big-hz">${N(e.char)}</div>
        <div class="cut-hint">剪下来反扣桌面 · 翻牌找朋友</div>
      </div>
    `),n.push(`
      <div class="cut-card cut-card--pair">
        <span class="cut-tag">✂ 词语配对 #${t+1}</span>
        <div style="text-align:center">
          <div class="pair-py">${N(e.pinyin)}</div>
          <div class="pair-word">${N(e.word)}</div>
        </div>
        <div class="cut-hint">找出配对的汉字大卡！</div>
      </div>
    `)});let r=`
  <div class="page">
    <div class="hdr">
      <div>
        <h1>呦呦学堂 · 亲子识字剪贴配对卡（12 张）</h1>
        <p class="sub">线上 10 分钟 + 线下 20 分钟 · ${N(P(e.band))}定制</p>
      </div>
      <div class="meta">
        <div>宝贝：<b>${N(e.childName)}</b></div>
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
      <span>本页字池：${N(t.map(e=>e.char).join(` · `))}</span>
    </div>
  </div>`;return F(`呦呦学堂-识字剪贴配对卡-${e.childName}`,r,e.autoPrint)}function he(e){let t=e.band===`junior`,n=e.band===`senior`,r=[{num:`起点`,main:`树屋出发 🏡`,sub:`石头剪刀布走 1~2 步`,cls:`tile--start`},{num:`2`,main:t?`数 3 个果子`:`5 可以分成 2 和 ?`,sub:t?`拍手数三下`:`答对再进 1 格`},{num:`3`,main:n?`9 + 4 = ?`:`3 + 2 = ?`,sub:n?`凑十法：9+1+3`:`脱指想一想`},{num:`4`,main:`幸运松果 ★`,sub:`抱抱爸爸妈妈进 1 格`,cls:`tile--bonus`},{num:`5`,main:t?`比大小：4 和 2`:`6 可以分成 3 和 ?`,sub:t?`谁更多？`:`好朋友对对碰`},{num:`6`,main:n?`8 + 5 = ?`:`4 + 3 = ?`,sub:n?`8 找 2 凑成 10`:`大数装脑里`},{num:`7`,main:`小鹿加油站`,sub:`学小鹿跳 2 下！`,cls:`tile--bonus`},{num:`8`,main:t?`5 可以分成 1 和 ?`:`7 可以分成 4 和 ?`,sub:`用生活物品说一说`},{num:`9`,main:n?`7 + 6 = ?`:`8 − 3 = ?`,sub:n?`7 找 3 凑成 10`:`倒着数一数`},{num:`10`,main:`10 的好朋友`,sub:`说出 10 = 6 + ?`,cls:`tile--bonus`},{num:`11`,main:t?`找出 2 个圆形`:`8 可以分成 5 和 ?`,sub:t?`看看客厅里！`:`不掰手指秒答`},{num:`12`,main:n?`13 − 5 = ?`:`6 + 4 = ?`,sub:n?`破十法：10−5+3`:`凑成满十啦`},{num:`13`,main:`林间小风`,sub:`笑一笑休息 1 回合`,cls:`tile--bonus`},{num:`14`,main:t?`2 + 2 = ?`:`9 可以分成 4 和 ?`,sub:`大声报出答案`},{num:`15`,main:n?`9 + 7 = ?`:`9 − 4 = ?`,sub:n?`9 找 1 凑成 10`:`说说怎么算的`},{num:`16`,main:`树屋彩虹桥`,sub:`答对 10=7+? 飞进 2 格`,cls:`tile--bonus`},{num:`17`,main:t?`5 − 2 = ?`:`10 可以分成 8 和 ?`,sub:`小脑瓜转得快`},{num:`18`,main:n?`15 − 8 = ?`:`5 + 5 = ?`,sub:n?`破十法秒算`:`双五凑成十`},{num:`19`,main:`夸夸时间 ✦`,sub:`夸对方一句前进 1 格`,cls:`tile--bonus`},{num:`20`,main:t?`1 + 4 = ?`:`7 可以分成 2 和 ?`,sub:`冲刺倒计时！`},{num:`21`,main:n?`8 + 7 = ?`:`10 − 6 = ?`,sub:n?`8 找 2 凑成 10`:`想 6 的好朋友`},{num:`22`,main:t?`4 可以分成 2 和 ?`:`9 可以分成 6 和 ?`,sub:`快到宝箱啦`},{num:`23`,main:`终极口诀关`,sub:`齐念一遍凑十歌！`,cls:`tile--bonus`},{num:`终点`,main:`黄金树屋宝箱 🏆`,sub:`恭喜通关！奖励亲子拥抱`,cls:`tile--goal`}].map(e=>`
      <div class="tile ${e.cls??``}">
        <div class="tile-top"><span>#${N(e.num)}</span><span>${e.num===`终点`?`★`:`→`}</span></div>
        <div class="tile-main">${N(e.main)}</div>
        <div class="tile-sub">${N(e.sub)}</div>
      </div>`).join(``),i=`
  <div class="page">
    <div class="hdr">
      <div>
        <h1>呦呦学堂 · 树屋分合与凑十亲子桌游棋盘</h1>
        <p class="sub">两枚纽扣 + 猜拳 / 骰子 · ${N(P(e.band))}无屏幕桌游</p>
      </div>
      <div class="meta">
        <div>小玩家：<b>${N(e.childName)}</b></div>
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
  </div>`;return F(`呦呦学堂-树屋亲子数感桌游棋盘-${e.childName}`,i,e.autoPrint)}function I(e){return e.replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`).replace(/"/g,`&quot;`)}function L(e,t=0){let n=[];for(let r=0;r<5;r++){let i=2+r*24;n.push(`<rect x="${i}" y="2" width="24" height="24" fill="#fffdf8" stroke="#8a6c4e" stroke-width="1.4" />`);let a=i+12;r<e?n.push(`<circle cx="${a}" cy="14" r="7.2" fill="#e07a5f" stroke="#7c3e2a" stroke-width="1.2" />`):r<e+t&&n.push(`<circle cx="${a}" cy="14" r="7.2" fill="#e8f6f2" stroke="#2a8a7e" stroke-width="1.8" stroke-dasharray="2.5 1.5" />`)}return`<svg width="124" height="28" viewBox="0 0 124 28" xmlns="http://www.w3.org/2000/svg">${n.join(``)}</svg>`}function R(e,t,n){let r=[],i=n===`+`?e+t:e;for(let a=0;a<10;a++){let o=a%5,s=Math.floor(a/5),c=2+o*20,l=2+s*20;r.push(`<rect x="${c}" y="${l}" width="20" height="20" fill="#fffdf8" stroke="#8a6c4e" stroke-width="1.3" />`);let u=c+10,d=l+10;if(n===`+`)a<e?r.push(`<circle cx="${u}" cy="${d}" r="6" fill="#e07a5f" stroke="#7c3e2a" stroke-width="1.1" />`):a<i&&r.push(`<circle cx="${u}" cy="${d}" r="6" fill="#e8f6f2" stroke="#2a8a7e" stroke-width="1.6" stroke-dasharray="2.2 1.4" />`);else if(a<e){let n=a>=e-t;r.push(`<circle cx="${u}" cy="${d}" r="6" fill="${n?`#f4efe6`:`#e07a5f`}" stroke="${n?`#9a8a78`:`#7c3e2a`}" stroke-width="1.1" />`),n&&r.push(`<line x1="${u-6.5}" y1="${d+6.5}" x2="${u+6.5}" y2="${d-6.5}" stroke="#c2523e" stroke-width="1.8" stroke-linecap="round" />`)}}return r.push(`<line x1="2" y1="22" x2="102" y2="22" stroke="#5b3e22" stroke-width="1.8" />`),`<svg width="104" height="44" viewBox="0 0 104 44" xmlns="http://www.w3.org/2000/svg">${r.join(``)}</svg>`}function ge(e,t,n){let r=n===`left`?``:String(t),i=n===`right`?``:String(t);return`<svg width="118" height="84" viewBox="0 0 118 84" xmlns="http://www.w3.org/2000/svg">
    <line x1="59" y1="34" x2="29" y2="54" stroke="#8a6c4e" stroke-width="2" stroke-linecap="round" />
    <line x1="59" y1="34" x2="89" y2="54" stroke="#8a6c4e" stroke-width="2" stroke-linecap="round" />
    <circle cx="59" cy="20" r="17" fill="#fef4dc" stroke="#c8922d" stroke-width="2" />
    <text x="59" y="26" text-anchor="middle" font-size="16" font-weight="700" fill="#4b341c">${e}</text>
    <circle cx="29" cy="64" r="16" fill="${n===`left`?`#fff`:`#edf7f2`}" stroke="${n===`left`?`#cc7256`:`#4a9878`}" stroke-width="2" ${n===`left`?`stroke-dasharray="4 2.5"`:``} />
    ${r?`<text x="29" y="70" text-anchor="middle" font-size="15" font-weight="700" fill="#2b5e4a">${r}</text>`:``}
    <circle cx="89" cy="64" r="16" fill="${n===`right`?`#fff`:`#edf7f2`}" stroke="${n===`right`?`#cc7256`:`#4a9878`}" stroke-width="2" ${n===`right`?`stroke-dasharray="4 2.5"`:``} />
    ${i?`<text x="89" y="70" text-anchor="middle" font-size="15" font-weight="700" fill="#2b5e4a">${i}</text>`:``}
  </svg>`}function z(e,t,n=!1){let r=10-e,i=t-r,a=e+t;return`<svg width="212" height="104" viewBox="0 0 212 104" xmlns="http://www.w3.org/2000/svg">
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
  </svg>`}function B(){let e=w([2,3,4,5,3,4,2,5]).slice(0,6),t=w([[1,1],[1,2],[2,1],[2,2],[1,3],[3,1],[2,3],[3,2],[1,4],[4,1]]).slice(0,6);return{titleSuffix:`小班（3~4 岁）· 5 格阵一眼识数与涂色合数`,guide:`家长伴读提示：先别让宝贝一根根掰手指！请宝贝眨眨眼睛“一眼看出来”5 格阵里有几颗圆点，再把答案写进虚线框里。`,contentHtml:`
      <div class="sec-title">第一关 · 5 格阵一眼识数（看一眼说出有几颗圆点，填进方框）</div>
      <div class="grid-2">${e.map((e,t)=>`
      <div class="card">
        <span class="idx">${t+1}</span>
        ${L(e)}
        <span class="arrow">→</span>
        <div class="blank-box"></div>
      </div>`).join(``)}</div>
      <div class="sec-title">第二关 · 双色 5 格阵合起来（实心点 + 虚线圆，合起来一共几颗？）</div>
      <div class="grid-2">${t.map(([e,t],n)=>`
      <div class="card card-col">
        <div class="card-top">
          <span class="idx">${n+1}</span>
          ${L(e,t)}
        </div>
        <div class="eq">${e} + ${t} = <span class="eq-box"></span></div>
      </div>`).join(``)}</div>`,footerTip:`餐桌脱指小游戏：水果盘里放 2~5 颗蓝莓或小番茄，让宝贝先一眼猜有几颗，再一起笑着点数验证！`}}function _e(){let e=w([[10,3],[10,4],[10,6],[10,2],[10,5],[9,4],[9,6],[8,3],[8,5],[7,4],[7,2],[6,4]]).slice(0,6),t=w([[5,2,`+`],[5,4,`+`],[6,3,`+`],[7,2,`+`],[4,3,`+`],[6,4,`+`],[8,3,`-`],[9,4,`-`],[7,2,`-`],[10,3,`-`]]).slice(0,6);return{titleSuffix:`中班（4~5 岁）· 分与合樱桃树 & 10 格阵脱指算`,guide:`家长伴读提示：练熟 6~10 的分与合是彻底告别掰手指的钥匙；做 10 格阵时引导宝贝把“大数装进脑里”，看着格子一眼得出答案！`,contentHtml:`
      <div class="sec-title">第一关 · 樱桃树分与合（想一想，填出空圆圈里的好朋友数字）</div>
      <div class="grid-3">${e.map(([e,t],n)=>{let r=n%2==0?`right`:`left`;return`
      <div class="bond-card">
        <span class="idx-corner">${n+1}</span>
        ${ge(e,t,r)}
        <div class="bond-hint">${e} 可以分成 ${r===`left`?`□`:t} 和 ${r===`right`?`□`:t}</div>
      </div>`}).join(``)}</div>
      <div class="sec-title">第二关 · 10 格阵接着数（上排满 5 格做锚点，画斜线表示拿走哦）</div>
      <div class="grid-2">${t.map(([e,t,n],r)=>`
      <div class="card card-col">
        <div class="card-top">
          <span class="idx">${r+1}</span>
          ${R(e,t,n)}
        </div>
        <div class="eq">${e} ${n===`+`?`+`:`−`} ${t} = <span class="eq-box"></span></div>
      </div>`).join(``)}</div>`,footerTip:`凑十好朋友儿歌：一九一九好朋友 · 二八二八手拉手 · 三七三七真亲密 · 四六四六一起走 · 五五凑成一双手！`}}function ve(){let e=w([[9,4],[9,6],[9,7],[9,5],[8,5],[8,6],[8,7],[8,4],[7,5],[7,6],[7,4],[6,5]]).slice(0,6),t=w([`7 + <span class="eq-box-sm"></span> = 10`,`4 + <span class="eq-box-sm"></span> = 10`,`10 − 3 = <span class="eq-box-sm"></span>`,`10 − 8 = <span class="eq-box-sm"></span>`,`12 + 5 = <span class="eq-box-sm"></span>`,`16 − 4 = <span class="eq-box-sm"></span>`,`14 − 8 = <span class="eq-box-sm"></span>`,`15 − 7 = <span class="eq-box-sm"></span>`,`13 − 6 = <span class="eq-box-sm"></span>`,`11 + 7 = <span class="eq-box-sm"></span>`]).slice(0,8);return{titleSuffix:`大班（5~7 岁）· 20 以内凑十法分解桥 & 脱指流畅心算`,guide:`凑十法四步口诀：看大数、分小数、凑成十、加剩数！（第 1 题附浅色描红示范，请沿分解桥填好 2 个拆分数再写总数）`,contentHtml:`
      <div class="sec-title">第一关 · 20 以内凑十法标准分解桥（先凑成 10，再加剩下的数）</div>
      <div class="grid-2">${e.map(([e,t],n)=>`
      <div class="bridge-card">
        <span class="idx-corner">${n===0?`例1`:String(n+1)}</span>
        ${z(e,t,n===0)}
      </div>`).join(``)}</div>
      <div class="sec-title">第二关 · 凑十好朋友 & 20 以内脱指流畅热身（不掰手指，看谁又准又稳）</div>
      <div class="grid-2 fluency-grid">${t.map((e,t)=>`
      <div class="fluency-item">
        <span class="idx">${t+1}</span>
        <span class="fluency-eq">${e}</span>
      </div>`).join(``)}</div>`,footerTip:`凑十好朋友提醒：1+9=10 · 2+8=10 · 3+7=10 · 4+6=10 · 5+5=10（每天 1 张，坚持 2 周彻底告别掰手指！）`}}function ye(e,t,n,r){let i=t===`junior`?B():t===`middle`?_e():ve();return`<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<title>${x}脱指心算数感练习纸 - ${I(e)}</title>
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
      <h1>${x} · 脱指心算数感纸</h1>
      <div class="info">姓名：${I(e)} &nbsp;&nbsp; 日期：${n}</div>
    </div>
    <div class="guide"><strong>${I(i.titleSuffix)}</strong><br/>${I(i.guide)}</div>
    ${i.contentHtml}
    <div class="footer-tip">${I(i.footerTip)}</div>
    <div class="brand-foot">${x}（mgis.top）· 100% 本地离线生成 · 每天 5 分钟温柔启蒙</div>
  </div>
  ${r?`<script>window.addEventListener('load', () => setTimeout(() => window.print(), 250))<\\/script>`:``}
</body>
</html>`}var be=[{step:`①`,title:`清晨起床 · 伸懒腰`,hint:`穿衣洗漱，迎接好心情`,hour:7,minute:30},{step:`②`,title:`美味早餐 · 能量满格`,hint:`认真吃饭，不挑食不拖拉`,hour:8,minute:0},{step:`③`,title:`开心入园 / 专注探索`,hint:`树屋玩 10 分钟或户外运动`,hour:9,minute:0},{step:`④`,title:`温馨晚餐 · 分享趣事`,hint:`说说今天最开心的一件事`,hour:18,minute:30},{step:`⑤`,title:`睡前亲子共读时光`,hint:`放下屏幕，一起翻 1 册绘本`,hour:20,minute:30},{step:`⑥`,title:`熄灯入梦 · 晚安树屋`,hint:`抱抱道晚安，甜甜睡大觉`,hour:21,minute:0}];function V(e){return e.replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`).replace(/"/g,`&quot;`)}function H(e){return e<10?`0${e}`:`${e}`}function U(e,t){return t===0?`${e} 点整`:t===30?`${e} 点半`:`${e} 点 ${H(t)} 分`}function W(e){let t=[...e];for(let e=t.length-1;e>0;--e){let n=Math.floor(Math.random()*(e+1)),r=t[e];t[e]=t[n],t[n]=r}return t}function xe(e){let{size:t,hour:n=null,minute:r=null,showOuterMinutes:i=!1,cutDashed:a=!1,showPinCue:o=!1}=e,s=i?78:86,c=i?59:66,l=[];for(let e=0;e<60;e+=1){let t=e%5==0,n=(e*6-90)*Math.PI/180,r=s-2,i=t?s-11:s-6,a=(100+Math.cos(n)*i).toFixed(2),o=(100+Math.sin(n)*i).toFixed(2),c=(100+Math.cos(n)*r).toFixed(2),u=(100+Math.sin(n)*r).toFixed(2);l.push(`<line x1="${a}" y1="${o}" x2="${c}" y2="${u}" stroke="${t?`#4a3520`:`#b7a489`}" stroke-width="${t?2.4:1.1}" stroke-linecap="round" />`)}let u=[];for(let e=1;e<=12;e+=1){let t=(e*30-90)*Math.PI/180,n=(100+Math.cos(t)*c).toFixed(2),r=(100+Math.sin(t)*c).toFixed(2);if(u.push(`<text x="${n}" y="${r}" text-anchor="middle" dominant-baseline="central" font-size="${i?16:15}" font-weight="700" fill="#3a2a1a" font-family="PingFang SC, Microsoft YaHei, sans-serif">${e}</text>`),i){let n=e===12?`00`:H(e*5),r=(100+Math.cos(t)*89).toFixed(2),i=(100+Math.sin(t)*89).toFixed(2);u.push(`<text x="${r}" y="${i}" text-anchor="middle" dominant-baseline="central" font-size="9" font-weight="700" fill="#3e7ea6" font-family="PingFang SC, sans-serif">${n}</text>`)}}let d=``;if(n!==null&&r!==null){let e=((n%12+r/60)*30-90)*(Math.PI/180),t=(r*6-90)*(Math.PI/180),i=(100+c*.62*Math.cos(e)).toFixed(2),a=(100+c*.62*Math.sin(e)).toFixed(2);d=`
      <line x1="100" y1="100" x2="${(100+c*.92*Math.cos(t)).toFixed(2)}" y2="${(100+c*.92*Math.sin(t)).toFixed(2)}" stroke="#2f7cb0" stroke-width="3.4" stroke-linecap="round" />
      <line x1="100" y1="100" x2="${i}" y2="${a}" stroke="#c95638" stroke-width="4.8" stroke-linecap="round" />
    `}let f=a?`<circle cx="100" cy="100" r="97" fill="none" stroke="#8a7459" stroke-width="1.4" stroke-dasharray="5 4" />`:``,p=o?`<circle cx="100" cy="100" r="6.5" fill="#fff7dc" stroke="#c95638" stroke-width="2" />
       <circle cx="100" cy="100" r="2" fill="#c95638" />`:`<circle cx="100" cy="100" r="4.2" fill="#4a3520" />`;return`<svg viewBox="0 0 200 200" width="${t}" height="${t}" aria-hidden="true">
    ${f}
    <circle cx="100" cy="100" r="${s}" fill="#fffdf7" stroke="#5b3e22" stroke-width="3" />
    <circle cx="100" cy="100" r="${s-4.5}" fill="none" stroke="#e5d7be" stroke-width="0.9" />
    ${l.join(``)}
    ${u.join(``)}
    ${d}
    ${p}
  </svg>`}function Se(e){let t=W([1,2,3,4,5,6,7,8,9,10,11,12]),n=n=>{let r=t[n%t.length];if(e===`junior`)return{h:r,m:0};if(e===`middle`)return{h:r,m:n%2==0?0:30};let i=[0,30,15,45,30,15];return{h:r,m:i[n%i.length]}},r=[];for(let e=0;e<3;e+=1){let{h:t,m:i}=n(e);r.push({kind:`read`,hour:t,minute:i,prompt:`看表盘写出时间`,answerText:`${t}:${H(i)}（${U(t,i)}）`})}for(let t=3;t<6;t+=1){let{h:i,m:a}=n(t);if(e===`senior`&&t===5){let e=i%12+1;r.push({kind:`draw`,hour:e,minute:a,prompt:`现在 ${i}:${H(a)}，过 1 小时画指针`,answerText:`${e}:${H(a)}（${U(e,a)}）`})}else r.push({kind:`draw`,hour:i,minute:a,prompt:`请画出 ${i}:${H(a)}（${U(i,a)}）`,answerText:`短针指 ${i}${a>0?` 后`:``}，长针指 ${a===0?12:a/5}`})}return r}function Ce(e){let t=T(e.band),n=Se(e.band),r=e.band===`junior`?`小班整点启蒙：短红针指数字几，长蓝针直指 12，就是几点整！`:e.band===`middle`?`中班整点与半点：长蓝针指 12 是整点，指 6 是半点（30 分）！`:`大班刻钟与推理：熟悉 15/30/45 分，还会算出“再过 1 小时是几点”！`,i=n.map((e,t)=>{let n=xe({size:108,hour:e.kind===`read`?e.hour:null,minute:e.kind===`read`?e.minute:null}),r=e.kind===`read`?`看钟写数`:`动手画针`,i=e.kind===`read`?`<div class="q-ans-line">____ : ____</div>`:`<div class="q-prompt-pill">${V(e.prompt)}</div>`;return`
        <div class="q-card">
          <div class="q-top">
            <span class="q-num">${t+1}</span>
            <span class="q-tag ${e.kind}">${r}</span>
          </div>
          <div class="q-clock">${n}</div>
          ${i}
        </div>`}).join(``),a=n.map((e,t)=>`${t+1}. ${V(e.answerText)}`).join(` &nbsp;|&nbsp; `);return`<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8" />
<title>${x} · DIY 手工纸钟与认钟练习 - ${V(e.childName)}</title>
<style>
  @page { size: A4 portrait; margin: 9mm; }
  * { box-sizing: border-box; }
  body {
    margin: 0;
    font-family: "PingFang SC", "Microsoft YaHei", "KaiTi", sans-serif;
    color: #3a2a1a;
    background: #ffffff;
  }
  .toolbar { text-align: center; margin: 10px 0; }
  .toolbar button {
    padding: 8px 20px; font-size: 14px; border-radius: 999px;
    border: 2px solid #3576a1; background: #a8d8f0; color: #2b2116;
    font-weight: 700; cursor: pointer;
  }
  @media print { .toolbar { display: none; } }
  .sheet { max-width: 192mm; margin: 0 auto; }
  .head {
    display: flex; justify-content: space-between; align-items: flex-end; gap: 8px;
    border-bottom: 2.2px solid #c9b595; padding-bottom: 3mm; margin-bottom: 3.5mm;
  }
  .head h1 { margin: 0; font-size: 16.5pt; color: #4a3520; line-height: 1.2; }
  .head .sub { font-size: 9.2pt; color: #6c5944; margin-top: 1.2mm; }
  .head .meta { text-align: right; font-size: 9.2pt; color: #5b4834; white-space: nowrap; }
  .craft-box {
    display: grid; grid-template-columns: 62mm 1fr; gap: 5mm; align-items: center;
    border: 1.8px solid #d7c3a2; border-radius: 12px; background: #fffdf7;
    padding: 3.5mm 4.5mm; margin-bottom: 4mm;
  }
  .dial-wrap { display: flex; flex-direction: column; align-items: center; gap: 1mm; }
  .dial-tip { font-size: 8.5pt; font-weight: 700; color: #7b664f; }
  .craft-right { display: flex; flex-direction: column; gap: 2.5mm; }
  .steps {
    margin: 0; padding: 2.5mm 3mm; border-radius: 9px; background: #f8f2e4;
    border: 1px solid #e3d3b8; font-size: 9pt; line-height: 1.55; color: #4f3d29;
    list-style: none;
  }
  .steps li { margin: 0.4mm 0; }
  .section-bar {
    display: flex; justify-content: space-between; align-items: center;
    margin-bottom: 2.8mm;
  }
  .section-title { font-size: 11.5pt; font-weight: 700; color: #4a3520; }
  .section-tip { font-size: 8.8pt; color: #6c5944; }
  .q-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 3.2mm; }
  .q-card {
    border: 1.5px solid #d9c9ae; border-radius: 11px; background: #fff;
    padding: 2.4mm 2.6mm 2.8mm; display: flex; flex-direction: column; align-items: center; gap: 1.6mm;
  }
  .q-top { width: 100%; display: flex; justify-content: space-between; align-items: center; }
  .q-num {
    width: 18px; height: 18px; border-radius: 50%; background: #f3e4c3; border: 1.2px solid #c99d4a;
    font-size: 9pt; font-weight: 700; display: inline-flex; align-items: center; justify-content: center;
  }
  .q-tag {
    font-size: 8pt; font-weight: 700; padding: 1px 6px; border-radius: 999px;
  }
  .q-tag.read { background: #e3f3ec; color: #2b6f56; border: 1px solid #96ccb6; }
  .q-tag.draw { background: #fcebe3; color: #b9482a; border: 1px solid #e5a58d; }
  .q-clock { display: flex; justify-content: center; }
  .q-ans-line {
    font-size: 11pt; font-weight: 700; color: #5b3e22; letter-spacing: 0.5px; margin-top: 0.5mm;
  }
  .q-prompt-pill {
    font-size: 8.8pt; font-weight: 700; color: #4a3520; background: #fff6e0;
    border: 1px solid #e3c47d; border-radius: 999px; padding: 1.5px 8px; text-align: center;
  }
  .foot {
    margin-top: 4mm; padding-top: 2.5mm; border-top: 1.5px dashed #d6c5a5;
    display: flex; justify-content: space-between; align-items: center; gap: 4mm;
  }
  .answers {
    flex: 1; font-size: 7.8pt; color: #7c6b56; line-height: 1.4;
    transform: rotate(180deg); text-align: left;
  }
  .stamp {
    border: 1.8px dashed #c78b3a; border-radius: 10px; padding: 2mm 4mm;
    font-size: 8.8pt; font-weight: 700; color: #9a5d1c; background: #fffaf0; white-space: nowrap;
  }
</style>
</head>
<body>
  <div class="toolbar"><button onclick="window.print()">立即打印 / 另存为 PDF</button></div>
  <div class="sheet">
    <div class="head">
      <div>
        <h1>${x} · DIY 手工纸钟与认钟练习</h1>
        <div class="sub">${V(r)}</div>
      </div>
      <div class="meta">
        <div>宝贝：<b>${V(e.childName)}</b>（${V(t.shortLabel)}）</div>
        <div>日期：${V(e.dateKey)}</div>
      </div>
    </div>

    <div class="craft-box">
      <div class="dial-wrap">
        ${xe({size:214,showOuterMinutes:!0,cutDashed:!0,showPinCue:!0})}
        <div class="dial-tip">✂ 沿虚线剪下大表盘（外圈为分钟数）</div>
      </div>
      <div class="craft-right">
        <svg viewBox="0 0 210 92" width="206" height="90" aria-hidden="true">
    <rect x="3" y="3" width="204" height="86" rx="10" fill="#fffdf7" stroke="#8a7459" stroke-width="1.3" stroke-dasharray="5 4" />
    <text x="12" y="18" font-size="9.5" font-weight="700" fill="#7b6852" font-family="PingFang SC, sans-serif">✂ 沿虚线剪下两根指针</text>
    <!-- 短时针（珊瑚红） -->
    <g transform="translate(16, 28)">
      <path d="M 10 10 L 66 10 L 66 5 L 84 14 L 66 23 L 66 18 L 10 18 A 7 7 0 1 1 10 10 Z" fill="#f29a80" stroke="#b9482a" stroke-width="1.6" stroke-linejoin="round" />
      <circle cx="11" cy="14" r="3.1" fill="#fff" stroke="#b9482a" stroke-width="1.4" />
      <text x="92" y="17.5" font-size="10.5" font-weight="700" fill="#b9482a" font-family="PingFang SC, sans-serif">时针（短 · 看几点）</text>
    </g>
    <!-- 长分针（晴空蓝） -->
    <g transform="translate(16, 56)">
      <path d="M 10 10 L 94 10 L 94 5 L 112 14 L 94 23 L 94 18 L 10 18 A 7 7 0 1 1 10 10 Z" fill="#8bc3e8" stroke="#2c6f9c" stroke-width="1.6" stroke-linejoin="round" />
      <circle cx="11" cy="14" r="3.1" fill="#fff" stroke="#2c6f9c" stroke-width="1.4" />
      <text x="120" y="17.5" font-size="10.5" font-weight="700" fill="#2c6f9c" font-family="PingFang SC, sans-serif">分针（长）</text>
    </g>
  </svg>
        <ul class="steps">
          <li><b>① 剪一剪：</b>沿虚线剪下左侧纸钟大表盘与红、蓝两根指针。</li>
          <li><b>② 装一装：</b>将两根指针圆孔对准表盘中心，用双脚钉或回形针穿好。</li>
          <li><b>③ 玩一玩：</b>爸妈说生活时间（如「晚上 8 点半读绘本」），宝贝亲手拨出来！</li>
        </ul>
      </div>
    </div>

    <div class="section-bar">
      <span class="section-title">时钟小达人 · 6 题闯关练一练</span>
      <span class="section-tip">画针小口诀：短红针看几点，长蓝针看几分</span>
    </div>

    <div class="q-grid">${i}</div>

    <div class="foot">
      <div class="answers">参考答案（倒看）：${a}</div>
      <div class="stamp">爸妈盖章：★ 小小时间管家</div>
    </div>
  </div>
  ${e.autoPrint?`<script>window.addEventListener('load', () => setTimeout(() => window.print(), 250))<\/script>`:``}
</body>
</html>`}function G(e){let t=T(e.band),n=e.routineStyle===`preset`,r=Array.from({length:5},()=>`<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><polygon points="12,2 15,8.5 22,9.3 16.8,14 18.2,21 12,17.4 5.8,21 7.2,14 2,9.3 9,8.5" fill="#fffdf7" stroke="#c88a2e" stroke-width="1.8" stroke-linejoin="round" /></svg>`).join(``),i=be.map(e=>{let t=xe({size:132,hour:n?e.hour:null,minute:n?e.minute:null,showOuterMinutes:!1}),i=n?`${H(e.hour)} : ${H(e.minute)}`:`____ : ____`;return`
      <div class="r-card">
        <div class="r-head">
          <span class="r-step">${e.step}</span>
          <div class="r-titles">
            <div class="r-title">${V(e.title)}</div>
            <div class="r-hint">${V(e.hint)}</div>
          </div>
        </div>
        <div class="r-body">
          <div class="r-clock">${t}</div>
          <div class="r-right">
            <div class="r-time-label">约定时间</div>
            <div class="r-time-val">${i}</div>
            <div class="r-stars-label">守时涂星（周一~周五）</div>
            <div class="r-stars">${r}</div>
          </div>
        </div>
      </div>`}).join(``);return`<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8" />
<title>${x} · 宝贝一日树屋作息时钟墙贴 - ${V(e.childName)}</title>
<style>
  @page { size: A4 portrait; margin: 10mm; }
  * { box-sizing: border-box; }
  body {
    margin: 0;
    font-family: "PingFang SC", "Microsoft YaHei", "KaiTi", sans-serif;
    color: #3a2a1a;
    background: #ffffff;
  }
  .toolbar { text-align: center; margin: 10px 0; }
  .toolbar button {
    padding: 8px 20px; font-size: 14px; border-radius: 999px;
    border: 2px solid #488251; background: #93cf9b; color: #2b2116;
    font-weight: 700; cursor: pointer;
  }
  @media print { .toolbar { display: none; } }
  .sheet { max-width: 190mm; margin: 0 auto; }
  .banner {
    border: 2.2px solid #c99d4a; border-radius: 14px; background: #fffaf0;
    padding: 4mm 5mm; margin-bottom: 4.5mm;
    display: flex; justify-content: space-between; align-items: center; gap: 4mm;
  }
  .banner h1 { margin: 0; font-size: 17pt; color: #4a3520; }
  .banner .sub { font-size: 9.5pt; color: #6e5942; margin-top: 1.5mm; }
  .banner .who {
    text-align: right; font-size: 9.5pt; color: #5b4834; white-space: nowrap;
    background: #fff; border: 1.4px solid #dec99e; border-radius: 10px; padding: 2mm 3.5mm;
  }
  .r-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 4mm; }
  .r-card {
    border: 1.8px solid #d7c3a2; border-radius: 13px; background: #fffdf7;
    padding: 3.2mm 3.6mm; display: flex; flex-direction: column; gap: 2.2mm;
  }
  .r-head { display: flex; align-items: center; gap: 2.5mm; border-bottom: 1px dashed #e3d3b8; padding-bottom: 2mm; }
  .r-step {
    font-size: 13pt; font-weight: 700; color: #2b6f56; flex-shrink: 0;
  }
  .r-title { font-size: 11pt; font-weight: 700; color: #3a2a1a; line-height: 1.2; }
  .r-hint { font-size: 8.5pt; color: #78644f; margin-top: 0.6mm; }
  .r-body { display: flex; align-items: center; gap: 3mm; }
  .r-clock { flex-shrink: 0; }
  .r-right { flex: 1; display: flex; flex-direction: column; gap: 1.8mm; }
  .r-time-label { font-size: 8.5pt; color: #78644f; font-weight: 700; }
  .r-time-val {
    font-size: 14pt; font-weight: 700; color: #b9482a; background: #fff;
    border: 1.5px solid #e4c99b; border-radius: 9px; padding: 1.5mm 2.5mm; text-align: center;
  }
  .r-stars-label { font-size: 8pt; color: #78644f; margin-top: 1mm; }
  .r-stars { display: flex; gap: 3px; align-items: center; }
  .pact {
    margin-top: 4.5mm; border: 1.8px dashed #7aa885; border-radius: 12px;
    background: #f4fbf6; padding: 3.2mm 4.5mm;
    display: flex; justify-content: space-between; align-items: center; gap: 4mm; flex-wrap: wrap;
  }
  .pact-text { font-size: 9.5pt; color: #2f5c43; line-height: 1.5; flex: 1; }
  .pact-sign { font-size: 9.5pt; font-weight: 700; color: #4a3520; white-space: nowrap; }
</style>
</head>
<body>
  <div class="toolbar"><button onclick="window.print()">立即打印 / 另存为 PDF</button></div>
  <div class="sheet">
    <div class="banner">
      <div>
        <h1>${V(e.childName)}的一日树屋作息时钟墙贴</h1>
        <div class="sub">${n?`贴在书桌或床头墙，对照小钟表指针，不催不吼自觉安排好每一天！`:`和爸妈一起商量家里的作息时间，亲手画出时针分针，贴在床头墙天天守时涂星！`}</div>
      </div>
      <div class="who">
        <div>${x} · ${V(t.shortLabel)}</div>
        <div>启程日期：${V(e.dateKey)}</div>
      </div>
    </div>

    <div class="r-grid">${i}</div>

    <div class="pact">
      <div class="pact-text">
        <b>树屋守时小约定：</b>看见家里的钟表指针走到约定位置，我就开开心心自己去行动，每天都能攒下亮晶晶的守时小星星！
      </div>
      <div class="pact-sign">小小时间管家：______________</div>
    </div>
  </div>
  ${e.autoPrint?`<script>window.addEventListener('load', () => setTimeout(() => window.print(), 250))<\/script>`:``}
</body>
</html>`}function we(e){return e.mode===`routine`?G(e):Ce(e)}var Te={reading:{badge:`21 天亲子共读地图`,title:`21 天睡前亲子共读地图`,subtitle:`每晚放下电子屏一起翻 1 册绘本或诵 1 首小诗，读完涂亮 1 颗树屋小星星！`,checks:[`翻开 1 册绘本/古诗`,`和爸妈指读或开口念`,`抱抱道晚安再睡觉`]},habits:{badge:`21 天树屋自律表`,title:`21 天小小自律生活表`,subtitle:`自己的小事自己做，不催不吼慢慢来，每天完成就涂亮 1 颗小星星！`,checks:[`自己穿衣与整理物品`,`玩完把玩具送回家`,`认真刷牙按时上床睡`]},custom:{badge:`21 天专属打卡表`,title:`21 天树屋成长小约定`,subtitle:`和宝贝一起定下每天 1 件暖心小目标，坚持走完 21 格就是自己的小英雄！`,checks:[`每天开心完成约定`,`涂亮当天大星星/贴纸`,`爸妈击掌送上暖夸奖`]}};function K(e){return e.replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`).replace(/"/g,`&quot;`)}var Ee=`<svg viewBox="0 0 48 48" width="38" height="38" aria-hidden="true">
  <polygon points="24,4 29.8,16.5 43.5,18.2 33.4,27.6 36.1,41.2 24,34.4 11.9,41.2 14.6,27.6 4.5,18.2 18.2,16.5"
    fill="#fffdf7" stroke="#c88a2e" stroke-width="2.6" stroke-linejoin="round" />
</svg>`,De=`<svg viewBox="0 0 48 48" width="40" height="40" aria-hidden="true">
  <circle cx="24" cy="24" r="21" fill="#fff7dc" stroke="#d48b24" stroke-width="2.2" stroke-dasharray="4 3" />
  <polygon points="24,7 28.9,17.2 40,18.6 31.8,26.3 33.9,37.4 24,31.9 14.1,37.4 16.2,26.3 8,18.6 19.1,17.2"
    fill="#fffdf7" stroke="#c75b39" stroke-width="2.5" stroke-linejoin="round" />
</svg>`,Oe=`<svg viewBox="0 0 52 52" width="42" height="42" aria-hidden="true">
  <circle cx="26" cy="26" r="23" fill="#fff3c4" stroke="#c75b39" stroke-width="2.4" />
  <path d="M13 33 L15 19 L22 25 L26 15 L30 25 L37 19 L39 33 Z"
    fill="#fffdf7" stroke="#c88a2e" stroke-width="2.4" stroke-linejoin="round" />
  <line x1="14" y1="37" x2="38" y2="37" stroke="#c88a2e" stroke-width="2.4" stroke-linecap="round" />
</svg>`;function ke(e){let t=e===7||e===14||e===21,n=e===21?Oe:t?De:Ee,r=e===1?`起点出发`:e===7?`★ 第 1 周奖章`:e===14?`★ 第 2 周奖章`:e===21?`👑 21天通关`:`第 ${e} 天`;return`
    <div class="stone${t?` milestone`:``}${e===21?` finale`:``}">
      <div class="stone-day">${r}</div>
      <div class="stone-star">${n}</div>
      <div class="stone-date">___月___日</div>
    </div>`}function Ae(e){let t=Te[e.theme],n=T(e.band),r=e.theme===`custom`&&e.customTitle?.trim()?e.customTitle.trim().slice(0,22):t.title,[i,a,o]=e.milestones,s=i.trim()||`＿＿＿＿＿＿＿＿＿＿＿＿`,c=a.trim()||`＿＿＿＿＿＿＿＿＿＿＿＿`,l=o.trim()||`＿＿＿＿＿＿＿＿＿＿＿＿`,u=[1,2,3,4,5,6,7],d=[14,13,12,11,10,9,8],f=[15,16,17,18,19,20,21],p=(e,t)=>{let n=t===`ltr`?`→`:`←`;return e.map((t,r)=>{let i=r<e.length-1?`<div class="step-arrow" aria-hidden="true">${n}</div>`:``;return`${ke(t)}${i}`}).join(``)};return`<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8" />
<title>${x} · ${K(r)} - ${K(e.childName)}</title>
<style>
  @page { size: A4 portrait; margin: 10mm; }
  * { box-sizing: border-box; }
  body {
    margin: 0;
    font-family: "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif;
    color: #3a2a1a;
    background: #ffffff;
  }
  .toolbar { text-align: center; margin: 12px 0; }
  .toolbar button {
    padding: 8px 22px; font-size: 14px; border-radius: 999px;
    border: 2px solid #488251; background: #93cf9b; color: #2b2116;
    font-weight: 700; cursor: pointer;
  }
  @media print { .toolbar { display: none; } }

  .sheet {
    max-width: 190mm;
    margin: 0 auto;
    border: 2.2pt solid #c9a66b;
    border-radius: 14pt;
    padding: 5.5mm 6mm 5mm;
    background: #fffdf8;
  }
  .header {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    gap: 4mm;
    border-bottom: 1.6pt dashed #d8be92;
    padding-bottom: 3.5mm;
    margin-bottom: 3.5mm;
  }
  .title-badge {
    display: inline-block;
    font-size: 8.5pt;
    font-weight: 700;
    color: #2c6e59;
    background: #e5f6ec;
    border: 1pt solid #8ac7a4;
    border-radius: 999px;
    padding: 1.5pt 8pt;
    margin-bottom: 2.5pt;
  }
  .header h1 {
    margin: 0;
    font-size: 18pt;
    line-height: 1.2;
    color: #4f3318;
  }
  .header .sub {
    margin: 2pt 0 0;
    font-size: 9.2pt;
    color: #6d5841;
  }
  .meta-box {
    text-align: right;
    font-size: 9pt;
    color: #5b4630;
    line-height: 1.65;
    white-space: nowrap;
    flex-shrink: 0;
    background: #fff7e2;
    border: 1pt solid #e3c485;
    border-radius: 8pt;
    padding: 2.5mm 3.5mm;
  }
  .checks-strip {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 2.5mm;
    margin-bottom: 4mm;
  }
  .check-pill {
    border: 1.1pt solid #d8c39d;
    background: #ffffff;
    border-radius: 8pt;
    padding: 2.2mm 3mm;
    font-size: 9pt;
    font-weight: 700;
    color: #4e3822;
    text-align: center;
  }
  .trail-box {
    border: 1.5pt solid #d4b98d;
    border-radius: 12pt;
    background: #ffffff;
    padding: 4mm 3.5mm;
    margin-bottom: 4mm;
  }
  .trail-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1mm;
  }
  .stone {
    flex: 1;
    min-width: 0;
    border: 1.3pt dashed #ccb289;
    border-radius: 10pt;
    background: #fffdf9;
    padding: 2.4mm 1mm 2mm;
    text-align: center;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 1.2mm;
  }
  .stone.milestone {
    border: 1.8pt solid #d9912b;
    background: #fff8e3;
  }
  .stone.finale {
    border: 2pt solid #c95c3c;
    background: #fff2e8;
  }
  .stone-day {
    font-size: 7.8pt;
    font-weight: 700;
    color: #5c4328;
    white-space: nowrap;
  }
  .stone.milestone .stone-day { color: #a85a12; }
  .stone.finale .stone-day { color: #b53f24; }
  .stone-star {
    display: flex;
    align-items: center;
    justify-content: center;
    height: 11.5mm;
  }
  .stone-date {
    font-size: 7pt;
    color: #9b8770;
    letter-spacing: -0.2pt;
  }
  .step-arrow {
    font-size: 9pt;
    font-weight: 700;
    color: #c8a26a;
    flex-shrink: 0;
    width: 3.4mm;
    text-align: center;
  }
  .turn-connector {
    display: flex;
    align-items: center;
    height: 6mm;
    padding: 0 5mm;
    font-size: 9pt;
    font-weight: 700;
    color: #c88a2e;
  }
  .turn-connector.right { justify-content: flex-end; }
  .turn-connector.left { justify-content: flex-start; }
  .turn-pill {
    border: 1pt dashed #d8b26e;
    background: #fff9e8;
    border-radius: 999px;
    padding: 0.5pt 6pt;
    font-size: 7.8pt;
  }

  .rewards-title {
    font-size: 10.5pt;
    font-weight: 700;
    color: #4f3318;
    margin: 0 0 2.5mm;
  }
  .rewards-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 2.8mm;
    margin-bottom: 4mm;
  }
  .reward-card {
    border: 1.4pt solid #d9b678;
    border-radius: 10pt;
    background: #fffcf3;
    padding: 2.6mm 3mm;
    display: flex;
    flex-direction: column;
    gap: 1.4mm;
  }
  .reward-card.grand {
    border-color: #d67658;
    background: #fff6f1;
  }
  .reward-head {
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: 8.6pt;
    font-weight: 700;
    color: #9c5a18;
  }
  .reward-card.grand .reward-head { color: #b54528; }
  .reward-body {
    font-size: 9.4pt;
    font-weight: 700;
    color: #3a2a1a;
    line-height: 1.38;
    min-height: 9mm;
  }
  .reward-check {
    font-size: 8pt;
    color: #77634d;
    border-top: 0.8pt dashed #e1cba4;
    padding-top: 1.2mm;
  }

  .footer-sign {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 4mm;
    border-top: 1.4pt dashed #d8be92;
    padding-top: 3mm;
    font-size: 8.6pt;
    color: #6b563f;
  }
  .warm-note {
    flex: 1;
    line-height: 1.45;
  }
  .sign-fields {
    display: flex;
    gap: 4mm;
    white-space: nowrap;
    font-weight: 700;
    color: #4f3822;
  }
</style>
</head>
<body>
  <div class="toolbar"><button onclick="window.print()">立即打印 / 另存为 PDF（建议贴冰箱或床头墙）</button></div>
  <div class="sheet">
    <div class="header">
      <div>
        <span class="title-badge">${K(x)} · ${K(t.badge)}</span>
        <h1>${K(e.childName)}的「${K(r)}」</h1>
        <p class="sub">${K(t.subtitle)}</p>
      </div>
      <div class="meta-box">
        <div>小小探险家：<b>${K(e.childName)}</b></div>
        <div>适龄节奏：${K(n.shortLabel)}</div>
        <div>开始日期：${K(e.dateKey)}</div>
      </div>
    </div>

    <div class="checks-strip">
      ${t.checks.map((e,t)=>`<div class="check-pill">约定 ${t+1} · ${K(e)}</div>`).join(``)}
    </div>

    <div class="trail-box">
      <div class="trail-row">${p(u,`ltr`)}</div>
      <div class="turn-connector right"><span class="turn-pill">↓ 拐弯进入第 2 周！</span></div>
      <div class="trail-row">${p(d,`rtl`)}</div>
      <div class="turn-connector left"><span class="turn-pill">↓ 拐弯冲刺第 3 周！</span></div>
      <div class="trail-row">${p(f,`ltr`)}</div>
    </div>

    <div class="rewards-title">★ 三大阶段里程碑家庭小心愿（每坚持满 7 天，和爸妈一起兑现！）</div>
    <div class="rewards-grid">
      <div class="reward-card">
        <div class="reward-head"><span>第 7 天 · 小奖章</span><span>7 / 21</span></div>
        <div class="reward-body">${K(s)}</div>
        <div class="reward-check">□ 达成兑现 · 日期：____/____</div>
      </div>
      <div class="reward-card">
        <div class="reward-head"><span>第 14 天 · 中奖章</span><span>14 / 21</span></div>
        <div class="reward-body">${K(c)}</div>
        <div class="reward-check">□ 达成兑现 · 日期：____/____</div>
      </div>
      <div class="reward-card grand">
        <div class="reward-head"><span>第 21 天 · 大皇冠</span><span>21 / 21</span></div>
        <div class="reward-body">${K(l)}</div>
        <div class="reward-check">□ 荣耀毕业 · 日期：____/____</div>
      </div>
    </div>

    <div class="footer-sign">
      <div class="warm-note">
        <b>树屋暖心约定：</b>中途漏掉一天也没关系，不打叉、不催促，从下一颗空星星接着涂亮就好！贴在冰箱或卧室墙上，每天睡前花 1 分钟涂星最有仪式感。
      </div>
      <div class="sign-fields">
        <span>宝贝签名：__________</span>
        <span>爸妈盖章：__________</span>
      </div>
    </div>
  </div>
  ${e.autoPrint?`<script>window.addEventListener('load', () => setTimeout(() => window.print(), 250))<\\/script>`:``}
</body>
</html>`}function q(e){return e.replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`).replace(/"/g,`&quot;`)}function J(e){if(typeof window>`u`)return e;try{return new URL(e,window.location.href).href}catch{return e}}function Y(e){let t=[...e];for(let e=t.length-1;e>0;e--){let n=Math.floor(Math.random()*(e+1)),r=t[e];t[e]=t[n],t[n]=r}return t}var je=[[1,2,3,4],[3,4,1,2],[2,1,4,3],[4,3,2,1]],Me=[[1,2,3,4,5,6],[4,5,6,1,2,3],[2,3,1,5,6,4],[5,6,4,2,3,1],[3,1,2,6,4,5],[6,4,5,3,1,2]],Ne={1:{name:`苹果`,svg:`<svg viewBox="0 0 36 36" width="24" height="24" aria-hidden="true"><path d="M18 10c0-3 2-5 4-5" stroke="#5b3e22" stroke-width="2.2" fill="none" stroke-linecap="round"/><ellipse cx="22.5" cy="8.5" rx="3.4" ry="2" fill="#8bc994" stroke="#5b3e22" stroke-width="1.3"/><path d="M18 11c-6-2-11 3-10 10 1 7 6 10 10 8 4 2 9-1 10-8 1-7-4-12-10-10z" fill="#f3a68c" stroke="#5b3e22" stroke-width="2"/></svg>`},2:{name:`星星`,svg:`<svg viewBox="0 0 36 36" width="24" height="24" aria-hidden="true"><polygon points="18,4 22.2,12.6 31.6,13.9 24.8,20.5 26.4,29.8 18,25.3 9.6,29.8 11.2,20.5 4.4,13.9 13.8,12.6" fill="#fbe08a" stroke="#5b3e22" stroke-width="2" stroke-linejoin="round"/></svg>`},3:{name:`小鱼`,svg:`<svg viewBox="0 0 36 36" width="24" height="24" aria-hidden="true"><path d="M9 18c4-7 13-8 19-3l4-4v14l-4-4c-6 5-15 4-19-3z" fill="#9cd8eb" stroke="#5b3e22" stroke-width="2" stroke-linejoin="round"/><circle cx="14.5" cy="17" r="1.7" fill="#5b3e22"/></svg>`},4:{name:`树叶`,svg:`<svg viewBox="0 0 36 36" width="24" height="24" aria-hidden="true"><path d="M7 27C8 14 16 7 29 7c0 13-7 21-20 22l-2-2z" fill="#99d4a2" stroke="#5b3e22" stroke-width="2" stroke-linejoin="round"/><path d="M9 26L23 13" stroke="#5b3e22" stroke-width="1.8" stroke-linecap="round"/></svg>`}};function X(){let e=Y([1,2,3,4]),t=Y([Y([0,1]),Y([2,3])]).flat(),n=Y([Y([0,1]),Y([2,3])]).flat();return t.map(t=>n.map(n=>e[je[t][n]-1]))}function Pe(){let e=Y([1,2,3,4,5,6]),t=Y([Y([0,1]),Y([2,3]),Y([4,5])]).flat(),n=Y([Y([0,1,2]),Y([3,4,5])]).flat();return t.map(t=>n.map(n=>e[Me[t][n]-1]))}function Z(e,t){let n=e.length,r=[];for(let e=0;e<n;e++)for(let t=0;t<n;t++)r.push([e,t]);let i=Y(r),a=e.map(e=>[...e]),o=0;for(let[e,n]of i){if(o>=t)break;let r=a[e].filter(e=>e!==null).length,i=a.filter(e=>e[n]!==null).length;r<=2||i<=2||(a[e][n]=null,o+=1)}return a}function Q(e,t,n){return e===null?`<span class="blank"></span>`:t===`icon`&&n===4?Ne[e]?.svg??String(e):`<span class="num">${e}</span>`}function Fe(e,t){let n=e.size===6?3:2,r=e.puzzle.map((t,r)=>`<tr>${t.map((t,i)=>`<td class="sc${(i+1)%n===0&&i<e.size-1?` br`:``}${(r+1)%2==0&&r<e.size-1?` bb`:``}${t===null?` empty`:` given`}">${Q(t,e.mode,e.size)}</td>`).join(``)}</tr>`).join(``),i=e.mode===`icon`?`<div class="legend">${[1,2,3,4].map(e=>`<span class="lg-item">${Ne[e].svg}<i>${Ne[e].name}</i></span>`).join(``)}</div>`:`<div class="legend"><span>可用数字：${Array.from({length:e.size},(e,t)=>t+1).join(` · `)}</span></div>`;return`
    <section class="pcard">
      <div class="phead">
        <span class="pbadge">第 ${t+1} 关</span>
        <strong>${q(e.title)}</strong>
        <span class="psub">${q(e.subtitle)}</span>
      </div>
      <table class="sgrid sgrid-${e.size}"><tbody>${r}</tbody></table>
      ${i}
    </section>
  `}function Ie(e){let{childName:t,band:n,dateKey:r,autoPrint:i}=e,a=n===`junior`?`小班启蒙（3~4岁 · 4×4 萌趣图案）`:n===`middle`?`中班进阶（4~5岁 · 4×4 图案+数字）`:`大班衔接（5~7岁 · 4×4 + 6×6 挑战）`,o=n===`junior`?[(()=>{let e=X();return{title:`果果 4×4 热身`,subtitle:`空 4 格`,size:4,mode:`icon`,solution:e,puzzle:Z(e,4)}})(),(()=>{let e=X();return{title:`树屋 4×4 找规律`,subtitle:`空 4 格`,size:4,mode:`icon`,solution:e,puzzle:Z(e,4)}})(),(()=>{let e=X();return{title:`小鹿 4×4 观察力`,subtitle:`空 5 格`,size:4,mode:`icon`,solution:e,puzzle:Z(e,5)}})(),(()=>{let e=X();return{title:`数字 1~4 初体验`,subtitle:`空 4 格`,size:4,mode:`number`,solution:e,puzzle:Z(e,4)}})()]:n===`middle`?[(()=>{let e=X();return{title:`萌趣图案 4×4`,subtitle:`空 5 格`,size:4,mode:`icon`,solution:e,puzzle:Z(e,5)}})(),(()=>{let e=X();return{title:`数字 1~4 基础`,subtitle:`空 5 格`,size:4,mode:`number`,solution:e,puzzle:Z(e,5)}})(),(()=>{let e=X();return{title:`数字 1~4 进阶`,subtitle:`空 6 格`,size:4,mode:`number`,solution:e,puzzle:Z(e,6)}})(),(()=>{let e=X();return{title:`数字 1~4 闯关王`,subtitle:`空 7 格`,size:4,mode:`number`,solution:e,puzzle:Z(e,7)}})()]:[(()=>{let e=X();return{title:`4×4 快速热身`,subtitle:`空 6 格`,size:4,mode:`number`,solution:e,puzzle:Z(e,6)}})(),(()=>{let e=X();return{title:`4×4 逻辑提速`,subtitle:`空 7 格`,size:4,mode:`number`,solution:e,puzzle:Z(e,7)}})(),(()=>{let e=Pe();return{title:`6×6 大班六宫格 A`,subtitle:`2×3 宫 · 空 11 格`,size:6,mode:`number`,solution:e,puzzle:Z(e,11)}})(),(()=>{let e=Pe();return{title:`6×6 大班六宫格 B`,subtitle:`2×3 宫 · 空 13 格`,size:6,mode:`number`,solution:e,puzzle:Z(e,13)}})()],s=o.map((e,t)=>{let n=e.solution.map(t=>t.map(t=>e.mode===`icon`?Ne[t].name[0]:String(t)).join(``)).join(` / `);return`<span><b>关${t+1}:</b> ${q(n)}</span>`}).join(``);return`<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8" />
<title>${x} · A4 儿童数独闯关纸 - ${q(t)}</title>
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
      <h1>${x} · 儿童逻辑数独闯关纸</h1>
      <div class="meta">小侦探：${q(t)} &nbsp;｜&nbsp; ${q(a)} &nbsp;｜&nbsp; ${r}</div>
    </div>
    <div class="rule">
      <span><strong>小鹿口诀：</strong>每一行（háng）、每一列、每一粗线小宫格里，图案或数字都只能出现 1 次！</span>
      <span class="rule-stars">完成涂色：☆ ☆ ☆ ☆</span>
    </div>
    <div class="grid2">
      ${o.map((e,t)=>Fe(e,t)).join(``)}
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
</html>`}function Le(){let e=A.map(e=>({key:`decodable:${e.id}`,source:`decodable`,id:e.id,title:e.title,badge:`自己读 · L${e.tier}`})),t=D.map(e=>({key:`bedtime:${e.id}`,source:`bedtime`,id:e.id,title:e.title,badge:`晚安绘本 · L${e.level}`})),n=M.map(e=>({key:`english:${e.id}`,source:`english`,id:e.id,title:`${e.title} · ${e.zhTitle}`,badge:`英语 CVC · ${e.vowelBadge}`}));return[...e,...t,...n]}function Re(e,t){let n=`panel panel-${e.kind}${t?` inv`:``}`;return e.kind===`cover`?`<div class="${n}">
      <div class="p-inner cover-inner">
        <div class="cv-brand">${x} · 口袋折页小绘本</div>
        ${e.imgUrl?`<div class="cv-img"><img src="${q(e.imgUrl)}" alt="" /></div>`:``}
        <div class="cv-title">${e.isEnglish?q(e.heading||``):`《${q(e.heading||``)}》`}</div>
        <div class="cv-sub">${q(e.text||``)}</div>
        <div class="cv-reader">${q(e.meta||``)}</div>
      </div>
    </div>`:e.kind===`back`?`<div class="${n}">
      <div class="p-inner back-inner">
        <div class="bk-seal">★ 呦呦魔法树屋 ★</div>
        <div class="bk-title">这本口袋小书读完啦！</div>
        <div class="bk-meta">${q(e.text||``)}</div>
        <div class="bk-box">
          <div class="bk-box-t">单张 A4 折书 3 步法</div>
          <div>1. 沿中间虚线横竖对折出 8 格</div>
          <div>2. 沿中央粗虚线（✂）剪开中间 2 格</div>
          <div>3. 对折后向内推成十字，折成 8 页小书</div>
        </div>
        <div class="bk-foot">${q(e.meta||``)}</div>
      </div>
    </div>`:e.kind===`activity`?`<div class="${n}">
      <div class="p-inner act-inner">
        <div class="pg-top"><span>${q(e.heading||``)}</span><span class="pg-no">${q(e.pageNo||``)}</span></div>
        <div class="act-q">${q(e.text||``)}</div>
        <div class="act-canvas"><span>在这里画一画你最喜欢的画面吧 ✎</span></div>
        <div class="act-note">${q(e.extraNote||``)}</div>
      </div>
    </div>`:`<div class="${n}">
    <div class="p-inner page-inner">
      <div class="pg-top"><span>${q(e.heading||``)}</span><span class="pg-no">${q(e.pageNo||``)}</span></div>
      ${e.imgUrl?`<div class="pg-img"><img src="${q(e.imgUrl)}" alt="" /></div>`:``}
      <div class="pg-text-wrap">
        <div class="pg-text${e.isEnglish?` pg-text-en`:``}">${q(e.text||``)}</div>
        ${e.subText?`<div class="pg-sub">${q(e.subText)}</div>`:``}
      </div>
    </div>
  </div>`}function ze(e){let{childName:t,bookKey:n,dateKey:r,autoPrint:i}=e,[a,o]=n.split(`:`),s=`呦呦的魔法小书`,c,l=[],u;if(a===`english`){let e=M.find(e=>e.id===o)??M[0];s=`${e.title}（${e.zhTitle}）`,c={kind:`cover`,heading:e.title,isEnglish:!0,text:`${e.zhTitle} · ${e.vowelBadge}`,imgUrl:J(j(e)),meta:`Little Reader: ${t} · ${r}`};let n=e.pages.slice(0,5).map((t,n)=>({kind:`page`,pageNo:`${n+1} / 6`,heading:t.heading,text:t.en,subText:t.zh,isEnglish:!0,imgUrl:J(pe(e,n))})),i={kind:`activity`,pageNo:`6 / 6`,heading:`Phonics 拼读词宝藏 & 小画板`,text:`CVC Words: ${e.targetWords.join(` · `)}`,extraNote:`本册自然拼读：${e.vowelBadge} · 爸爸妈妈点赞签名：________`};l=[...n,i],u={kind:`back`,text:`I can read! 本册自然拼读核心词：${e.targetWords.slice(0,6).join(` · `)}`,meta:`${x}（mgis.top）· 英语 CVC 屏下口袋书`}}else if(a===`bedtime`){let e=D.find(e=>e.id===o)??D[0];s=e.title,c={kind:`cover`,heading:e.title,text:e.subtitle,imgUrl:J(E(e.id)),meta:`小小读者：${t} · ${r}`};let n=e.pages.slice(0,4).map((t,n)=>({kind:`page`,pageNo:`${n+1} / 6`,heading:t.heading,text:t.text,imgUrl:J(fe(e.id,n))})),i={kind:`activity`,pageNo:`5 / 6`,heading:`今晚亲子悄悄话`,text:e.coReadingQuestion,extraNote:`复述引导：${e.retellPrompt}`},a={kind:`activity`,pageNo:`6 / 6`,heading:`核心字宝藏 & 小画板`,text:`本册认字：${e.focusChars.join(`  `)}`,extraNote:`爸爸妈妈陪读签名：______________`};l=[...n,i,a],u={kind:`back`,text:`晚安好梦！本册收录「${e.focusChars.slice(0,6).join(`、`)}」等温暖汉字。`,meta:`${x}（mgis.top）· 亲子屏下共读纪念`}}else{let e=A.find(e=>e.id===o)??A[0];s=e.title,c={kind:`cover`,heading:e.title,text:e.subtitle,imgUrl:J(k(e)),meta:`小小读者：${t} · ${r}`},l=Array.from({length:6},(t,n)=>{let r=e.pages[n];return r?{kind:`page`,pageNo:`${n+1} / 6`,heading:r.heading,text:r.text,imgUrl:J(O(e,n))}:{kind:`activity`,pageNo:`${n+1} / 6`,heading:`小小故事大王`,text:e.retellPrompt,extraNote:`本册核心字：${e.focusChars.join(` `)}`}}),u={kind:`back`,text:`我能自己读完啦！核心生字：${e.focusChars.join(` · `)}`,meta:`${x}（mgis.top）· 亲子屏下共读纪念`}}let d=[l[5],l[4],l[3],l[2]],f=[u,c,l[0],l[1]];return`<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8" />
<title>${x} · A4 绘本折页迷你书《${q(s)}》</title>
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
    ${d.map(e=>Re(e,!0)).join(``)}
    ${f.map(e=>Re(e,!1)).join(``)}
  </main>
  ${i?`<script>window.addEventListener('load', () => setTimeout(() => window.print(), 450))<\\/script>`:``}
</body>
</html>`}function $(e){return e.replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`).replace(/"/g,`&quot;`)}var Be=`<svg viewBox="0 0 48 48" width="38" height="38" aria-hidden="true">
  <polygon points="24,4 29.8,16.5 43.5,18.2 33.4,27.6 36.1,41.2 24,34.4 11.9,41.2 14.6,27.6 4.5,18.2 18.2,16.5"
    fill="#fffdf7" stroke="#c88a2e" stroke-width="2.6" stroke-linejoin="round" />
</svg>`;function Ve(e){let t=T(e.band),n=de(e.band),r=e.hanziItems.slice(0,6),i=e.games.slice(0,2),a=n.map((e,t)=>`
      <div class="stop-card">
        <div class="stop-top">
          <span class="stop-badge">${$(e.step)}</span>
          <span class="stop-num">0${t+1}</span>
        </div>
        <div class="stop-title">${$(e.title)}</div>
        <p class="stop-task">${$(e.task)}</p>
        <div class="stop-stamp">
          ${Be}
          <div class="stamp-meta">
            <div class="stamp-line">□ 已经完成啦！</div>
            <div class="stamp-sub">给大星星涂上喜欢的颜色</div>
          </div>
        </div>
      </div>`).join(``),o=r.map(e=>`
      <div class="hz-card">
        <div class="hz-py">${$(e.pinyin)}</div>
        <div class="hz-char">${$(e.char)}</div>
        <div class="hz-word">${$(e.word)}</div>
        <div class="hz-check">□ 找到啦</div>
      </div>`).join(``),s=i.map(e=>`
      <div class="game-item">
        <div class="game-head">
          <span class="game-title">${$(e.title)}</span>
          <span class="game-scene">${$(e.scene)}</span>
        </div>
        <p class="game-desc">${$(e.howToPlay)}</p>
        <p class="game-line">可以直接说：${$(e.parentLine)}</p>
      </div>`).join(``);return`<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8" />
<title>${$(x)} · 周末亲子寻宝打卡单 - ${$(e.childName)}</title>
<style>
  @page { size: A4 portrait; margin: 10mm; }
  * { box-sizing: border-box; }
  body {
    margin: 0;
    font-family: "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif;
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
    border: 2px solid #488251;
    background: #93cf9b;
    color: #2b2116;
    font-weight: 700;
    cursor: pointer;
  }
  .sheet {
    max-width: 190mm;
    margin: 0 auto;
    padding: 2mm 0;
  }
  .head {
    display: flex;
    justify-content: space-between;
    align-items: flex-end;
    gap: 4mm;
    border-bottom: 2.2pt solid #c9a76a;
    padding-bottom: 3.5mm;
    margin-bottom: 3.5mm;
  }
  .head h1 {
    margin: 0;
    font-size: 17.5pt;
    color: #5b3e22;
    letter-spacing: 0.3pt;
  }
  .head .pill {
    display: inline-block;
    margin-left: 2mm;
    padding: 1mm 2.8mm;
    border-radius: 999px;
    border: 1pt solid #c88a2e;
    background: #fdf3d8;
    font-size: 9pt;
    font-weight: 700;
    color: #6b481d;
    vertical-align: middle;
  }
  .head .info {
    font-size: 10pt;
    color: #6b5843;
    white-space: nowrap;
  }
  .banner {
    background: #f6fbf5;
    border: 1.2pt dashed #6da476;
    border-radius: 3.5mm;
    padding: 2.4mm 3.6mm;
    font-size: 9.5pt;
    color: #315a39;
    margin-bottom: 4mm;
  }
  .sec-title {
    font-size: 11.5pt;
    font-weight: 700;
    color: #5b3e22;
    margin: 0 0 2.5mm;
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
  .sec-sub {
    font-size: 8.8pt;
    font-weight: 400;
    color: #7b6852;
  }
  .stops-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 3.5mm;
    margin-bottom: 4.5mm;
  }
  .stop-card {
    border: 1.4pt solid #c9b28d;
    border-radius: 4mm;
    padding: 3.2mm 3.6mm;
    background: #fffdf9;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    min-height: 44mm;
    page-break-inside: avoid;
  }
  .stop-top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 1.2mm;
  }
  .stop-badge {
    display: inline-block;
    padding: 0.6mm 2.6mm;
    border-radius: 999px;
    background: #fbeec9;
    border: 1pt solid #d49f46;
    font-size: 8.8pt;
    font-weight: 700;
    color: #6b481d;
  }
  .stop-num {
    font-size: 9pt;
    font-weight: 700;
    color: #b79c78;
  }
  .stop-title {
    font-size: 12pt;
    font-weight: 700;
    color: #3a2a1a;
    margin-bottom: 1.2mm;
  }
  .stop-task {
    margin: 0 0 2.6mm;
    font-size: 9.5pt;
    line-height: 1.45;
    color: #5a4836;
  }
  .stop-stamp {
    display: flex;
    align-items: center;
    gap: 2.5mm;
    border-top: 1pt dashed #dfd0b6;
    padding-top: 2mm;
  }
  .stamp-meta { flex: 1; }
  .stamp-line { font-size: 9.5pt; font-weight: 700; color: #3a2a1a; }
  .stamp-sub { font-size: 8pt; color: #8c775f; margin-top: 0.4mm; }

  .hz-strip {
    border: 1.2pt solid #d7b2a3;
    border-radius: 4mm;
    padding: 3mm 3.5mm;
    background: #fffaf7;
    margin-bottom: 4.5mm;
    page-break-inside: avoid;
  }
  .hz-grid {
    display: grid;
    grid-template-columns: repeat(6, 1fr);
    gap: 2.4mm;
  }
  .hz-card {
    border: 1.1pt dashed #cc7d62;
    border-radius: 3mm;
    padding: 2mm 1mm;
    text-align: center;
    background: #fff;
  }
  .hz-py { font-size: 8.5pt; font-weight: 700; color: #2a8a7e; }
  .hz-char {
    font-family: "KaiTi", "STKaiti", serif;
    font-size: 20pt;
    line-height: 1.15;
    color: #3a2a1a;
    margin: 0.6mm 0;
  }
  .hz-word { font-size: 8pt; color: #7b6852; margin-bottom: 1.2mm; }
  .hz-check { font-size: 8.2pt; font-weight: 700; color: #4e3b28; }

  .bottom-row {
    display: grid;
    grid-template-columns: 1.45fr 1fr;
    gap: 3.5mm;
    page-break-inside: avoid;
  }
  .games-box, .praise-box {
    border: 1.2pt solid #c9b99a;
    border-radius: 4mm;
    padding: 3mm 3.5mm;
    background: #fffdf9;
  }
  .game-item {
    border-top: 0.8pt dashed #e1d4be;
    padding-top: 2mm;
    margin-top: 2mm;
  }
  .game-item:first-of-type {
    border-top: none;
    padding-top: 0;
    margin-top: 0;
  }
  .game-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 2mm;
    margin-bottom: 1mm;
  }
  .game-title { font-size: 9.8pt; font-weight: 700; color: #3a2a1a; }
  .game-scene {
    font-size: 7.8pt;
    padding: 0.4mm 2mm;
    border-radius: 999px;
    border: 0.8pt solid #8ab4c9;
    background: #eef7fc;
    color: #2f6582;
    white-space: nowrap;
  }
  .game-desc { margin: 0 0 1mm; font-size: 8.4pt; line-height: 1.4; color: #5a4836; }
  .game-line { margin: 0; font-size: 8.2pt; color: #316958; font-weight: 600; }

  .praise-box {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
  }
  .note-label { font-size: 8.6pt; color: #6b5843; margin-bottom: 1.5mm; }
  .note-lines { flex: 1; display: flex; flex-direction: column; gap: 5.5mm; margin: 2mm 0 3mm; }
  .note-line { border-bottom: 1pt dashed #c9b99a; height: 4mm; }
  .seal-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 2mm;
    border-top: 1pt solid #e8decb;
    padding-top: 2.5mm;
  }
  .seal-tip { font-size: 8pt; color: #7b6852; line-height: 1.35; }
  .seal-circle {
    width: 19mm;
    height: 19mm;
    border-radius: 999px;
    border: 1.6pt dashed #c88a2e;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    text-align: center;
    font-size: 7.5pt;
    font-weight: 700;
    color: #9b6a24;
    flex-shrink: 0;
  }
  .foot {
    margin-top: 3mm;
    text-align: center;
    font-size: 8pt;
    color: #937f69;
  }
  @media print { .toolbar { display: none; } }
</style>
</head>
<body>
  <div class="toolbar"><button onclick="window.print()">立即打印 / 另存为 PDF（贴冰箱零屏幕过周末）</button></div>
  <div class="sheet">
    <div class="head">
      <div>
        <h1>${$(x)} · 周末亲子寻宝打卡单<span class="pill">${$(t.label)} · ${$(t.ageRange)}</span></h1>
      </div>
      <div class="info">宝贝：${$(e.childName)} &nbsp;&nbsp; 日期：${$(e.dateKey)}</div>
    </div>

    <div class="banner">
      玩法小贴士：把这张卡片贴在冰箱门上或带出门散步！周末不用看屏幕，每和爸妈一起玩完 1 站，就由宝贝亲手给大星星涂满颜色，集齐 4 颗星兑换一个大拥抱或睡前故事加演～
    </div>

    <h2 class="sec-title">
      <span>一、周末家里 4 站零道具寻宝</span>
      <span class="sec-sub">按「${$(t.label)}」量身定制 · 全部零道具随时开玩</span>
    </h2>
    <div class="stops-grid">${a}</div>

    <div class="hz-strip">
      <h2 class="sec-title">
        <span>二、出门招牌找熟字 · 6 字打卡条</span>
        <span class="sec-sub">坐电梯、逛超市或散步路牌里找到就打勾</span>
      </h2>
      <div class="hz-grid">${o}</div>
    </div>

    <div class="bottom-row">
      <div class="games-box">
        <h2 class="sec-title"><span>三、今晚 2 分钟加餐小玩法</span></h2>
        ${s}
      </div>
      <div class="praise-box">
        <div>
          <h2 class="sec-title"><span>四、爸妈点赞记录区</span></h2>
          <div class="note-label">记下本周最让爸妈惊喜的小瞬间：</div>
          <div class="note-lines">
            <div class="note-line"></div>
            <div class="note-line"></div>
            <div class="note-line"></div>
          </div>
        </div>
        <div class="seal-row">
          <div class="seal-tip">集满 4 颗星星，由爸爸妈妈画颗爱心或盖个章！</div>
          <div class="seal-circle"><span>周末寻宝</span><span>小达人</span></div>
        </div>
      </div>
    </div>

    <div class="foot">${$(x)} · 线上 10 分钟 + 线下 20 分钟 · 100% 离线零广告亲子陪伴工坊</div>
  </div>
  ${e.autoPrint?`<script>window.addEventListener('load', () => setTimeout(() => window.print(), 250))<\\/script>`:``}
</body>
</html>`}var He={"data-pet-avoid":``,class:`flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5`},Ue={class:`min-w-0 flex-1`},We={class:`font-display text-lg sm:text-xl text-ink-900 inline-flex items-center gap-1.5`},Ge={key:0,"data-copybook-junior-tip":``,class:`rounded-2xl bg-butter-200/65 border border-butter-400/75 px-3 py-1.5 text-xs font-display text-ink-900 leading-relaxed`},Ke={class:`grid grid-cols-2 sm:grid-cols-3 gap-x-2.5 gap-y-3 sm:gap-x-3 sm:gap-y-3.5`},qe=[`aria-label`],Je={class:`sm:hidden`},Ye={class:`hidden sm:inline`},Xe={key:1,"data-clock-craft-options":``,class:`rounded-2xl bg-sky-200/35 border border-sky-400/70 p-3 flex flex-col gap-2.5`},Ze={class:`grid grid-cols-2 gap-1.5 sm:gap-2`},Qe={key:0,class:`grid grid-cols-3 gap-1.5 sm:gap-2`},$e={key:1,class:`grid grid-cols-2 gap-1.5 sm:gap-2`},et={class:`text-[11.5px] sm:text-xs text-ink-600 leading-relaxed`},tt={key:2,"data-habit-21-options":``,class:`rounded-2xl bg-mint-200/35 border border-mint-500/65 p-3 flex flex-col gap-2.5`},nt={class:`grid grid-cols-3 gap-1.5 sm:gap-2`},rt={class:`rounded-xl bg-cream-50/95 border border-mint-400/60 p-2.5 flex flex-col gap-1.5`},it={class:`flex items-center justify-between gap-2 flex-wrap`},at={class:`font-display text-xs text-ink-900 inline-flex items-center gap-1`},ot={class:`grid grid-cols-1 sm:grid-cols-3 gap-1.5`},st={class:`flex flex-col gap-0.5 text-[11px] font-display text-ink-700`},ct=[`placeholder`],lt={class:`flex flex-col gap-0.5 text-[11px] font-display text-ink-700`},ut=[`placeholder`],dt={class:`flex flex-col gap-0.5 text-[11px] font-display text-ink-700`},ft=[`placeholder`],pt={key:3,"data-treasure-hunt-preview":``,class:`rounded-2xl bg-butter-200/35 border border-butter-400/80 p-3 flex flex-col gap-2.5`},mt={class:`grid grid-cols-3 gap-1.5 sm:gap-2`},ht={class:`grid grid-cols-1 sm:grid-cols-2 gap-2`},gt={class:`flex items-center justify-between gap-2`},_t={class:`font-display text-xs text-ink-900`},vt={class:`text-[11.5px] text-ink-600 leading-snug text-balance`},yt={class:`rounded-xl bg-cream-50/90 border border-butter-300/80 px-2.5 py-2 flex flex-col gap-1.5`},bt={class:`flex items-center justify-between gap-2`},xt={class:`font-display text-[11.5px] text-ink-800 inline-flex items-center gap-1`},St={"data-weekend-hunt-bonus-list":``,class:`grid grid-cols-1 sm:grid-cols-2 gap-1.5`},Ct={class:`px-1.5 py-0.5 rounded-full bg-cream-50 border border-butter-400/70 font-display text-[10px] text-ink-800 shrink-0 whitespace-nowrap`},wt={class:`font-display text-ink-900 truncate`},Tt={class:`flex items-center justify-between gap-2 flex-wrap pt-0.5`},Et={class:`text-[11.5px] font-display text-ink-700`},Dt={key:4,"data-math-worksheet-options":``,class:`rounded-2xl bg-mint-200/35 border border-mint-400/70 p-3 flex flex-col gap-2`},Ot={class:`grid grid-cols-3 gap-1.5 sm:gap-2`},kt={class:`sm:hidden`},At={class:`hidden sm:inline`},jt={class:`sm:hidden`},Mt={class:`hidden sm:inline`},Nt={class:`sm:hidden`},Pt={class:`hidden sm:inline`},Ft={class:`text-[11.5px] sm:text-xs text-ink-600 leading-relaxed`},It={class:`text-coral-600`},Lt={key:5,"data-mini-book-options":``,class:`rounded-2xl bg-butter-200/35 border border-butter-400/75 p-3 flex flex-col gap-2`},Rt={class:`font-display text-xs sm:text-sm text-ink-900 flex items-center gap-1.5`},zt={"data-mini-book-filter-bar":``,class:`grid grid-cols-4 gap-1.5`,role:`tablist`,"aria-label":`按绘本馆筛选折页迷你书`},Bt=[`data-mini-book-cat`,`aria-selected`,`onClick`],Vt={class:`sm:hidden`},Ht={class:`hidden sm:inline`},Ut=[`value`],Wt={key:6,"data-unwritten-hanzi-preview":``,class:`rounded-2xl bg-coral-200/25 border border-coral-300/75 p-3 flex flex-col gap-2`},Gt={class:`flex items-center justify-between gap-2 flex-wrap`},Kt={class:`font-display text-xs sm:text-sm text-ink-900 inline-flex items-center gap-1.5`},qt={key:0,"data-unwritten-wrong-badge":``,class:`px-2 py-0.5 rounded-full bg-coral-200/90 border border-coral-400/80 font-display text-[11px] text-coral-700 whitespace-nowrap`},Jt={key:1,class:`text-[11px] font-display text-ink-500 whitespace-nowrap`},Yt={class:`grid grid-cols-6 sm:grid-cols-12 gap-1.5`},Xt={class:`text-[9.5px] font-sans text-ink-500 leading-none`},Zt={class:`font-display text-base sm:text-lg leading-tight`},Qt={key:0,class:`absolute -top-1 -right-1 px-1 rounded-full bg-coral-500 text-white text-[9px] font-display leading-[13px]`},$t={key:7,class:`flex flex-col sm:flex-row items-stretch sm:items-center gap-2 py-0.5`},en={key:8,class:`flex gap-1.5 overflow-x-auto no-scrollbar py-0.5`},tn=[`onClick`],nn={key:9,class:`grid grid-cols-2 sm:flex gap-2 py-0.5`},rn={key:10,class:`grid grid-cols-2 sm:flex gap-2 py-0.5`},an={key:11,role:`status`,class:`text-xs sm:text-sm font-display text-mint-700`},on={key:0,"data-worksheet-preview-modal":``,class:`flex flex-col gap-2.5`},sn={class:`flex items-center justify-between gap-2 flex-wrap`},cn={class:`text-xs text-ink-600 leading-snug`},ln=[`srcdoc`,`title`],un=d({__name:`ParentPrintWorkshopPanel`,props:{profile:{},initialKind:{}},setup(d,{expose:w}){let T=d,fe=ne(),E=l(T.initialKind??(fe.ageBand===`junior`?`digits`:`hanzi-unwritten`));c(()=>T.initialKind,e=>{e&&(E.value=e)});let D=l(fe.ageBand),O=Le(),k=l(`all`),A={all:O.length,decodable:O.filter(e=>e.source===`decodable`).length,bedtime:O.filter(e=>e.source===`bedtime`).length,english:O.filter(e=>e.source===`english`).length},pe=m(()=>k.value===`all`?O:O.filter(e=>e.source===k.value)),j=l(O[0]?.key??`decodable:youyou-wind-mill`);c(pe,e=>{e.length>0&&!e.some(e=>e.key===j.value)&&(j.value=e[0].key)});let M=l(ae[0]),N=l(`first`),P=l(`first`),F=l(`reading`),I=l(``),L=l([``,``,``]),R=l(`craft`),ge=l(`blank`),z=l(``),B=l(``),_e=l(null),ve=l(null),be=l(null),V=l(460),H=null,U=l(null),W=m(()=>{let e=!!U.value?.isLandscape,t=e?1122:824,n=e?794:1164,r=Math.min(1,Math.max(.24,V.value/t));return{paperW:t,paperH:n,scale:r,scaledW:Math.round(t*r),scaledH:Math.round(n*r)}});function xe(){let e=be.value;if(!e)return;let t=Math.floor(e.clientWidth-16);t>180&&(V.value=t)}function Se(){H&&=(H.disconnect(),null)}c(()=>!!U.value,async e=>{Se(),e&&(await i(),xe(),be.value&&typeof ResizeObserver<`u`&&(H=new ResizeObserver(()=>xe()),H.observe(be.value)))}),c(E,()=>{U.value=null}),r(()=>{Se(),U.value=null});let Ce=new Map(S.map(e=>[e.char,e])),G=m(()=>{let e=(T.profile.wrongBook??[]).filter(e=>e.subject===`hanzi`&&!e.graduated).slice().sort((e,t)=>t.wrongCount-e.wrongCount),t=new Set,n=[];for(let r of e){let e=!1;for(let i of r.answer){let r=Ce.get(i);r&&!t.has(r.char)&&(t.add(r.char),n.push(r),e=!0)}if(!e)for(let e of r.prompt){let r=Ce.get(e);if(r&&!t.has(r.char)){t.add(r.char),n.push(r);break}}}return n}),Te=m(()=>new Set(G.value.map(e=>e.char))),K=m(()=>{let e=new Set(T.profile.hanziWritten??[]),t=new Set,n=[],r=e=>{for(let r of e){if(n.length>=12)return;t.has(r.char)||(t.add(r.char),n.push(r))}};return r(G.value),r(S.filter(t=>!e.has(t.char))),r(S),n}),Ee=m(()=>K.value.filter(e=>Te.value.has(e.char)).length);function De(){E.value=`hanzi-unwritten`,C(`tap`),_e.value?.scrollIntoView({behavior:`smooth`,block:`start`})}function Oe(){E.value=`treasure-hunt`,C(`tap`),_e.value?.scrollIntoView({behavior:`smooth`,block:`start`})}function ke(){E.value=`habit-21`,C(`tap`),_e.value?.scrollIntoView({behavior:`smooth`,block:`start`})}w({focusHanziUnwritten:De,focusTreasureHunt:Oe,focusHabitChart:ke});let q={reading:[`周末去公园散步喂小鸭 / 自选今晚睡前故事`,`和爸妈一起动手做水果拼盘或小点心`,`树屋共读小冠军 · 自选 1 本新绘本`],habits:[`当一次家庭小主厨，自选今晚一道菜`,`周末户外野餐或骑小车大探险`,`树屋自律小英雄 · 兑换 1 张特别心愿券`],custom:[`挑 1 个喜欢的家庭零屏幕小游戏`,`和爸妈一起做顿周末仪式感早餐`,`达成 21 天约定 · 兑现 1 个大心愿`]},J=m(()=>{let e=(T.profile.wishList??[]).filter(e=>e.enabled&&e.title.trim()).slice().sort((e,t)=>e.cost-t.cost).map(e=>e.title.trim()),t=q[F.value];return[L.value[0].trim()||e[0]||t[0],L.value[1].trim()||e[1]||t[1],L.value[2].trim()||e[2]||t[2]]}),Y=m(()=>de(D.value)),je=m(()=>{let e=[...T.profile.hanziKnown??[]].reverse(),t=[],n=new Set,r=e=>{!e||t.length>=6||n.has(e.char)||(n.add(e.char),t.push(e))};for(let t of e)r(Ce.get(t));let i=D.value===`junior`?S.slice(0,24):D.value===`middle`?S.slice(0,60):S;for(let e of i)r(e);return t}),Me=l(0),Ne=m(()=>{let e=D.value,t=Y.value.map(e=>`${e.title}${e.task}`).join(``),n=new Set([`math-all-market`,`pinyin-all-bath`,`stories-all-car`,`brain-all-shadow`]),r=se.filter(t=>t.bands.includes(e)),i=r.filter(e=>{let n=e.title.replace(/[（(].*?[）)]/g,``).trim();return!n||!t.includes(n.slice(0,4))}),a=[],o=new Set;for(let e of[...i.filter(e=>n.has(e.id)),...i.filter(e=>!n.has(e.id)),...r])o.has(e.id)||(o.add(e.id),a.push(e));if(a.length<=2)return a;let s=Me.value*2%a.length,c=[...a.slice(s),...a.slice(0,s)],l=[],u=new Set;for(let e of c){if(l.length>=2)break;u.has(e.axisKey)||(u.add(e.axisKey),l.push(e))}return l.length>=2?l:c.slice(0,2)});function X(){Me.value+=1,C(`tap`)}let Pe=m(()=>E.value===`math-nofinger`?`预览并打印数感纸`:E.value===`hanzi-cards`?`预览并打印剪贴卡`:E.value===`math-board`?`预览并打印桌游盘`:E.value===`sudoku`?`预览并打印数独纸`:E.value===`mini-book`?`预览并打印折页小绘本`:E.value===`treasure-hunt`?`预览并打印寻宝打卡单`:E.value===`habit-21`?`预览并打印 21 天墙贴`:E.value===`clock-craft`?R.value===`routine`?`预览并打印作息时钟墙贴`:`预览并打印手工纸钟练习`:`预览并打印字帖`);c(()=>fe.ageBand,e=>{D.value=e});let Z=m(()=>(B.value||T.profile.realName||T.profile.name||`小豆豆`).trim().slice(0,12)||`小豆豆`);function Q(e){return e.replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`).replace(/"/g,`&quot;`)}function Fe(e){let t=`<style>@media screen{.toolbar,.no-print{display:none!important;}html,body{margin:0!important;padding:12px 14px!important;background:#ffffff!important;overflow:hidden!important;}}</style>`;return e.includes(`</head>`)?e.replace(`</head>`,`${t}</head>`):`${t}${e}`}function Re(){let e=T.profile,t=``,n=``;if(E.value===`name`){let e=Z.value;B.value.trim()&&fe.setRealName(B.value.trim());let r=[...e].filter(e=>/\p{Script=Han}/u.test(e)).slice(0,6),i=r.length?r:[...e].slice(0,6);t=`宝贝专属姓名田字格描红 ·「${e}」（先练单字笔顺，再整行连写姓名）`,n=`${i.map((e,t)=>{let n=S.find(t=>t.char===e),r=Array.from({length:8},(t,n)=>`<div class="cell tzg">${n===0?`<span class="ch model">${Q(e)}</span>`:n<=3?`<span class="ch ghost">${Q(e)}</span>`:``}</div>`).join(``);return`
          <div class="row">
            <div class="meta">
              <div class="py">${Q(n?.pinyin||`第 ${t+1} 字`)}</div>
              <div class="wd">单字精练</div>
            </div>
            <div class="cells">${r}</div>
          </div>`}).join(``)}<div style="border-top: 1.5px dashed #d6c5a5; margin: 4mm 0;"></div>${Array.from({length:4},(e,t)=>{let n=Array.from({length:8},(e,n)=>{let r=i[n%i.length],a=t===0?`model`:t<=2?`ghost`:``;return`<div class="cell tzg">${a?`<span class="ch ${a}">${Q(r)}</span>`:``}</div>`}).join(``);return`
        <div class="row">
          <div class="meta">
            <div class="py">姓名连写</div>
            <div class="wd">${t===0?`范字`:t<=2?`描红`:`独立写`}</div>
          </div>
          <div class="cells">${n}</div>
        </div>`}).join(``)}`}else if(E.value===`hanzi-unwritten`||E.value===`hanzi-group`){let e=E.value===`hanzi-unwritten`?K.value:S.filter(e=>e.group===M.value).slice(0,12),r=e.length?e:S.slice(0,12),i=Te.value,a=E.value===`hanzi-unwritten`?r.filter(e=>i.has(e.char)).length:0;t=E.value===`hanzi-unwritten`?a>0?`汉字田字格描红 · 智能精选待练 12 字（已优先纳入错题本 ${a} 字）`:`汉字田字格描红 · 智能精选待练 12 字`:`汉字田字格描红 ·「${M.value}」`,n=r.map(e=>{let t=E.value===`hanzi-unwritten`&&i.has(e.char),n=Array.from({length:8},(t,n)=>`<div class="cell tzg">${n===0?`<span class="ch model">${Q(e.char)}</span>`:n<=3?`<span class="ch ghost">${Q(e.char)}</span>`:``}</div>`).join(``);return`
          <div class="row">
            <div class="meta">
              <div class="py">${Q(e.pinyin)}</div>
              <div class="wd">${Q(e.word)}${t?` · <b style="color:#c45a47">错题</b>`:``}</div>
            </div>
            <div class="cells">${n}</div>
          </div>`}).join(``)}else if(E.value===`digits`)t=`数字 0~10 与算术符号 · 标准日字格描红`,n=ie.map(e=>{let t=Array.from({length:8},(t,n)=>`<div class="cell rzg">${n===0?`<span class="ch model digit">${Q(e.symbol)}</span>`:n<=3?`<span class="ch ghost digit">${Q(e.symbol)}</span>`:``}</div>`).join(``);return`
        <div class="row">
          <div class="meta">
            <div class="py">${Q(e.name)}</div>
            <div class="wd">${Q(e.gridBadge)}</div>
          </div>
          <div class="cells">${t}</div>
        </div>`}).join(``);else if(E.value===`pinyin`){let e=N.value===`first`?ce.slice(0,13):ce.slice(13);t=N.value===`first`?`拼音基础字母 · 标准四线三格描红（上半本 · 13 个）`:`拼音基础字母 · 标准四线三格描红（下半本 · 13 个）`,n=e.map(e=>{let t=Array.from({length:7},(t,n)=>`<div class="cell fourline">${n===0?`<span class="ch model pyfont">${Q(e.symbol)}</span>`:n<=3?`<span class="ch ghost pyfont">${Q(e.symbol)}</span>`:``}</div>`).join(``);return`
          <div class="row">
            <div class="meta">
              <div class="py">${Q(e.symbol)}</div>
              <div class="wd">${Q(e.example)}</div>
            </div>
            <div class="cells">${t}</div>
          </div>`}).join(``)}else if(E.value===`english`){let e=P.value===`first`?oe.slice(0,13):oe.slice(13);t=P.value===`first`?`英语 ABC 大小写 · 标准四线三格描红（A–M 上半本）`:`英语 ABC 大小写 · 标准四线三格描红（N–Z 下半本）`,n=e.map(e=>{let t=`${e.upper}${e.lower}`,n=Array.from({length:6},(e,n)=>`<div class="cell fourline enline">${n===0?`<span class="ch model enfont">${Q(t)}</span>`:n<=2?`<span class="ch ghost enfont">${Q(t)}</span>`:``}</div>`).join(``);return`
          <div class="row">
            <div class="meta">
              <div class="py">${Q(e.upper)} ${Q(e.lower)}</div>
              <div class="wd">${Q(e.word)} · ${Q(e.zh)}</div>
            </div>
            <div class="cells">${n}</div>
          </div>`}).join(``)}let r=E.value===`math-nofinger`,i=E.value===`hanzi-cards`,a=E.value===`math-board`,o=E.value===`sudoku`,s=E.value===`mini-book`,c=E.value===`treasure-hunt`,l=E.value===`habit-21`,u=E.value===`clock-craft`,d=ue(),f=e.realName?.trim()||e.name,p=p=>{if(u)return we({childName:f,band:D.value,mode:R.value,routineStyle:ge.value,dateKey:d,autoPrint:p});if(l)return Ae({childName:f,band:D.value,theme:F.value,customTitle:I.value,dateKey:d,milestones:J.value,autoPrint:p});if(c)return Ve({childName:f,band:D.value,dateKey:d,hanziItems:je.value,games:Ne.value,autoPrint:p});if(r)return ye(f,D.value,d,p);if(o)return Ie({childName:f,band:D.value,dateKey:d,autoPrint:p});if(s)return ze({childName:f,bookKey:j.value,dateKey:d,autoPrint:p});if(i){let t=new Set(e.hanziKnown??[]),n=D.value===`junior`?S.slice(0,36):D.value===`middle`?S.slice(0,84):S,r=new Set,i=[];for(let e of[G.value,n.filter(e=>!t.has(e.char)),n.filter(e=>t.has(e.char))])for(let t of e)r.has(t.char)||(r.add(t.char),i.push(t));return me({childName:f,band:D.value,items:i,autoPrint:p})}return a?he({childName:f,band:D.value,autoPrint:p}):`<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8" />
<title>${x}描红字帖 - ${Q(e.name)}</title>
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
      <h1>${x} · 描红字帖</h1>
      <div class="info">姓名：${Q(e.name)} &nbsp;&nbsp; 日期：${d}</div>
    </div>
    <div class="sub">${Q(t)}（先看黑色范字，再沿浅色底字描红，最后在空格里独立写端正）</div>
    ${n}
  </div>
  ${p?`<script>window.addEventListener('load', () => setTimeout(() => window.print(), 250))<\\/script>`:``}
</body>
</html>`},m=u?R.value===`routine`?`A4 一日作息时钟墙贴`:`A4 手工纸钟练习`:l?`A4 21 天打卡墙贴`:c?`A4 周末亲子寻宝打卡单`:r?`A4 脱指心算数感纸`:o?`A4 儿童数独闯关纸`:s?`A4 绘本折页迷你书`:i?`A4 识字剪贴配对卡`:a?`A4 树屋亲子桌游棋盘`:`A4 描红字帖`,h=p(!1),ee=p(!0);return{label:m,previewHtml:Fe(h),printHtml:ee,isLandscape:s,rerollable:r||o||a||c||u&&R.value===`craft`}}function $(){le(`page-rustle`,{pitch:1.04}),z.value=``;let e=Re();U.value={...e,rollCount:1}}function Be(){if(!U.value)return;E.value===`treasure-hunt`&&(Me.value+=1),le(`page-rustle`,{pitch:1.1});let e=Re();U.value={...e,rollCount:U.value.rollCount+1}}function un(){let e=U.value;if(!e)return;C(`tap`);let t=window.open(``,`_blank`,`width=900,height=1100`);t?(t.document.open(),t.document.write(e.printHtml),t.document.close(),z.value=`已在新窗口打开 ${e.label}，可直接打印或另存 PDF！`):dn()}function dn(){let e=U.value;if(!e)return;C(`tap`);let t=ve.value?.contentWindow;if(t)try{t.focus(),t.print(),z.value=`已直接唤起 ${e.label}打印 / 另存 PDF！`;return}catch{}let n=document.createElement(`iframe`);n.setAttribute(`aria-hidden`,`true`),n.style.cssText=`position:fixed;right:0;bottom:0;width:0;height:0;border:0;visibility:hidden;`,document.body.appendChild(n);let r=n.contentDocument,i=n.contentWindow;!r||!i?(n.remove(),z.value=`当前浏览器暂不支持直接唤起打印，请用系统浏览器打开后再试。`):(r.open(),r.write(e.previewHtml),r.close(),i.addEventListener(`afterprint`,()=>{window.setTimeout(()=>n.remove(),500)},{once:!0}),window.setTimeout(()=>{try{i.focus(),i.print()}catch{}window.setTimeout(()=>n.remove(),3e4)},180),z.value=`已通过当前页面直接唤起 ${e.label}打印 / 另存 PDF！`)}return(r,i)=>(h(),v(`section`,{ref_key:`workshopSectionEl`,ref:_e,class:`kid-card p-4 sm:p-5 flex flex-col gap-3.5`},[p(`div`,He,[p(`div`,Ue,[p(`h2`,We,[n(b,{name:`pen`,size:20,class:`shrink-0`}),i[41]||=p(`span`,null,`A4 字帖 · 数感纸 · 亲子桌游`,-1)]),i[42]||=p(`p`,{class:`text-xs sm:text-sm text-ink-400 mt-0.5 text-balance`},[u(` 线上 10 分钟 + 线下 20 分钟！离线生成字帖、`),p(`span`,{class:`whitespace-nowrap`},`脱指心算数感纸`),u(`、数独闯关纸与绘本折页迷你书 `)],-1)]),p(`button`,{type:`button`,"data-print-worksheet-btn":``,class:`hidden sm:inline-flex kid-btn kid-btn--mint !min-h-11 !px-5 !text-sm sm:!text-base shrink-0 w-auto`,onClick:$},[n(b,{name:`book`,size:16}),p(`span`,null,o(Pe.value),1)])]),y(fe).ageBand===`junior`?(h(),v(`p`,Ge,` 小班建议：3~4 岁小手精细肌肉仍在发育，推荐先打印「脱指心算数感纸（小班 5 格阵）」看点识数，或「识字剪贴配对卡 / 分合桌游盘」全家零屏幕互动，保护兴趣不强求工整哦。 `)):_(``,!0),p(`div`,Ke,[p(`button`,{type:`button`,class:t([`kid-btn !min-h-10 !px-2.5 !text-xs sm:!text-sm`,E.value===`name`?`kid-btn--butter`:`kid-btn--ghost`]),onClick:i[0]||=e=>{E.value=`name`,B.value=d.profile.realName||d.profile.name,y(C)(`tap`)}},` 宝贝姓名专属帖 `,2),p(`button`,{type:`button`,"data-worksheet-hanzi-unwritten":``,class:t([`kid-btn relative !min-h-10 !px-2.5 !text-xs sm:!text-sm whitespace-nowrap`,E.value===`hanzi-unwritten`?`kid-btn--coral`:`kid-btn--ghost`]),onClick:i[1]||=e=>{E.value=`hanzi-unwritten`,y(C)(`tap`)}},[i[43]||=p(`span`,null,`待练汉字 (12字)`,-1),G.value.length>0?(h(),v(`span`,{key:0,"data-worksheet-wrong-badge":``,class:`absolute -top-2 -right-1.5 px-1.5 h-4 rounded-full bg-butter-200 border border-coral-500 font-display text-[10px] leading-none text-coral-700 inline-flex items-center justify-center shadow-2xs`,"aria-label":`含错题本 ${G.value.length} 个生字`},`错`+o(G.value.length),9,qe)):_(``,!0)],2),p(`button`,{type:`button`,class:t([`kid-btn !min-h-10 !px-2.5 !text-xs sm:!text-sm`,E.value===`hanzi-group`?`kid-btn--coral`:`kid-btn--ghost`]),onClick:i[2]||=e=>{E.value=`hanzi-group`,y(C)(`tap`)}},` 按阶段选汉字 `,2),p(`button`,{type:`button`,class:t([`kid-btn !min-h-10 !px-2.5 !text-xs sm:!text-sm`,E.value===`digits`?`kid-btn--island`:`kid-btn--ghost`]),onClick:i[3]||=e=>{E.value=`digits`,y(C)(`tap`)}},` 数字 0~10 日字格 `,2),p(`button`,{type:`button`,class:t([`kid-btn !min-h-10 !px-2.5 !text-xs sm:!text-sm`,E.value===`pinyin`?`kid-btn--sky`:`kid-btn--ghost`]),onClick:i[4]||=e=>{E.value=`pinyin`,y(C)(`tap`)}},` 拼音四线三格 `,2),p(`button`,{type:`button`,class:t([`kid-btn !min-h-10 !px-2.5 !text-xs sm:!text-sm`,E.value===`english`?`kid-btn--plum`:`kid-btn--ghost`]),onClick:i[5]||=e=>{E.value=`english`,y(C)(`tap`)}},` 英语 ABC 四线三格 `,2),p(`button`,{type:`button`,"data-worksheet-math-nofinger":``,class:t([`kid-btn !min-h-10 !px-2.5 !text-xs sm:!text-sm whitespace-nowrap`,E.value===`math-nofinger`?`kid-btn--mint`:`kid-btn--ghost`]),onClick:i[6]||=e=>{E.value=`math-nofinger`,y(C)(`tap`)}},[n(b,{name:`sparkle`,size:14,class:`shrink-0`}),i[44]||=p(`span`,null,`脱指心算数感纸`,-1)],2),p(`button`,{type:`button`,"data-worksheet-hanzi-cards":``,class:t([`kid-btn !min-h-10 !px-2.5 !text-xs sm:!text-sm whitespace-nowrap`,E.value===`hanzi-cards`?`kid-btn--butter`:`kid-btn--ghost`]),onClick:i[7]||=e=>{E.value=`hanzi-cards`,y(C)(`tap`)}},[...i[45]||=[p(`span`,null,`识字剪贴配对卡`,-1)]],2),p(`button`,{type:`button`,"data-worksheet-math-board":``,class:t([`kid-btn !min-h-10 !px-2.5 !text-xs sm:!text-sm whitespace-nowrap`,E.value===`math-board`?`kid-btn--island`:`kid-btn--ghost`]),onClick:i[8]||=e=>{E.value=`math-board`,y(C)(`tap`)}},[...i[46]||=[p(`span`,null,`分合凑十桌游盘`,-1)]],2),p(`button`,{type:`button`,"data-worksheet-sudoku":``,class:t([`kid-btn !min-h-10 !px-2.5 !text-xs sm:!text-sm whitespace-nowrap`,E.value===`sudoku`?`kid-btn--coral`:`kid-btn--ghost`]),onClick:i[9]||=e=>{E.value=`sudoku`,y(C)(`tap`)}},[n(b,{name:`puzzle`,size:14,class:`shrink-0`}),i[47]||=p(`span`,null,`儿童数独闯关纸`,-1)],2),p(`button`,{type:`button`,"data-worksheet-mini-book":``,class:t([`kid-btn col-span-2 sm:col-span-2 !min-h-10 !px-2.5 !text-xs sm:!text-sm whitespace-nowrap`,E.value===`mini-book`?`kid-btn--mint`:`kid-btn--ghost`]),onClick:i[10]||=e=>{E.value=`mini-book`,y(C)(`tap`)}},[n(b,{name:`book`,size:14,class:`shrink-0`}),p(`span`,Je,`A4 绘本折页书（`+o(y(O).length)+` 册中英任选）`,1),p(`span`,Ye,`A4 绘本折页迷你书（`+o(y(O).length)+` 册中英任选 · 折成口袋纸质书）`,1)],2),p(`button`,{type:`button`,"data-worksheet-treasure-hunt":``,class:t([`kid-btn col-span-2 sm:col-span-3 !min-h-10 !px-2.5 !text-xs sm:!text-sm whitespace-nowrap`,E.value===`treasure-hunt`?`kid-btn--butter`:`kid-btn--ghost`]),onClick:i[11]||=e=>{E.value=`treasure-hunt`,y(C)(`tap`)}},[n(b,{name:`compass`,size:14,class:`shrink-0`}),i[48]||=p(`span`,{class:`sm:hidden`},`周末 4 站亲子寻宝打卡单（贴冰箱零屏幕）`,-1),i[49]||=p(`span`,{class:`hidden sm:inline`},`周末家里 4 站亲子寻宝打卡单（贴冰箱零屏幕 · 4 站涂星任务 + 招牌 6 字打卡）`,-1)],2),p(`button`,{type:`button`,"data-worksheet-habit-21":``,class:t([`kid-btn col-span-2 sm:col-span-3 !min-h-10 !px-2.5 !text-xs sm:!text-sm whitespace-nowrap`,E.value===`habit-21`?`kid-btn--mint`:`kid-btn--ghost`]),onClick:i[12]||=e=>{E.value=`habit-21`,y(C)(`tap`)}},[n(b,{name:`star`,size:14,class:`shrink-0`}),i[50]||=p(`span`,{class:`sm:hidden`},`21 天树屋共读与习惯打卡墙贴（贴墙涂星）`,-1),i[51]||=p(`span`,{class:`hidden sm:inline`},`21 天树屋习惯与亲子共读打卡墙贴（S 形 21 格涂星地图 · 联动第 7/14/21 天心愿奖励）`,-1)],2),p(`button`,{type:`button`,"data-worksheet-clock-craft":``,class:t([`kid-btn col-span-2 sm:col-span-3 !min-h-10 !px-2.5 !text-xs sm:!text-sm whitespace-nowrap`,E.value===`clock-craft`?`kid-btn--sky`:`kid-btn--ghost`]),onClick:i[13]||=e=>{E.value=`clock-craft`,y(C)(`tap`)}},[n(b,{name:`clock`,size:14,class:`shrink-0`}),i[52]||=p(`span`,{class:`sm:hidden`},`DIY 手工纸钟与一日作息墙贴（剪裁拨针）`,-1),i[53]||=p(`span`,{class:`hidden sm:inline`},`DIY 手工纸钟与一日作息时钟墙贴（剪裁红蓝双针 + 6 题读钟画针 / 6 时段作息表）`,-1)],2)]),E.value===`clock-craft`?(h(),v(`div`,Xe,[p(`div`,Ze,[p(`button`,{type:`button`,"data-clock-mode":`craft`,class:t([`kid-btn !min-h-9 !px-1.5 sm:!px-2.5 !text-[11px] sm:!text-xs whitespace-nowrap`,R.value===`craft`?`kid-btn--sky`:`kid-btn--ghost`]),onClick:i[14]||=e=>{R.value=`craft`,y(C)(`tap`)}},[...i[54]||=[p(`span`,{class:`sm:hidden`},`✂ 手工纸钟 + 6 题`,-1),p(`span`,{class:`hidden sm:inline`},`✂ DIY 手工纸钟 + 6 题练一练`,-1)]],2),p(`button`,{type:`button`,"data-clock-mode":`routine`,class:t([`kid-btn !min-h-9 !px-1.5 sm:!px-2.5 !text-[11px] sm:!text-xs whitespace-nowrap`,R.value===`routine`?`kid-btn--mint`:`kid-btn--ghost`]),onClick:i[15]||=e=>{R.value=`routine`,y(C)(`tap`)}},[...i[55]||=[p(`span`,{class:`sm:hidden`},`🗓️ 一日作息墙贴`,-1),p(`span`,{class:`hidden sm:inline`},`🗓️ 一日树屋作息时钟墙贴`,-1)]],2)]),R.value===`craft`?(h(),v(`div`,Qe,[p(`button`,{type:`button`,"data-clock-band":`junior`,class:t([`kid-btn !min-h-9 !px-1 sm:!px-2.5 !text-[11px] sm:!text-xs whitespace-nowrap`,D.value===`junior`?`kid-btn--mint`:`kid-btn--ghost`]),onClick:i[16]||=e=>{D.value=`junior`,y(C)(`tap`)}},[...i[56]||=[p(`span`,{class:`sm:hidden`},`小班·整点`,-1),p(`span`,{class:`hidden sm:inline`},`小班 · 整点启蒙`,-1)]],2),p(`button`,{type:`button`,"data-clock-band":`middle`,class:t([`kid-btn !min-h-9 !px-1 sm:!px-2.5 !text-[11px] sm:!text-xs whitespace-nowrap`,D.value===`middle`?`kid-btn--sky`:`kid-btn--ghost`]),onClick:i[17]||=e=>{D.value=`middle`,y(C)(`tap`)}},[...i[57]||=[p(`span`,{class:`sm:hidden`},`中班·整半点`,-1),p(`span`,{class:`hidden sm:inline`},`中班 · 整点与半点`,-1)]],2),p(`button`,{type:`button`,"data-clock-band":`senior`,class:t([`kid-btn !min-h-9 !px-1 sm:!px-2.5 !text-[11px] sm:!text-xs whitespace-nowrap`,D.value===`senior`?`kid-btn--island`:`kid-btn--ghost`]),onClick:i[18]||=e=>{D.value=`senior`,y(C)(`tap`)}},[...i[58]||=[p(`span`,{class:`sm:hidden`},`大班·刻钟`,-1),p(`span`,{class:`hidden sm:inline`},`大班 · 刻钟与推算`,-1)]],2)])):(h(),v(`div`,$e,[p(`button`,{type:`button`,"data-clock-routine-style":`blank`,class:t([`kid-btn !min-h-9 !px-1.5 sm:!px-2.5 !text-[11px] sm:!text-xs whitespace-nowrap`,ge.value===`blank`?`kid-btn--butter`:`kid-btn--ghost`]),onClick:i[19]||=e=>{ge.value=`blank`,y(C)(`tap`)}},[...i[59]||=[p(`span`,{class:`sm:hidden`},`空白手画作息`,-1),p(`span`,{class:`hidden sm:inline`},`空白表盘（亲子手画作息）`,-1)]],2),p(`button`,{type:`button`,"data-clock-routine-style":`preset`,class:t([`kid-btn !min-h-9 !px-1.5 sm:!px-2.5 !text-[11px] sm:!text-xs whitespace-nowrap`,ge.value===`preset`?`kid-btn--mint`:`kid-btn--ghost`]),onClick:i[20]||=e=>{ge.value=`preset`,y(C)(`tap`)}},[...i[60]||=[p(`span`,{class:`sm:hidden`},`附参考指针`,-1),p(`span`,{class:`hidden sm:inline`},`附参考指针（早7:30~晚9:00）`,-1)]],2)])),p(`p`,et,[R.value===`craft`?(h(),v(g,{key:0},[u(` 上半页含大号可剪裁 SVG 纸钟表盘（外圈贴心标 05~60 分钟数）与珊瑚红时针/晴空蓝分针，穿双脚钉即可亲手拨针；下半页附 6 道适龄看钟写数与动手画针随机题（支持弹窗内一键「换一套新题」），页底倒印答案！ `)],64)):(h(),v(g,{key:1},[u(` 单页 A4 涵盖「起床 / 早餐 / 入园探索 / 晚餐 / 睡前共读 / 熄灯入梦」6 大黄金时段时钟卡，每卡附周一~周五 5 颗镂空涂色小星星与小小时间管家签名区，贴在书桌或床头墙不催不吼养成规律好作息！ `)],64))])])):_(``,!0),E.value===`habit-21`?(h(),v(`div`,tt,[p(`div`,nt,[p(`button`,{type:`button`,"data-habit-theme":`reading`,class:t([`kid-btn !min-h-9 !px-1 sm:!px-2.5 !text-[11px] sm:!text-xs whitespace-nowrap`,F.value===`reading`?`kid-btn--mint`:`kid-btn--ghost`]),onClick:i[21]||=e=>{F.value=`reading`,y(C)(`tap`)}},[...i[61]||=[p(`span`,{class:`sm:hidden`},`睡前共读`,-1),p(`span`,{class:`hidden sm:inline`},`睡前亲子共读地图`,-1)]],2),p(`button`,{type:`button`,"data-habit-theme":`habits`,class:t([`kid-btn !min-h-9 !px-1 sm:!px-2.5 !text-[11px] sm:!text-xs whitespace-nowrap`,F.value===`habits`?`kid-btn--sky`:`kid-btn--ghost`]),onClick:i[22]||=e=>{F.value=`habits`,y(C)(`tap`)}},[...i[62]||=[p(`span`,{class:`sm:hidden`},`小小自律`,-1),p(`span`,{class:`hidden sm:inline`},`小小自律生活表`,-1)]],2),p(`button`,{type:`button`,"data-habit-theme":`custom`,class:t([`kid-btn !min-h-9 !px-1 sm:!px-2.5 !text-[11px] sm:!text-xs whitespace-nowrap`,F.value===`custom`?`kid-btn--butter`:`kid-btn--ghost`]),onClick:i[23]||=e=>{F.value=`custom`,y(C)(`tap`)}},[...i[63]||=[p(`span`,{class:`sm:hidden`},`自定义目标`,-1),p(`span`,{class:`hidden sm:inline`},`自定义 21 天目标`,-1)]],2)]),F.value===`custom`?s((h(),v(`input`,{key:0,"onUpdate:modelValue":i[24]||=e=>I.value=e,type:`text`,maxlength:`22`,"data-habit-custom-title":``,placeholder:`输入 21 天小约定标题（如：21 天练琴打卡 / 21 天跳绳小达人）`,"aria-label":`自定义 21 天目标标题`,class:`w-full rounded-xl border-2 border-butter-400 bg-cream-50 px-3 py-1.5 text-xs sm:text-sm font-display text-ink-900 focus:outline-none focus:border-mint-500`},null,512)),[[te,I.value]]):_(``,!0),p(`div`,rt,[p(`div`,it,[p(`span`,at,[n(b,{name:`star`,size:13,class:`text-butter-500 shrink-0`}),i[64]||=p(`span`,null,`第 7 / 14 / 21 天阶段家庭奖励（已自动带入心愿券，可自由微调）`,-1)])]),p(`div`,ot,[p(`label`,st,[i[65]||=p(`span`,null,`第 7 天 · 小奖章`,-1),s(p(`input`,{"onUpdate:modelValue":i[25]||=e=>L.value[0]=e,type:`text`,maxlength:`24`,placeholder:J.value[0],class:`rounded-lg border border-cream-300 bg-white px-2 py-1 text-xs font-sans text-ink-900 focus:outline-none focus:border-mint-500`},null,8,ct),[[te,L.value[0]]])]),p(`label`,lt,[i[66]||=p(`span`,null,`第 14 天 · 中奖章`,-1),s(p(`input`,{"onUpdate:modelValue":i[26]||=e=>L.value[1]=e,type:`text`,maxlength:`24`,placeholder:J.value[1],class:`rounded-lg border border-cream-300 bg-white px-2 py-1 text-xs font-sans text-ink-900 focus:outline-none focus:border-mint-500`},null,8,ut),[[te,L.value[1]]])]),p(`label`,dt,[i[67]||=p(`span`,null,`第 21 天 · 大皇冠`,-1),s(p(`input`,{"onUpdate:modelValue":i[27]||=e=>L.value[2]=e,type:`text`,maxlength:`24`,placeholder:J.value[2],class:`rounded-lg border border-cream-300 bg-white px-2 py-1 text-xs font-sans text-ink-900 focus:outline-none focus:border-mint-500`},null,8,ft),[[te,L.value[2]]])])])]),i[68]||=p(`p`,{class:`text-[11.5px] text-ink-600 leading-relaxed`},` 单页 A4 蛇形 21 格涂星地图（每格自带大镂空星星供宝贝涂色或贴贴纸，第 7/14/21 格自动标出阶段小奖章），贴在冰箱或卧室墙上，漏掉一天不打叉接着走，温柔养成 21 天好习惯！ `,-1)])):_(``,!0),E.value===`treasure-hunt`?(h(),v(`div`,pt,[p(`div`,mt,[p(`button`,{type:`button`,"data-hunt-band":`junior`,class:t([`kid-btn !min-h-9 !px-1 sm:!px-2.5 !text-[11px] sm:!text-xs whitespace-nowrap`,D.value===`junior`?`kid-btn--mint`:`kid-btn--ghost`]),onClick:i[28]||=e=>{D.value=`junior`,y(C)(`tap`)}},[...i[69]||=[p(`span`,{class:`sm:hidden`},`小班·3~4岁`,-1),p(`span`,{class:`hidden sm:inline`},`小班寻宝（3~4岁）`,-1)]],2),p(`button`,{type:`button`,"data-hunt-band":`middle`,class:t([`kid-btn !min-h-9 !px-1 sm:!px-2.5 !text-[11px] sm:!text-xs whitespace-nowrap`,D.value===`middle`?`kid-btn--sky`:`kid-btn--ghost`]),onClick:i[29]||=e=>{D.value=`middle`,y(C)(`tap`)}},[...i[70]||=[p(`span`,{class:`sm:hidden`},`中班·4~5岁`,-1),p(`span`,{class:`hidden sm:inline`},`中班寻宝（4~5岁）`,-1)]],2),p(`button`,{type:`button`,"data-hunt-band":`senior`,class:t([`kid-btn !min-h-9 !px-1 sm:!px-2.5 !text-[11px] sm:!text-xs whitespace-nowrap`,D.value===`senior`?`kid-btn--island`:`kid-btn--ghost`]),onClick:i[30]||=e=>{D.value=`senior`,y(C)(`tap`)}},[...i[71]||=[p(`span`,{class:`sm:hidden`},`大班·5~7岁`,-1),p(`span`,{class:`hidden sm:inline`},`大班寻宝（5~7岁）`,-1)]],2)]),p(`div`,ht,[(h(!0),v(g,null,e(Y.value,e=>(h(),v(`div`,{key:e.step,class:`rounded-xl bg-cream-50/95 border border-butter-300/80 px-2.5 py-2 flex flex-col gap-0.5`},[p(`div`,gt,[p(`span`,_t,o(e.step)+` · `+o(e.title),1),i[72]||=p(`span`,{class:`text-[10.5px] font-display text-butter-500 whitespace-nowrap`},`☆ 涂星打卡`,-1)]),p(`p`,vt,o(e.task),1)]))),128))]),p(`div`,yt,[p(`div`,bt,[p(`span`,xt,[n(b,{name:`bulb`,size:13,class:`text-butter-500 shrink-0`}),i[73]||=p(`span`,null,`附 2 个无道具加餐玩法`,-1)]),p(`button`,{type:`button`,"data-weekend-hunt-shuffle":``,class:`px-2.5 py-0.5 rounded-full bg-butter-200/85 hover:bg-butter-200 border border-butter-400/80 font-display text-[11px] text-ink-900 inline-flex items-center gap-1 active:scale-95 transition-transform whitespace-nowrap`,onClick:X},[n(b,{name:`refresh`,size:11}),i[74]||=p(`span`,null,`换 2 个加餐`,-1)])]),p(`div`,St,[(h(!0),v(g,null,e(Ne.value,e=>(h(),v(`div`,{key:e.id,class:`rounded-lg bg-butter-200/35 border border-butter-300/70 px-2 py-1 text-[11px] text-ink-700 flex items-center gap-1.5 min-w-0`},[p(`span`,Ct,o(e.scene),1),p(`span`,wt,o(e.title),1)]))),128))])]),p(`div`,Tt,[p(`span`,Et,` 附出门招牌找熟字：`+o(je.value.map(e=>e.char).join(` · `)),1),i[75]||=p(`span`,{class:`text-[11px] text-ink-500`},` 单页 A4 黑白/彩打皆清晰 · 附爸妈盖章区 `,-1)])])):_(``,!0),E.value===`math-nofinger`||E.value===`hanzi-cards`||E.value===`math-board`||E.value===`sudoku`?(h(),v(`div`,Dt,[p(`div`,Ot,[p(`button`,{type:`button`,"data-math-sheet-band":`junior`,class:t([`kid-btn !min-h-9 !px-1 sm:!px-2.5 !text-[11px] sm:!text-xs whitespace-nowrap`,D.value===`junior`?`kid-btn--mint`:`kid-btn--ghost`]),onClick:i[31]||=e=>{D.value=`junior`,y(C)(`tap`)}},[p(`span`,kt,o(E.value===`math-nofinger`?`小班·5格阵`:E.value===`sudoku`?`小班·4×4图`:`小班定制`),1),p(`span`,At,o(E.value===`math-nofinger`?`小班 · 5格阵`:E.value===`sudoku`?`小班 · 4×4 萌趣图`:`小班（3~4岁）`),1)],2),p(`button`,{type:`button`,"data-math-sheet-band":`middle`,class:t([`kid-btn !min-h-9 !px-1 sm:!px-2.5 !text-[11px] sm:!text-xs whitespace-nowrap`,D.value===`middle`?`kid-btn--sky`:`kid-btn--ghost`]),onClick:i[32]||=e=>{D.value=`middle`,y(C)(`tap`)}},[p(`span`,jt,o(E.value===`math-nofinger`?`中班·分合`:E.value===`sudoku`?`中班·4×4数`:`中班定制`),1),p(`span`,Mt,o(E.value===`math-nofinger`?`中班 · 分合十格`:E.value===`sudoku`?`中班 · 4×4 图+数`:`中班（4~5岁）`),1)],2),p(`button`,{type:`button`,"data-math-sheet-band":`senior`,class:t([`kid-btn !min-h-9 !px-1 sm:!px-2.5 !text-[11px] sm:!text-xs whitespace-nowrap`,D.value===`senior`?`kid-btn--island`:`kid-btn--ghost`]),onClick:i[33]||=e=>{D.value=`senior`,y(C)(`tap`)}},[p(`span`,Nt,o(E.value===`math-nofinger`?`大班·凑十桥`:E.value===`sudoku`?`大班·6×6`:`大班定制`),1),p(`span`,Pt,o(E.value===`math-nofinger`?`大班 · 凑十法桥`:E.value===`sudoku`?`大班 · 4×4+6×6`:`大班（5~7岁）`),1)],2)]),p(`p`,Ft,[E.value===`sudoku`?(h(),v(g,{key:0},[u(` 一页 4 关随机生成（`+o(D.value===`junior`?`4×4 苹果/星星/小鱼/树叶萌趣数独`:D.value===`middle`?`4×4 图案+数字进阶闯关`:`2 关 4×4 提速 + 2 关 6×6 大班六宫格挑战`)+`），附页底倒印参考答案与小鹿点赞印章，黑白/彩打皆清晰！ `,1)],64)):E.value===`hanzi-cards`?(h(),v(g,{key:1},[i[78]||=u(` 智能精选当前班型最值得巩固的 6 个汉字`,-1),G.value.length>0?(h(),v(g,{key:0},[i[76]||=u(`（已自动置顶错题本 `,-1),p(`b`,It,o(Math.min(6,G.value.length)),1),i[77]||=u(` 个生字）`,-1)],64)):_(``,!0),i[79]||=u(`，生成 12 张虚线剪裁卡（6 张楷体汉字大卡 + 6 张拼音词语卡），剪下来即可在餐桌上玩翻翻配对与听词抢拍，零屏幕玩 15 分钟！ `,-1)],64)):E.value===`math-board`?(h(),v(g,{key:2},[u(` 单页 A4 24 格蛇形树屋冒险棋盘，按小/中/大班自动定制分合与凑十任务格！找两颗纽扣当棋子、猜拳决定步数，全家不看屏幕也能开心玩转 20 分钟数感桌游。 `)],64)):(h(),v(g,{key:3},[u(o(D.value===`junior`?`含 6 题 5 格阵一眼识数 + 6 题双色 5 格阵涂色合数，不掰手指建立 5 以内一眼数量表象。`:D.value===`middle`?`含 6 题 6~10 樱桃树分与合 + 6 题 10 格阵「大数装脑里」接着数加减，告别从 1 掰手指。`:`含 6 题 20 以内标准凑十法分解桥（第 1 题附浅色描红示范）+ 8 题凑十好朋友与 20 以内脱指秒算。`)+` 每次打印自动随机换新题，黑白/彩打均清晰！ `,1)],64))])])):_(``,!0),E.value===`mini-book`?(h(),v(`div`,Lt,[p(`label`,Rt,[n(b,{name:`book`,size:14,class:`text-mint-700 shrink-0`}),p(`span`,null,`挑一册印成 A4 折页口袋书（共 `+o(y(O).length)+` 册）：`,1)]),p(`div`,zt,[(h(!0),v(g,null,e([{id:`all`,short:`全部·${A.all}`,full:`全部 ${A.all} 册`},{id:`decodable`,short:`自己读·${A.decodable}`,full:`自己读 · ${A.decodable}`},{id:`bedtime`,short:`晚安·${A.bedtime}`,full:`晚安绘本 · ${A.bedtime}`},{id:`english`,short:`英语·${A.english}`,full:`英语 CVC · ${A.english}`}],e=>(h(),v(`button`,{key:e.id,type:`button`,role:`tab`,"data-mini-book-cat":e.id,"aria-selected":k.value===e.id,class:t([`min-h-8 px-1 sm:px-2.5 py-1 rounded-full border-2 font-display text-[10.5px] sm:text-xs whitespace-nowrap transition-all active:scale-95 text-center inline-flex items-center justify-center`,k.value===e.id?e.id===`english`?`bg-sky-200 border-sky-500 text-sky-700 shadow-2xs`:e.id===`bedtime`?`bg-plum-200 border-plum-500 text-plum-600 shadow-2xs`:e.id===`decodable`?`bg-mint-200 border-mint-500 text-mint-700 shadow-2xs`:`bg-butter-200 border-butter-500 text-ink-900 shadow-2xs`:`bg-cream-50/90 border-cream-300 text-ink-600 hover:border-butter-400`]),onClick:t=>{k.value=e.id,y(C)(`tap`)}},[p(`span`,Vt,o(e.short),1),p(`span`,Ht,o(e.full),1)],10,Bt))),128))]),s(p(`select`,{"onUpdate:modelValue":i[34]||=e=>j.value=e,"data-mini-book-select":``,"aria-label":`选择要制作折页迷你书的绘本`,class:`w-full rounded-xl border-2 border-butter-400 bg-cream-50 px-3 py-2 text-xs sm:text-sm font-display text-ink-900 focus:outline-none focus:border-mint-500`},[(h(!0),v(g,null,e(pe.value,e=>(h(),v(`option`,{key:e.key,value:e.key},` 【`+o(e.badge)+`】`+o(e.source===`english`?e.title:`《${e.title}》`),9,Ut))),128))],512),[[ee,j.value]]),i[80]||=p(`p`,{class:`text-[11.5px] sm:text-xs text-ink-600 leading-relaxed`},` 采用经典单张 A4 横向 8 格折页排版（自动带原版手绘水彩插画、中缝裁剪提示线与封底 3 步折纸图解；支持中文桥梁书、晚安绘本与英语 CVC 自然拼读全系列），打印一折一剪即可变成装进小书包的纸质绘本！ `,-1)])):_(``,!0),E.value===`hanzi-unwritten`?(h(),v(`div`,Wt,[p(`div`,Gt,[p(`span`,Kt,[n(b,{name:`pen`,size:14,class:`text-coral-600 shrink-0`}),i[81]||=p(`span`,null,`本次田字格描红预览（12 字）`,-1)]),Ee.value>0?(h(),v(`span`,qt,` 已置顶错题本 `+o(Ee.value)+` 字 `,1)):(h(),v(`span`,Jt,` 自动挑选尚未描红过的汉字 `))]),p(`div`,Yt,[(h(!0),v(g,null,e(K.value,e=>(h(),v(`div`,{key:e.char,class:t([`relative rounded-xl border py-1 px-0.5 flex flex-col items-center justify-center text-center`,Te.value.has(e.char)?`bg-coral-200/60 border-coral-400 text-ink-900`:`bg-cream-50/95 border-cream-300 text-ink-900`])},[p(`span`,Xt,o(e.pinyin),1),p(`span`,Zt,o(e.char),1),Te.value.has(e.char)?(h(),v(`span`,Qt,`错`)):_(``,!0)],2))),128))])])):_(``,!0),E.value===`name`?(h(),v(`div`,$t,[s(p(`input`,{"onUpdate:modelValue":i[35]||=e=>B.value=e,type:`text`,maxlength:`12`,placeholder:`输入要打印的宝贝大名（如：林呦呦）`,"aria-label":`A4 姓名帖打印姓名`,class:`flex-1 rounded-xl border-2 border-butter-400 bg-cream-50 px-3 py-1.5 text-sm font-display text-ink-900 focus:outline-none focus:border-island-400`},null,512),[[te,B.value]]),i[82]||=p(`span`,{class:`text-xs text-ink-500 shrink-0`},`上方单字田字格 + 下方 4 行姓名连写`,-1)])):E.value===`hanzi-group`?(h(),v(`div`,en,[(h(!0),v(g,null,e(y(ae),(e,n)=>(h(),v(`button`,{key:e,type:`button`,class:t([`kid-btn !min-h-8 !px-3 !py-0.5 !text-xs shrink-0`,M.value===e?`kid-btn--mint`:`kid-btn--ghost`]),onClick:t=>{M.value=e,y(C)(`tap`)}},o(n+1)+`.`+o(e),11,tn))),128))])):E.value===`pinyin`?(h(),v(`div`,nn,[p(`button`,{type:`button`,class:t([`kid-btn !min-h-9 !px-2.5 sm:!px-3.5 !py-1 !text-xs whitespace-nowrap`,N.value===`first`?`kid-btn--sky`:`kid-btn--ghost`]),onClick:i[36]||=e=>{N.value=`first`,y(C)(`tap`)}},` 上半本（前 13 个） `,2),p(`button`,{type:`button`,class:t([`kid-btn !min-h-9 !px-2.5 sm:!px-3.5 !py-1 !text-xs whitespace-nowrap`,N.value===`second`?`kid-btn--sky`:`kid-btn--ghost`]),onClick:i[37]||=e=>{N.value=`second`,y(C)(`tap`)}},` 下半本（后 13 个） `,2)])):E.value===`english`?(h(),v(`div`,rn,[p(`button`,{type:`button`,class:t([`kid-btn !min-h-9 !px-2.5 sm:!px-3.5 !py-1 !text-xs whitespace-nowrap`,P.value===`first`?`kid-btn--plum`:`kid-btn--ghost`]),onClick:i[38]||=e=>{P.value=`first`,y(C)(`tap`)}},` 上半本（Aa – Mm） `,2),p(`button`,{type:`button`,class:t([`kid-btn !min-h-9 !px-2.5 sm:!px-3.5 !py-1 !text-xs whitespace-nowrap`,P.value===`second`?`kid-btn--plum`:`kid-btn--ghost`]),onClick:i[39]||=e=>{P.value=`second`,y(C)(`tap`)}},` 下半本（Nn – Zz） `,2)])):_(``,!0),p(`button`,{type:`button`,"data-print-worksheet-btn-mobile":``,class:`sm:hidden kid-btn kid-btn--mint !min-h-11 !px-5 !text-sm w-full`,onClick:$},[n(b,{name:`book`,size:16}),p(`span`,null,o(Pe.value),1)]),z.value?(h(),v(`p`,an,o(z.value),1)):_(``,!0),n(re,{open:!!U.value,title:U.value?`${U.value.label}预览`:`A4 印刷品预览`,tone:`mint`,onClose:i[40]||=e=>U.value=null},{default:a(()=>[U.value?(h(),v(`div`,on,[p(`div`,sn,[p(`p`,cn,o(U.value.isLandscape?`单张 A4 横向 8 格折页排版（打印选 A4 横向 · 无缩放）。`:U.value.rerollable?`已按 A4 标准排版（第 ${U.value.rollCount} 套），可随时「换一套新题」再打印。`:`已按 A4 竖版清晰排版（黑白 / 彩打皆清晰），确认后即可打印或另存 PDF。`),1),p(`button`,{type:`button`,"data-worksheet-preview-open":``,class:`px-2.5 py-0.5 rounded-full bg-cream-100 hover:bg-butter-200/70 border border-cream-300 font-display text-[11px] text-ink-700 whitespace-nowrap shrink-0 active:scale-95`,onClick:un},` 新窗口打开 ↗ `)]),p(`div`,{ref_key:`previewViewportRef`,ref:be,class:`rounded-2xl border-2 border-cream-300 bg-[#efe7d8] max-h-[46vh] sm:max-h-[54vh] overflow-y-auto overflow-x-hidden p-2 flex justify-center items-start`},[p(`div`,{class:`relative shrink-0 rounded-lg overflow-hidden bg-white shadow-md border border-cream-300/90`,style:f({width:`${W.value.scaledW}px`,height:`${W.value.scaledH}px`})},[p(`iframe`,{ref_key:`previewIframeRef`,ref:ve,"data-worksheet-preview-frame":``,srcdoc:U.value.previewHtml,title:`${U.value.label}实时预览`,class:`border-0 block bg-white absolute left-0 top-0`,style:f({width:`${W.value.paperW}px`,height:`${W.value.paperH}px`,transform:`scale(${W.value.scale})`,transformOrigin:`top left`})},null,12,ln)],4)],512),p(`div`,{class:t([`grid gap-2 shrink-0`,U.value.rerollable?`grid-cols-2`:`grid-cols-1`])},[p(`button`,{type:`button`,"data-worksheet-preview-print":``,class:`kid-btn kid-btn--mint !min-h-10 !px-3 !text-xs sm:!text-sm whitespace-nowrap`,onClick:dn},[n(b,{name:`book`,size:15}),i[83]||=p(`span`,null,`立即打印 / 存 PDF`,-1)]),U.value.rerollable?(h(),v(`button`,{key:0,type:`button`,"data-worksheet-preview-reroll":``,class:`kid-btn kid-btn--butter !min-h-10 !px-3 !text-xs sm:!text-sm whitespace-nowrap`,onClick:Be},[n(b,{name:`refresh`,size:15}),i[84]||=p(`span`,null,`换一套新题`,-1)])):_(``,!0)],2)])):_(``,!0)]),_:1},8,[`open`,`title`])],512))}});export{un as default};