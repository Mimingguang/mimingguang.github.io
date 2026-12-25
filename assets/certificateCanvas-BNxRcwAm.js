import{t as e}from"./brand-c6a0G0sN.js";import{t}from"./catalogMeta-CCRSYKoN.js";import{C as n,M as r}from"./index-DYmm-aKr.js";import{o as i}from"./types-BMkRIkTq.js";import{i as a}from"./offlinePrintFile-_IcTdrtx.js";var o={spring:{paper:`#f5f6eb`,dot:`rgba(164, 198, 146, 0.34)`,card:`#fffef8`,border:`#9de3c8`,dash:`#559c60`,ribbonBg:`#dcf4ea`,ribbonBorder:`#5bc7a2`,mascotBg:`#e2f5e2`,mascotBorder:`#8fd096`,accent:`#2c8c6d`},summer:{paper:`#eff6f5`,dot:`rgba(132, 198, 198, 0.34)`,card:`#fbfffd`,border:`#92dfdf`,dash:`#4483b0`,ribbonBg:`#ddf0fc`,ribbonBorder:`#7bbde9`,mascotBg:`#ddf4ea`,mascotBorder:`#80cda9`,accent:`#238b90`},autumn:{paper:`#f8f2e2`,dot:`rgba(214, 174, 108, 0.34)`,card:`#fffdf6`,border:`#efc252`,dash:`#cc962a`,ribbonBg:`#fdf0c5`,ribbonBorder:`#cc962a`,mascotBg:`#e6f2df`,mascotBorder:`#9bc58a`,accent:`#38836d`},winter:{paper:`#f2f4f8`,dot:`rgba(154, 178, 214, 0.32)`,card:`#fdfdff`,border:`#a7d6e2`,dash:`#527fb6`,ribbonBg:`#e1eefb`,ribbonBorder:`#8cb7e6`,mascotBg:`#e2f1ec`,mascotBorder:`#8ec3b4`,accent:`#3a7e96`}};function s(e,t,n,r,i,a){e.beginPath();for(let a=0;a<8;a++){let o=a%2==0?r:i,s=-Math.PI/2+a*Math.PI/4,c=t+Math.cos(s)*o,l=n+Math.sin(s)*o;a===0?e.moveTo(c,l):e.lineTo(c,l)}e.closePath(),e.fillStyle=a,e.fill()}async function c(c){let{profile:l,season:u,ageBand:d,ageBandShortLabel:f,radarAxes:p,strongestAxis:m,unlockedStickerCount:h,pictureBooksDoneCount:g,customPraise:_}=c,v=1200,y=document.createElement(`canvas`);y.width=v,y.height=840;let b=y.getContext(`2d`);if(!b)return null;let x=r(u),S=o[u],C=t(l);b.fillStyle=S.paper,b.fillRect(0,0,v,840),b.fillStyle=S.dot;for(let e=28;e<v;e+=36)for(let t=28;t<840;t+=36)b.beginPath(),b.arc(e,t,2,0,Math.PI*2),b.fill();let w=(e,t,n,r,i)=>{b.beginPath(),b.moveTo(e+i,t),b.arcTo(e+n,t,e+n,t+r,i),b.arcTo(e+n,t+r,e,t+r,i),b.arcTo(e,t+r,e,t,i),b.arcTo(e,t,e+n,t,i),b.closePath()};w(36,36,1128,768,34),b.fillStyle=S.card,b.fill(),b.lineWidth=8,b.strokeStyle=S.border,b.stroke(),w(56,56,1088,728,24),b.lineWidth=3,b.setLineDash([12,8]),b.strokeStyle=S.dash,b.stroke(),b.setLineDash([]),s(b,88,88,12,4.5,`#eab949`),s(b,1112,88,12,4.5,`#eab949`),s(b,88,752,12,4.5,`#eab949`),w(340,86,520,68,34),b.fillStyle=S.ribbonBg,b.fill(),b.lineWidth=3,b.strokeStyle=S.ribbonBorder,b.stroke(),s(b,376,120,10,4,`#d99e26`),s(b,824,120,10,4,`#d99e26`),b.fillStyle=`#6b4a2b`,b.font=`700 34px "PingFang SC", "Hiragino Maru Gothic ProN", "Microsoft YaHei UI", sans-serif`,b.textAlign=`center`,b.fillText(`${e} · 树屋成长奖状`,v/2,132,410);let T=l.realName?.trim()||l.name;b.font=`700 50px "PingFang SC", "Hiragino Maru Gothic ProN", "Microsoft YaHei UI", sans-serif`,b.fillStyle=`#6b4a2b`,b.fillText(`授予爱学习的 ${T} 小朋友`,v/2,224,1e3),b.font=`600 23px "PingFang SC", sans-serif`,b.fillStyle=`#856b4e`,b.fillText(`收获 ${l.stars} 颗星星 · 坚持 ${Math.max(1,l.dailyStreak)} 天 · 贴纸 ${h} 枚 · 绘本共读 ${g} 册`,v/2,272,1e3);let E=n;await new Promise(e=>{let t=new Image;t.crossOrigin=`anonymous`,t.onload=()=>{w(110,320,290,340,28),b.fillStyle=S.mascotBg,b.fill(),b.lineWidth=3,b.strokeStyle=S.mascotBorder,b.stroke(),b.drawImage(t,145,342,220,220),b.fillStyle=`#6b4a2b`,b.font=`700 24px "PingFang SC", "Hiragino Maru Gothic ProN", "Microsoft YaHei UI", sans-serif`,b.textAlign=`center`,b.fillText(`学习伙伴：${E.name}`,255,610,260),b.font=`500 18px "PingFang SC", sans-serif`,b.fillStyle=S.accent,b.fillText(`成长之路 ${C}/30 关`,255,642,260),e()},t.onerror=()=>e(),t.src=`./illustrations/mascots/youyou-cheer.webp`}),b.textAlign=`left`,b.fillStyle=`#6b4a2b`,b.font=`700 26px "PingFang SC", "Hiragino Maru Gothic ProN", "Microsoft YaHei UI", sans-serif`;let D=d===`junior`?`六维启蒙成长记录`:d===`middle`?`六维进阶成长记录`:`六维幼小衔接成长记录`;b.fillText(`${D}（${f}）`,450,350,620);let O=[`#55c9ba`,`#5ea068`,`#bf9fdd`,`#5390bd`,`#ec9f84`,`#f3cf68`];p.forEach((e,t)=>{let n=382+t*48;b.fillStyle=`#6b4a2b`,b.font=`600 21px "PingFang SC", sans-serif`,b.fillText(e.label,450,n+21),w(570,n+2,430,22,11),b.fillStyle=S.paper,b.fill();let r=Math.max(32,Math.round(e.score/100*430));w(570,n+2,r,22,11),b.fillStyle=O[t%O.length],b.fill(),b.fillStyle=`#856b4e`,b.font=`700 19px "PingFang SC", sans-serif`,b.fillText(`${e.score}%`,1018,n+20)}),b.textAlign=`center`;let k=_?.trim().slice(0,24),A=m?`${m.label}表现超棒`:`全面进步真厉害`,j=k?`爸妈寄语：${k}`:`特别表扬：${A}，继续保持好奇心快乐成长！`;b.fillStyle=S.accent,b.font=`700 24px "PingFang SC", "Hiragino Maru Gothic ProN", "Microsoft YaHei UI", sans-serif`,b.fillText(j,v/2,722,750);let M=i();return b.fillStyle=`#a58f73`,b.font=`500 18px "PingFang SC", sans-serif`,b.fillText(`颁发日期：${M} · ${f} · ${e} · ${x.title}`,v/2,760,750),b.save(),b.translate(1056,718),b.rotate(-.105),w(-42,-42,84,84,14),b.fillStyle=`rgba(210, 74, 54, 0.08)`,b.fill(),b.lineWidth=3.5,b.strokeStyle=`rgba(202, 68, 48, 0.85)`,b.stroke(),w(-35,-35,70,70,9),b.lineWidth=1.4,b.strokeStyle=`rgba(202, 68, 48, 0.55)`,b.stroke(),b.fillStyle=`rgba(196, 62, 42, 0.90)`,b.font=`700 21px "KaiTi", "STKaiti", "PingFang SC", serif`,b.textAlign=`center`,b.fillText(`呦呦`,0,-6),b.fillText(`认证`,0,22),b.restore(),{dataUrl:y.toDataURL(`image/png`),filename:a([e,`成长奖状`,T,M],`png`),season:u,dateKey:M}}function l(e){return e.replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`).replace(/"/g,`&quot;`)}function u(t,n,r,i=!0){let a=l(n),o=l(r);return`<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8" />
<title>${l(e)} · 荣誉成长奖状 - ${a}</title>
<style>
  @page { size: A4 landscape; margin: 8mm; }
  * { box-sizing: border-box; }
  html, body {
    margin: 0; padding: 0; background: #fff; color: #4c3520;
    font-family: "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif;
    -webkit-print-color-adjust: exact; print-color-adjust: exact;
  }
  .toolbar {
    text-align: center; padding: 10px 0 6px; font-size: 13px; color: #6b533b;
  }
  .toolbar button {
    padding: 7px 20px; border-radius: 999px; border: 1.5px solid #c6922c;
    background: #fbe192; color: #3a2410; font-weight: 700; cursor: pointer; margin-right: 10px;
  }
  .frame {
    width: 100%; max-width: 281mm; margin: 0 auto;
    display: flex; align-items: center; justify-content: center;
  }
  .frame img {
    display: block; width: 100%; height: auto; max-height: 192mm;
    object-fit: contain; border-radius: 10px;
  }
  @media print {
    .toolbar { display: none; }
    .frame { height: 194mm; }
  }
</style>
</head>
<body>
  <div class="toolbar">
    <button onclick="window.print()">立即打印 / 另存为 PDF</button>
    <span>建议选择 A4 横向 · 适合 100% 满页彩打装裱（${a} · ${o}）</span>
  </div>
  <div class="frame">
    <img src="${t}" alt="${a}荣誉成长奖状" />
  </div>
  ${i?`<script>window.addEventListener('load', () => setTimeout(() => window.print(), 220))<\\/script>`:``}
</body>
</html>`}function d(e,t){let n=window.open(``,`_blank`,`width=1060,height=780`);if(n)return n.document.open(),n.document.write(e),n.document.close(),`window`;let r=document.createElement(`iframe`);r.setAttribute(`aria-hidden`,`true`),r.style.cssText=`position:fixed;right:0;bottom:0;width:0;height:0;border:0;visibility:hidden;`,document.body.appendChild(r);let i=r.contentDocument,a=r.contentWindow;return!i||!a?(r.remove(),`failed`):(i.open(),i.write(t),i.close(),a.addEventListener(`afterprint`,()=>{window.setTimeout(()=>r.remove(),500)},{once:!0}),window.setTimeout(()=>{try{a.focus(),a.print()}catch{}window.setTimeout(()=>r.remove(),3e4)},200),`iframe`)}export{u as buildCertificatePrintHtml,d as openCertificatePrint,c as renderGrowthCertificatePoster};