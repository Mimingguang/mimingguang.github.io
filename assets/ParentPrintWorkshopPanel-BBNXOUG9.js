const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./data-curriculum-CeyCz9r3.js","./rolldown-runtime-DK3Fl9T5.js"])))=>i.map(i=>d[i]);
import{A as e,B as t,C as n,D as r,E as i,F as a,H as o,I as s,P as c,R as l,S as u,T as d,V as f,g as p,h as m,k as h,l as g,p as _,u as ee,v,y,z as b}from"./vendor-vue-Cbj9la1F.js";import{b as x,k as te,m as ne,p as re}from"./index-DCRxN8uF.js";import{t as S}from"./brand-c6a0G0sN.js";import{t as ie}from"./digits-CTDzFiE3.js";import{T as ae,x as C,y as oe}from"./data-curriculum-CeyCz9r3.js";import{t as se}from"./offlineParentGames-DqmVQT2w.js";import{t as ce}from"./pinyinTrace-CrXQj-qA.js";import{i as le}from"./skillGraph-BVkPZL02.js";import{x as w}from"./audio-Cf8J5Q7O.js";import{a as ue,i as de,o as fe}from"./offlinePrintFile-DU2cVbZe.js";import{t as T}from"./random-781Vx6lG.js";import{o as E,s as pe}from"./types-BQubNBY0.js";import{o as me}from"./parentInsight-C0rEBE-R.js";import{i as D,r as O,t as he}from"./bedtimeBooks-YUEJyxd0.js";import{i as ge,r as k,t as _e}from"./decodableBooks-DmcperZa.js";import{i as A,r as j,t as ve}from"./englishReaders-Dk31gCyC.js";function M(e){return e.replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`).replace(/"/g,`&quot;`).replace(/'/g,`&#39;`)}function ye(e){return e.replace(/\s+/g,` `).trim()||`宝贝`}function be(e){return e===`junior`?`小班（3~4岁）`:e===`middle`?`中班（4~5岁）`:`大班（5~7岁）`}function xe(e,t,n){return`<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8" />
<title>${M(e)}</title>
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
</html>`}function Se(e){let t=ye(e.childName),n=e.items.slice(0,6),r=[];n.forEach((e,t)=>{r.push(`
      <div class="cut-card">
        <span class="cut-tag">✂ 汉字卡 #${t+1}</span>
        <div class="big-hz">${M(e.char)}</div>
        <div class="cut-hint">剪下来反扣桌面 · 翻牌找朋友</div>
      </div>
    `),r.push(`
      <div class="cut-card cut-card--pair">
        <span class="cut-tag">✂ 词语配对 #${t+1}</span>
        <div style="text-align:center">
          <div class="pair-py">${M(e.pinyin)}</div>
          <div class="pair-word">${M(e.word)}</div>
        </div>
        <div class="cut-hint">找出配对的汉字大卡！</div>
      </div>
    `)});let i=`
  <div class="page">
    <div class="hdr">
      <div>
        <h1>${M(S)} · 亲子识字剪贴配对卡（12 张）</h1>
        <p class="sub">线上 10 分钟 + 线下 20 分钟 · ${M(be(e.band))}定制</p>
      </div>
      <div class="meta">
        <div>宝贝：<b>${M(t)}</b></div>
        <div>日期：____ 月 ____ 日</div>
      </div>
    </div>
    <div class="tip-bar">
      <b>亲子玩法（零屏幕玩 15 分钟）：</b>
      沿虚线剪下 12 张小卡，反扣在餐桌上轮流翻两张！翻出「汉字卡」与对应的「词语配对卡」并大声读出来，就能收走这对卡牌；也可以爸妈念词、宝贝抢拍汉字卡！
    </div>
    <div class="cut-grid">${r.join(``)}</div>
    <div class="ftr">
      <span>${M(S)}（mgis.top）· 亲子离线剪贴桌游卡</span>
      <span>本页字池：${M(n.map(e=>e.char).join(` · `))}</span>
    </div>
  </div>`;return xe(`${S}-识字剪贴配对卡-${t}`,i,e.autoPrint)}var Ce=[{main:`数 3 个果子`,sub:`拍手数三下`},{main:`3 + 2 = ?`,sub:`脱指想一想`},{main:`比大小：4 和 2`,sub:`谁更多？`},{main:`4 + 1 = ?`,sub:`大数装脑里`},{main:`5 可以分成 1 和 ?`,sub:`用生活物品说一说`},{main:`5 − 2 = ?`,sub:`倒着数一数`},{main:`找出 2 个圆形`,sub:`看看客厅里！`},{main:`2 + 3 = ?`,sub:`凑成一双手`},{main:`2 + 2 = ?`,sub:`大声报出答案`},{main:`4 − 1 = ?`,sub:`说说怎么算的`},{main:`5 可以分成 2 和 ?`,sub:`小脑瓜转得快`},{main:`3 + 1 = ?`,sub:`一眼说得数`},{main:`1 + 4 = ?`,sub:`冲刺倒计时！`},{main:`4 可以分成 2 和 ?`,sub:`快到宝箱啦`},{main:`比大小：5 和 3`,sub:`谁更少？`},{main:`找出 3 个方形`,sub:`客厅寻宝找找看`},{main:`3 可以分成 1 和 ?`,sub:`伸手拍一拍`},{main:`5 − 3 = ?`,sub:`想想还剩几个`},{main:`1 + 2 = ?`,sub:`清脆报答案`},{main:`4 可以分成 3 和 ?`,sub:`好朋友对对碰`}],we=[{main:`5 可以分成 2 和 ?`,sub:`答对再进 1 格`},{main:`3 + 2 = ?`,sub:`脱指想一想`},{main:`6 可以分成 3 和 ?`,sub:`好朋友对对碰`},{main:`4 + 3 = ?`,sub:`大数装脑里`},{main:`7 可以分成 4 和 ?`,sub:`用生活物品说一说`},{main:`8 − 3 = ?`,sub:`倒着数一数`},{main:`8 可以分成 5 和 ?`,sub:`不掰手指秒答`},{main:`6 + 4 = ?`,sub:`凑成满十啦`},{main:`9 可以分成 4 和 ?`,sub:`大声报出答案`},{main:`9 − 4 = ?`,sub:`说说怎么算的`},{main:`10 可以分成 8 和 ?`,sub:`小脑瓜转得快`},{main:`5 + 5 = ?`,sub:`双五凑成十`},{main:`7 可以分成 2 和 ?`,sub:`冲刺倒计时！`},{main:`10 − 6 = ?`,sub:`想 6 的好朋友`},{main:`9 可以分成 6 和 ?`,sub:`快到宝箱啦`},{main:`7 + 3 = ?`,sub:`三七三七真亲密`},{main:`8 可以分成 2 和 ?`,sub:`脱指快答`},{main:`10 − 3 = ?`,sub:`想 3 的好朋友`},{main:`6 + 3 = ?`,sub:`大数装脑里`},{main:`9 − 5 = ?`,sub:`好朋友分一分`}],N=[{main:`5 可以分成 2 和 ?`,sub:`答对再进 1 格`},{main:`9 + 4 = ?`,sub:`凑十法：9+1+3`},{main:`6 可以分成 3 和 ?`,sub:`好朋友对对碰`},{main:`8 + 5 = ?`,sub:`8 找 2 凑成 10`},{main:`7 可以分成 4 和 ?`,sub:`用生活物品说一说`},{main:`7 + 6 = ?`,sub:`7 找 3 凑成 10`},{main:`8 可以分成 5 和 ?`,sub:`不掰手指秒答`},{main:`13 − 5 = ?`,sub:`破十法：10−5+3`},{main:`9 可以分成 4 和 ?`,sub:`大声报出答案`},{main:`9 + 7 = ?`,sub:`9 找 1 凑成 10`},{main:`10 可以分成 8 和 ?`,sub:`小脑瓜转得快`},{main:`15 − 8 = ?`,sub:`破十法秒算`},{main:`7 可以分成 2 和 ?`,sub:`冲刺倒计时！`},{main:`8 + 7 = ?`,sub:`8 找 2 凑成 10`},{main:`9 可以分成 6 和 ?`,sub:`快到宝箱啦`},{main:`14 − 6 = ?`,sub:`破十法：10−6+4`},{main:`9 + 6 = ?`,sub:`9 找 1 凑成 10`},{main:`12 − 7 = ?`,sub:`破十法想一想`},{main:`6 + 5 = ?`,sub:`6 找 4 凑成 10`},{main:`16 − 9 = ?`,sub:`想 9 加几等于 16`}];function Te(e,t){let n=e.slice(),r=(Math.max(1,Math.floor(t))*2654435761^2654435769)>>>0;for(let e=n.length-1;e>0;--e){r=r*1664525+1013904223>>>0;let t=r%(e+1),i=n[e];n[e]=n[t],n[t]=i}return n}function Ee(e){let t=ye(e.childName),n=Number.isFinite(e.rollSeed)?Math.max(1,Math.floor(e.rollSeed)):1,r=e.band===`junior`?Ce:e.band===`middle`?we:N,i=n===1?r.slice(0,15):Te(r,n).slice(0,15),a=e=>i[e]??r[e%r.length],o=[{num:`起点`,main:`树屋出发 🏡`,sub:`石头剪刀布走 1~2 步`,cls:`tile--start`},{num:`2`,...a(0)},{num:`3`,...a(1)},{num:`4`,main:`幸运松果 ★`,sub:`抱抱爸爸妈妈进 1 格`,cls:`tile--bonus`},{num:`5`,...a(2)},{num:`6`,...a(3)},{num:`7`,main:`小鹿加油站`,sub:`学小鹿跳 2 下！`,cls:`tile--bonus`},{num:`8`,...a(4)},{num:`9`,...a(5)},{num:`10`,main:`10 的好朋友`,sub:`说出 10 = ${n*3%8+1} + ?`,cls:`tile--bonus`},{num:`11`,...a(6)},{num:`12`,...a(7)},{num:`13`,main:`林间小风`,sub:`笑一笑休息 1 回合`,cls:`tile--bonus`},{num:`14`,...a(8)},{num:`15`,...a(9)},{num:`16`,main:`树屋彩虹桥`,sub:`答对 10 = ${(n*5+2)%8+1} + ? 飞进 2 格`,cls:`tile--bonus`},{num:`17`,...a(10)},{num:`18`,...a(11)},{num:`19`,main:`夸夸时间 ✦`,sub:`夸对方一句前进 1 格`,cls:`tile--bonus`},{num:`20`,...a(12)},{num:`21`,...a(13)},{num:`22`,...a(14)},{num:`23`,main:`终极口诀关`,sub:`齐念一遍凑十歌！`,cls:`tile--bonus`},{num:`终点`,main:`黄金树屋宝箱 🏆`,sub:`恭喜通关！奖励亲子拥抱`,cls:`tile--goal`}].map(e=>`
      <div class="tile ${e.cls??``}">
        <div class="tile-top"><span>#${M(e.num)}</span><span>${e.num===`终点`?`★`:`→`}</span></div>
        <div class="tile-main">${M(e.main)}</div>
        <div class="tile-sub">${M(e.sub)}</div>
      </div>`).join(``),s=`
  <div class="page">
    <div class="hdr">
      <div>
        <h1>${M(S)} · 树屋分合与凑十亲子桌游棋盘</h1>
        <p class="sub">两枚纽扣 + 猜拳 / 骰子 · ${M(be(e.band))}无屏幕桌游 · 棋盘 #${n}</p>
      </div>
      <div class="meta">
        <div>小玩家：<b>${M(t)}</b></div>
        <div>搭档：爸爸 / 妈妈</div>
      </div>
    </div>
    <div class="tip-bar">
      <b>桌游规则（零道具开玩 20 分钟）：</b>
      找两颗硬币、瓶盖或积木当棋子放在「起点」；轮流猜拳（赢走 2 格、平走 1 格）或掷骰子前进，踩到数字格答出分合/算式即可稳稳站住，先抵达 24 号「黄金树屋宝箱」者获胜！
    </div>
    <div class="board-wrap">
      <div class="board-grid">${o}</div>
    </div>
    <div class="ftr">
      <span>${M(S)}（mgis.top）· 树屋亲子数感桌游</span>
      <span>凑十歌：一九 · 二八 · 三七 · 四六 · 五五凑成一双手</span>
    </div>
  </div>`;return xe(`${S}-树屋亲子数感桌游棋盘-${t}`,s,e.autoPrint)}function P(e){return e.replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`).replace(/"/g,`&quot;`).replace(/'/g,`&#39;`)}function F(e,t=0){let n=[];for(let r=0;r<5;r++){let i=2+r*24;n.push(`<rect x="${i}" y="2" width="24" height="24" fill="#fffdf8" stroke="#8a6c4e" stroke-width="1.4" />`);let a=i+12;r<e?n.push(`<circle cx="${a}" cy="14" r="7.2" fill="#e07a5f" stroke="#7c3e2a" stroke-width="1.2" />`):r<e+t&&n.push(`<circle cx="${a}" cy="14" r="7.2" fill="#e8f6f2" stroke="#2a8a7e" stroke-width="1.8" stroke-dasharray="2.5 1.5" />`)}return`<svg width="124" height="28" viewBox="0 0 124 28" xmlns="http://www.w3.org/2000/svg">${n.join(``)}</svg>`}function De(e,t,n){let r=[],i=n===`+`?e+t:e;for(let a=0;a<10;a++){let o=a%5,s=Math.floor(a/5),c=2+o*20,l=2+s*20;r.push(`<rect x="${c}" y="${l}" width="20" height="20" fill="#fffdf8" stroke="#8a6c4e" stroke-width="1.3" />`);let u=c+10,d=l+10;if(n===`+`)a<e?r.push(`<circle cx="${u}" cy="${d}" r="6" fill="#e07a5f" stroke="#7c3e2a" stroke-width="1.1" />`):a<i&&r.push(`<circle cx="${u}" cy="${d}" r="6" fill="#e8f6f2" stroke="#2a8a7e" stroke-width="1.6" stroke-dasharray="2.2 1.4" />`);else if(a<e){let n=a>=e-t;r.push(`<circle cx="${u}" cy="${d}" r="6" fill="${n?`#f4efe6`:`#e07a5f`}" stroke="${n?`#9a8a78`:`#7c3e2a`}" stroke-width="1.1" />`),n&&r.push(`<line x1="${u-6.5}" y1="${d+6.5}" x2="${u+6.5}" y2="${d-6.5}" stroke="#c2523e" stroke-width="1.8" stroke-linecap="round" />`)}}return r.push(`<line x1="2" y1="22" x2="102" y2="22" stroke="#5b3e22" stroke-width="1.8" />`),`<svg width="104" height="44" viewBox="0 0 104 44" xmlns="http://www.w3.org/2000/svg">${r.join(``)}</svg>`}function I(e,t,n){let r=n===`left`?``:String(t),i=n===`right`?``:String(t);return`<svg width="118" height="84" viewBox="0 0 118 84" xmlns="http://www.w3.org/2000/svg">
    <line x1="59" y1="34" x2="29" y2="54" stroke="#8a6c4e" stroke-width="2" stroke-linecap="round" />
    <line x1="59" y1="34" x2="89" y2="54" stroke="#8a6c4e" stroke-width="2" stroke-linecap="round" />
    <circle cx="59" cy="20" r="17" fill="#fef4dc" stroke="#c8922d" stroke-width="2" />
    <text x="59" y="26" text-anchor="middle" font-size="16" font-weight="700" fill="#4b341c">${e}</text>
    <circle cx="29" cy="64" r="16" fill="${n===`left`?`#fff`:`#edf7f2`}" stroke="${n===`left`?`#cc7256`:`#4a9878`}" stroke-width="2" ${n===`left`?`stroke-dasharray="4 2.5"`:``} />
    ${r?`<text x="29" y="70" text-anchor="middle" font-size="15" font-weight="700" fill="#2b5e4a">${r}</text>`:``}
    <circle cx="89" cy="64" r="16" fill="${n===`right`?`#fff`:`#edf7f2`}" stroke="${n===`right`?`#cc7256`:`#4a9878`}" stroke-width="2" ${n===`right`?`stroke-dasharray="4 2.5"`:``} />
    ${i?`<text x="89" y="70" text-anchor="middle" font-size="15" font-weight="700" fill="#2b5e4a">${i}</text>`:``}
  </svg>`}function Oe(e,t,n=!1){let r=10-e,i=t-r,a=e+t;return`<svg width="212" height="104" viewBox="0 0 212 104" xmlns="http://www.w3.org/2000/svg">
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
  </svg>`}function ke(){let e=T([2,3,4,5,3,4,2,5]).slice(0,6),t=T([[1,1],[1,2],[2,1],[2,2],[1,3],[3,1],[2,3],[3,2],[1,4],[4,1]]).slice(0,6);return{titleSuffix:`小班（3~4 岁）· 5 格阵一眼识数与涂色合数`,guide:`家长伴读提示：先别让宝贝一根根掰手指！请宝贝眨眨眼睛“一眼看出来”5 格阵里有几颗圆点，再把答案写进虚线框里。`,contentHtml:`
      <div class="sec-title">第一关 · 5 格阵一眼识数（看一眼说出有几颗圆点，填进方框）</div>
      <div class="grid-2">${e.map((e,t)=>`
      <div class="card">
        <span class="idx">${t+1}</span>
        ${F(e)}
        <span class="arrow">→</span>
        <div class="blank-box"></div>
      </div>`).join(``)}</div>
      <div class="sec-title">第二关 · 双色 5 格阵合起来（实心点 + 虚线圆，合起来一共几颗？）</div>
      <div class="grid-2">${t.map(([e,t],n)=>`
      <div class="card card-col">
        <div class="card-top">
          <span class="idx">${n+1}</span>
          ${F(e,t)}
        </div>
        <div class="eq">${e} + ${t} = <span class="eq-box"></span></div>
      </div>`).join(``)}</div>`,footerTip:`餐桌脱指小游戏：水果盘里放 2~5 颗蓝莓或小番茄，让宝贝先一眼猜有几颗，再一起笑着点数验证！`}}function Ae(){let e=T([[10,3],[10,4],[10,6],[10,2],[10,5],[9,4],[9,6],[8,3],[8,5],[7,4],[7,2],[6,4]]).slice(0,6),t=T([[5,2,`+`],[5,4,`+`],[6,3,`+`],[7,2,`+`],[4,3,`+`],[6,4,`+`],[8,3,`-`],[9,4,`-`],[7,2,`-`],[10,3,`-`]]).slice(0,6);return{titleSuffix:`中班（4~5 岁）· 分与合樱桃树 & 10 格阵脱指算`,guide:`家长伴读提示：练熟 6~10 的分与合是彻底告别掰手指的钥匙；做 10 格阵时引导宝贝把“大数装进脑里”，看着格子一眼得出答案！`,contentHtml:`
      <div class="sec-title">第一关 · 樱桃树分与合（想一想，填出空圆圈里的好朋友数字）</div>
      <div class="grid-3">${e.map(([e,t],n)=>{let r=n%2==0?`right`:`left`;return`
      <div class="bond-card">
        <span class="idx-corner">${n+1}</span>
        ${I(e,t,r)}
        <div class="bond-hint">${e} 可以分成 ${r===`left`?`□`:t} 和 ${r===`right`?`□`:t}</div>
      </div>`}).join(``)}</div>
      <div class="sec-title">第二关 · 10 格阵接着数（上排满 5 格做锚点，画斜线表示拿走哦）</div>
      <div class="grid-2">${t.map(([e,t,n],r)=>`
      <div class="card card-col">
        <div class="card-top">
          <span class="idx">${r+1}</span>
          ${De(e,t,n)}
        </div>
        <div class="eq">${e} ${n===`+`?`+`:`−`} ${t} = <span class="eq-box"></span></div>
      </div>`).join(``)}</div>`,footerTip:`凑十好朋友儿歌：一九一九好朋友 · 二八二八手拉手 · 三七三七真亲密 · 四六四六一起走 · 五五凑成一双手！`}}function je(){let e=T([[9,4],[9,6],[9,7],[9,5],[8,5],[8,6],[8,7],[8,4],[7,5],[7,6],[7,4],[6,5]]).slice(0,6),t=T([`7 + <span class="eq-box-sm"></span> = 10`,`4 + <span class="eq-box-sm"></span> = 10`,`10 − 3 = <span class="eq-box-sm"></span>`,`10 − 8 = <span class="eq-box-sm"></span>`,`12 + 5 = <span class="eq-box-sm"></span>`,`16 − 4 = <span class="eq-box-sm"></span>`,`14 − 8 = <span class="eq-box-sm"></span>`,`15 − 7 = <span class="eq-box-sm"></span>`,`13 − 6 = <span class="eq-box-sm"></span>`,`11 + 7 = <span class="eq-box-sm"></span>`]).slice(0,8);return{titleSuffix:`大班（5~7 岁）· 20 以内凑十法分解桥 & 脱指流畅心算`,guide:`凑十法四步口诀：看大数、分小数、凑成十、加剩数！（第 1 题附浅色描红示范，请沿分解桥填好 2 个拆分数再写总数）`,contentHtml:`
      <div class="sec-title">第一关 · 20 以内凑十法标准分解桥（先凑成 10，再加剩下的数）</div>
      <div class="grid-2">${e.map(([e,t],n)=>`
      <div class="bridge-card">
        <span class="idx-corner">${n===0?`例1`:String(n+1)}</span>
        ${Oe(e,t,n===0)}
      </div>`).join(``)}</div>
      <div class="sec-title">第二关 · 凑十好朋友 & 20 以内脱指流畅热身（不掰手指，看谁又准又稳）</div>
      <div class="grid-2 fluency-grid">${t.map((e,t)=>`
      <div class="fluency-item">
        <span class="idx">${t+1}</span>
        <span class="fluency-eq">${e}</span>
      </div>`).join(``)}</div>`,footerTip:`凑十好朋友提醒：1+9=10 · 2+8=10 · 3+7=10 · 4+6=10 · 5+5=10（每天 1 张，坚持 2 周彻底告别掰手指！）`}}function Me(e,t,n,r){let i=(e||``).replace(/\s+/g,` `).trim()||`宝贝`,a=(n||``).trim()||`今日`,o=t===`junior`?ke():t===`middle`?Ae():je();return`<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<title>${S}脱指心算数感练习纸 - ${P(i)}</title>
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
      <h1>${S} · 脱指心算数感纸</h1>
      <div class="info">姓名：${P(i)} &nbsp;&nbsp; 日期：${P(a)}</div>
    </div>
    <div class="guide"><strong>${P(o.titleSuffix)}</strong><br/>${P(o.guide)}</div>
    ${o.contentHtml}
    <div class="footer-tip">${P(o.footerTip)}</div>
    <div class="brand-foot">${S}（mgis.top）· 100% 本地离线生成 · 每天 5 分钟温柔启蒙</div>
  </div>
  ${r?`<script>window.addEventListener('load', () => setTimeout(() => window.print(), 250))<\/script>`:``}
</body>
</html>`}var Ne=[{step:`①`,title:`清晨起床 · 伸懒腰`,hint:`穿衣洗漱，迎接好心情`,hour:7,minute:30},{step:`②`,title:`美味早餐 · 能量满格`,hint:`认真吃饭，不挑食不拖拉`,hour:8,minute:0},{step:`③`,title:`开心入园 / 专注探索`,hint:`树屋玩 10 分钟或户外运动`,hour:9,minute:0},{step:`④`,title:`温馨晚餐 · 分享趣事`,hint:`说说今天最开心的一件事`,hour:18,minute:30},{step:`⑤`,title:`睡前亲子共读时光`,hint:`放下屏幕，一起翻 1 册绘本`,hour:20,minute:30},{step:`⑥`,title:`熄灯入梦 · 晚安树屋`,hint:`抱抱道晚安，甜甜睡大觉`,hour:21,minute:0}];function L(e){return e.replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`).replace(/"/g,`&quot;`).replace(/'/g,`&#39;`)}function R(e){return e<10?`0${e}`:`${e}`}function Pe(e,t){return t===0?`${e} 点整`:t===30?`${e} 点半`:`${e} 点 ${R(t)} 分`}function Fe(e){let t=[...e];for(let e=t.length-1;e>0;--e){let n=Math.floor(Math.random()*(e+1)),r=t[e];t[e]=t[n],t[n]=r}return t}function Ie(e){let{size:t,hour:n=null,minute:r=null,showOuterMinutes:i=!1,cutDashed:a=!1,showPinCue:o=!1}=e,s=i?78:86,c=i?59:66,l=[];for(let e=0;e<60;e+=1){let t=e%5==0,n=(e*6-90)*Math.PI/180,r=s-2,i=t?s-11:s-6,a=(100+Math.cos(n)*i).toFixed(2),o=(100+Math.sin(n)*i).toFixed(2),c=(100+Math.cos(n)*r).toFixed(2),u=(100+Math.sin(n)*r).toFixed(2);l.push(`<line x1="${a}" y1="${o}" x2="${c}" y2="${u}" stroke="${t?`#4a3520`:`#b7a489`}" stroke-width="${t?2.4:1.1}" stroke-linecap="round" />`)}let u=[];for(let e=1;e<=12;e+=1){let t=(e*30-90)*Math.PI/180,n=(100+Math.cos(t)*c).toFixed(2),r=(100+Math.sin(t)*c).toFixed(2);if(u.push(`<text x="${n}" y="${r}" text-anchor="middle" dominant-baseline="central" font-size="${i?16:15}" font-weight="700" fill="#3a2a1a" font-family="PingFang SC, Microsoft YaHei, sans-serif">${e}</text>`),i){let n=e===12?`00`:R(e*5),r=(100+Math.cos(t)*89).toFixed(2),i=(100+Math.sin(t)*89).toFixed(2);u.push(`<text x="${r}" y="${i}" text-anchor="middle" dominant-baseline="central" font-size="9" font-weight="700" fill="#3e7ea6" font-family="PingFang SC, sans-serif">${n}</text>`)}}let d=``;if(n!==null&&r!==null){let e=((n%12+r/60)*30-90)*(Math.PI/180),t=(r*6-90)*(Math.PI/180),i=(100+c*.62*Math.cos(e)).toFixed(2),a=(100+c*.62*Math.sin(e)).toFixed(2);d=`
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
  </svg>`}function Le(e){let t=Fe([1,2,3,4,5,6,7,8,9,10,11,12]),n=n=>{let r=t[n%t.length];if(e===`junior`)return{h:r,m:0};if(e===`middle`)return{h:r,m:n%2==0?0:30};let i=[0,30,15,45,30,15];return{h:r,m:i[n%i.length]}},r=[];for(let e=0;e<3;e+=1){let{h:t,m:i}=n(e);r.push({kind:`read`,hour:t,minute:i,prompt:`看表盘写出时间`,answerText:`${t}:${R(i)}（${Pe(t,i)}）`})}for(let t=3;t<6;t+=1){let{h:i,m:a}=n(t);if(e===`senior`&&t===5){let e=i%12+1;r.push({kind:`draw`,hour:e,minute:a,prompt:`现在 ${i}:${R(a)}，过 1 小时画指针`,answerText:`${e}:${R(a)}（${Pe(e,a)}）`})}else r.push({kind:`draw`,hour:i,minute:a,prompt:`请画出 ${i}:${R(a)}（${Pe(i,a)}）`,answerText:`短针指 ${i}${a>0?` 后`:``}，长针指 ${a===0?12:a/5}`})}return r}function Re(e){let t=(e.childName||``).replace(/\s+/g,` `).trim()||`宝贝`,n=(e.dateKey||``).trim()||`今日`,r=E(e.band),i=Le(e.band),a=e.band===`junior`?`小班整点启蒙：短红针指数字几，长蓝针直指 12，就是几点整！`:e.band===`middle`?`中班整点与半点：长蓝针指 12 是整点，指 6 是半点（30 分）！`:`大班刻钟与推理：熟悉 15/30/45 分，还会算出“再过 1 小时是几点”！`,o=i.map((e,t)=>{let n=Ie({size:108,hour:e.kind===`read`?e.hour:null,minute:e.kind===`read`?e.minute:null}),r=e.kind===`read`?`看钟写数`:`动手画针`,i=e.kind===`read`?`<div class="q-ans-line">____ : ____</div>`:`<div class="q-prompt-pill">${L(e.prompt)}</div>`;return`
        <div class="q-card">
          <div class="q-top">
            <span class="q-num">${t+1}</span>
            <span class="q-tag ${e.kind}">${r}</span>
          </div>
          <div class="q-clock">${n}</div>
          ${i}
        </div>`}).join(``),s=i.map((e,t)=>`${t+1}. ${L(e.answerText)}`).join(` &nbsp;|&nbsp; `);return`<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8" />
<title>${S} · DIY 手工纸钟与认钟练习 - ${L(t)}</title>
<style>
  @page { size: A4 portrait; margin: 9mm; }
  * { box-sizing: border-box; }
  body {
    margin: 0;
    font-family: "PingFang SC", "Microsoft YaHei", "KaiTi", sans-serif;
    color: #3a2a1a;
    background: #ffffff;
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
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
        <h1>${S} · DIY 手工纸钟与认钟练习</h1>
        <div class="sub">${L(a)}</div>
      </div>
      <div class="meta">
        <div>宝贝：<b>${L(t)}</b>（${L(r.shortLabel)}）</div>
        <div>日期：${L(n)}</div>
      </div>
    </div>

    <div class="craft-box">
      <div class="dial-wrap">
        ${Ie({size:214,showOuterMinutes:!0,cutDashed:!0,showPinCue:!0})}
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

    <div class="q-grid">${o}</div>

    <div class="foot">
      <div class="answers">参考答案（倒看）：${s}</div>
      <div class="stamp">爸妈盖章：★ 小小时间管家</div>
    </div>
  </div>
  ${e.autoPrint?`<script>window.addEventListener('load', () => setTimeout(() => window.print(), 250))<\/script>`:``}
</body>
</html>`}function ze(e){let t=(e.childName||``).replace(/\s+/g,` `).trim()||`宝贝`,n=(e.dateKey||``).trim()||`今日`,r=E(e.band),i=e.routineStyle===`preset`,a=Array.from({length:5},()=>`<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><polygon points="12,2 15,8.5 22,9.3 16.8,14 18.2,21 12,17.4 5.8,21 7.2,14 2,9.3 9,8.5" fill="#fffdf7" stroke="#c88a2e" stroke-width="1.8" stroke-linejoin="round" /></svg>`).join(``),o=Ne.map(e=>{let t=Ie({size:132,hour:i?e.hour:null,minute:i?e.minute:null,showOuterMinutes:!1}),n=i?`${R(e.hour)} : ${R(e.minute)}`:`____ : ____`;return`
      <div class="r-card">
        <div class="r-head">
          <span class="r-step">${e.step}</span>
          <div class="r-titles">
            <div class="r-title">${L(e.title)}</div>
            <div class="r-hint">${L(e.hint)}</div>
          </div>
        </div>
        <div class="r-body">
          <div class="r-clock">${t}</div>
          <div class="r-right">
            <div class="r-time-label">约定时间</div>
            <div class="r-time-val">${n}</div>
            <div class="r-stars-label">守时涂星（周一~周五）</div>
            <div class="r-stars">${a}</div>
          </div>
        </div>
      </div>`}).join(``);return`<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8" />
<title>${S} · 宝贝一日树屋作息时钟墙贴 - ${L(t)}</title>
<style>
  @page { size: A4 portrait; margin: 10mm; }
  * { box-sizing: border-box; }
  body {
    margin: 0;
    font-family: "PingFang SC", "Microsoft YaHei", "KaiTi", sans-serif;
    color: #3a2a1a;
    background: #ffffff;
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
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
        <h1>${L(t)}的一日树屋作息时钟墙贴</h1>
        <div class="sub">${i?`贴在书桌或床头墙，对照小钟表指针，不催不吼自觉安排好每一天！`:`和爸妈一起商量家里的作息时间，亲手画出时针分针，贴在床头墙天天守时涂星！`}</div>
      </div>
      <div class="who">
        <div>${S} · ${L(r.shortLabel)}</div>
        <div>启程日期：${L(n)}</div>
      </div>
    </div>

    <div class="r-grid">${o}</div>

    <div class="pact">
      <div class="pact-text">
        <b>树屋守时小约定：</b>看见家里的钟表指针走到约定位置，我就开开心心自己去行动，每天都能攒下亮晶晶的守时小星星！
      </div>
      <div class="pact-sign">小小时间管家：______________</div>
    </div>
  </div>
  ${e.autoPrint?`<script>window.addEventListener('load', () => setTimeout(() => window.print(), 250))<\/script>`:``}
</body>
</html>`}function Be(e){return e.mode===`routine`?ze(e):Re(e)}var Ve={reading:{badge:`21 天亲子共读地图`,title:`21 天睡前亲子共读地图`,subtitle:`每晚放下电子屏一起翻 1 册绘本或诵 1 首小诗，读完涂亮 1 颗树屋小星星！`,checks:[`翻开 1 册绘本/古诗`,`和爸妈指读或开口念`,`抱抱道晚安再睡觉`]},habits:{badge:`21 天树屋自律表`,title:`21 天小小自律生活表`,subtitle:`自己的小事自己做，不催不吼慢慢来，每天完成就涂亮 1 颗小星星！`,checks:[`自己穿衣与整理物品`,`玩完把玩具送回家`,`认真刷牙按时上床睡`]},custom:{badge:`21 天专属打卡表`,title:`21 天树屋成长小约定`,subtitle:`和宝贝一起定下每天 1 件暖心小目标，坚持走完 21 格就是自己的小英雄！`,checks:[`每天开心完成约定`,`涂亮当天大星星/贴纸`,`爸妈击掌送上暖夸奖`]}};function z(e){return e.replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`).replace(/"/g,`&quot;`).replace(/'/g,`&#39;`)}var B=`<svg viewBox="0 0 48 48" width="38" height="38" aria-hidden="true">
  <polygon points="24,4 29.8,16.5 43.5,18.2 33.4,27.6 36.1,41.2 24,34.4 11.9,41.2 14.6,27.6 4.5,18.2 18.2,16.5"
    fill="#fffdf7" stroke="#c88a2e" stroke-width="2.6" stroke-linejoin="round" />
</svg>`,He=`<svg viewBox="0 0 48 48" width="40" height="40" aria-hidden="true">
  <circle cx="24" cy="24" r="21" fill="#fff7dc" stroke="#d48b24" stroke-width="2.2" stroke-dasharray="4 3" />
  <polygon points="24,7 28.9,17.2 40,18.6 31.8,26.3 33.9,37.4 24,31.9 14.1,37.4 16.2,26.3 8,18.6 19.1,17.2"
    fill="#fffdf7" stroke="#c75b39" stroke-width="2.5" stroke-linejoin="round" />
</svg>`,Ue=`<svg viewBox="0 0 52 52" width="42" height="42" aria-hidden="true">
  <circle cx="26" cy="26" r="23" fill="#fff3c4" stroke="#c75b39" stroke-width="2.4" />
  <path d="M13 33 L15 19 L22 25 L26 15 L30 25 L37 19 L39 33 Z"
    fill="#fffdf7" stroke="#c88a2e" stroke-width="2.4" stroke-linejoin="round" />
  <line x1="14" y1="37" x2="38" y2="37" stroke="#c88a2e" stroke-width="2.4" stroke-linecap="round" />
</svg>`;function We(e){let t=e===7||e===14||e===21,n=e===21?Ue:t?He:B,r=e===1?`起点出发`:e===7?`★ 第 1 周奖章`:e===14?`★ 第 2 周奖章`:e===21?`👑 21天通关`:`第 ${e} 天`;return`
    <div class="stone${t?` milestone`:``}${e===21?` finale`:``}">
      <div class="stone-day">${r}</div>
      <div class="stone-star">${n}</div>
      <div class="stone-date">___月___日</div>
    </div>`}function Ge(e){let t=Ve[e.theme]??Ve.reading,n=E(e.band),r=e.childName.trim()||`宝贝`,i=(e.customTitle??``).replace(/\s+/g,` `).trim(),a=e.theme===`custom`&&i?[...i].slice(0,22).join(``):t.title,[o,s,c]=e.milestones,l=o.trim()||`＿＿＿＿＿＿＿＿＿＿＿＿`,u=s.trim()||`＿＿＿＿＿＿＿＿＿＿＿＿`,d=c.trim()||`＿＿＿＿＿＿＿＿＿＿＿＿`,f=[1,2,3,4,5,6,7],p=[14,13,12,11,10,9,8],m=[15,16,17,18,19,20,21],h=(e,t)=>{let n=t===`ltr`?`→`:`←`;return e.map((t,r)=>{let i=r<e.length-1?`<div class="step-arrow" aria-hidden="true">${n}</div>`:``;return`${We(t)}${i}`}).join(``)};return`<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8" />
<title>${z(S)} · ${z(a)} - ${z(r)}</title>
<style>
  @page { size: A4 portrait; margin: 10mm; }
  * { box-sizing: border-box; }
  body {
    margin: 0;
    font-family: "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif;
    color: #3a2a1a;
    background: #ffffff;
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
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
        <span class="title-badge">${z(S)} · ${z(t.badge)}</span>
        <h1>${z(r)}的「${z(a)}」</h1>
        <p class="sub">${z(t.subtitle)}</p>
      </div>
      <div class="meta-box">
        <div>小小探险家：<b>${z(r)}</b></div>
        <div>适龄节奏：${z(n.shortLabel)}</div>
        <div>开始日期：${z(e.dateKey)}</div>
      </div>
    </div>

    <div class="checks-strip">
      ${t.checks.map((e,t)=>`<div class="check-pill">约定 ${t+1} · ${z(e)}</div>`).join(``)}
    </div>

    <div class="trail-box">
      <div class="trail-row">${h(f,`ltr`)}</div>
      <div class="turn-connector right"><span class="turn-pill">↓ 拐弯进入第 2 周！</span></div>
      <div class="trail-row">${h(p,`rtl`)}</div>
      <div class="turn-connector left"><span class="turn-pill">↓ 拐弯冲刺第 3 周！</span></div>
      <div class="trail-row">${h(m,`ltr`)}</div>
    </div>

    <div class="rewards-title">★ 三大阶段里程碑家庭小心愿（每坚持满 7 天，和爸妈一起兑现！）</div>
    <div class="rewards-grid">
      <div class="reward-card">
        <div class="reward-head"><span>第 7 天 · 小奖章</span><span>7 / 21</span></div>
        <div class="reward-body">${z(l)}</div>
        <div class="reward-check">□ 达成兑现 · 日期：____/____</div>
      </div>
      <div class="reward-card">
        <div class="reward-head"><span>第 14 天 · 中奖章</span><span>14 / 21</span></div>
        <div class="reward-body">${z(u)}</div>
        <div class="reward-check">□ 达成兑现 · 日期：____/____</div>
      </div>
      <div class="reward-card grand">
        <div class="reward-head"><span>第 21 天 · 大皇冠</span><span>21 / 21</span></div>
        <div class="reward-body">${z(d)}</div>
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
  ${e.autoPrint?`<script>window.addEventListener('load', () => setTimeout(() => window.print(), 250))<\/script>`:``}
</body>
</html>`}var Ke=[`自然四季`,`山河明月`,`童趣田园`,`咏物情思`,`送别佳节`,`边塞豪情`],qe={自然四季:{bg:`#e6f5ec`,border:`#5c9f74`,text:`#265c3a`},山河明月:{bg:`#e7f2fc`,border:`#4f8db8`,text:`#1f4f73`},童趣田园:{bg:`#fdf4dc`,border:`#c5922b`,text:`#6e4c0f`},咏物情思:{bg:`#f5eaf9`,border:`#9267ad`,text:`#513167`},送别佳节:{bg:`#fdece7`,border:`#c97157`,text:`#773320`},边塞豪情:{bg:`#f1eee8`,border:`#8b7355`,text:`#4a3822`}};function V(e){return e.replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`).replace(/"/g,`&quot;`).replace(/'/g,`&#39;`)}function H(e){return Number.isFinite(e)?Math.max(1,Math.floor(e)):1}function U(e,t){let n=[...e],r=H(t)*2654435761>>>0;for(let e=n.length-1;e>0;--e){r=Math.imul(r^r>>>15,2246822519)+3266489917>>>0;let t=r%(e+1),i=n[e];n[e]=n[t],n[t]=i}return n}function Je(e,t){return Array.from(e).map((e,n)=>{let r=t[n]?.trim()??``;return r?`<ruby>${V(e)}<rt>${V(r)}</rt></ruby>`:`<span>${V(e)}</span>`}).join(``)}function Ye(e,t=34){let n=e.replace(/\s+/g,``).trim();if(!n)return``;let r=n.split(/[。！？]/)[0]??n;if(!r)return``;let i=[...r];return i.length<=t?`${r}。`:`${i.slice(0,Math.max(1,t-1)).join(``)}…`}function Xe(e,t,n,r){let i=n===`all`?e:e.filter(e=>e.chapter===n);if(i.length<=6)return[...i];let a=i.filter(e=>!t.has(e.id)),o=i.filter(e=>t.has(e.id));return[...U(a,r+17),...U(o,r+53)].slice(0,6)}function Ze(e){let t=e.childName.trim()||`宝贝`,n=e.dateKey.trim()||`今日`,r=new Set(e.learnedIds),i=e.poems.filter(e=>r.has(e.id)).length,a=e.poems.length,o=E(e.band),s=0,c=Ke.map(t=>{let n=e.poems.filter(e=>e.chapter===t),i=n.filter(e=>r.has(e.id)).length,a=qe[t],o=n.map(e=>{s+=1;let t=r.has(e.id),n=s<10?`0${s}`:String(s);return`
          <div class="poem-row ${t?`done`:``}">
            <span class="star ${t?`filled`:``}">${t?`★`:`☆`}</span>
            <span class="idx">${n}</span>
            <span class="pname">${V(e.title)}</span>
            <span class="pauthor">${V(e.author)}</span>
          </div>`}).join(``);return`
      <section class="chapter-box" style="border-color:${a.border};">
        <div class="chapter-head" style="background:${a.bg};color:${a.text};border-bottom-color:${a.border};">
          <span class="cname">${V(t)}</span>
          <span class="ccount">已点亮 ${i} / ${n.length} 首</span>
        </div>
        <div class="poem-list">${o}</div>
      </section>`}).join(``);return`<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8" />
<title>${S} · 58 首古诗闯关星图墙贴 - ${V(t)}</title>
<style>
  @page { size: A4 portrait; margin: 10mm; }
  * { box-sizing: border-box; }
  body { margin: 0; font-family: "PingFang SC", "Microsoft YaHei", "Hiragino Sans GB", sans-serif; color: #3a2a1a; background: #fff; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
  .toolbar { text-align: center; margin: 10px 0; }
  .toolbar button { padding: 8px 20px; font-size: 14px; border-radius: 999px; border: 2px solid #488251; background: #93cf9b; color: #2b2116; font-weight: 700; cursor: pointer; }
  @media print { .toolbar { display: none; } }
  .sheet { max-width: 190mm; margin: 0 auto; }
  .head { display: flex; justify-content: space-between; align-items: flex-end; border-bottom: 2px solid #cbb58d; padding-bottom: 3.4mm; margin-bottom: 4mm; }
  .head h1 { margin: 0; font-size: 17.5pt; color: #54381c; letter-spacing: 0.4px; }
  .head .sub { font-size: 9pt; color: #755e45; margin-top: 1.4mm; }
  .head .meta { text-align: right; font-size: 9pt; color: #5d4732; line-height: 1.5; }
  .pill { display: inline-block; padding: 0.8mm 2.8mm; border-radius: 999px; background: #fdf3d0; border: 1px solid #cfa03a; color: #6b4809; font-weight: 700; font-size: 9pt; }
  .chapters { display: grid; grid-template-columns: repeat(2, 1fr); gap: 3.8mm; }
  .chapter-box { border: 1.2pt solid #cbb58d; border-radius: 3.8mm; overflow: hidden; break-inside: avoid; }
  .chapter-head { display: flex; justify-content: space-between; align-items: center; padding: 2mm 3mm; border-bottom: 0.9pt solid #cbb58d; font-weight: 800; font-size: 10pt; }
  .ccount { font-size: 8.2pt; font-weight: 600; opacity: 0.9; }
  .poem-list { padding: 2mm 2.4mm; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 1.6mm 2.2mm; }
  .poem-row { display: flex; align-items: center; gap: 1.1mm; padding: 1.05mm 1.1mm; border-radius: 1.8mm; font-size: 8.3pt; line-height: 1.32; min-width: 0; overflow: hidden; }
  .poem-row.done { background: #fdf6dc; }
  .star { font-size: 9.8pt; width: 3.6mm; text-align: center; color: #b59a72; flex-shrink: 0; }
  .star.filled { color: #d89014; }
  .idx { font-size: 7.4pt; color: #9a856a; font-variant-numeric: tabular-nums; flex-shrink: 0; }
  .pname { font-weight: 700; color: #3a2a1a; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; flex: 1; min-width: 0; }
  .pauthor { font-size: 7.2pt; color: #7e6952; white-space: nowrap; flex-shrink: 0; }
  .milestones { margin-top: 4.4mm; border: 1.2pt dashed #c7a976; border-radius: 3.8mm; padding: 3.2mm 3.6mm; background: #fffcf3; display: grid; grid-template-columns: repeat(3, 1fr); gap: 3mm; }
  .ms-box { border: 0.9pt solid #dfd0b3; border-radius: 2.6mm; padding: 2.6mm 2.4mm; background: #fff; text-align: center; }
  .ms-title { font-size: 9.2pt; font-weight: 800; color: #5b3e22; }
  .ms-line { font-size: 7.8pt; color: #7b6650; margin-top: 2.2mm; border-bottom: 0.7pt dashed #cbb58d; padding-bottom: 1mm; }
  .foot { margin-top: 3.2mm; font-size: 8.2pt; color: #75604a; display: flex; justify-content: space-between; align-items: center; }
</style>
</head>
<body>
  <div class="toolbar"><button onclick="window.print()">立即打印 / 另存为 PDF</button></div>
  <div class="sheet">
    <div class="head">
      <div>
        <h1>${V(t)}的 58 首古诗星空闯关图</h1>
        <div class="sub">${S} · ${V(o.label)} · 每背会一首就亲手把空心星 ☆ 涂成金色小星星吧！</div>
      </div>
      <div class="meta">
        <div><span class="pill">★ 已点亮 ${i} / ${a} 首</span></div>
        <div style="margin-top:1mm;">打印日期：${V(n)}</div>
      </div>
    </div>
    <div class="chapters">${c}</div>
    <div class="milestones">
      <div class="ms-box">
        <div class="ms-title">🌱 诗意萌芽 · 10 首</div>
        <div class="ms-line">___月___日 · 奖励：_____</div>
      </div>
      <div class="ms-box">
        <div class="ms-title">🌿 吟诗达人 · 25 首</div>
        <div class="ms-line">___月___日 · 奖励：_____</div>
      </div>
      <div class="ms-box">
        <div class="ms-title">🌟 树屋小诗仙 · 58 首</div>
        <div class="ms-line">___月___日 · 签名：_____</div>
      </div>
    </div>
    <div class="foot">
      <span>贴在书桌或床头墙，睡前亲子拍手读 2 遍，不背压、先磨耳朵更有韵味。</span>
      <span>${S} · 离线屏下打印工坊</span>
    </div>
  </div>
  ${e.autoPrint?`<script>window.addEventListener('load', () => setTimeout(() => window.print(), 250))<\/script>`:``}
</body>
</html>`}function W(e){let t=e.childName.trim()||`宝贝`,n=e.dateKey.trim()||`今日`,r=new Set(e.learnedIds),i=Xe(e.poems,r,e.chapterFilter,H(e.rollSeed)),a=e.chapterFilter===`all`?`全 58 首优选 6 枚`:`${e.chapterFilter}卷 · 6 枚`,o=i.map(e=>{let t=qe[e.chapter],n=r.has(e.id),i=e.lines.length>4,a=e.lines.length>6,o=a?`extra-compact`:i?`compact`:``,s=e.lines.map(e=>`<div class="pline ${o}">${Je(e.text,e.pinyin)}</div>`).join(``),c=Ye(e.story,32);return`
        <article class="bcard">
          <div class="punch" aria-hidden="true"></div>
          <div class="bhead">
            <span class="btag" style="background:${t.bg};color:${t.text};border-color:${t.border};">${V(e.chapter)}</span>
            <span class="bstatus">${n?`★ 已背会`:`☆ 新学打卡`}</span>
          </div>
          <div class="btitle">《${V(e.title)}》</div>
          <div class="bauthor">[${V(e.dynasty)}] ${V(e.author)}</div>
          <div class="blines ${i?`two-col`:``} ${a?`dense`:``}">${s}</div>
          <div class="bfoot">
            ${c?`<div class="bstory">💬 ${V(c)}</div>`:``}
            <div class="bstars">朗读涂星：☆ ☆ ☆</div>
          </div>
        </article>`}).join(``);return`<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8" />
<title>${S} · 古诗注音便携诗签 - ${V(t)}</title>
<style>
  @page { size: A4 portrait; margin: 10mm; }
  * { box-sizing: border-box; }
  body { margin: 0; font-family: "PingFang SC", "Microsoft YaHei", "Hiragino Sans GB", sans-serif; color: #3a2a1a; background: #fff; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
  .toolbar { text-align: center; margin: 10px 0; }
  .toolbar button { padding: 8px 20px; font-size: 14px; border-radius: 999px; border: 2px solid #488251; background: #93cf9b; color: #2b2116; font-weight: 700; cursor: pointer; }
  @media print { .toolbar { display: none; } }
  .sheet { max-width: 190mm; margin: 0 auto; }
  .head { display: flex; justify-content: space-between; align-items: baseline; border-bottom: 2px solid #cbb58d; padding-bottom: 2.6mm; margin-bottom: 3.4mm; }
  .head h1 { margin: 0; font-size: 15.5pt; color: #54381c; }
  .head .info { font-size: 8.5pt; color: #6e5942; }
  .grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 3.8mm; }
  .bcard { position: relative; height: 78mm; border: 1.2pt dashed #b59a72; border-radius: 4mm; padding: 3.2mm 3.8mm 2.8mm; display: flex; flex-direction: column; justify-content: space-between; background: #fffefb; break-inside: avoid; }
  .punch { position: absolute; top: 2.2mm; left: 50%; transform: translateX(-50%); width: 4.2mm; height: 4.2mm; border-radius: 999px; border: 1pt solid #bda37c; background: #fff; }
  .bhead { display: flex; justify-content: space-between; align-items: center; margin-top: 2mm; }
  .btag { font-size: 7.2pt; font-weight: 700; padding: 0.4mm 2mm; border-radius: 999px; border: 0.7pt solid #c8b08a; }
  .bstatus { font-size: 7.2pt; color: #8c6a2b; font-weight: 700; }
  .btitle { text-align: center; font-size: 12pt; font-weight: 800; color: #472e16; margin-top: 0.6mm; line-height: 1.2; }
  .bauthor { text-align: center; font-size: 7.6pt; color: #7b6650; margin-bottom: 0.8mm; }
  .blines { flex: 1; display: flex; flex-direction: column; justify-content: center; align-items: center; gap: 1.3mm; }
  .blines.two-col { display: grid; grid-template-columns: repeat(2, 1fr); gap: 0.8mm 1.5mm; align-content: center; }
  .blines.two-col.dense { gap: 0.35mm 1mm; }
  .pline { font-family: "KaiTi", "STKaiti", "PingFang SC", serif; font-size: 10.6pt; font-weight: 600; color: #2f2012; line-height: 1.9; text-align: center; }
  .pline.compact { font-size: 8.6pt; line-height: 1.75; }
  .pline.extra-compact { font-size: 7.3pt; line-height: 1.52; }
  ruby { ruby-position: over; margin: 0 1.4px; }
  rt { font-family: "PingFang SC", sans-serif; font-size: 6.1pt; font-weight: 600; color: #6c5742; padding: 0 0.6px; }
  .pline.compact rt { font-size: 5.5pt; }
  .pline.extra-compact rt { font-size: 4.8pt; }
  .bfoot { border-top: 0.7pt dashed #e0cfb2; padding-top: 1.4mm; }
  .bstory { font-size: 7pt; color: #6c5742; line-height: 1.32; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .bstars { font-size: 7.4pt; color: #8a6423; font-weight: 700; text-align: right; margin-top: 0.8mm; }
  .tip { margin-top: 3mm; font-size: 8pt; color: #75604a; text-align: center; }
</style>
</head>
<body>
  <div class="toolbar"><button onclick="window.print()">立即打印 / 另存为 PDF</button></div>
  <div class="sheet">
    <div class="head">
      <h1>${V(t)}的便携注音古诗签（${V(a)}）</h1>
      <div class="info">${S} · ${V(n)}</div>
    </div>
    <div class="grid">${o}</div>
    <div class="tip">✂ 沿虚线剪下 6 枚诗签，在顶部小圆环处打孔穿毛线或钥匙环，出门坐车、睡前零屏幕随时翻读！</div>
  </div>
  ${e.autoPrint?`<script>window.addEventListener('load', () => setTimeout(() => window.print(), 250))<\/script>`:``}
</body>
</html>`}function Qe(e){return e.mode===`bookmarks`?W(e):Ze(e)}var $e=[{id:`cat`,onset:`c`,rime:`at`,word:`cat`,zh:`小猫`,family:`-at`,group:`ae`},{id:`hat`,onset:`h`,rime:`at`,word:`hat`,zh:`帽子`,family:`-at`,group:`ae`},{id:`dad`,onset:`d`,rime:`ad`,word:`dad`,zh:`爸爸`,family:`-ad`,group:`ae`},{id:`bag`,onset:`b`,rime:`ag`,word:`bag`,zh:`书包`,family:`-ag`,group:`ae`},{id:`red`,onset:`r`,rime:`ed`,word:`red`,zh:`红色`,family:`-ed`,group:`ae`},{id:`bed`,onset:`b`,rime:`ed`,word:`bed`,zh:`小床`,family:`-ed`,group:`ae`},{id:`ten`,onset:`t`,rime:`en`,word:`ten`,zh:`数字十`,family:`-en`,group:`ae`},{id:`pen`,onset:`p`,rime:`en`,word:`pen`,zh:`钢笔`,family:`-en`,group:`ae`},{id:`six`,onset:`s`,rime:`ix`,word:`six`,zh:`数字六`,family:`-ix`,group:`iou`},{id:`pig`,onset:`p`,rime:`ig`,word:`pig`,zh:`小猪`,family:`-ig`,group:`iou`},{id:`dog`,onset:`d`,rime:`og`,word:`dog`,zh:`小狗`,family:`-og`,group:`iou`},{id:`mom`,onset:`m`,rime:`om`,word:`mom`,zh:`妈妈`,family:`-om`,group:`iou`},{id:`box`,onset:`b`,rime:`ox`,word:`box`,zh:`盒子`,family:`-ox`,group:`iou`},{id:`sun`,onset:`s`,rime:`un`,word:`sun`,zh:`太阳`,family:`-un`,group:`iou`},{id:`cup`,onset:`c`,rime:`up`,word:`cup`,zh:`水杯`,family:`-up`,group:`iou`},{id:`bus`,onset:`b`,rime:`us`,word:`bus`,zh:`公交车`,family:`-us`,group:`iou`},{id:`duck`,onset:`d`,rime:`uck`,word:`duck`,zh:`小鸭子`,family:`-uck`,group:`blend`},{id:`fish`,onset:`f`,rime:`ish`,word:`fish`,zh:`小鱼`,family:`-ish`,group:`blend`},{id:`hand`,onset:`h`,rime:`and`,word:`hand`,zh:`小手`,family:`-and`,group:`blend`},{id:`moon`,onset:`m`,rime:`oon`,word:`moon`,zh:`月亮`,family:`-oon`,group:`blend`},{id:`star`,onset:`st`,rime:`ar`,word:`star`,zh:`星星`,family:`-ar`,group:`blend`},{id:`rain`,onset:`r`,rime:`ain`,word:`rain`,zh:`下雨`,family:`-ain`,group:`blend`},{id:`tree`,onset:`tr`,rime:`ee`,word:`tree`,zh:`大树`,family:`-ee`,group:`blend`},{id:`ship`,onset:`sh`,rime:`ip`,word:`ship`,zh:`大船`,family:`-ip`,group:`blend`}];function G(e){return e.replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`).replace(/"/g,`&quot;`).replace(/'/g,`&#39;`)}function et(e){return Number.isFinite(e)?Math.max(1,Math.floor(e)):1}function K(e,t,n){let r=e.slice(),i=et(n)*2654435761+1013904223>>>0;for(let e=r.length-1;e>0;e--){i=i*1664525+1013904223>>>0;let t=i%(e+1),n=r[e];r[e]=r[t],r[t]=n}return r.slice(0,t)}var tt=[`①`,`②`,`③`,`④`,`⑤`,`⑥`,`⑦`,`⑧`],nt=`
  @page { size: A4 portrait; margin: 9mm 10mm; }
  * { box-sizing: border-box; }
  body {
    margin: 0;
    padding: 0;
    font-family: "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif;
    color: #2f2319;
    background: #ffffff;
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }
  .toolbar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    padding: 10px 14px;
    margin-bottom: 10px;
    border-radius: 12px;
    background: #fff9ec;
    border: 1.5px solid #e7cc97;
    font-size: 13px;
  }
  .toolbar button {
    border: 1.5px solid #358f65;
    background: #46ae7c;
    color: #fff;
    font-weight: 700;
    border-radius: 999px;
    padding: 6px 16px;
    cursor: pointer;
    font-size: 13px;
  }
  .sheet {
    width: 100%;
    max-width: 190mm;
    margin: 0 auto;
    display: flex;
    flex-direction: column;
    gap: 3.6mm;
  }
  .header {
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
    gap: 8px;
    border-bottom: 2px solid #d5ba8b;
    padding-bottom: 2.5mm;
  }
  .title-wrap { min-width: 0; }
  .brand-pill {
    display: inline-block;
    padding: 1.5px 8px;
    border-radius: 999px;
    background: #fef2cc;
    border: 1px solid #d9ab4e;
    font-size: 10.5px;
    font-weight: 700;
    color: #6f4915;
    margin-bottom: 3px;
  }
  h1 {
    margin: 0;
    font-size: 18px;
    line-height: 1.2;
    color: #3a2716;
  }
  .sub {
    margin: 2px 0 0;
    font-size: 11px;
    color: #6b5642;
  }
  .meta-box {
    text-align: right;
    font-size: 11px;
    color: #6b5642;
    white-space: nowrap;
    line-height: 1.55;
  }
  .meta-box strong { color: #3a2716; }
  .sec-label {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    font-size: 11.5px;
    font-weight: 700;
    color: #4f3a26;
    background: #faf3e4;
    border: 1px solid #e4cfa9;
    border-radius: 8px;
    padding: 3.5px 10px;
  }
  .sec-label span.hint {
    font-weight: 500;
    font-size: 10.5px;
    color: #77614c;
  }
  .card-grid {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 3mm;
  }
  .card {
    min-width: 0;
    overflow: hidden;
    height: 44mm;
    border-radius: 10px;
    border: 1.8px dashed #b99764;
    background: #fffdf8;
    padding: 2.8mm 2.4mm;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    position: relative;
  }
  .card--split {
    background: #fffcf5;
    border-color: #d68566;
  }
  .card--answer {
    background: #f5fbf7;
    border-color: #5ea87e;
  }
  .card-top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-size: 9.5px;
    color: #8b735b;
    line-height: 1;
  }
  .tag-chip {
    padding: 1px 5px;
    border-radius: 999px;
    border: 1px solid #e2c598;
    background: #fff5de;
    color: #6f4915;
    font-weight: 700;
    font-size: 9px;
    white-space: nowrap;
  }
  .card--answer .tag-chip {
    border-color: #93cca9;
    background: #e2f6ea;
    color: #1f6841;
  }
  .pair-no {
    font-size: 10px;
    color: #b49b7e;
    font-weight: 600;
  }
  .formula {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 2.5px;
    font-family: "Arial Rounded MT Bold", "Helvetica Neue", "PingFang SC", sans-serif;
    font-weight: 800;
    line-height: 1.1;
    white-space: nowrap;
  }
  .onset {
    color: #c74f38;
    font-size: 25px;
  }
  .plus {
    color: #9b846d;
    font-size: 16px;
    font-weight: 700;
  }
  .rime {
    color: #2672a6;
    font-size: 25px;
  }
  .rime--en {
    color: #217a53;
    font-size: 23px;
  }
  .answer-main {
    text-align: center;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 2px;
  }
  .py-big {
    font-family: "Arial Rounded MT Bold", "Helvetica Neue", sans-serif;
    font-size: 23px;
    font-weight: 800;
    color: #1e5c3b;
    line-height: 1.08;
  }
  .hanzi-big {
    font-family: "Kaiti SC", "STKaiti", "KaiTi", "Songti SC", serif;
    font-size: 24px;
    font-weight: 700;
    color: #2e2116;
    line-height: 1.05;
  }
  .en-big {
    font-family: "Arial Rounded MT Bold", "Helvetica Neue", sans-serif;
    font-size: 27px;
    font-weight: 800;
    color: #1e5c3b;
    line-height: 1.05;
    letter-spacing: 0.4px;
  }
  .zh-sub {
    font-size: 12px;
    font-weight: 700;
    color: #5c4632;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    max-width: 100%;
  }
  .card-foot {
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-size: 9.5px;
    color: #8a735c;
    border-top: 1px dotted #e3d2b6;
    padding-top: 2px;
  }
  .star-slot {
    font-size: 11px;
    color: #c8942e;
    letter-spacing: 1px;
  }
  .play-guide {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 3mm;
    padding: 3mm 3.5mm;
    border-radius: 10px;
    border: 1.5px solid #e1cb9e;
    background: #fffaf0;
  }
  .play-item {
    min-width: 0;
    font-size: 10.5px;
    line-height: 1.48;
    color: #4f3a26;
  }
  .play-item strong {
    color: #2f2012;
  }
  .stamp-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    font-size: 10.5px;
    color: #6b5642;
    padding-top: 1mm;
  }
  .stamp-box {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    font-weight: 700;
    color: #4a3520;
  }
  .stamp-circle {
    display: inline-block;
    width: 11mm;
    height: 11mm;
    border-radius: 999px;
    border: 1.5px dashed #c8942e;
    vertical-align: middle;
  }
  @media print {
    .toolbar { display: none !important; }
  }
`;function rt(e,t,n,r){let i=t===0?e.flatMap(e=>e.items):e.find(e=>e.level===t)?.items??e.flatMap(e=>e.items),a=new Set(n),o=i.filter(e=>!a.has(e.syllable)&&!a.has(e.display)),s=i.filter(e=>a.has(e.syllable)||a.has(e.display)),c=K(o,8,r);if(c.length>=8)return c;let l=K(s,8-c.length,r+17);return[...c,...l]}function it(e,t,n){let r=e===`all`?$e:$e.filter(t=>t.group===e),i=new Set(t),a=r.filter(e=>!i.has(e.id)),o=r.filter(e=>i.has(e.id)),s=K(a,8,n);if(s.length>=8)return s;let c=K(o,8-s.length,n+23);return[...s,...c]}function at(e){return/^[jqx]$/.test(e.initial)&&e.finalKey.startsWith(`v`)?{text:e.final.replace(/ū/g,`ǖ`).replace(/ú/g,`ǘ`).replace(/ǔ/g,`ǚ`).replace(/ù/g,`ǜ`).replace(/u/g,`ü`),isJqxUmlaut:!0}:{text:e.final,isJqxUmlaut:!1}}function ot(e){let t=G((e.childName||``).replace(/\s+/g,` `).trim()||`小宝贝`),n=G((e.dateKey||``).trim()||`今日`),r=et(e.rollSeed),i=e.mode===`pinyin-poker`,a=e.band===`junior`?`小班启蒙`:e.band===`middle`?`中班进阶`:`大班衔接`,o=``,s=``,c=``,l=``,u=``,d=``,f=``,p=``;if(i){let t=e.pinyinLevel===1?`第 1 关·单韵母`:e.pinyinLevel===2?`第 2 关·复韵母`:e.pinyinLevel===3?`第 3 关·鼻韵母`:`全三关精选`,n=rt(e.pinduLevels,e.pinyinLevel,e.discoveredSyllables,r);o=`汉语拼音 · 餐桌拼读扑克牌（${t}）`,s=`沿虚线剪成 16 张扑克牌：8 张「声母 + 韵母」拆合牌配对 8 张「合体音节字词牌」`,c=`✂ 上半页：声母 + 韵母 拼读拆合牌（8 张）`,l=`✂ 下半页：合体音节 & 例词 答案牌（8 张）`,u=n.map((e,t)=>{let n=at(e);return`
      <div class="card card--split">
        <div class="card-top">
          <span class="tag-chip">拼一拼</span>
          <span class="pair-no">${tt[t]??``}</span>
        </div>
        <div class="formula">
          <span class="onset">${G(e.initial)}</span>
          <span class="plus">+</span>
          <span class="rime">${G(n.text)}</span>
        </div>
        <div class="card-foot">
          <span>${n.isJqxUmlaut?`小 ü 遇 j/q/x 去两点`:`前音轻短 · 后音响亮`}</span>
          <span class="star-slot">☆</span>
        </div>
      </div>`}).join(``);let i=n.map((e,t)=>({item:e,idx:t}));d=K(i,i.length,r+59).map(({item:e,idx:t})=>`
      <div class="card card--answer">
        <div class="card-top">
          <span class="tag-chip">合体牌</span>
          <span class="pair-no">${tt[t]??``}</span>
        </div>
        <div class="answer-main">
          <div class="py-big">${G(e.display)}</div>
          <div class="hanzi-big">${G(e.char)}</div>
          <div class="zh-sub">${G(e.word)}</div>
        </div>
        <div class="card-foot">
          <span>大声拼读两遍</span>
          <span class="star-slot">☆</span>
        </div>
      </div>`).join(``),f=`<strong>玩法 ① 翻翻找朋友：</strong>把 16 张牌分两区摊开，孩子抓一张「b + à」大声拼出音节，再翻找对应的「bà · 爸爸」配成一对！`,p=`<strong>玩法 ② 餐桌抢拍王：</strong>爸妈报一个生活词（如「西瓜」），全家一起抢拍「x + ī」拆合牌，拍对就给卡片右下角小星涂色！`}else{let t=e.englishVowel===`ae`?`短音 a / e 词族`:e.englishVowel===`iou`?`短音 i / o / u 词族`:e.englishVowel===`blend`?`进阶自然拼读组合`:`全元音 CVC 精选`,n=it(e.englishVowel,e.knownEnglishIds,r);o=`英语 CVC · 自然拼读词族翻翻牌（${t}）`,s=`沿虚线剪成 16 张扑克牌：8 张「首音 + 词尾」拼读牌配对 8 张「整词双语牌」`,c=`✂ 上半页：Phonics 首音 + 词尾 拼读牌（8 张）`,l=`✂ 下半页：完整英文词 & 中文意 答案牌（8 张）`,u=n.map((e,t)=>`
      <div class="card card--split">
        <div class="card-top">
          <span class="tag-chip">${G(e.family)} 家族</span>
          <span class="pair-no">${tt[t]??``}</span>
        </div>
        <div class="formula">
          <span class="onset">${G(e.onset)}</span>
          <span class="plus">+</span>
          <span class="rime rime--en">${G(e.rime)}</span>
        </div>
        <div class="card-foot">
          <span>Blend &amp; Say!</span>
          <span class="star-slot">☆</span>
        </div>
      </div>`).join(``);let i=n.map((e,t)=>({item:e,idx:t}));d=K(i,i.length,r+71).map(({item:e,idx:t})=>`
      <div class="card card--answer">
        <div class="card-top">
          <span class="tag-chip">Word Card</span>
          <span class="pair-no">${tt[t]??``}</span>
        </div>
        <div class="answer-main">
          <div class="en-big">${G(e.word)}</div>
          <div class="zh-sub">${G(e.zh)}</div>
        </div>
        <div class="card-foot">
          <span>读出声涂亮小星</span>
          <span class="star-slot">☆</span>
        </div>
      </div>`).join(``),f=`<strong>玩法 ① Phonics 滑滑梯：</strong>手指从红色首音滑到绿色词尾（c → at → cat），连起来读顺后找出对应的整词双语牌配对！`,p=`<strong>玩法 ② 词族换头魔术：</strong>把相同词尾的牌排成一列，换一换开头字母比一比读音变化，零屏幕 10 分钟建立英语拼读直觉！`}return`<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8" />
  <title>${G(o)} - 呦呦魔法树屋</title>
  <style>${nt}</style>
</head>
<body>
  <div class="toolbar">
    <span>呦呦魔法树屋 · 单页 A4 竖版可剪裁桌游卡（建议 120g 略厚纸打印更耐玩）</span>
    <button type="button" onclick="window.print()">打印 / 另存 PDF</button>
  </div>
  <main class="sheet">
    <header class="header">
      <div class="title-wrap">
        <span class="brand-pill">呦呦魔法树屋 · 零屏幕餐桌亲子桌游</span>
        <h1>${G(o)}</h1>
        <p class="sub">${G(s)}</p>
      </div>
      <div class="meta-box">
        <div>小玩家：<strong>${t}</strong>（${a}）</div>
        <div>日期：${n} · 套装 #${r}</div>
      </div>
    </header>

    <div class="sec-label">
      <span>${c}</span>
      <span class="hint">角标 ①~⑧ 供爸妈核对</span>
    </div>
    <section class="card-grid">${u}</section>

    <div class="sec-label">
      <span>${l}</span>
      <span class="hint">已自动打乱顺序</span>
    </div>
    <section class="card-grid">${d}</section>

    <section class="play-guide">
      <div class="play-item">${f}</div>
      <div class="play-item">${p}</div>
    </section>

    <footer class="stamp-row">
      <span>小贴士：用完装进透明小拉链袋，坐车、等餐随时抽 4 对玩一局！</span>
      <span class="stamp-box">
        今日拼读小冠军盖章 <span class="stamp-circle"></span>
      </span>
    </footer>
  </main>
  ${e.autoPrint?`<script>window.addEventListener('load', () => setTimeout(() => window.print(), 250))<\/script>`:``}
</body>
</html>`}function q(e){return e.replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`).replace(/"/g,`&quot;`).replace(/'/g,`&#39;`)}function st(e){if(!e)return!1;let t=e.trim();return/^(https?:\/\/|\/|\.\/)/i.test(t)||ue(t)}function J(e){if(typeof window>`u`)return e;try{return new URL(e,window.location.href).href}catch{return e}}function Y(e){let t=[...e];for(let e=t.length-1;e>0;e--){let n=Math.floor(Math.random()*(e+1)),r=t[e];t[e]=t[n],t[n]=r}return t}var ct=[[1,2,3,4],[3,4,1,2],[2,1,4,3],[4,3,2,1]],lt=[[1,2,3,4,5,6],[4,5,6,1,2,3],[2,3,1,5,6,4],[5,6,4,2,3,1],[3,1,2,6,4,5],[6,4,5,3,1,2]],ut={1:{name:`苹果`,svg:`<svg viewBox="0 0 36 36" width="24" height="24" aria-hidden="true"><path d="M18 10c0-3 2-5 4-5" stroke="#5b3e22" stroke-width="2.2" fill="none" stroke-linecap="round"/><ellipse cx="22.5" cy="8.5" rx="3.4" ry="2" fill="#8bc994" stroke="#5b3e22" stroke-width="1.3"/><path d="M18 11c-6-2-11 3-10 10 1 7 6 10 10 8 4 2 9-1 10-8 1-7-4-12-10-10z" fill="#f3a68c" stroke="#5b3e22" stroke-width="2"/></svg>`},2:{name:`星星`,svg:`<svg viewBox="0 0 36 36" width="24" height="24" aria-hidden="true"><polygon points="18,4 22.2,12.6 31.6,13.9 24.8,20.5 26.4,29.8 18,25.3 9.6,29.8 11.2,20.5 4.4,13.9 13.8,12.6" fill="#fbe08a" stroke="#5b3e22" stroke-width="2" stroke-linejoin="round"/></svg>`},3:{name:`小鱼`,svg:`<svg viewBox="0 0 36 36" width="24" height="24" aria-hidden="true"><path d="M9 18c4-7 13-8 19-3l4-4v14l-4-4c-6 5-15 4-19-3z" fill="#9cd8eb" stroke="#5b3e22" stroke-width="2" stroke-linejoin="round"/><circle cx="14.5" cy="17" r="1.7" fill="#5b3e22"/></svg>`},4:{name:`树叶`,svg:`<svg viewBox="0 0 36 36" width="24" height="24" aria-hidden="true"><path d="M7 27C8 14 16 7 29 7c0 13-7 21-20 22l-2-2z" fill="#99d4a2" stroke="#5b3e22" stroke-width="2" stroke-linejoin="round"/><path d="M9 26L23 13" stroke="#5b3e22" stroke-width="1.8" stroke-linecap="round"/></svg>`}};function X(){let e=Y([1,2,3,4]),t=Y([Y([0,1]),Y([2,3])]).flat(),n=Y([Y([0,1]),Y([2,3])]).flat();return t.map(t=>n.map(n=>e[ct[t][n]-1]))}function Z(){let e=Y([1,2,3,4,5,6]),t=Y([Y([0,1]),Y([2,3]),Y([4,5])]).flat(),n=Y([Y([0,1,2]),Y([3,4,5])]).flat();return t.map(t=>n.map(n=>e[lt[t][n]-1]))}function dt(e,t=2){let n=e.length;if(n!==4&&n!==6)return 0;let r=n===6?3:2,i=e.map(e=>e.slice()),a=0,o=(e,t,a)=>{for(let r=0;r<n;r++)if(i[e][r]===a||i[r][t]===a)return!1;let o=Math.floor(e/2)*2,s=Math.floor(t/r)*r;for(let e=0;e<2;e++)for(let t=0;t<r;t++)if(i[o+e][s+t]===a)return!1;return!0},s=()=>{if(a>=t)return;let e=-1,r=-1,c=null;for(let t=0;t<n;t++){for(let a=0;a<n;a++){if(i[t][a]!==null)continue;let s=[];for(let e=1;e<=n;e++)o(t,a,e)&&s.push(e);if(s.length===0)return;if((!c||s.length<c.length)&&(e=t,r=a,c=s,s.length===1))break}if(c&&c.length===1)break}if(e===-1)a+=1;else for(let n of c)if(i[e][r]=n,s(),i[e][r]=null,a>=t)return};return s(),a}function ft(e,t){let n=e.length,r=[];for(let e=0;e<n;e++)for(let t=0;t<n;t++)r.push([e,t]);let i=Y(r),a=e.map(e=>[...e]),o=0;for(let[e,n]of i){if(o>=t)break;let r=a[e].filter(e=>e!==null).length,i=a.filter(e=>e[n]!==null).length;if(r<=2||i<=2)continue;let s=a[e][n];a[e][n]=null,dt(a,2)===1?o+=1:a[e][n]=s}return a}function Q(e,t){return ft(e,t)}function pt(e,t,n){return e===null?`<span class="blank"></span>`:t===`icon`&&n===4?ut[e]?.svg??String(e):`<span class="num">${e}</span>`}function mt(e,t){let n=e.size===6?3:2,r=e.puzzle.map((t,r)=>`<tr>${t.map((t,i)=>`<td class="sc${(i+1)%n===0&&i<e.size-1?` br`:``}${(r+1)%2==0&&r<e.size-1?` bb`:``}${t===null?` empty`:` given`}">${pt(t,e.mode,e.size)}</td>`).join(``)}</tr>`).join(``),i=e.mode===`icon`?`<div class="legend">${[1,2,3,4].map(e=>`<span class="lg-item">${ut[e].svg}<i>${ut[e].name}</i></span>`).join(``)}</div>`:`<div class="legend"><span>可用数字：${Array.from({length:e.size},(e,t)=>t+1).join(` · `)}</span></div>`;return`
    <section class="pcard">
      <div class="phead">
        <span class="pbadge">第 ${t+1} 关</span>
        <strong>${q(e.title)}</strong>
        <span class="psub">${q(e.subtitle)}</span>
      </div>
      <table class="sgrid sgrid-${e.size}"><tbody>${r}</tbody></table>
      ${i}
    </section>
  `}function ht(e){let{band:t,autoPrint:n}=e,r=(e.childName||``).replace(/\s+/g,` `).trim()||`宝贝`,i=(e.dateKey||``).trim()||`今日`,a=t===`junior`?`小班启蒙（3~4岁 · 4×4 萌趣图案）`:t===`middle`?`中班进阶（4~5岁 · 4×4 图案+数字）`:`大班衔接（5~7岁 · 4×4 + 6×6 挑战）`,o=t===`junior`?[(()=>{let e=X();return{title:`果果 4×4 热身`,subtitle:`空 4 格`,size:4,mode:`icon`,solution:e,puzzle:Q(e,4)}})(),(()=>{let e=X();return{title:`树屋 4×4 找规律`,subtitle:`空 4 格`,size:4,mode:`icon`,solution:e,puzzle:Q(e,4)}})(),(()=>{let e=X();return{title:`小鹿 4×4 观察力`,subtitle:`空 5 格`,size:4,mode:`icon`,solution:e,puzzle:Q(e,5)}})(),(()=>{let e=X();return{title:`数字 1~4 初体验`,subtitle:`空 4 格`,size:4,mode:`number`,solution:e,puzzle:Q(e,4)}})()]:t===`middle`?[(()=>{let e=X();return{title:`萌趣图案 4×4`,subtitle:`空 5 格`,size:4,mode:`icon`,solution:e,puzzle:Q(e,5)}})(),(()=>{let e=X();return{title:`数字 1~4 基础`,subtitle:`空 5 格`,size:4,mode:`number`,solution:e,puzzle:Q(e,5)}})(),(()=>{let e=X();return{title:`数字 1~4 进阶`,subtitle:`空 6 格`,size:4,mode:`number`,solution:e,puzzle:Q(e,6)}})(),(()=>{let e=X();return{title:`数字 1~4 闯关王`,subtitle:`空 7 格`,size:4,mode:`number`,solution:e,puzzle:Q(e,7)}})()]:[(()=>{let e=X();return{title:`4×4 快速热身`,subtitle:`空 6 格`,size:4,mode:`number`,solution:e,puzzle:Q(e,6)}})(),(()=>{let e=X();return{title:`4×4 逻辑提速`,subtitle:`空 7 格`,size:4,mode:`number`,solution:e,puzzle:Q(e,7)}})(),(()=>{let e=Z();return{title:`6×6 大班六宫格 A`,subtitle:`2×3 宫 · 空 11 格`,size:6,mode:`number`,solution:e,puzzle:Q(e,11)}})(),(()=>{let e=Z();return{title:`6×6 大班六宫格 B`,subtitle:`2×3 宫 · 空 13 格`,size:6,mode:`number`,solution:e,puzzle:Q(e,13)}})()],s=o.map((e,t)=>{let n=e.solution.map(t=>t.map(t=>e.mode===`icon`?ut[t].name[0]:String(t)).join(``)).join(` / `);return`<span><b>关${t+1}:</b> ${q(n)}</span>`}).join(``);return`<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8" />
<title>${S} · A4 儿童数独闯关纸 - ${q(r)}</title>
<style>
  @page { size: A4 portrait; margin: 11mm; }
  * { box-sizing: border-box; }
  body { margin: 0; font-family: "PingFang SC", "Microsoft YaHei", "KaiTi", sans-serif; color: #3a2a1a; background: #fff; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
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
    <span style="font-size:12.5px;color:#6b5843;align-self:center;">建议缩放选 100% · 支持黑白 / 彩打</span>
  </div>
  <div class="sheet">
    <div class="head">
      <h1>${S} · 儿童逻辑数独闯关纸</h1>
      <div class="meta">小侦探：${q(r)} &nbsp;｜&nbsp; ${q(a)} &nbsp;｜&nbsp; ${q(i)}</div>
    </div>
    <div class="rule">
      <span><strong>小鹿口诀：</strong>每一行（háng）、每一列、每一粗线小宫格里，图案或数字都只能出现 1 次！</span>
      <span class="rule-stars">完成涂色：☆ ☆ ☆ ☆</span>
    </div>
    <div class="grid2">
      ${o.map((e,t)=>mt(e,t)).join(``)}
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
  ${n?`<script>window.addEventListener('load', () => setTimeout(() => window.print(), 280))<\/script>`:``}
</body>
</html>`}function gt(){let e=_e.map(e=>({key:`decodable:${e.id}`,source:`decodable`,id:e.id,title:e.title,badge:`自己读 · L${e.tier}`})),t=he.map(e=>({key:`bedtime:${e.id}`,source:`bedtime`,id:e.id,title:e.title,badge:`晚安绘本 · L${e.level}`})),n=ve.map(e=>({key:`english:${e.id}`,source:`english`,id:e.id,title:`${e.title} · ${e.zhTitle}`,badge:`英语 CVC · ${e.vowelBadge}`}));return[...e,...t,...n]}function _t(e,t){let n=`panel panel-${e.kind}${t?` inv`:``}`;return e.kind===`cover`?`<div class="${n}">
      <div class="p-inner cover-inner">
        <div class="cv-brand">${S} · 口袋折页小绘本</div>
        ${st(e.imgUrl)?`<div class="cv-img"><img src="${q(e.imgUrl)}" alt="" /></div>`:``}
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
      ${st(e.imgUrl)?`<div class="pg-img"><img src="${q(e.imgUrl)}" alt="" /></div>`:``}
      <div class="pg-text-wrap">
        <div class="pg-text${e.isEnglish?` pg-text-en`:``}">${q(e.text||``)}</div>
        ${e.subText?`<div class="pg-sub">${q(e.subText)}</div>`:``}
      </div>
    </div>
  </div>`}function vt(e){let{bookKey:t,autoPrint:n}=e,r=(e.childName||``).replace(/\s+/g,` `).trim()||`宝贝`,i=(e.dateKey||``).trim()||`今日`,[a,o]=t.split(`:`),s=`呦呦的魔法小书`,c,l=[],u;if(a===`english`){let e=ve.find(e=>e.id===o)??ve[0];s=`${e.title}（${e.zhTitle}）`,c={kind:`cover`,heading:e.title,isEnglish:!0,text:`${e.zhTitle} · ${e.vowelBadge}`,imgUrl:J(j(e)),meta:`Little Reader: ${r} · ${i}`};let t=e.pages.slice(0,5).map((t,n)=>({kind:`page`,pageNo:`${n+1} / 6`,heading:t.heading,text:t.en,subText:t.zh,isEnglish:!0,imgUrl:J(A(e,n))})),n={kind:`activity`,pageNo:`6 / 6`,heading:`Phonics 拼读词宝藏 & 小画板`,text:`CVC Words: ${e.targetWords.join(` · `)}`,extraNote:`本册自然拼读：${e.vowelBadge} · 爸爸妈妈点赞签名：________`};l=[...t,n],u={kind:`back`,text:`I can read! 本册自然拼读核心词：${e.targetWords.slice(0,6).join(` · `)}`,meta:`${S}（mgis.top）· 英语 CVC 屏下口袋书`}}else if(a===`bedtime`){let e=he.find(e=>e.id===o)??he[0];s=e.title,c={kind:`cover`,heading:e.title,text:e.subtitle,imgUrl:J(O(e.id)),meta:`小小读者：${r} · ${i}`};let t=e.pages.slice(0,4).map((t,n)=>({kind:`page`,pageNo:`${n+1} / 6`,heading:t.heading,text:t.text,imgUrl:J(D(e.id,n))})),n={kind:`activity`,pageNo:`5 / 6`,heading:`今晚亲子悄悄话`,text:e.coReadingQuestion,extraNote:`复述引导：${e.retellPrompt}`},a={kind:`activity`,pageNo:`6 / 6`,heading:`核心字宝藏 & 小画板`,text:`本册认字：${e.focusChars.join(`  `)}`,extraNote:`爸爸妈妈陪读签名：______________`};l=[...t,n,a],u={kind:`back`,text:`晚安好梦！本册收录「${e.focusChars.slice(0,6).join(`、`)}」等温暖汉字。`,meta:`${S}（mgis.top）· 亲子屏下共读纪念`}}else{let e=_e.find(e=>e.id===o)??_e[0];s=e.title,c={kind:`cover`,heading:e.title,text:e.subtitle,imgUrl:J(k(e)),meta:`小小读者：${r} · ${i}`},l=Array.from({length:6},(t,n)=>{let r=e.pages[n];return r?{kind:`page`,pageNo:`${n+1} / 6`,heading:r.heading,text:r.text,imgUrl:J(ge(e,n))}:{kind:`activity`,pageNo:`${n+1} / 6`,heading:`小小故事大王`,text:e.retellPrompt,extraNote:`本册核心字：${e.focusChars.join(` `)}`}}),u={kind:`back`,text:`我能自己读完啦！核心生字：${e.focusChars.join(` · `)}`,meta:`${S}（mgis.top）· 亲子屏下共读纪念`}}let d=[l[5],l[4],l[3],l[2]],f=[u,c,l[0],l[1]];return`<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8" />
<title>${S} · A4 绘本折页迷你书《${q(s)}》</title>
<style>
  @page { size: A4 landscape; margin: 6mm; }
  * { box-sizing: border-box; }
  body { margin: 0; font-family: "KaiTi", "STKaiti", "PingFang SC", "Microsoft YaHei", sans-serif; color: #3a2a1a; background: #fff; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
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
    ${d.map(e=>_t(e,!0)).join(``)}
    ${f.map(e=>_t(e,!1)).join(``)}
  </main>
  ${n?`<script>window.addEventListener('load', () => setTimeout(() => window.print(), 450))<\/script>`:``}
</body>
</html>`}function $(e){return e.replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`).replace(/"/g,`&quot;`).replace(/'/g,`&#39;`)}var yt=`<svg viewBox="0 0 48 48" width="38" height="38" aria-hidden="true">
  <polygon points="24,4 29.8,16.5 43.5,18.2 33.4,27.6 36.1,41.2 24,34.4 11.9,41.2 14.6,27.6 4.5,18.2 18.2,16.5"
    fill="#fffdf7" stroke="#c88a2e" stroke-width="2.6" stroke-linejoin="round" />
</svg>`;function bt(e){let t=E(e.band),n=me(e.band),r=e.hanziItems.slice(0,6),i=e.games.slice(0,2),a=n.map((e,t)=>`
      <div class="stop-card">
        <div class="stop-top">
          <span class="stop-badge">${$(e.step)}</span>
          <span class="stop-num">0${t+1}</span>
        </div>
        <div class="stop-title">${$(e.title)}</div>
        <p class="stop-task">${$(e.task)}</p>
        <div class="stop-stamp">
          ${yt}
          <div class="stamp-meta">
            <div class="stamp-line">□ 已经完成啦！</div>
            <div class="stamp-sub">给大星星涂上喜欢的颜色</div>
          </div>
        </div>
      </div>`).join(``),o=r.length?r.map(e=>`
      <div class="hz-card">
        <div class="hz-py">${$(e.pinyin)}</div>
        <div class="hz-char">${$(e.char)}</div>
        <div class="hz-word">${$(e.word)}</div>
        <div class="hz-check">□ 找到啦</div>
      </div>`).join(``):`<div class="hz-card" style="grid-column:1 / -1;padding:3mm 4mm;"><div class="hz-word" style="margin:0;">出门散步或逛超市时，和宝贝一起找 3 个路牌上的熟悉汉字并打勾吧！</div></div>`,s=i.map(e=>`
      <div class="game-item">
        <div class="game-head">
          <span class="game-title">${$(e.title)}</span>
          <span class="game-scene">${$(e.scene)}</span>
        </div>
        <p class="game-desc">${$(e.howToPlay)}</p>
        <p class="game-line">可以直接说：${$(e.parentLine)}</p>
      </div>`).join(``),c=e.childName.trim()||`宝贝`;return`<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8" />
<title>${$(S)} · 周末亲子寻宝打卡单 - ${$(c)}</title>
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
        <h1>${$(S)} · 周末亲子寻宝打卡单<span class="pill">${$(t.label)} · ${$(t.ageRange)}</span></h1>
      </div>
      <div class="info">宝贝：${$(c)} &nbsp;&nbsp; 日期：${$(e.dateKey)}</div>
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

    <div class="foot">${$(S)} · 线上 10 分钟 + 线下 20 分钟 · 100% 离线零广告亲子陪伴工坊</div>
  </div>
  ${e.autoPrint?`<script>window.addEventListener('load', () => setTimeout(() => window.print(), 250))<\/script>`:``}
</body>
</html>`}var xt={"data-pet-avoid":``,class:`flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5`},St={class:`min-w-0 flex-1`},Ct={class:`font-display text-lg sm:text-xl text-ink-900 inline-flex items-center gap-1.5`},wt={key:0,"data-copybook-junior-tip":``,class:`rounded-2xl bg-butter-200/65 border border-butter-400/75 px-3 py-1.5 text-xs font-display text-ink-900 leading-relaxed`},Tt={"data-workshop-smart-pick":``,class:`rounded-2xl bg-gradient-to-r from-mint-200/55 via-cream-50 to-butter-200/50 border-2 border-mint-400/75 px-3 py-2.5 flex items-center justify-between gap-2.5 flex-wrap`},Et={class:`min-w-0 flex-1`},Dt={class:`flex items-center gap-1.5 flex-wrap`},Ot={class:`font-display text-xs sm:text-sm text-ink-900`},kt={class:`text-[11.5px] sm:text-xs text-ink-600 mt-0.5 leading-snug`},At={class:`flex items-center gap-1.5 flex-wrap`,role:`tablist`,"aria-label":`按场景筛选 A4 打印模板`},jt=[`data-workshop-cat`,`aria-selected`,`onClick`],Mt={class:`grid grid-cols-2 sm:grid-cols-3 gap-x-2.5 gap-y-3 sm:gap-x-3 sm:gap-y-3.5`},Nt=[`aria-label`],Pt={class:`sm:hidden`},Ft={class:`hidden sm:inline`},It={key:1,"data-phonics-cards-options":``,class:`rounded-2xl bg-island-200/35 border border-island-400/65 p-3 flex flex-col gap-2.5`},Lt={class:`grid grid-cols-2 gap-1.5 sm:gap-2`},Rt={key:0,class:`flex flex-wrap items-center gap-1.5`},zt=[`data-phonics-pinyin-level`,`onClick`],Bt={key:1,class:`flex flex-wrap items-center gap-1.5`},Vt=[`data-phonics-en-vowel`,`onClick`],Ht={class:`text-[11px] sm:text-xs text-ink-700 leading-relaxed`},Ut={key:2,"data-poetry-poster-options":``,class:`rounded-2xl bg-plum-200/35 border border-plum-400/65 p-3 flex flex-col gap-2.5`},Wt={class:`grid grid-cols-2 gap-1.5 sm:gap-2`},Gt={key:0,class:`flex flex-wrap items-center gap-1.5`},Kt=[`data-poetry-chapter`,`onClick`],qt={class:`text-[11px] sm:text-xs text-ink-700 leading-relaxed`},Jt={key:3,"data-clock-craft-options":``,class:`rounded-2xl bg-sky-200/35 border border-sky-400/70 p-3 flex flex-col gap-2.5`},Yt={class:`grid grid-cols-2 gap-1.5 sm:gap-2`},Xt={key:0,class:`grid grid-cols-3 gap-1.5 sm:gap-2`},Zt={key:1,class:`grid grid-cols-2 gap-1.5 sm:gap-2`},Qt={class:`text-[11.5px] sm:text-xs text-ink-600 leading-relaxed`},$t={key:4,"data-habit-21-options":``,class:`rounded-2xl bg-mint-200/35 border border-mint-500/65 p-3 flex flex-col gap-2.5`},en={class:`grid grid-cols-3 gap-1.5 sm:gap-2`},tn={class:`rounded-xl bg-cream-50/95 border border-mint-400/60 p-2.5 flex flex-col gap-1.5`},nn={class:`flex items-center justify-between gap-2 flex-wrap`},rn={class:`font-display text-xs text-ink-900 inline-flex items-center gap-1`},an={class:`grid grid-cols-1 sm:grid-cols-3 gap-1.5`},on={class:`flex flex-col gap-0.5 text-[11px] font-display text-ink-700`},sn=[`placeholder`],cn={class:`flex flex-col gap-0.5 text-[11px] font-display text-ink-700`},ln=[`placeholder`],un={class:`flex flex-col gap-0.5 text-[11px] font-display text-ink-700`},dn=[`placeholder`],fn={key:5,"data-treasure-hunt-preview":``,class:`rounded-2xl bg-butter-200/35 border border-butter-400/80 p-3 flex flex-col gap-2.5`},pn={class:`grid grid-cols-3 gap-1.5 sm:gap-2`},mn={class:`grid grid-cols-1 sm:grid-cols-2 gap-2`},hn={class:`flex items-center justify-between gap-2`},gn={class:`font-display text-xs text-ink-900`},_n={class:`text-[11.5px] text-ink-600 leading-snug text-balance`},vn={class:`rounded-xl bg-cream-50/90 border border-butter-300/80 px-2.5 py-2 flex flex-col gap-1.5`},yn={class:`flex items-center justify-between gap-2`},bn={class:`font-display text-[11.5px] text-ink-800 inline-flex items-center gap-1`},xn={"data-weekend-hunt-bonus-list":``,class:`grid grid-cols-1 sm:grid-cols-2 gap-1.5`},Sn={class:`px-1.5 py-0.5 rounded-full bg-cream-50 border border-butter-400/70 font-display text-[10px] text-ink-800 shrink-0 whitespace-nowrap`},Cn={class:`font-display text-ink-900 truncate`},wn={class:`flex items-center justify-between gap-2 flex-wrap pt-0.5`},Tn={class:`text-[11.5px] font-display text-ink-700`},En={key:6,"data-math-worksheet-options":``,class:`rounded-2xl bg-mint-200/35 border border-mint-400/70 p-3 flex flex-col gap-2`},Dn={class:`grid grid-cols-3 gap-1.5 sm:gap-2`},On={class:`sm:hidden`},kn={class:`hidden sm:inline`},An={class:`sm:hidden`},jn={class:`hidden sm:inline`},Mn={class:`sm:hidden`},Nn={class:`hidden sm:inline`},Pn={class:`text-[11.5px] sm:text-xs text-ink-600 leading-relaxed`},Fn={class:`text-coral-600`},In={key:7,"data-mini-book-options":``,class:`rounded-2xl bg-butter-200/35 border border-butter-400/75 p-3 flex flex-col gap-2`},Ln={class:`font-display text-xs sm:text-sm text-ink-900 flex items-center gap-1.5`},Rn={"data-mini-book-filter-bar":``,class:`grid grid-cols-4 gap-1.5`,role:`tablist`,"aria-label":`按绘本馆筛选折页迷你书`},zn=[`data-mini-book-cat`,`aria-selected`,`onClick`],Bn={class:`sm:hidden`},Vn={class:`hidden sm:inline`},Hn=[`value`],Un={key:8,"data-unwritten-hanzi-preview":``,class:`rounded-2xl bg-coral-200/25 border border-coral-300/75 p-3 flex flex-col gap-2`},Wn={class:`flex items-center justify-between gap-2 flex-wrap`},Gn={class:`font-display text-xs sm:text-sm text-ink-900 inline-flex items-center gap-1.5`},Kn={key:0,"data-unwritten-wrong-badge":``,class:`px-2 py-0.5 rounded-full bg-coral-200/90 border border-coral-400/80 font-display text-[11px] text-coral-700 whitespace-nowrap`},qn={key:1,class:`text-[11px] font-display text-ink-500 whitespace-nowrap`},Jn={class:`grid grid-cols-6 sm:grid-cols-12 gap-1.5`},Yn={class:`text-[9.5px] font-sans text-ink-500 leading-none`},Xn={class:`font-display text-base sm:text-lg leading-tight`},Zn={key:0,class:`absolute -top-1 -right-1 px-1 rounded-full bg-coral-500 text-white text-[9px] font-display leading-[13px]`},Qn={key:9,class:`flex flex-col sm:flex-row items-stretch sm:items-center gap-2 py-0.5`},$n={key:10,class:`flex gap-1.5 overflow-x-auto no-scrollbar py-0.5`},er=[`onClick`],tr={key:11,class:`grid grid-cols-2 sm:flex gap-2 py-0.5`},nr={key:12,class:`grid grid-cols-2 sm:flex gap-2 py-0.5`},rr={key:13,role:`status`,class:`text-xs sm:text-sm font-display text-mint-700`},ir={key:0,"data-worksheet-preview-modal":``,class:`flex flex-col gap-2.5`},ar={class:`flex items-center justify-between gap-2 flex-wrap`},or={class:`text-xs text-ink-600 leading-snug`},sr=[`srcdoc`,`title`],cr={key:0,"data-worksheet-modal-status":``,role:`status`,class:`text-xs font-display text-mint-700 text-center leading-snug`},lr=d({__name:`ParentPrintWorkshopPanel`,props:{profile:{},initialKind:{}},setup(d,{expose:ue}){let T=d,E=te(),D=l(T.initialKind??(E.ageBand===`junior`?`digits`:`hanzi-unwritten`)),O=l(`all`),he=[{id:`all`,label:`全部模板`,count:16,defaultKind:`hanzi-unwritten`},{id:`writing`,label:`描红字帖`,count:6,defaultKind:`hanzi-unwritten`},{id:`math`,label:`数感逻辑`,count:4,defaultKind:`math-nofinger`},{id:`play`,label:`墙贴桌游书`,count:6,defaultKind:`mini-book`}],ge={name:`writing`,"hanzi-unwritten":`writing`,"hanzi-group":`writing`,digits:`writing`,pinyin:`writing`,english:`writing`,"math-nofinger":`math`,"math-board":`math`,sudoku:`math`,"clock-craft":`math`,"hanzi-cards":`play`,"mini-book":`play`,"treasure-hunt":`play`,"habit-21":`play`,"poetry-poster":`play`,"phonics-cards":`play`};function k(e){return O.value===`all`||ge[e]===O.value}function _e(e){if(O.value=e,w(`wood-tap`,{pitch:1.04}),e!==`all`&&ge[D.value]!==e){if(e===`writing`&&E.ageBand===`junior`)D.value=`digits`;else{let t=he.find(t=>t.id===e);t&&(D.value=t.defaultKind)}}}c(()=>T.initialKind,e=>{e&&(D.value=e,k(e)||(O.value=`all`))});let A=l(E.ageBand),j=gt(),ve=l(`all`),M={all:j.length,decodable:j.filter(e=>e.source===`decodable`).length,bedtime:j.filter(e=>e.source===`bedtime`).length,english:j.filter(e=>e.source===`english`).length},ye=m(()=>ve.value===`all`?j:j.filter(e=>e.source===ve.value)),be=l(j[0]?.key??`decodable:youyou-wind-mill`);c(ye,e=>{e.length>0&&!e.some(e=>e.key===be.value)&&(be.value=e[0].key)});let xe=l(oe[0]),Ce=l(`first`),we=l(`first`),N=l(`reading`),Te=l(``),P=l([``,``,``]),F=l(`craft`),De=l(`blank`),I=l(`star-map`),Oe=l(`all`),ke=l(1),Ae=[{value:`all`,label:`全 58 首`},{value:`自然四季`,label:`自然四季`},{value:`山河明月`,label:`山河明月`},{value:`童趣田园`,label:`童趣田园`},{value:`咏物情思`,label:`咏物情思`},{value:`送别佳节`,label:`送别佳节`},{value:`边塞豪情`,label:`边塞豪情`}],je=null;async function Ne(){return je||=(await re(()=>import(`./data-curriculum-CeyCz9r3.js`).then(e=>e.v),__vite__mapDeps([0,1]),import.meta.url)).POEMS,je}let L=l(`pinyin-poker`),R=l(0),Pe=l(`all`),Fe=l(1),Ie=l(1),Le=[{value:0,label:`全三关混选`},{value:1,label:`第 1 关·单韵母`},{value:2,label:`第 2 关·复韵母`},{value:3,label:`第 3 关·鼻韵母`}],Re=[{value:`all`,label:`全元音混排`},{value:`ae`,label:`短音 a / e`},{value:`iou`,label:`短音 i / o / u`},{value:`blend`,label:`进阶组合音`}],ze=null;async function Ve(){return ze||=(await re(()=>import(`./data-curriculum-CeyCz9r3.js`).then(e=>e.l),__vite__mapDeps([0,1]),import.meta.url)).PINDU_LEVELS,ze}let z=l(``),B=l(``),He=l(null),Ue=l(null),We=l(null),Ke=l(460),qe=null,V=l(null),H=0,U=!1,Je=m(()=>{let e=!!V.value?.isLandscape,t=e?1122:824,n=e?794:1164,r=Math.min(1,Math.max(.24,Ke.value/t));return{paperW:t,paperH:n,scale:r,scaledW:Math.round(t*r),scaledH:Math.round(n*r)}});function Ye(){let e=We.value;if(!e)return;let t=Math.floor(e.clientWidth-16);t>180&&(Ke.value=t)}function Xe(){qe&&=(qe.disconnect(),null)}c(()=>!!V.value,async e=>{Xe(),e&&(await i(),!U&&V.value&&(Ye(),We.value&&typeof ResizeObserver<`u`&&(qe=new ResizeObserver(()=>Ye()),qe.observe(We.value))))}),c(()=>[D.value,T.profile.id],()=>{H+=1,V.value=null}),c(()=>T.profile.id,()=>{B.value=``,z.value=``,Te.value=``,P.value=[``,``,``],Y.value=0,ke.value=1,Fe.value=1,Ie.value=1}),r(()=>{U=!0,H+=1,Xe(),V.value=null});let Ze=new Map(C.map(e=>[e.char,e])),W=m(()=>{let e=(T.profile.wrongBook??[]).filter(e=>e.subject===`hanzi`&&!e.graduated).slice().sort((e,t)=>t.wrongCount-e.wrongCount),t=new Set,n=[];for(let r of e){let e=!1;for(let i of r.answer){let r=Ze.get(i);r&&!t.has(r.char)&&(t.add(r.char),n.push(r),e=!0)}if(!e)for(let e of r.prompt){let r=Ze.get(e);if(r&&!t.has(r.char)){t.add(r.char),n.push(r);break}}}return n}),$e=m(()=>new Set(W.value.map(e=>e.char))),G=m(()=>{let e=new Set(T.profile.hanziWritten??[]),t=new Set,n=[],r=e=>{for(let r of e){if(n.length>=12)return;t.has(r.char)||(t.add(r.char),n.push(r))}};return r(W.value),r(C.filter(t=>!e.has(t.char))),r(C),n}),et=m(()=>G.value.filter(e=>$e.value.has(e.char)).length),K=m(()=>{if(W.value.length>0)return{kind:`hanzi-unwritten`,title:`待练汉字 (12字) 专属字帖`,reason:`错题本里有 ${W.value.length} 个待巩固生字，印一张贴书桌睡前描 2 分钟记得最牢`,cta:`直接预览 →`};if(E.ageBand===`junior`)return{kind:`math-nofinger`,title:`脱指心算数感纸（小班 5 格阵）`,reason:`小班先保护小手精细肌肉，看点识数、圈圈涂涂最容易建立真数感`,cta:`直接预览 →`};let e=le(T.profile,E.ageBand);return e.domain===`math`?{kind:`math-nofinger`,title:`脱指心算数感纸`,reason:`最近数感闯关正处在提速期，饭后用 10 格阵练 5 分钟告别掰手指`,cta:`直接预览 →`}:e.domain===`pinyin`?{kind:`phonics-cards`,phonicsMode:`pinyin-poker`,title:`汉语拼音声韵母扑克 (16 张)`,reason:`拼读和声调正在爬坡，剪开当餐桌翻牌小游戏，笑着就把两拼音节拼顺啦`,cta:`直接预览 →`}:e.domain===`english`?{kind:`phonics-cards`,phonicsMode:`english-cvc`,title:`英语 CVC 词族翻翻牌 (16 张)`,reason:`双语磨耳正在升温，剪成餐桌自然拼读小卡牌，全家玩 2 分钟零屏幕互动`,cta:`直接预览 →`}:{kind:`hanzi-cards`,title:`识字剪贴配对卡`,reason:`识字量稳步上升，把熟字剪下来贴在家里门窗或冰箱上，生活里天天见最不忘`,cta:`直接预览 →`}});async function tt(){let e=K.value;e.phonicsMode&&(L.value=e.phonicsMode),k(e.kind)||(O.value=`all`),D.value=e.kind,await i(),await pt()}function nt(){k(`hanzi-unwritten`)||(O.value=`all`),D.value=`hanzi-unwritten`,w(`wood-tap`,{pitch:1.02}),He.value?.scrollIntoView({behavior:`smooth`,block:`start`})}function rt(){k(`treasure-hunt`)||(O.value=`all`),D.value=`treasure-hunt`,w(`wood-tap`,{pitch:1.02}),He.value?.scrollIntoView({behavior:`smooth`,block:`start`})}function it(){k(`habit-21`)||(O.value=`all`),D.value=`habit-21`,w(`wood-tap`,{pitch:1.02}),He.value?.scrollIntoView({behavior:`smooth`,block:`start`})}ue({focusHanziUnwritten:nt,focusTreasureHunt:rt,focusHabitChart:it});let at={reading:[`周末去公园散步喂小鸭 / 自选今晚睡前故事`,`和爸妈一起动手做水果拼盘或小点心`,`树屋共读小冠军 · 自选 1 本新绘本`],habits:[`当一次家庭小主厨，自选今晚一道菜`,`周末户外野餐或骑小车大探险`,`树屋自律小英雄 · 兑换 1 张特别心愿券`],custom:[`挑 1 个喜欢的家庭零屏幕小游戏`,`和爸妈一起做顿周末仪式感早餐`,`达成 21 天约定 · 兑现 1 个大心愿`]},q=m(()=>{let e=(T.profile.wishList??[]).filter(e=>e.enabled&&e.title.trim()).slice().sort((e,t)=>e.cost-t.cost).map(e=>e.title.trim()),t=at[N.value];return[P.value[0].trim()||e[0]||t[0],P.value[1].trim()||e[1]||t[1],P.value[2].trim()||e[2]||t[2]]}),st=m(()=>me(A.value)),J=m(()=>{let e=[...T.profile.hanziKnown??[]].reverse(),t=[],n=new Set,r=e=>{!e||t.length>=6||n.has(e.char)||(n.add(e.char),t.push(e))};for(let t of e)r(Ze.get(t));let i=A.value===`junior`?C.slice(0,24):A.value===`middle`?C.slice(0,60):C;for(let e of i)r(e);return t}),Y=l(0),ct=m(()=>{let e=A.value,t=st.value.map(e=>`${e.title}${e.task}`).join(``),n=new Set([`math-all-market`,`pinyin-all-bath`,`stories-all-car`,`brain-all-shadow`]),r=se.filter(t=>t.bands.includes(e)),i=r.filter(e=>{let n=e.title.replace(/[（(].*?[）)]/g,``).trim();return!n||!t.includes(n.slice(0,4))}),a=[],o=new Set;for(let e of[...i.filter(e=>n.has(e.id)),...i.filter(e=>!n.has(e.id)),...r])o.has(e.id)||(o.add(e.id),a.push(e));if(a.length<=2)return a;let s=Y.value*2%a.length,c=[...a.slice(s),...a.slice(0,s)],l=[],u=new Set;for(let e of c){if(l.length>=2)break;u.has(e.axisKey)||(u.add(e.axisKey),l.push(e))}return l.length>=2?l:c.slice(0,2)});function lt(){Y.value+=1,w(`page-rustle`,{pitch:1.06})}let ut=m(()=>D.value===`math-nofinger`?`预览并打印数感纸`:D.value===`hanzi-cards`?`预览并打印剪贴卡`:D.value===`math-board`?`预览并打印桌游盘`:D.value===`sudoku`?`预览并打印数独纸`:D.value===`mini-book`?`预览并打印折页小绘本`:D.value===`treasure-hunt`?`预览并打印寻宝打卡单`:D.value===`habit-21`?`预览并打印 21 天墙贴`:D.value===`clock-craft`?F.value===`routine`?`预览并打印作息时钟墙贴`:`预览并打印手工纸钟练习`:D.value===`poetry-poster`?I.value===`bookmarks`?`预览并打印 6 枚古诗签`:`预览并打印 58 首古诗星图`:D.value===`phonics-cards`?L.value===`english-cvc`?`预览并打印 16 张英语拼读牌`:`预览并打印 16 张拼音扑克`:`预览并打印字帖`);c(()=>E.ageBand,e=>{A.value=e});let X=m(()=>[...(B.value.trim()||T.profile.realName?.trim()||T.profile.name?.trim()||`小豆豆`).trim()].slice(0,12).join(``)||`小豆豆`);function Z(e){return e.replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`).replace(/"/g,`&quot;`).replace(/'/g,`&#39;`)}function dt(e){let t=`<style>@media screen{.toolbar,.no-print{display:none!important;}html,body{margin:0!important;padding:12px 14px!important;background:#ffffff!important;overflow:hidden!important;}}</style>`;return e.includes(`</head>`)?e.replace(`</head>`,`${t}</head>`):`${t}${e}`}function ft(e,t=250){let n=`<script>window.addEventListener('load', () => setTimeout(() => window.print(), ${t}))<\/script>`;return e.includes(`</body>`)?e.replace(`</body>`,`${n}\n</body>`):`${e}${n}`}function Q(e,t){let n=T.profile,r=``,i=``;if(D.value===`name`){let e=X.value;B.value.trim()&&E.setRealName(B.value.trim());let t=[...e].filter(e=>/\p{Script=Han}/u.test(e)).slice(0,6),n=t.length?t:[...e].slice(0,6);r=`宝贝专属姓名田字格描红 ·「${e}」（先练单字笔顺，再整行连写姓名）`,i=`${n.map((e,t)=>{let n=C.find(t=>t.char===e),r=Array.from({length:8},(t,n)=>`<div class="cell tzg">${n===0?`<span class="ch model">${Z(e)}</span>`:n<=3?`<span class="ch ghost">${Z(e)}</span>`:``}</div>`).join(``);return`
          <div class="row">
            <div class="meta">
              <div class="py">${Z(n?.pinyin||`第 ${t+1} 字`)}</div>
              <div class="wd">单字精练</div>
            </div>
            <div class="cells">${r}</div>
          </div>`}).join(``)}<div style="border-top: 1.5px dashed #d6c5a5; margin: 4mm 0;"></div>${Array.from({length:4},(e,t)=>{let r=Array.from({length:8},(e,r)=>{let i=n[r%n.length],a=t===0?`model`:t<=2?`ghost`:``;return`<div class="cell tzg">${a?`<span class="ch ${a}">${Z(i)}</span>`:``}</div>`}).join(``);return`
        <div class="row">
          <div class="meta">
            <div class="py">姓名连写</div>
            <div class="wd">${t===0?`范字`:t<=2?`描红`:`独立写`}</div>
          </div>
          <div class="cells">${r}</div>
        </div>`}).join(``)}`}else if(D.value===`hanzi-unwritten`||D.value===`hanzi-group`){let e=D.value===`hanzi-unwritten`?G.value:C.filter(e=>e.group===xe.value).slice(0,12),t=e.length?e:C.slice(0,12),n=$e.value,a=D.value===`hanzi-unwritten`?t.filter(e=>n.has(e.char)).length:0;r=D.value===`hanzi-unwritten`?a>0?`汉字田字格描红 · 智能精选待练 12 字（已优先纳入待巩固 ${a} 字）`:`汉字田字格描红 · 智能精选待练 12 字`:`汉字田字格描红 ·「${xe.value}」`,i=t.map(e=>{let t=D.value===`hanzi-unwritten`&&n.has(e.char),r=Array.from({length:8},(t,n)=>`<div class="cell tzg">${n===0?`<span class="ch model">${Z(e.char)}</span>`:n<=3?`<span class="ch ghost">${Z(e.char)}</span>`:``}</div>`).join(``);return`
          <div class="row">
            <div class="meta">
              <div class="py">${Z(e.pinyin)}</div>
              <div class="wd">${Z(e.word)}${t?` · <b style="color:#b56b2a">重点练</b>`:``}</div>
            </div>
            <div class="cells">${r}</div>
          </div>`}).join(``)}else if(D.value===`digits`)r=`数字 0~10 与算术符号 · 标准日字格描红`,i=ie.map(e=>{let t=Array.from({length:8},(t,n)=>`<div class="cell rzg">${n===0?`<span class="ch model digit">${Z(e.symbol)}</span>`:n<=3?`<span class="ch ghost digit">${Z(e.symbol)}</span>`:``}</div>`).join(``);return`
        <div class="row">
          <div class="meta">
            <div class="py">${Z(e.name)}</div>
            <div class="wd">${Z(e.gridBadge)}</div>
          </div>
          <div class="cells">${t}</div>
        </div>`}).join(``);else if(D.value===`pinyin`){let e=Ce.value===`first`?ce.slice(0,13):ce.slice(13);r=Ce.value===`first`?`拼音基础字母 · 标准四线三格描红（上半本 · 13 个）`:`拼音基础字母 · 标准四线三格描红（下半本 · 13 个）`,i=e.map(e=>{let t=Array.from({length:7},(t,n)=>`<div class="cell fourline">${n===0?`<span class="ch model pyfont">${Z(e.symbol)}</span>`:n<=3?`<span class="ch ghost pyfont">${Z(e.symbol)}</span>`:``}</div>`).join(``);return`
          <div class="row">
            <div class="meta">
              <div class="py">${Z(e.symbol)}</div>
              <div class="wd">${Z(e.example)}</div>
            </div>
            <div class="cells">${t}</div>
          </div>`}).join(``)}else if(D.value===`english`){let e=we.value===`first`?ae.slice(0,13):ae.slice(13);r=we.value===`first`?`英语 ABC 大小写 · 标准四线三格描红（A–M 上半本）`:`英语 ABC 大小写 · 标准四线三格描红（N–Z 下半本）`,i=e.map(e=>{let t=`${e.upper}${e.lower}`,n=Array.from({length:6},(e,n)=>`<div class="cell fourline enline">${n===0?`<span class="ch model enfont">${Z(t)}</span>`:n<=2?`<span class="ch ghost enfont">${Z(t)}</span>`:``}</div>`).join(``);return`
          <div class="row">
            <div class="meta">
              <div class="py">${Z(e.upper)} ${Z(e.lower)}</div>
              <div class="wd">${Z(e.word)} · ${Z(e.zh)}</div>
            </div>
            <div class="cells">${n}</div>
          </div>`}).join(``)}let a=D.value===`math-nofinger`,o=D.value===`hanzi-cards`,s=D.value===`math-board`,c=D.value===`sudoku`,l=D.value===`mini-book`,u=D.value===`treasure-hunt`,d=D.value===`habit-21`,f=D.value===`clock-craft`,p=D.value===`poetry-poster`,m=D.value===`phonics-cards`,h=pe(),g=n.realName?.trim()||n.name?.trim()||`宝贝`,_=_=>{if(m)return ot({childName:g,band:A.value,mode:L.value,pinyinLevel:R.value,englishVowel:Pe.value,pinduLevels:t??[],discoveredSyllables:n.pinduDiscovered??[],knownEnglishIds:n.englishKnown??[],dateKey:h,rollSeed:Fe.value,autoPrint:_});if(p)return Qe({childName:g,band:A.value,mode:I.value,chapterFilter:Oe.value,poems:e??[],learnedIds:n.poemsLearned??[],dateKey:h,rollSeed:ke.value,autoPrint:_});if(f)return Be({childName:g,band:A.value,mode:F.value,routineStyle:De.value,dateKey:h,autoPrint:_});if(d)return Ge({childName:g,band:A.value,theme:N.value,customTitle:Te.value,dateKey:h,milestones:q.value,autoPrint:_});if(u)return bt({childName:g,band:A.value,dateKey:h,hanziItems:J.value,games:ct.value,autoPrint:_});if(a)return Me(g,A.value,h,_);if(c)return ht({childName:g,band:A.value,dateKey:h,autoPrint:_});if(l)return vt({childName:g,bookKey:be.value,dateKey:h,autoPrint:_});if(o){let e=new Set(n.hanziKnown??[]),t=A.value===`junior`?C.slice(0,36):A.value===`middle`?C.slice(0,84):C,r=new Set,i=[];for(let n of[W.value,t.filter(t=>!e.has(t.char)),t.filter(t=>e.has(t.char))])for(let e of n)r.has(e.char)||(r.add(e.char),i.push(e));return Se({childName:g,band:A.value,items:i,autoPrint:_})}return s?Ee({childName:g,band:A.value,autoPrint:_,rollSeed:Ie.value}):`<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8" />
<title>${S}描红字帖 - ${Z(g)}</title>
<style>
  @page { size: A4 portrait; margin: 12mm; }
  * { box-sizing: border-box; }
  body { margin: 0; font-family: "KaiTi", "STKaiti", "PingFang SC", "Microsoft YaHei", sans-serif; color: #3a2a1a; background: #fff; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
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
      <h1>${S} · 描红字帖</h1>
      <div class="info">姓名：${Z(g)} &nbsp;&nbsp; 日期：${h}</div>
    </div>
    <div class="sub">${Z(r)}（先看黑色范字，再沿浅色底字描红，最后在空格里独立写端正）</div>
    ${i}
  </div>
  ${_?`<script>window.addEventListener('load', () => setTimeout(() => window.print(), 250))<\/script>`:``}
</body>
</html>`},ee=m?L.value===`english-cvc`?`A4 英语 CVC 拼读翻翻牌`:`A4 汉语拼音拼读扑克牌`:p?I.value===`bookmarks`?`A4 古诗注音诗签`:`A4 古诗星图墙贴`:f?F.value===`routine`?`A4 一日作息时钟墙贴`:`A4 手工纸钟练习`:d?`A4 21 天打卡墙贴`:u?`A4 周末亲子寻宝打卡单`:a?`A4 脱指心算数感纸`:c?`A4 儿童数独闯关纸`:l?`A4 绘本折页迷你书`:o?`A4 识字剪贴配对卡`:s?`A4 树屋亲子桌游棋盘`:`A4 描红字帖`,v=_(!1),y=ft(v,l?450:250);return{label:ee,childName:g,dateKey:h,previewHtml:dt(v),downloadHtml:v,printHtml:y,isLandscape:l,rerollable:a||c||s||u||f&&F.value===`craft`||p&&I.value===`bookmarks`||m}}async function pt(){let e=++H,t=D.value,n=T.profile.id;w(`page-rustle`,{pitch:1.04}),z.value=``;try{let r=t===`poetry-poster`?await Ne():void 0,i=t===`phonics-cards`&&L.value===`pinyin-poker`?await Ve():void 0;if(U||e!==H||D.value!==t||T.profile.id!==n)return;let a=Q(r,i);V.value={...a,rollCount:1}}catch{if(U||e!==H)return;z.value=`打印模板资源加载受限，请稍后重试或刷新页面后再预览哦～`}}async function mt(){let e=V.value;if(!e)return;let t=++H,n=D.value,r=T.profile.id,i=e.rollCount+1;n===`treasure-hunt`&&(Y.value+=1),n===`poetry-poster`&&(ke.value+=1),n===`phonics-cards`&&(Fe.value+=1),n===`math-board`&&(Ie.value+=1),w(`page-rustle`,{pitch:1.1});try{let e=n===`poetry-poster`?await Ne():void 0,a=n===`phonics-cards`&&L.value===`pinyin-poker`?await Ve():void 0;if(U||t!==H||!V.value||D.value!==n||T.profile.id!==r)return;let o=Q(e,a);V.value={...o,rollCount:i}}catch{if(U||t!==H)return;z.value=`换新题加载受限，请稍后再点一次「换一套新题」哦～`}}function _t(){let e=V.value;if(!e)return;w(`marimba-star`,{pitch:1.06});let t=de(e.downloadHtml,[S,e.label,e.childName,e.dateKey]);z.value=`已保存离线打印页「${t}」，发到电脑或打印店双击即可打印 / 存 PDF！`}function $(){let e=V.value;if(!e)return;w(`page-rustle`,{pitch:1.04});let t=fe({preferNewWindow:!0,windowHtml:e.printHtml,iframe:Ue.value,printHtml:e.downloadHtml,fallbackFilenameParts:[S,e.label,e.childName,e.dateKey]});t.mode===`window`?z.value=`已在新窗口打开 ${e.label}，可直接打印或另存 PDF！`:t.mode===`download`?z.value=`当前浏览器暂不支持直接唤起打印，已自动保存离线打印页「${t.filename}」，发到电脑或打印店即可印制！`:z.value=`已直接唤起 ${e.label}打印 / 另存 PDF！`}function yt(){let e=V.value;if(!e)return;w(`marimba-star`,{pitch:1.04});let t=fe({iframe:Ue.value,printHtml:e.downloadHtml,fallbackFilenameParts:[S,e.label,e.childName,e.dateKey]});t.mode===`download`?z.value=`当前浏览器暂不支持直接唤起打印，已自动保存离线打印页「${t.filename}」，发到电脑或打印店即可印制！`:z.value=`已直接唤起 ${e.label}打印 / 另存 PDF！`}return(r,i)=>(h(),y(`section`,{ref_key:`workshopSectionEl`,ref:He,class:`kid-card p-4 sm:p-5 flex flex-col gap-3.5`},[p(`div`,xt,[p(`div`,St,[p(`h2`,Ct,[n(x,{name:`pen`,size:20,class:`shrink-0`}),i[47]||=p(`span`,null,`A4 字帖 · 数感纸 · 亲子桌游`,-1)]),i[48]||=p(`p`,{class:`text-xs sm:text-sm text-ink-400 mt-0.5 text-balance`},[u(` 线上 10 分钟 + 线下 20 分钟！离线生成字帖、`),p(`span`,{class:`whitespace-nowrap`},`脱指心算数感纸`),u(`、数独闯关纸与绘本折页迷你书 `)],-1)]),p(`button`,{type:`button`,"data-print-worksheet-btn":``,class:`hidden sm:inline-flex kid-btn kid-btn--mint !min-h-11 !px-5 !text-sm sm:!text-base shrink-0 w-auto`,onClick:pt},[n(x,{name:`book`,size:16}),p(`span`,null,o(ut.value),1)])]),b(E).ageBand===`junior`?(h(),y(`p`,wt,` 小班建议：3~4 岁小手精细肌肉仍在发育，推荐先打印「脱指心算数感纸（小班 5 格阵）」看点识数，或「识字剪贴配对卡 / 分合桌游盘」全家零屏幕互动，保护兴趣不强求工整哦。 `)):v(``,!0),p(`div`,Tt,[p(`div`,Et,[p(`div`,Dt,[i[49]||=p(`span`,{class:`px-2 py-0.5 rounded-full bg-mint-500 text-cream-50 font-display text-[11px] leading-tight whitespace-nowrap`},` ✦ 本周推荐先印 `,-1),p(`span`,Ot,o(K.value.title),1)]),p(`p`,kt,o(K.value.reason),1)]),p(`button`,{type:`button`,"data-workshop-smart-pick-btn":``,class:`kid-btn kid-btn--mint kid-btn--compact !min-h-8 !px-3 !text-xs whitespace-nowrap shrink-0`,onClick:tt},o(K.value.cta),1)]),p(`div`,At,[(h(),y(_,null,e(he,e=>p(`button`,{key:e.id,type:`button`,role:`tab`,"data-workshop-cat":e.id,"aria-selected":O.value===e.id,class:t([`min-h-8 px-2.5 py-1 rounded-full border font-display text-xs whitespace-nowrap transition-all active:scale-95`,O.value===e.id?`bg-mint-500 border-mint-600 text-cream-50 shadow-2xs`:`bg-cream-50 border-cream-300 text-ink-600 hover:border-mint-400`]),onClick:t=>_e(e.id)},o(e.label)+` (`+o(e.count)+`) `,11,jt)),64))]),p(`div`,Mt,[k(`name`)?(h(),y(`button`,{key:0,type:`button`,class:t([`kid-btn !min-h-10 !px-2.5 !text-xs sm:!text-sm`,D.value===`name`?`kid-btn--butter`:`kid-btn--ghost`]),onClick:i[0]||=e=>{D.value=`name`,B.value=d.profile.realName||d.profile.name,b(w)(`wood-tap`,{pitch:1.02})}},` 宝贝姓名专属帖 `,2)):v(``,!0),k(`hanzi-unwritten`)?(h(),y(`button`,{key:1,type:`button`,"data-worksheet-hanzi-unwritten":``,class:t([`kid-btn relative !min-h-10 !px-2.5 !text-xs sm:!text-sm whitespace-nowrap`,D.value===`hanzi-unwritten`?`kid-btn--coral`:`kid-btn--ghost`]),onClick:i[1]||=e=>{D.value=`hanzi-unwritten`,b(w)(`wood-tap`,{pitch:1.02})}},[i[50]||=p(`span`,null,`待练汉字 (12字)`,-1),W.value.length>0?(h(),y(`span`,{key:0,"data-worksheet-wrong-badge":``,class:`absolute -top-2 -right-1.5 px-1.5 h-4 rounded-full bg-butter-200 border border-coral-500 font-display text-[10px] leading-none text-coral-700 inline-flex items-center justify-center shadow-2xs`,"aria-label":`含错题本 ${W.value.length} 个生字`},`错`+o(W.value.length),9,Nt)):v(``,!0)],2)):v(``,!0),k(`hanzi-group`)?(h(),y(`button`,{key:2,type:`button`,class:t([`kid-btn !min-h-10 !px-2.5 !text-xs sm:!text-sm`,D.value===`hanzi-group`?`kid-btn--coral`:`kid-btn--ghost`]),onClick:i[2]||=e=>{D.value=`hanzi-group`,b(w)(`wood-tap`,{pitch:1.02})}},` 按阶段选汉字 `,2)):v(``,!0),k(`digits`)?(h(),y(`button`,{key:3,type:`button`,class:t([`kid-btn !min-h-10 !px-2.5 !text-xs sm:!text-sm`,D.value===`digits`?`kid-btn--island`:`kid-btn--ghost`]),onClick:i[3]||=e=>{D.value=`digits`,b(w)(`wood-tap`,{pitch:1.02})}},` 数字 0~10 日字格 `,2)):v(``,!0),k(`pinyin`)?(h(),y(`button`,{key:4,type:`button`,class:t([`kid-btn !min-h-10 !px-2.5 !text-xs sm:!text-sm`,D.value===`pinyin`?`kid-btn--sky`:`kid-btn--ghost`]),onClick:i[4]||=e=>{D.value=`pinyin`,b(w)(`wood-tap`,{pitch:1.02})}},` 拼音四线三格 `,2)):v(``,!0),k(`english`)?(h(),y(`button`,{key:5,type:`button`,class:t([`kid-btn !min-h-10 !px-2.5 !text-xs sm:!text-sm`,D.value===`english`?`kid-btn--plum`:`kid-btn--ghost`]),onClick:i[5]||=e=>{D.value=`english`,b(w)(`wood-tap`,{pitch:1.02})}},` 英语 ABC 四线三格 `,2)):v(``,!0),k(`math-nofinger`)?(h(),y(`button`,{key:6,type:`button`,"data-worksheet-math-nofinger":``,class:t([`kid-btn !min-h-10 !px-2.5 !text-xs sm:!text-sm whitespace-nowrap`,D.value===`math-nofinger`?`kid-btn--mint`:`kid-btn--ghost`]),onClick:i[6]||=e=>{D.value=`math-nofinger`,b(w)(`wood-tap`,{pitch:1.02})}},[n(x,{name:`sparkle`,size:14,class:`shrink-0`}),i[51]||=p(`span`,null,`脱指心算数感纸`,-1)],2)):v(``,!0),k(`hanzi-cards`)?(h(),y(`button`,{key:7,type:`button`,"data-worksheet-hanzi-cards":``,class:t([`kid-btn !min-h-10 !px-2.5 !text-xs sm:!text-sm whitespace-nowrap`,D.value===`hanzi-cards`?`kid-btn--butter`:`kid-btn--ghost`]),onClick:i[7]||=e=>{D.value=`hanzi-cards`,b(w)(`wood-tap`,{pitch:1.02})}},[...i[52]||=[p(`span`,null,`识字剪贴配对卡`,-1)]],2)):v(``,!0),k(`math-board`)?(h(),y(`button`,{key:8,type:`button`,"data-worksheet-math-board":``,class:t([`kid-btn !min-h-10 !px-2.5 !text-xs sm:!text-sm whitespace-nowrap`,D.value===`math-board`?`kid-btn--island`:`kid-btn--ghost`]),onClick:i[8]||=e=>{D.value=`math-board`,b(w)(`wood-tap`,{pitch:1.02})}},[...i[53]||=[p(`span`,null,`分合凑十桌游盘`,-1)]],2)):v(``,!0),k(`sudoku`)?(h(),y(`button`,{key:9,type:`button`,"data-worksheet-sudoku":``,class:t([`kid-btn !min-h-10 !px-2.5 !text-xs sm:!text-sm whitespace-nowrap`,D.value===`sudoku`?`kid-btn--coral`:`kid-btn--ghost`]),onClick:i[9]||=e=>{D.value=`sudoku`,b(w)(`wood-tap`,{pitch:1.02})}},[n(x,{name:`puzzle`,size:14,class:`shrink-0`}),i[54]||=p(`span`,null,`儿童数独闯关纸`,-1)],2)):v(``,!0),k(`mini-book`)?(h(),y(`button`,{key:10,type:`button`,"data-worksheet-mini-book":``,class:t([`kid-btn col-span-2 sm:col-span-2 !min-h-10 !px-2.5 !text-xs sm:!text-sm whitespace-nowrap`,D.value===`mini-book`?`kid-btn--mint`:`kid-btn--ghost`]),onClick:i[10]||=e=>{D.value=`mini-book`,b(w)(`wood-tap`,{pitch:1.02})}},[n(x,{name:`book`,size:14,class:`shrink-0`}),p(`span`,Pt,`A4 绘本折页书（`+o(b(j).length)+` 册中英任选）`,1),p(`span`,Ft,`A4 绘本折页迷你书（`+o(b(j).length)+` 册中英任选 · 折成口袋纸质书）`,1)],2)):v(``,!0),k(`treasure-hunt`)?(h(),y(`button`,{key:11,type:`button`,"data-worksheet-treasure-hunt":``,class:t([`kid-btn col-span-2 sm:col-span-3 !min-h-10 !px-2.5 !text-xs sm:!text-sm whitespace-nowrap`,D.value===`treasure-hunt`?`kid-btn--butter`:`kid-btn--ghost`]),onClick:i[11]||=e=>{D.value=`treasure-hunt`,b(w)(`wood-tap`,{pitch:1.02})}},[n(x,{name:`compass`,size:14,class:`shrink-0`}),i[55]||=p(`span`,{class:`sm:hidden`},`周末 4 站亲子寻宝打卡单（贴冰箱零屏幕）`,-1),i[56]||=p(`span`,{class:`hidden sm:inline`},`周末家里 4 站亲子寻宝打卡单（贴冰箱零屏幕 · 4 站涂星任务 + 招牌 6 字打卡）`,-1)],2)):v(``,!0),k(`habit-21`)?(h(),y(`button`,{key:12,type:`button`,"data-worksheet-habit-21":``,class:t([`kid-btn col-span-2 sm:col-span-3 !min-h-10 !px-2.5 !text-xs sm:!text-sm whitespace-nowrap`,D.value===`habit-21`?`kid-btn--mint`:`kid-btn--ghost`]),onClick:i[12]||=e=>{D.value=`habit-21`,b(w)(`wood-tap`,{pitch:1.02})}},[n(x,{name:`star`,size:14,class:`shrink-0`}),i[57]||=p(`span`,{class:`sm:hidden`},`21 天树屋共读与习惯打卡墙贴（贴墙涂星）`,-1),i[58]||=p(`span`,{class:`hidden sm:inline`},`21 天树屋习惯与亲子共读打卡墙贴（S 形 21 格涂星地图 · 联动第 7/14/21 天心愿奖励）`,-1)],2)):v(``,!0),k(`clock-craft`)?(h(),y(`button`,{key:13,type:`button`,"data-worksheet-clock-craft":``,class:t([`kid-btn col-span-2 sm:col-span-3 !min-h-10 !px-2.5 !text-xs sm:!text-sm whitespace-nowrap`,D.value===`clock-craft`?`kid-btn--sky`:`kid-btn--ghost`]),onClick:i[13]||=e=>{D.value=`clock-craft`,b(w)(`wood-tap`,{pitch:1.02})}},[n(x,{name:`clock`,size:14,class:`shrink-0`}),i[59]||=p(`span`,{class:`sm:hidden`},`DIY 手工纸钟与一日作息墙贴（剪裁拨针）`,-1),i[60]||=p(`span`,{class:`hidden sm:inline`},`DIY 手工纸钟与一日作息时钟墙贴（剪裁红蓝双针 + 6 题读钟画针 / 6 时段作息表）`,-1)],2)):v(``,!0),k(`poetry-poster`)?(h(),y(`button`,{key:14,type:`button`,"data-worksheet-poetry-poster":``,class:t([`kid-btn col-span-2 sm:col-span-3 !min-h-10 !px-2.5 !text-xs sm:!text-sm whitespace-nowrap`,D.value===`poetry-poster`?`kid-btn--plum`:`kid-btn--ghost`]),onClick:i[14]||=e=>{D.value=`poetry-poster`,b(w)(`wood-tap`,{pitch:1.02})}},[n(x,{name:`sparkle`,size:14,class:`shrink-0`}),i[61]||=p(`span`,{class:`sm:hidden`},`58 首古诗闯关星图 & 便携注音诗签`,-1),i[62]||=p(`span`,{class:`hidden sm:inline`},`58 首古诗闯关星图墙贴 & 可剪裁便携注音诗签（同步已背亮星 · 剪下穿绳随身读）`,-1)],2)):v(``,!0),k(`phonics-cards`)?(h(),y(`button`,{key:15,type:`button`,"data-worksheet-phonics-cards":``,class:t([`kid-btn col-span-2 sm:col-span-3 !min-h-10 !px-2.5 !text-xs sm:!text-sm whitespace-nowrap`,D.value===`phonics-cards`?`kid-btn--island`:`kid-btn--ghost`]),onClick:i[15]||=e=>{D.value=`phonics-cards`,b(w)(`wood-tap`,{pitch:1.02})}},[n(x,{name:`cards`,size:14,class:`shrink-0`}),i[63]||=p(`span`,{class:`sm:hidden`},`中英餐桌拼读扑克牌（16 张可剪裁）`,-1),i[64]||=p(`span`,{class:`hidden sm:inline`},`中英餐桌拼读扑克牌（汉语声韵母扑克 & 英语 CVC 词族翻翻牌 · 16 张剪开即玩）`,-1)],2)):v(``,!0)]),D.value===`phonics-cards`?(h(),y(`div`,It,[p(`div`,Lt,[p(`button`,{type:`button`,"data-phonics-mode":`pinyin-poker`,class:t([`kid-btn !min-h-9 !px-1.5 sm:!px-2.5 !text-[11px] sm:!text-xs whitespace-nowrap`,L.value===`pinyin-poker`?`kid-btn--sky`:`kid-btn--ghost`]),onClick:i[16]||=e=>{L.value=`pinyin-poker`,b(w)(`wood-tap`,{pitch:1.02})}},[...i[65]||=[p(`span`,{class:`sm:hidden`},`🃏 汉语拼音扑克`,-1),p(`span`,{class:`hidden sm:inline`},`🃏 汉语拼音 · 声韵母拼读扑克 (16 张)`,-1)]],2),p(`button`,{type:`button`,"data-phonics-mode":`english-cvc`,class:t([`kid-btn !min-h-9 !px-1.5 sm:!px-2.5 !text-[11px] sm:!text-xs whitespace-nowrap`,L.value===`english-cvc`?`kid-btn--mint`:`kid-btn--ghost`]),onClick:i[17]||=e=>{L.value=`english-cvc`,b(w)(`wood-tap`,{pitch:1.02})}},[...i[66]||=[p(`span`,{class:`sm:hidden`},`🔤 英语 CVC 翻翻牌`,-1),p(`span`,{class:`hidden sm:inline`},`🔤 英语 CVC · 自然拼读词族牌 (16 张)`,-1)]],2)]),L.value===`pinyin-poker`?(h(),y(`div`,Rt,[(h(),y(_,null,e(Le,e=>p(`button`,{key:e.value,type:`button`,"data-phonics-pinyin-level":e.value,class:t([`px-2.5 py-1 rounded-full border font-display text-[11px] sm:text-xs transition-all active:scale-95 whitespace-nowrap`,R.value===e.value?`bg-sky-400 border-sky-600 text-cream-50 shadow-2xs`:`bg-cream-50 border-sky-300 text-ink-800 hover:bg-sky-200/45`]),onClick:t=>{R.value=e.value,b(w)(`wood-tap`,{pitch:1.02})}},o(e.label),11,zt)),64))])):(h(),y(`div`,Bt,[(h(),y(_,null,e(Re,e=>p(`button`,{key:e.value,type:`button`,"data-phonics-en-vowel":e.value,class:t([`px-2.5 py-1 rounded-full border font-display text-[11px] sm:text-xs transition-all active:scale-95 whitespace-nowrap`,Pe.value===e.value?`bg-mint-500 border-mint-700 text-cream-50 shadow-2xs`:`bg-cream-50 border-mint-300 text-ink-800 hover:bg-mint-200/45`]),onClick:t=>{Pe.value=e.value,b(w)(`wood-tap`,{pitch:1.02})}},o(e.label),11,Vt)),64))])),p(`p`,Ht,[L.value===`pinyin-poker`?(h(),y(_,{key:0},[u(` 优先挑出拼读魔方尚未点亮的 8 组声韵母，印成上半页 8 张「声母+韵母」拆合牌 + 下半页 8 张打乱的「合体音节例词牌」，附 2 种餐桌无屏亲子玩法，预览窗支持一键「换一套新题」！ `)],64)):(h(),y(_,{key:1},[u(` 精选 24 组高频英语 CVC 与组合词族，每页生成 8 张「首音+词尾」拆音牌 + 8 张整词双语答案牌，剪开即可在餐桌上玩滑滑梯拼读与换头魔术，支持一键「换一套新题」！ `)],64))])])):v(``,!0),D.value===`poetry-poster`?(h(),y(`div`,Ut,[p(`div`,Wt,[p(`button`,{type:`button`,"data-poetry-mode":`star-map`,class:t([`kid-btn !min-h-9 !px-1.5 sm:!px-2.5 !text-[11px] sm:!text-xs whitespace-nowrap`,I.value===`star-map`?`kid-btn--plum`:`kid-btn--ghost`]),onClick:i[18]||=e=>{I.value=`star-map`,b(w)(`wood-tap`,{pitch:1.02})}},[...i[67]||=[p(`span`,{class:`sm:hidden`},`🌟 58 首闯关星图`,-1),p(`span`,{class:`hidden sm:inline`},`🌟 58 首古诗闯关点亮星图墙贴`,-1)]],2),p(`button`,{type:`button`,"data-poetry-mode":`bookmarks`,class:t([`kid-btn !min-h-9 !px-1.5 sm:!px-2.5 !text-[11px] sm:!text-xs whitespace-nowrap`,I.value===`bookmarks`?`kid-btn--butter`:`kid-btn--ghost`]),onClick:i[19]||=e=>{I.value=`bookmarks`,b(w)(`wood-tap`,{pitch:1.02})}},[...i[68]||=[p(`span`,{class:`sm:hidden`},`✂ 6 枚注音诗签`,-1),p(`span`,{class:`hidden sm:inline`},`✂ 6 枚可剪裁便携注音古诗签`,-1)]],2)]),I.value===`bookmarks`?(h(),y(`div`,Gt,[(h(),y(_,null,e(Ae,e=>p(`button`,{key:e.value,type:`button`,"data-poetry-chapter":e.value,class:t([`px-2.5 py-1 rounded-full border font-display text-[11px] sm:text-xs transition-all active:scale-95 whitespace-nowrap`,Oe.value===e.value?`bg-plum-400 border-plum-600 text-cream-50 shadow-2xs`:`bg-cream-50 border-plum-300 text-ink-800 hover:bg-plum-200/45`]),onClick:t=>{Oe.value=e.value,b(w)(`wood-tap`,{pitch:1.02})}},o(e.label),11,Kt)),64))])):v(``,!0),p(`p`,qt,[I.value===`star-map`?(h(),y(_,{key:0},[i[69]||=u(` 自动同步宝贝已点亮的 `,-1),p(`strong`,null,o((d.profile.poemsLearned??[]).length)+` / 58`,1),i[70]||=u(` 首古诗（印成实心星 ★），未背留空心星 ☆ 贴墙每背一首亲手涂亮！ `,-1)],64)):(h(),y(_,{key:1},[u(` 优先挑出待学古诗拼成 6 枚便携注音诗签（含声调拼音、一句话白话讲义与顶部打孔眼），预览弹窗支持「换一套新题」随机轮换。 `)],64))])])):v(``,!0),D.value===`clock-craft`?(h(),y(`div`,Jt,[p(`div`,Yt,[p(`button`,{type:`button`,"data-clock-mode":`craft`,class:t([`kid-btn !min-h-9 !px-1.5 sm:!px-2.5 !text-[11px] sm:!text-xs whitespace-nowrap`,F.value===`craft`?`kid-btn--sky`:`kid-btn--ghost`]),onClick:i[20]||=e=>{F.value=`craft`,b(w)(`wood-tap`,{pitch:1.02})}},[...i[71]||=[p(`span`,{class:`sm:hidden`},`✂ 手工纸钟 + 6 题`,-1),p(`span`,{class:`hidden sm:inline`},`✂ DIY 手工纸钟 + 6 题练一练`,-1)]],2),p(`button`,{type:`button`,"data-clock-mode":`routine`,class:t([`kid-btn !min-h-9 !px-1.5 sm:!px-2.5 !text-[11px] sm:!text-xs whitespace-nowrap`,F.value===`routine`?`kid-btn--mint`:`kid-btn--ghost`]),onClick:i[21]||=e=>{F.value=`routine`,b(w)(`wood-tap`,{pitch:1.02})}},[...i[72]||=[p(`span`,{class:`sm:hidden`},`🗓️ 一日作息墙贴`,-1),p(`span`,{class:`hidden sm:inline`},`🗓️ 一日树屋作息时钟墙贴`,-1)]],2)]),F.value===`craft`?(h(),y(`div`,Xt,[p(`button`,{type:`button`,"data-clock-band":`junior`,class:t([`kid-btn !min-h-9 !px-1 sm:!px-2.5 !text-[11px] sm:!text-xs whitespace-nowrap`,A.value===`junior`?`kid-btn--mint`:`kid-btn--ghost`]),onClick:i[22]||=e=>{A.value=`junior`,b(w)(`wood-tap`,{pitch:1.02})}},[...i[73]||=[p(`span`,{class:`sm:hidden`},`小班·整点`,-1),p(`span`,{class:`hidden sm:inline`},`小班 · 整点启蒙`,-1)]],2),p(`button`,{type:`button`,"data-clock-band":`middle`,class:t([`kid-btn !min-h-9 !px-1 sm:!px-2.5 !text-[11px] sm:!text-xs whitespace-nowrap`,A.value===`middle`?`kid-btn--sky`:`kid-btn--ghost`]),onClick:i[23]||=e=>{A.value=`middle`,b(w)(`wood-tap`,{pitch:1.02})}},[...i[74]||=[p(`span`,{class:`sm:hidden`},`中班·整半点`,-1),p(`span`,{class:`hidden sm:inline`},`中班 · 整点与半点`,-1)]],2),p(`button`,{type:`button`,"data-clock-band":`senior`,class:t([`kid-btn !min-h-9 !px-1 sm:!px-2.5 !text-[11px] sm:!text-xs whitespace-nowrap`,A.value===`senior`?`kid-btn--island`:`kid-btn--ghost`]),onClick:i[24]||=e=>{A.value=`senior`,b(w)(`wood-tap`,{pitch:1.02})}},[...i[75]||=[p(`span`,{class:`sm:hidden`},`大班·刻钟`,-1),p(`span`,{class:`hidden sm:inline`},`大班 · 刻钟与推算`,-1)]],2)])):(h(),y(`div`,Zt,[p(`button`,{type:`button`,"data-clock-routine-style":`blank`,class:t([`kid-btn !min-h-9 !px-1.5 sm:!px-2.5 !text-[11px] sm:!text-xs whitespace-nowrap`,De.value===`blank`?`kid-btn--butter`:`kid-btn--ghost`]),onClick:i[25]||=e=>{De.value=`blank`,b(w)(`wood-tap`,{pitch:1.02})}},[...i[76]||=[p(`span`,{class:`sm:hidden`},`空白手画作息`,-1),p(`span`,{class:`hidden sm:inline`},`空白表盘（亲子手画作息）`,-1)]],2),p(`button`,{type:`button`,"data-clock-routine-style":`preset`,class:t([`kid-btn !min-h-9 !px-1.5 sm:!px-2.5 !text-[11px] sm:!text-xs whitespace-nowrap`,De.value===`preset`?`kid-btn--mint`:`kid-btn--ghost`]),onClick:i[26]||=e=>{De.value=`preset`,b(w)(`wood-tap`,{pitch:1.02})}},[...i[77]||=[p(`span`,{class:`sm:hidden`},`附参考指针`,-1),p(`span`,{class:`hidden sm:inline`},`附参考指针（早7:30~晚9:00）`,-1)]],2)])),p(`p`,Qt,[F.value===`craft`?(h(),y(_,{key:0},[u(` 上半页含大号可剪裁 SVG 纸钟表盘（外圈贴心标 05~60 分钟数）与珊瑚红时针/晴空蓝分针，穿双脚钉即可亲手拨针；下半页附 6 道适龄看钟写数与动手画针随机题（支持弹窗内一键「换一套新题」），页底倒印答案！ `)],64)):(h(),y(_,{key:1},[u(` 单页 A4 涵盖「起床 / 早餐 / 入园探索 / 晚餐 / 睡前共读 / 熄灯入梦」6 大黄金时段时钟卡，每卡附周一~周五 5 颗镂空涂色小星星与小小时间管家签名区，贴在书桌或床头墙不催不吼养成规律好作息！ `)],64))])])):v(``,!0),D.value===`habit-21`?(h(),y(`div`,$t,[p(`div`,en,[p(`button`,{type:`button`,"data-habit-theme":`reading`,class:t([`kid-btn !min-h-9 !px-1 sm:!px-2.5 !text-[11px] sm:!text-xs whitespace-nowrap`,N.value===`reading`?`kid-btn--mint`:`kid-btn--ghost`]),onClick:i[27]||=e=>{N.value=`reading`,b(w)(`wood-tap`,{pitch:1.02})}},[...i[78]||=[p(`span`,{class:`sm:hidden`},`睡前共读`,-1),p(`span`,{class:`hidden sm:inline`},`睡前亲子共读地图`,-1)]],2),p(`button`,{type:`button`,"data-habit-theme":`habits`,class:t([`kid-btn !min-h-9 !px-1 sm:!px-2.5 !text-[11px] sm:!text-xs whitespace-nowrap`,N.value===`habits`?`kid-btn--sky`:`kid-btn--ghost`]),onClick:i[28]||=e=>{N.value=`habits`,b(w)(`wood-tap`,{pitch:1.02})}},[...i[79]||=[p(`span`,{class:`sm:hidden`},`小小自律`,-1),p(`span`,{class:`hidden sm:inline`},`小小自律生活表`,-1)]],2),p(`button`,{type:`button`,"data-habit-theme":`custom`,class:t([`kid-btn !min-h-9 !px-1 sm:!px-2.5 !text-[11px] sm:!text-xs whitespace-nowrap`,N.value===`custom`?`kid-btn--butter`:`kid-btn--ghost`]),onClick:i[29]||=e=>{N.value=`custom`,b(w)(`wood-tap`,{pitch:1.02})}},[...i[80]||=[p(`span`,{class:`sm:hidden`},`自定义目标`,-1),p(`span`,{class:`hidden sm:inline`},`自定义 21 天目标`,-1)]],2)]),N.value===`custom`?s((h(),y(`input`,{key:0,"onUpdate:modelValue":i[30]||=e=>Te.value=e,type:`text`,maxlength:`22`,"data-habit-custom-title":``,placeholder:`输入 21 天小约定标题（如：21 天练琴打卡 / 21 天跳绳小达人）`,"aria-label":`自定义 21 天目标标题`,class:`w-full rounded-xl border-2 border-butter-400 bg-cream-50 px-3 py-1.5 text-xs sm:text-sm font-display text-ink-900 focus:outline-none focus:border-mint-500`},null,512)),[[ee,Te.value]]):v(``,!0),p(`div`,tn,[p(`div`,nn,[p(`span`,rn,[n(x,{name:`star`,size:13,class:`text-butter-500 shrink-0`}),i[81]||=p(`span`,null,`第 7 / 14 / 21 天阶段家庭奖励（已自动带入心愿券，可自由微调）`,-1)])]),p(`div`,an,[p(`label`,on,[i[82]||=p(`span`,null,`第 7 天 · 小奖章`,-1),s(p(`input`,{"onUpdate:modelValue":i[31]||=e=>P.value[0]=e,type:`text`,maxlength:`24`,placeholder:q.value[0],class:`rounded-lg border border-cream-300 bg-white px-2 py-1 text-xs font-sans text-ink-900 focus:outline-none focus:border-mint-500`},null,8,sn),[[ee,P.value[0]]])]),p(`label`,cn,[i[83]||=p(`span`,null,`第 14 天 · 中奖章`,-1),s(p(`input`,{"onUpdate:modelValue":i[32]||=e=>P.value[1]=e,type:`text`,maxlength:`24`,placeholder:q.value[1],class:`rounded-lg border border-cream-300 bg-white px-2 py-1 text-xs font-sans text-ink-900 focus:outline-none focus:border-mint-500`},null,8,ln),[[ee,P.value[1]]])]),p(`label`,un,[i[84]||=p(`span`,null,`第 21 天 · 大皇冠`,-1),s(p(`input`,{"onUpdate:modelValue":i[33]||=e=>P.value[2]=e,type:`text`,maxlength:`24`,placeholder:q.value[2],class:`rounded-lg border border-cream-300 bg-white px-2 py-1 text-xs font-sans text-ink-900 focus:outline-none focus:border-mint-500`},null,8,dn),[[ee,P.value[2]]])])])]),i[85]||=p(`p`,{class:`text-[11.5px] text-ink-600 leading-relaxed`},` 单页 A4 蛇形 21 格涂星地图（每格自带大镂空星星供宝贝涂色或贴贴纸，第 7/14/21 格自动标出阶段小奖章），贴在冰箱或卧室墙上，漏掉一天不打叉接着走，温柔养成 21 天好习惯！ `,-1)])):v(``,!0),D.value===`treasure-hunt`?(h(),y(`div`,fn,[p(`div`,pn,[p(`button`,{type:`button`,"data-hunt-band":`junior`,class:t([`kid-btn !min-h-9 !px-1 sm:!px-2.5 !text-[11px] sm:!text-xs whitespace-nowrap`,A.value===`junior`?`kid-btn--mint`:`kid-btn--ghost`]),onClick:i[34]||=e=>{A.value=`junior`,b(w)(`wood-tap`,{pitch:1.02})}},[...i[86]||=[p(`span`,{class:`sm:hidden`},`小班·3~4岁`,-1),p(`span`,{class:`hidden sm:inline`},`小班寻宝（3~4岁）`,-1)]],2),p(`button`,{type:`button`,"data-hunt-band":`middle`,class:t([`kid-btn !min-h-9 !px-1 sm:!px-2.5 !text-[11px] sm:!text-xs whitespace-nowrap`,A.value===`middle`?`kid-btn--sky`:`kid-btn--ghost`]),onClick:i[35]||=e=>{A.value=`middle`,b(w)(`wood-tap`,{pitch:1.02})}},[...i[87]||=[p(`span`,{class:`sm:hidden`},`中班·4~5岁`,-1),p(`span`,{class:`hidden sm:inline`},`中班寻宝（4~5岁）`,-1)]],2),p(`button`,{type:`button`,"data-hunt-band":`senior`,class:t([`kid-btn !min-h-9 !px-1 sm:!px-2.5 !text-[11px] sm:!text-xs whitespace-nowrap`,A.value===`senior`?`kid-btn--island`:`kid-btn--ghost`]),onClick:i[36]||=e=>{A.value=`senior`,b(w)(`wood-tap`,{pitch:1.02})}},[...i[88]||=[p(`span`,{class:`sm:hidden`},`大班·5~7岁`,-1),p(`span`,{class:`hidden sm:inline`},`大班寻宝（5~7岁）`,-1)]],2)]),p(`div`,mn,[(h(!0),y(_,null,e(st.value,e=>(h(),y(`div`,{key:e.step,class:`rounded-xl bg-cream-50/95 border border-butter-300/80 px-2.5 py-2 flex flex-col gap-0.5`},[p(`div`,hn,[p(`span`,gn,o(e.step)+` · `+o(e.title),1),i[89]||=p(`span`,{class:`text-[10.5px] font-display text-butter-500 whitespace-nowrap`},`☆ 涂星打卡`,-1)]),p(`p`,_n,o(e.task),1)]))),128))]),p(`div`,vn,[p(`div`,yn,[p(`span`,bn,[n(x,{name:`bulb`,size:13,class:`text-butter-500 shrink-0`}),i[90]||=p(`span`,null,`附 2 个无道具加餐玩法`,-1)]),p(`button`,{type:`button`,"data-weekend-hunt-shuffle":``,class:`px-2.5 py-0.5 rounded-full bg-butter-200/85 hover:bg-butter-200 border border-butter-400/80 font-display text-[11px] text-ink-900 inline-flex items-center gap-1 active:scale-95 transition-transform whitespace-nowrap`,onClick:lt},[n(x,{name:`refresh`,size:11}),i[91]||=p(`span`,null,`换 2 个加餐`,-1)])]),p(`div`,xn,[(h(!0),y(_,null,e(ct.value,e=>(h(),y(`div`,{key:e.id,class:`rounded-lg bg-butter-200/35 border border-butter-300/70 px-2 py-1 text-[11px] text-ink-700 flex items-center gap-1.5 min-w-0`},[p(`span`,Sn,o(e.scene),1),p(`span`,Cn,o(e.title),1)]))),128))])]),p(`div`,wn,[p(`span`,Tn,` 附出门招牌找熟字：`+o(J.value.map(e=>e.char).join(` · `)),1),i[92]||=p(`span`,{class:`text-[11px] text-ink-500`},` 单页 A4 黑白/彩打皆清晰 · 附爸妈盖章区 `,-1)])])):v(``,!0),D.value===`math-nofinger`||D.value===`hanzi-cards`||D.value===`math-board`||D.value===`sudoku`?(h(),y(`div`,En,[p(`div`,Dn,[p(`button`,{type:`button`,"data-math-sheet-band":`junior`,class:t([`kid-btn !min-h-9 !px-1 sm:!px-2.5 !text-[11px] sm:!text-xs whitespace-nowrap`,A.value===`junior`?`kid-btn--mint`:`kid-btn--ghost`]),onClick:i[37]||=e=>{A.value=`junior`,b(w)(`wood-tap`,{pitch:1.02})}},[p(`span`,On,o(D.value===`math-nofinger`?`小班·5格阵`:D.value===`sudoku`?`小班·4×4图`:`小班定制`),1),p(`span`,kn,o(D.value===`math-nofinger`?`小班 · 5格阵`:D.value===`sudoku`?`小班 · 4×4 萌趣图`:`小班（3~4岁）`),1)],2),p(`button`,{type:`button`,"data-math-sheet-band":`middle`,class:t([`kid-btn !min-h-9 !px-1 sm:!px-2.5 !text-[11px] sm:!text-xs whitespace-nowrap`,A.value===`middle`?`kid-btn--sky`:`kid-btn--ghost`]),onClick:i[38]||=e=>{A.value=`middle`,b(w)(`wood-tap`,{pitch:1.02})}},[p(`span`,An,o(D.value===`math-nofinger`?`中班·分合`:D.value===`sudoku`?`中班·4×4数`:`中班定制`),1),p(`span`,jn,o(D.value===`math-nofinger`?`中班 · 分合十格`:D.value===`sudoku`?`中班 · 4×4 图+数`:`中班（4~5岁）`),1)],2),p(`button`,{type:`button`,"data-math-sheet-band":`senior`,class:t([`kid-btn !min-h-9 !px-1 sm:!px-2.5 !text-[11px] sm:!text-xs whitespace-nowrap`,A.value===`senior`?`kid-btn--island`:`kid-btn--ghost`]),onClick:i[39]||=e=>{A.value=`senior`,b(w)(`wood-tap`,{pitch:1.02})}},[p(`span`,Mn,o(D.value===`math-nofinger`?`大班·凑十桥`:D.value===`sudoku`?`大班·6×6`:`大班定制`),1),p(`span`,Nn,o(D.value===`math-nofinger`?`大班 · 凑十法桥`:D.value===`sudoku`?`大班 · 4×4+6×6`:`大班（5~7岁）`),1)],2)]),p(`p`,Pn,[D.value===`sudoku`?(h(),y(_,{key:0},[u(` 一页 4 关随机生成（`+o(A.value===`junior`?`4×4 苹果/星星/小鱼/树叶萌趣数独`:A.value===`middle`?`4×4 图案+数字进阶闯关`:`2 关 4×4 提速 + 2 关 6×6 大班六宫格挑战`)+`），附页底倒印参考答案与小鹿点赞印章，黑白/彩打皆清晰！ `,1)],64)):D.value===`hanzi-cards`?(h(),y(_,{key:1},[i[95]||=u(` 智能精选当前班型最值得巩固的 6 个汉字`,-1),W.value.length>0?(h(),y(_,{key:0},[i[93]||=u(`（已自动置顶错题本 `,-1),p(`b`,Fn,o(Math.min(6,W.value.length)),1),i[94]||=u(` 个生字）`,-1)],64)):v(``,!0),i[96]||=u(`，生成 12 张虚线剪裁卡（6 张楷体汉字大卡 + 6 张拼音词语卡），剪下来即可在餐桌上玩翻翻配对与听词抢拍，零屏幕玩 15 分钟！ `,-1)],64)):D.value===`math-board`?(h(),y(_,{key:2},[u(` 单页 A4 24 格蛇形树屋冒险棋盘，按小/中/大班自动定制分合与凑十任务格！找两颗纽扣当棋子、猜拳决定步数，全家不看屏幕也能开心玩转 20 分钟数感桌游。 `)],64)):(h(),y(_,{key:3},[u(o(A.value===`junior`?`含 6 题 5 格阵一眼识数 + 6 题双色 5 格阵涂色合数，不掰手指建立 5 以内一眼数量表象。`:A.value===`middle`?`含 6 题 6~10 樱桃树分与合 + 6 题 10 格阵「大数装脑里」接着数加减，告别从 1 掰手指。`:`含 6 题 20 以内标准凑十法分解桥（第 1 题附浅色描红示范）+ 8 题凑十好朋友与 20 以内脱指秒算。`)+` 每次打印自动随机换新题，黑白/彩打均清晰！ `,1)],64))])])):v(``,!0),D.value===`mini-book`?(h(),y(`div`,In,[p(`label`,Ln,[n(x,{name:`book`,size:14,class:`text-mint-700 shrink-0`}),p(`span`,null,`挑一册印成 A4 折页口袋书（共 `+o(b(j).length)+` 册）：`,1)]),p(`div`,Rn,[(h(!0),y(_,null,e([{id:`all`,short:`全部·${M.all}`,full:`全部 ${M.all} 册`},{id:`decodable`,short:`自己读·${M.decodable}`,full:`自己读 · ${M.decodable}`},{id:`bedtime`,short:`晚安·${M.bedtime}`,full:`晚安绘本 · ${M.bedtime}`},{id:`english`,short:`英语·${M.english}`,full:`英语 CVC · ${M.english}`}],e=>(h(),y(`button`,{key:e.id,type:`button`,role:`tab`,"data-mini-book-cat":e.id,"aria-selected":ve.value===e.id,class:t([`min-h-8 px-1 sm:px-2.5 py-1 rounded-full border-2 font-display text-[10.5px] sm:text-xs whitespace-nowrap transition-all active:scale-95 text-center inline-flex items-center justify-center`,ve.value===e.id?e.id===`english`?`bg-sky-200 border-sky-500 text-sky-700 shadow-2xs`:e.id===`bedtime`?`bg-plum-200 border-plum-500 text-plum-600 shadow-2xs`:e.id===`decodable`?`bg-mint-200 border-mint-500 text-mint-700 shadow-2xs`:`bg-butter-200 border-butter-500 text-ink-900 shadow-2xs`:`bg-cream-50/90 border-cream-300 text-ink-600 hover:border-butter-400`]),onClick:t=>{ve.value=e.id,b(w)(`wood-tap`,{pitch:1.02})}},[p(`span`,Bn,o(e.short),1),p(`span`,Vn,o(e.full),1)],10,zn))),128))]),s(p(`select`,{"onUpdate:modelValue":i[40]||=e=>be.value=e,"data-mini-book-select":``,"aria-label":`选择要制作折页迷你书的绘本`,class:`w-full rounded-xl border-2 border-butter-400 bg-cream-50 px-3 py-2 text-xs sm:text-sm font-display text-ink-900 focus:outline-none focus:border-mint-500`},[(h(!0),y(_,null,e(ye.value,e=>(h(),y(`option`,{key:e.key,value:e.key},` 【`+o(e.badge)+`】`+o(e.source===`english`?e.title:`《${e.title}》`),9,Hn))),128))],512),[[g,be.value]]),i[97]||=p(`p`,{class:`text-[11.5px] sm:text-xs text-ink-600 leading-relaxed`},` 采用经典单张 A4 横向 8 格折页排版（自动带原版手绘水彩插画、中缝裁剪提示线与封底 3 步折纸图解；支持中文桥梁书、晚安绘本与英语 CVC 自然拼读全系列），打印一折一剪即可变成装进小书包的纸质绘本！ `,-1)])):v(``,!0),D.value===`hanzi-unwritten`?(h(),y(`div`,Un,[p(`div`,Wn,[p(`span`,Gn,[n(x,{name:`pen`,size:14,class:`text-coral-600 shrink-0`}),i[98]||=p(`span`,null,`本次田字格描红预览（12 字）`,-1)]),et.value>0?(h(),y(`span`,Kn,` 已置顶错题本 `+o(et.value)+` 字 `,1)):(h(),y(`span`,qn,` 自动挑选尚未描红过的汉字 `))]),p(`div`,Jn,[(h(!0),y(_,null,e(G.value,e=>(h(),y(`div`,{key:e.char,class:t([`relative rounded-xl border py-1 px-0.5 flex flex-col items-center justify-center text-center`,$e.value.has(e.char)?`bg-coral-200/60 border-coral-400 text-ink-900`:`bg-cream-50/95 border-cream-300 text-ink-900`])},[p(`span`,Yn,o(e.pinyin),1),p(`span`,Xn,o(e.char),1),$e.value.has(e.char)?(h(),y(`span`,Zn,`错`)):v(``,!0)],2))),128))])])):v(``,!0),D.value===`name`?(h(),y(`div`,Qn,[s(p(`input`,{"onUpdate:modelValue":i[41]||=e=>B.value=e,type:`text`,maxlength:`12`,placeholder:`输入要打印的宝贝大名（如：林呦呦）`,"aria-label":`A4 姓名帖打印姓名`,class:`flex-1 rounded-xl border-2 border-butter-400 bg-cream-50 px-3 py-1.5 text-sm font-display text-ink-900 focus:outline-none focus:border-island-400`},null,512),[[ee,B.value]]),i[99]||=p(`span`,{class:`text-xs text-ink-500 shrink-0`},`上方单字田字格 + 下方 4 行姓名连写`,-1)])):D.value===`hanzi-group`?(h(),y(`div`,$n,[(h(!0),y(_,null,e(b(oe),(e,n)=>(h(),y(`button`,{key:e,type:`button`,class:t([`kid-btn !min-h-8 !px-3 !py-0.5 !text-xs shrink-0`,xe.value===e?`kid-btn--mint`:`kid-btn--ghost`]),onClick:t=>{xe.value=e,b(w)(`wood-tap`,{pitch:1.02})}},o(n+1)+`.`+o(e),11,er))),128))])):D.value===`pinyin`?(h(),y(`div`,tr,[p(`button`,{type:`button`,class:t([`kid-btn !min-h-9 !px-2.5 sm:!px-3.5 !py-1 !text-xs whitespace-nowrap`,Ce.value===`first`?`kid-btn--sky`:`kid-btn--ghost`]),onClick:i[42]||=e=>{Ce.value=`first`,b(w)(`wood-tap`,{pitch:1.02})}},` 上半本（前 13 个） `,2),p(`button`,{type:`button`,class:t([`kid-btn !min-h-9 !px-2.5 sm:!px-3.5 !py-1 !text-xs whitespace-nowrap`,Ce.value===`second`?`kid-btn--sky`:`kid-btn--ghost`]),onClick:i[43]||=e=>{Ce.value=`second`,b(w)(`wood-tap`,{pitch:1.02})}},` 下半本（后 13 个） `,2)])):D.value===`english`?(h(),y(`div`,nr,[p(`button`,{type:`button`,class:t([`kid-btn !min-h-9 !px-2.5 sm:!px-3.5 !py-1 !text-xs whitespace-nowrap`,we.value===`first`?`kid-btn--plum`:`kid-btn--ghost`]),onClick:i[44]||=e=>{we.value=`first`,b(w)(`wood-tap`,{pitch:1.02})}},` 上半本（Aa – Mm） `,2),p(`button`,{type:`button`,class:t([`kid-btn !min-h-9 !px-2.5 sm:!px-3.5 !py-1 !text-xs whitespace-nowrap`,we.value===`second`?`kid-btn--plum`:`kid-btn--ghost`]),onClick:i[45]||=e=>{we.value=`second`,b(w)(`wood-tap`,{pitch:1.02})}},` 下半本（Nn – Zz） `,2)])):v(``,!0),p(`button`,{type:`button`,"data-print-worksheet-btn-mobile":``,class:`sm:hidden kid-btn kid-btn--mint !min-h-11 !px-5 !text-sm w-full`,onClick:pt},[n(x,{name:`book`,size:16}),p(`span`,null,o(ut.value),1)]),z.value?(h(),y(`p`,rr,o(z.value),1)):v(``,!0),n(ne,{open:!!V.value,title:V.value?`${V.value.label}预览`:`A4 印刷品预览`,tone:`mint`,onClose:i[46]||=e=>V.value=null},{default:a(()=>[V.value?(h(),y(`div`,ir,[p(`div`,ar,[p(`p`,or,o(V.value.isLandscape?`单张 A4 横向 8 格折页排版（打印选 A4 横向 · 无缩放）。`:V.value.rerollable?`已按 A4 标准排版（第 ${V.value.rollCount} 套），可随时「换一套新题」再打印。`:`已按 A4 竖版清晰排版（黑白 / 彩打皆清晰），确认后即可打印或另存 PDF。`),1),p(`button`,{type:`button`,"data-worksheet-preview-open":``,class:`px-2.5 py-0.5 rounded-full bg-cream-100 hover:bg-butter-200/70 border border-cream-300 font-display text-[11px] text-ink-700 whitespace-nowrap shrink-0 active:scale-95`,onClick:$},` 新窗口打开 ↗ `)]),p(`div`,{ref_key:`previewViewportRef`,ref:We,class:`rounded-2xl border-2 border-cream-300 bg-[#efe7d8] max-h-[38vh] sm:max-h-[50vh] overflow-y-auto overflow-x-hidden p-2 flex justify-center items-start`},[p(`div`,{class:`relative shrink-0 rounded-lg overflow-hidden bg-white shadow-md border border-cream-300/90`,style:f({width:`${Je.value.scaledW}px`,height:`${Je.value.scaledH}px`})},[p(`iframe`,{ref_key:`previewIframeRef`,ref:Ue,"data-worksheet-preview-frame":``,srcdoc:V.value.previewHtml,title:`${V.value.label}实时预览`,class:`border-0 block bg-white absolute left-0 top-0`,style:f({width:`${Je.value.paperW}px`,height:`${Je.value.paperH}px`,transform:`scale(${Je.value.scale})`,transformOrigin:`top left`})},null,12,sr)],4)],512),z.value?(h(),y(`p`,cr,o(z.value),1)):v(``,!0),p(`div`,{class:t([`grid gap-2 shrink-0`,V.value.rerollable?`grid-cols-2 sm:grid-cols-3`:`grid-cols-2`])},[p(`button`,{type:`button`,"data-worksheet-preview-print":``,class:`kid-btn kid-btn--mint !min-h-10 !px-2.5 !text-xs sm:!text-sm whitespace-nowrap`,onClick:yt},[n(x,{name:`book`,size:15}),i[100]||=p(`span`,null,`立即打印 / 存 PDF`,-1)]),p(`button`,{type:`button`,"data-worksheet-preview-download":``,class:`kid-btn kid-btn--sky !min-h-10 !px-2.5 !text-xs sm:!text-sm whitespace-nowrap`,onClick:_t},[n(x,{name:`cards`,size:15}),i[101]||=p(`span`,null,`下载离线打印页`,-1)]),V.value.rerollable?(h(),y(`button`,{key:0,type:`button`,"data-worksheet-preview-reroll":``,class:`col-span-2 sm:col-span-1 kid-btn kid-btn--butter !min-h-10 !px-2.5 !text-xs sm:!text-sm whitespace-nowrap`,onClick:mt},[n(x,{name:`refresh`,size:15}),i[102]||=p(`span`,null,`换一套新题`,-1)])):v(``,!0)],2)])):v(``,!0)]),_:1},8,[`open`,`title`])],512))}});export{lr as default};