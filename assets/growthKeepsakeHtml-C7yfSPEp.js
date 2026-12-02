import{t as e}from"./rolldown-runtime-DK3Fl9T5.js";import{t}from"./brand-c6a0G0sN.js";import{i as n,t as r}from"./decodableBooks-Bn8V7fM0.js";import{r as i,t as a}from"./bedtimeBooks-BfyhUyMN.js";import{r as o,t as s}from"./englishReaders-DgY15XqK.js";import{r as c,t as l}from"./stories-Crx6G7dw.js";import{p as u}from"./data-curriculum-CV4va2vD.js";import{t as d}from"./seasonalPoetryMeta-CFEA4PSj.js";import{O as f}from"./index-RfXspwDq.js";import{a as p,o as m}from"./types-BMkRIkTq.js";var h=new Map(u.map(e=>[e.id,e]));function g(e){let t=new Set(e);return d.map(e=>{let n=e.poemIds.map(e=>h.get(e)).filter(e=>!!e),r=n.filter(e=>t.has(e.id));return{def:e,unlockedPoems:r,allPoems:n,featuredPoem:r[0]??n[0]??u[0],isLit:r.length>0}})}var _={1:{label:`L1 萌芽`,cls:`bg-mint-200/90 border-mint-500/60 text-mint-700`},2:{label:`L2 起步`,cls:`bg-sky-200/90 border-sky-400/70 text-sky-700`},3:{label:`L3 自主`,cls:`bg-plum-200/90 border-plum-400/70 text-plum-700`}},v=[...r.map(e=>{let t=_[e.tier];return{id:`dec:${e.id}`,kind:`decodable`,kindLabel:`自己读绘本`,tierLabel:t.label,tierClass:t.cls,title:e.title,subtitle:e.subtitle,seriesTag:e.seriesTag,coverUrl:n(e),tone:e.tone,routePath:`/stories?tab=decodable&book=${encodeURIComponent(e.id)}`,isCompleted:t=>(t.decodableBooksCompleted??[]).includes(e.id),matchClips:t=>t.filter(t=>t.title.includes(e.title))}}),...a.map(e=>{let t=_[e.level===1?1:2];return{id:`bed:${e.id}`,kind:`bedtime`,kindLabel:`晚安纯绘本`,tierLabel:t.label,tierClass:t.cls,title:e.title,subtitle:e.subtitle,seriesTag:e.seriesTag,coverUrl:i(e.id),tone:e.tone,routePath:`/stories?tab=bedtime&book=${encodeURIComponent(e.id)}`,isCompleted:t=>(t.storiesCompleted??[]).includes(`bedtime:${e.id}`),matchClips:t=>t.filter(t=>t.title.includes(e.title))}}),...s.map(e=>{let t=_[e.tier];return{id:`en:${e.id}`,kind:`english`,kindLabel:`英语 CVC 读本`,tierLabel:t.label,tierClass:t.cls,title:e.title,subtitle:e.zhTitle,seriesTag:e.seriesTag,coverUrl:o(e),tone:e.tone,routePath:`/english?mode=books&book=${encodeURIComponent(e.id)}`,isCompleted:t=>(t.englishReadersCompleted??[]).includes(e.id),matchClips:t=>t.filter(t=>t.title.includes(e.title)||t.title.includes(e.zhTitle))}}),...l.map(e=>{let t=_[e.tier];return{id:`st:${e.id}`,kind:`theater`,kindLabel:`互动绘本剧场`,tierLabel:t.label,tierClass:t.cls,title:e.title,subtitle:e.subjectTag,seriesTag:e.seriesTag,coverUrl:c(e.id),tone:e.tone,routePath:`/stories?tab=theater&book=${encodeURIComponent(e.id)}`,isCompleted:t=>(t.storiesCompleted??[]).includes(e.id),matchClips:t=>t.filter(t=>t.title.includes(e.title))}})],y=e({buildGrowthKeepsakeHtml:()=>C,openGrowthKeepsakePrint:()=>w});function b(e){return e.replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`).replace(/"/g,`&quot;`)}function x(e){let t=new Date(e);return`${t.getMonth()+1}/${t.getDate()}`}var S={body_mind:{bar:`#4fa37a`,bg:`#eff9f3`,border:`#b4dfc7`,text:`#246847`},life_habit:{bar:`#d4942a`,bg:`#fff8ea`,border:`#edd09a`,text:`#8a5912`},social_lang:{bar:`#8f69b8`,bg:`#f7f2fc`,border:`#d8c5ec`,text:`#57367a`},study_ready:{bar:`#4a8ec2`,bg:`#eff6fc`,border:`#b8d7f0`,text:`#235a87`}};function C(e){let{profile:n,ageBand:r,artworks:i,voiceClips:a,autoPrint:o=!0}=e,s=n.realName?.trim()||n.name||`宝贝`,c=p(r),l=m(),u=f(n,r),d=u.pillars.map(e=>{let t=S[e.meta.id]??S.study_ready,n=Math.max(0,Math.min(100,e.score));return`
      <div class="pillar-card" style="background:${t.bg};border-color:${t.border};">
        <div class="pillar-top">
          <span class="pillar-name" style="color:${t.text};">${b(e.meta.title)}</span>
          <span class="pillar-stat" style="color:${t.text};">${n}% · 稳固 ${e.solidCount}/${e.totalFocusCount}</span>
        </div>
        <div class="bar-track"><div class="bar-fill" style="width:${Math.max(4,n)}%;background:${t.bar};"></div></div>
        <div class="pillar-sub">${b(e.meta.subtitle)}</div>
      </div>`}).join(``),h=[...u.focusNodes].sort((e,t)=>t.score-e.score).slice(0,2).map(e=>`${e.title}（${e.score}%）`),_=u.nextFocusNode,y=[];for(let e of i.slice(0,4)){let t=e.kind===`name`?`我的名字`:e.kind===`english`?`英语四线格`:e.kind===`digit`?`数字日字格`:e.kind===`pinyin`?`拼音四线格`:`亲手真迹`;y.push(`
      <div class="art-frame">
        <div class="art-img-box">
          <img src="${b(e.dataUrl)}" alt="${b(e.label)}" />
        </div>
        <div class="art-cap">
          <span class="art-lbl">${b(e.label)}</span>
          <span class="art-meta">${b(t)} · ${x(e.createdAt)}</span>
        </div>
      </div>`)}if(y.length<4){let e=new Set(i.slice(0,4).map(e=>e.label)),t=[];for(let r of[...n.realName?.trim()||``])/\p{Script=Han}/u.test(r)&&!e.has(r)&&(e.add(r),t.push({ch:r,tag:`姓名印记`}));for(let r of[...n.hanziWritten??[]].reverse())e.has(r)||(e.add(r),t.push({ch:r,tag:`已描好`}));for(let r of[...n.englishWritten??[]].reverse())e.has(r)||(e.add(r),t.push({ch:r,tag:`ABC描红`}));for(;y.length<4&&t.length>0;){let e=t.shift();y.push(`
        <div class="art-frame">
          <div class="art-tzg-fallback">
            <span class="art-tzg-char">${b(e.ch)}</span>
            <span class="art-seal">优</span>
          </div>
          <div class="art-cap">
            <span class="art-lbl">${b(e.ch)}</span>
            <span class="art-meta">${b(e.tag)}</span>
          </div>
        </div>`)}for(;y.length<4;)y.push(`
        <div class="art-frame art-frame--empty">
          <div class="art-tzg-fallback art-tzg-fallback--blank">
            <span class="art-blank-tip">待装裱</span>
          </div>
          <div class="art-cap">
            <span class="art-lbl">小小书法位</span>
            <span class="art-meta">写字乐园自动收录</span>
          </div>
        </div>`)}let C=v.map(e=>{let t=e.matchClips(a);return{book:e,completed:e.isCompleted(n)||t.length>0,voiced:t.length>0}}),w=C.filter(e=>e.completed).length,T=a.length,E=[...C.filter(e=>e.voiced),...C.filter(e=>e.completed&&!e.voiced)].slice(0,5),D=E.length?E.map(e=>`
          <div class="book-pill ${e.voiced?`book-pill--voiced`:``}">
            <span class="bp-title">《${b(e.book.title)}》</span>
            <span class="bp-tag">${e.voiced?`已录童声`:`已读完`}</span>
          </div>`).join(``):`<div class="empty-note">去绘本剧场读完第一本故事或录下复述童声，这里就会摆满小书架啦！</div>`,O=g(n.poemsLearned??[]),k=O.filter(e=>e.isLit).length,A=O.map(e=>{let t=e.unlockedPoems.slice(0,2).map(e=>`《${e.title}》`).join(` `);return`
      <div class="season-row ${e.isLit?`season-row--lit`:``}">
        <span class="sr-badge">${b(e.def.windowLabel)}</span>
        <span class="sr-txt">${e.isLit?b(t):`静待点亮诗窗`}</span>
        <span class="sr-cnt">${e.unlockedPoems.length}/${e.allPoems.length}</span>
      </div>`}).join(``);return`<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8" />
<title>${b(t)} · 童年成长纪念册 - ${b(s)}</title>
<style>
  @page { size: A4 portrait; margin: 9mm 10mm; }
  * { box-sizing: border-box; }
  html, body {
    margin: 0; padding: 0;
    background: #fff; color: #3c2919;
    font-family: "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif;
    -webkit-print-color-adjust: exact; print-color-adjust: exact;
  }
  .page {
    width: 190mm; max-width: 100%;
    height: 279mm; margin: 0 auto;
    padding: 3.5mm 4mm;
    border: 1.8px solid #d7b17c;
    border-radius: 12px;
    background: linear-gradient(180deg, #fffdf7 0%, #ffffff 24%, #fffef9 100%);
    display: flex; flex-direction: column; gap: 3.2mm;
    overflow: hidden;
  }
  .masthead {
    display: flex; align-items: center; justify-content: space-between; gap: 4mm;
    border-bottom: 2px solid #d4a46a; padding-bottom: 2.8mm;
  }
  .mast-left h1 {
    margin: 0; font-size: 17pt; color: #4c3119; letter-spacing: 0.5px;
  }
  .mast-left .sub {
    margin: 1mm 0 0; font-size: 8.8pt; color: #7a6045;
  }
  .mast-right {
    display: flex; align-items: center; gap: 2.5mm; text-align: right;
  }
  .kid-chip {
    background: #fff4d8; border: 1.4px solid #dfb15d; border-radius: 10px;
    padding: 1.6mm 3.2mm; line-height: 1.38;
  }
  .kid-chip .kname { font-size: 11.5pt; font-weight: 800; color: #4c3119; }
  .kid-chip .kmeta { font-size: 8pt; color: #7b6043; }
  .stamp {
    width: 14mm; height: 14mm; border-radius: 8px;
    border: 1.8px solid #cc523b; color: #cc523b;
    display: flex; align-items: center; justify-content: center; text-align: center;
    font-family: "KaiTi", "STKaiti", serif; font-size: 8.5pt; font-weight: 800; line-height: 1.15;
    transform: rotate(-5deg); flex-shrink: 0;
  }

  .kpi-strip {
    display: grid; grid-template-columns: repeat(4, 1fr); gap: 2.5mm;
  }
  .kpi-box {
    border: 1.2px solid #e5d2b3; border-radius: 8px; background: #fffbf2;
    padding: 1.8mm 2.5mm; text-align: center;
  }
  .kpi-val { font-size: 13pt; font-weight: 800; color: #4e321a; line-height: 1.15; }
  .kpi-lbl { font-size: 7.8pt; color: #7e664b; margin-top: 0.6mm; }

  .sec {
    border: 1.2px solid #e4d2b4; border-radius: 10px; background: #ffffff;
    padding: 2.6mm 3.2mm; display: flex; flex-direction: column; gap: 2mm;
  }
  .sec-hd {
    display: flex; align-items: center; justify-content: space-between; gap: 3mm;
  }
  .sec-title { font-size: 10.5pt; font-weight: 800; color: #4c3119; }
  .sec-badge {
    font-size: 7.8pt; padding: 0.5mm 2.2mm; border-radius: 999px;
    background: #edf7f1; border: 1px solid #9bd1b2; color: #246847; font-weight: 700;
  }

  .pillar-grid {
    display: grid; grid-template-columns: repeat(2, 1fr); gap: 2.2mm;
  }
  .pillar-card {
    border: 1.1px solid #e3d1b3; border-radius: 8px; padding: 2mm 2.6mm;
  }
  .pillar-top { display: flex; justify-content: space-between; align-items: baseline; font-size: 8.6pt; font-weight: 800; }
  .pillar-stat { font-size: 8pt; font-weight: 700; }
  .bar-track {
    height: 6px; border-radius: 999px; background: rgba(255,255,255,0.85);
    border: 0.8px solid rgba(120,90,55,0.18); overflow: hidden; margin: 1.3mm 0 1mm;
  }
  .bar-fill { height: 100%; border-radius: 999px; }
  .pillar-sub { font-size: 7.4pt; color: #6f583f; }
  .focus-note {
    font-size: 8pt; color: #5c442c; background: #fff9eb; border: 1px dashed #dfbe84;
    border-radius: 7px; padding: 1.4mm 2.6mm; line-height: 1.4;
  }

  .art-grid {
    display: grid; grid-template-columns: repeat(4, 1fr); gap: 2.6mm;
  }
  .art-frame {
    border: 1.2px solid #dfcca9; border-radius: 9px; background: #fffdf8;
    padding: 1.8mm; display: flex; flex-direction: column; align-items: center; gap: 1.3mm;
  }
  .art-frame--empty { border-style: dashed; background: #fcfaf4; }
  .art-img-box {
    width: 100%; aspect-ratio: 1 / 1; border-radius: 6px; overflow: hidden;
    border: 1px solid #e7d5b5; background: #fffbf0;
  }
  .art-img-box img { width: 100%; height: 100%; object-fit: cover; display: block; }
  .art-tzg-fallback {
    width: 100%; aspect-ratio: 1 / 1; border-radius: 6px; position: relative;
    border: 1.2px solid rgba(214, 128, 102, 0.55); background: #fffbf0;
    display: flex; align-items: center; justify-content: center;
  }
  .art-tzg-fallback::before {
    content: ""; position: absolute; left: 50%; top: 0; bottom: 0;
    border-left: 0.8px dashed rgba(214, 128, 102, 0.35);
  }
  .art-tzg-fallback::after {
    content: ""; position: absolute; top: 50%; left: 0; right: 0;
    border-top: 0.8px dashed rgba(214, 128, 102, 0.35);
  }
  .art-tzg-fallback--blank { border-style: dashed; border-color: #d8c6a6; }
  .art-tzg-char {
    position: relative; z-index: 1; font-family: "KaiTi", "STKaiti", serif;
    font-size: 28pt; font-weight: 700; color: #543419; line-height: 1;
  }
  .art-seal {
    position: absolute; right: 4px; bottom: 4px; z-index: 2;
    width: 15px; height: 15px; border-radius: 3px; background: rgba(209, 77, 58, 0.86);
    color: #fff; font-family: "KaiTi", "STKaiti", serif; font-size: 9px; font-weight: 700;
    display: flex; align-items: center; justify-content: center;
  }
  .art-blank-tip { position: relative; z-index: 1; font-size: 8pt; color: #aa9375; }
  .art-cap { text-align: center; line-height: 1.25; }
  .art-lbl { display: block; font-size: 9pt; font-weight: 800; color: #4a3019; }
  .art-meta { display: block; font-size: 7.2pt; color: #856d53; }

  .two-col {
    display: grid; grid-template-columns: 1.08fr 0.92fr; gap: 2.8mm;
  }
  .books-wrap { display: flex; flex-wrap: wrap; gap: 1.6mm; }
  .book-pill {
    border: 1px solid #d9c6a3; background: #fffcf4; border-radius: 7px;
    padding: 1.1mm 2.2mm; display: inline-flex; align-items: center; gap: 1.4mm;
    font-size: 8pt;
  }
  .book-pill--voiced { background: #eef9f2; border-color: #8ccca7; }
  .bp-title { font-weight: 700; color: #472f1a; }
  .bp-tag {
    font-size: 6.9pt; padding: 0.2mm 1.3mm; border-radius: 999px;
    background: #fff; border: 0.8px solid #d5c19c; color: #6e553b;
  }
  .book-pill--voiced .bp-tag { border-color: #7cc09a; color: #246847; font-weight: 700; }
  .empty-note { font-size: 8pt; color: #8c7459; line-height: 1.5; padding: 1mm 0; }

  .season-list { display: flex; flex-direction: column; gap: 1.3mm; }
  .season-row {
    display: flex; align-items: center; gap: 2mm; font-size: 8pt;
    border: 1px solid #e8dac0; border-radius: 7px; padding: 1mm 2mm; background: #fcfaf4;
  }
  .season-row--lit { background: #fff7e6; border-color: #e2bd78; }
  .sr-badge {
    font-weight: 800; font-size: 7.6pt; padding: 0.3mm 1.6mm; border-radius: 999px;
    background: #efe3cc; color: #6e5335; flex-shrink: 0;
  }
  .season-row--lit .sr-badge { background: #f3cf68; color: #4b3116; }
  .sr-txt { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; color: #4b331d; }
  .sr-cnt { font-size: 7.4pt; color: #7c654b; font-weight: 700; flex-shrink: 0; }

  .note-box {
    border: 1.3px dashed #cba46e; border-radius: 10px; background: #fffdf6;
    padding: 2.5mm 3.4mm; display: flex; flex-direction: column; gap: 2.2mm;
  }
  .note-hd { font-size: 9.2pt; font-weight: 800; color: #54371c; }
  .note-line { border-bottom: 1px solid #dfc9a4; height: 5.8mm; }
  .note-sign {
    display: flex; justify-content: space-between; font-size: 8pt; color: #866e53; margin-top: 0.4mm;
  }

  .ftr {
    margin-top: auto; padding-top: 1.8mm; border-top: 1px dashed #d8be98;
    display: flex; justify-content: space-between; align-items: center; gap: 4mm;
    font-size: 7.8pt; color: #8b7156; white-space: nowrap;
  }
  .toolbar {
    text-align: center; padding: 10px 0 6px;
    font-size: 12px; color: #6b533b;
  }
  .toolbar button {
    padding: 6px 18px; border-radius: 999px; border: 1.5px solid #488251;
    background: #93cf9b; color: #2b2116; font-weight: 700; cursor: pointer; margin-right: 10px;
  }
  @media print { .toolbar { display: none; } .page { border-color: #c8a26a; } }
</style>
</head>
<body>
  <div class="toolbar">
    <button onclick="window.print()">立即打印 / 另存为 PDF</button>
    <span>建议选择 A4 竖版 · 缩放 100% · 勾选「背景图形」效果更佳</span>
  </div>
  <div class="page">
    <div class="masthead">
      <div class="mast-left">
        <h1>${b(t)} · 童年成长纪念册</h1>
        <p class="sub">魔法树屋成长博物馆家庭季刊 · 用亲手真迹、原声绘本与科学图谱留住 3~7 岁珍贵童年</p>
      </div>
      <div class="mast-right">
        <div class="kid-chip">
          <div class="kname">${b(s)}</div>
          <div class="kmeta">${b(c.shortLabel)} · ${b(l)}</div>
        </div>
        <div class="stamp">树屋<br />珍藏</div>
      </div>
    </div>

    <div class="kpi-strip">
      <div class="kpi-box">
        <div class="kpi-val">${u.overallScore}%</div>
        <div class="kpi-lbl">能力图谱综合准备度</div>
      </div>
      <div class="kpi-box">
        <div class="kpi-val">${w}/${v.length} 册</div>
        <div class="kpi-lbl">已读绘本（含 ${T} 段原声）</div>
      </div>
      <div class="kpi-box">
        <div class="kpi-val">${n.hanziKnown?.length??0} 字</div>
        <div class="kpi-lbl">认识汉字 · 已描红 ${n.hanziWritten?.length??0} 字</div>
      </div>
      <div class="kpi-box">
        <div class="kpi-val">${n.dailyStreak??0} 天</div>
        <div class="kpi-lbl">温和坚持 · 累计 ${n.stars??0} ★</div>
      </div>
    </div>

    <section class="sec">
      <div class="sec-hd">
        <span class="sec-title">一、幼小衔接四大准备 · 能力图谱全景（对标教育部《3~6 岁学习与发展指南》）</span>
        <span class="sec-badge">当前班型稳固 ${u.solidFocusCount}/${u.totalFocusCount} 节点</span>
      </div>
      <div class="pillar-grid">${d}</div>
      <div class="focus-note">
        <b>亮眼优势：</b>${b(h.join(`、`)||`好奇心满满，正在快乐启蒙中`)}。
        <b>下阶段温柔陪伴建议：</b>优先陪孩子多玩「${b(_.title)}」（${b(_.guideRef)}），每天 5~10 分钟游戏化浸润最有效。
      </div>
    </section>

    <section class="sec">
      <div class="sec-hd">
        <span class="sec-title">二、小小书法画廊 · 宝贝亲手笔迹真迹展</span>
        <span class="sec-badge">本地永久收录 ${i.length} 幅真迹</span>
      </div>
      <div class="art-grid">${y.join(``)}</div>
    </section>

    <div class="two-col">
      <section class="sec">
        <div class="sec-hd">
          <span class="sec-title">三、有声绘本木书架</span>
          <span class="sec-badge">${T} 段童声</span>
        </div>
        <div class="books-wrap">${D}</div>
      </section>
      <section class="sec">
        <div class="sec-hd">
          <span class="sec-title">四、点亮的四季诗窗</span>
          <span class="sec-badge">已点亮 ${k}/4 扇</span>
        </div>
        <div class="season-list">${A}</div>
      </section>
    </div>

    <div class="note-box">
      <div class="note-hd">五、爸爸妈妈的暖心寄语（打印后手写留念，珍藏进宝贝成长档案袋）</div>
      <div class="note-line"></div>
      <div class="note-line"></div>
      <div class="note-sign">
        <span>小鹿呦呦陪伴见证 · 保护好奇心，慢慢长大</span>
        <span>爸爸 / 妈妈签名：________________ &nbsp; 日期：____ 年 __ 月 __ 日</span>
      </div>
    </div>

    <div class="ftr">
      <span>${b(t)}（mgis.top）· 100% 本地隐私零上传生成</span>
      <span>线上 10 分钟启发兴趣 · 线下 20 分钟温暖陪伴</span>
    </div>
  </div>
  ${o?`<script>window.addEventListener('load', () => setTimeout(() => window.print(), 260))<\\/script>`:``}
</body>
</html>`}function w(e,t){let n=window.open(``,`_blank`,`width=900,height=1140`);if(n)return n.document.open(),n.document.write(e),n.document.close(),`window`;let r=document.createElement(`iframe`);r.setAttribute(`aria-hidden`,`true`),r.style.cssText=`position:fixed;right:0;bottom:0;width:0;height:0;border:0;visibility:hidden;`,document.body.appendChild(r);let i=r.contentDocument,a=r.contentWindow;return!i||!a?(r.remove(),`failed`):(i.open(),i.write(t),i.close(),a.addEventListener(`afterprint`,()=>{window.setTimeout(()=>r.remove(),500)},{once:!0}),window.setTimeout(()=>{try{a.focus(),a.print()}catch{}window.setTimeout(()=>r.remove(),3e4)},200),`iframe`)}export{g as a,v as i,y as n,w as r,C as t};