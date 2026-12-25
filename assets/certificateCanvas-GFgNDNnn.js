import{t as e}from"./brand-c6a0G0sN.js";import{t}from"./catalogMeta-CCRSYKoN.js";import{C as n,M as r}from"./index-BpDo8fXR.js";import{o as i}from"./types-BMkRIkTq.js";var a={spring:{paper:`#f5f6eb`,dot:`rgba(164, 198, 146, 0.34)`,card:`#fffef8`,border:`#9de3c8`,dash:`#559c60`,ribbonBg:`#dcf4ea`,ribbonBorder:`#5bc7a2`,mascotBg:`#e2f5e2`,mascotBorder:`#8fd096`,accent:`#2c8c6d`},summer:{paper:`#eff6f5`,dot:`rgba(132, 198, 198, 0.34)`,card:`#fbfffd`,border:`#92dfdf`,dash:`#4483b0`,ribbonBg:`#ddf0fc`,ribbonBorder:`#7bbde9`,mascotBg:`#ddf4ea`,mascotBorder:`#80cda9`,accent:`#238b90`},autumn:{paper:`#f8f2e2`,dot:`rgba(214, 174, 108, 0.34)`,card:`#fffdf6`,border:`#efc252`,dash:`#cc962a`,ribbonBg:`#fdf0c5`,ribbonBorder:`#cc962a`,mascotBg:`#e6f2df`,mascotBorder:`#9bc58a`,accent:`#38836d`},winter:{paper:`#f2f4f8`,dot:`rgba(154, 178, 214, 0.32)`,card:`#fdfdff`,border:`#a7d6e2`,dash:`#527fb6`,ribbonBg:`#e1eefb`,ribbonBorder:`#8cb7e6`,mascotBg:`#e2f1ec`,mascotBorder:`#8ec3b4`,accent:`#3a7e96`}};function o(e,t,n,r,i,a){e.beginPath();for(let a=0;a<8;a++){let o=a%2==0?r:i,s=-Math.PI/2+a*Math.PI/4,c=t+Math.cos(s)*o,l=n+Math.sin(s)*o;a===0?e.moveTo(c,l):e.lineTo(c,l)}e.closePath(),e.fillStyle=a,e.fill()}async function s(s){let{profile:c,season:l,ageBand:u,ageBandShortLabel:d,radarAxes:f,strongestAxis:p,unlockedStickerCount:m,pictureBooksDoneCount:h,customPraise:g}=s,_=1200,v=document.createElement(`canvas`);v.width=_,v.height=840;let y=v.getContext(`2d`);if(!y)return null;let b=r(l),x=a[l],S=t(c);y.fillStyle=x.paper,y.fillRect(0,0,_,840),y.fillStyle=x.dot;for(let e=28;e<_;e+=36)for(let t=28;t<840;t+=36)y.beginPath(),y.arc(e,t,2,0,Math.PI*2),y.fill();let C=(e,t,n,r,i)=>{y.beginPath(),y.moveTo(e+i,t),y.arcTo(e+n,t,e+n,t+r,i),y.arcTo(e+n,t+r,e,t+r,i),y.arcTo(e,t+r,e,t,i),y.arcTo(e,t,e+n,t,i),y.closePath()};C(36,36,1128,768,34),y.fillStyle=x.card,y.fill(),y.lineWidth=8,y.strokeStyle=x.border,y.stroke(),C(56,56,1088,728,24),y.lineWidth=3,y.setLineDash([12,8]),y.strokeStyle=x.dash,y.stroke(),y.setLineDash([]),o(y,88,88,12,4.5,`#eab949`),o(y,1112,88,12,4.5,`#eab949`),o(y,88,752,12,4.5,`#eab949`),C(340,86,520,68,34),y.fillStyle=x.ribbonBg,y.fill(),y.lineWidth=3,y.strokeStyle=x.ribbonBorder,y.stroke(),o(y,376,120,10,4,`#d99e26`),o(y,824,120,10,4,`#d99e26`),y.fillStyle=`#6b4a2b`,y.font=`700 34px "PingFang SC", "Hiragino Maru Gothic ProN", "Microsoft YaHei UI", sans-serif`,y.textAlign=`center`,y.fillText(`${e} · 树屋成长奖状`,_/2,132,410),y.font=`700 50px "PingFang SC", "Hiragino Maru Gothic ProN", "Microsoft YaHei UI", sans-serif`,y.fillStyle=`#6b4a2b`,y.fillText(`授予爱学习的 ${c.name} 小朋友`,_/2,224,1e3),y.font=`600 23px "PingFang SC", sans-serif`,y.fillStyle=`#856b4e`,y.fillText(`收获 ${c.stars} 颗星星 · 坚持 ${Math.max(1,c.dailyStreak)} 天 · 贴纸 ${m} 枚 · 绘本共读 ${h} 册`,_/2,272,1e3);let w=n;await new Promise(e=>{let t=new Image;t.crossOrigin=`anonymous`,t.onload=()=>{C(110,320,290,340,28),y.fillStyle=x.mascotBg,y.fill(),y.lineWidth=3,y.strokeStyle=x.mascotBorder,y.stroke(),y.drawImage(t,145,342,220,220),y.fillStyle=`#6b4a2b`,y.font=`700 24px "PingFang SC", "Hiragino Maru Gothic ProN", "Microsoft YaHei UI", sans-serif`,y.textAlign=`center`,y.fillText(`学习伙伴：${w.name}`,255,610,260),y.font=`500 18px "PingFang SC", sans-serif`,y.fillStyle=x.accent,y.fillText(`成长之路 ${S}/30 关`,255,642,260),e()},t.onerror=()=>e(),t.src=`./illustrations/mascots/youyou-cheer.webp`}),y.textAlign=`left`,y.fillStyle=`#6b4a2b`,y.font=`700 26px "PingFang SC", "Hiragino Maru Gothic ProN", "Microsoft YaHei UI", sans-serif`;let T=u===`junior`?`六维启蒙成长记录`:u===`middle`?`六维进阶成长记录`:`六维幼小衔接成长记录`;y.fillText(`${T}（${d}）`,450,350,620);let E=[`#55c9ba`,`#5ea068`,`#bf9fdd`,`#5390bd`,`#ec9f84`,`#f3cf68`];f.forEach((e,t)=>{let n=382+t*48;y.fillStyle=`#6b4a2b`,y.font=`600 21px "PingFang SC", sans-serif`,y.fillText(e.label,450,n+21),C(570,n+2,430,22,11),y.fillStyle=x.paper,y.fill();let r=Math.max(32,Math.round(e.score/100*430));C(570,n+2,r,22,11),y.fillStyle=E[t%E.length],y.fill(),y.fillStyle=`#856b4e`,y.font=`700 19px "PingFang SC", sans-serif`,y.fillText(`${e.score}%`,1018,n+20)}),y.textAlign=`center`;let D=g?.trim().slice(0,24),O=p?`${p.label}表现超棒`:`全面进步真厉害`,k=D?`爸妈寄语：${D}`:`特别表扬：${O}，继续保持好奇心快乐成长！`;y.fillStyle=x.accent,y.font=`700 24px "PingFang SC", "Hiragino Maru Gothic ProN", "Microsoft YaHei UI", sans-serif`,y.fillText(k,_/2,722,750);let A=i();return y.fillStyle=`#a58f73`,y.font=`500 18px "PingFang SC", sans-serif`,y.fillText(`颁发日期：${A} · ${d} · ${e} · ${b.title}`,_/2,760,750),y.save(),y.translate(1056,718),y.rotate(-.105),C(-42,-42,84,84,14),y.fillStyle=`rgba(210, 74, 54, 0.08)`,y.fill(),y.lineWidth=3.5,y.strokeStyle=`rgba(202, 68, 48, 0.85)`,y.stroke(),C(-35,-35,70,70,9),y.lineWidth=1.4,y.strokeStyle=`rgba(202, 68, 48, 0.55)`,y.stroke(),y.fillStyle=`rgba(196, 62, 42, 0.90)`,y.font=`700 21px "KaiTi", "STKaiti", "PingFang SC", serif`,y.textAlign=`center`,y.fillText(`呦呦`,0,-6),y.fillText(`认证`,0,22),y.restore(),{dataUrl:v.toDataURL(`image/png`),filename:`${e}_成长奖状_${c.name}_${A}.png`,season:l,dateKey:A}}function c(e){return e.replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`).replace(/"/g,`&quot;`)}function l(t,n,r,i=!0){let a=c(n),o=c(r);return`<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8" />
<title>${c(e)} · 荣誉成长奖状 - ${a}</title>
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
</html>`}function u(e,t){let n=window.open(``,`_blank`,`width=1060,height=780`);if(n)return n.document.open(),n.document.write(e),n.document.close(),`window`;let r=document.createElement(`iframe`);r.setAttribute(`aria-hidden`,`true`),r.style.cssText=`position:fixed;right:0;bottom:0;width:0;height:0;border:0;visibility:hidden;`,document.body.appendChild(r);let i=r.contentDocument,a=r.contentWindow;return!i||!a?(r.remove(),`failed`):(i.open(),i.write(t),i.close(),a.addEventListener(`afterprint`,()=>{window.setTimeout(()=>r.remove(),500)},{once:!0}),window.setTimeout(()=>{try{a.focus(),a.print()}catch{}window.setTimeout(()=>r.remove(),3e4)},200),`iframe`)}export{l as buildCertificatePrintHtml,u as openCertificatePrint,s as renderGrowthCertificatePoster};