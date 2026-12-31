// Every picture in the app is drawn here as inline SVG text, so nothing extra is downloaded.
// A place drawing takes one value: true when it has come to life, false while it is still grey.
const pg=(d,f,x='')=>`<path d="${d}" fill="${f}" ${x}/>`, rc=(x,y,w,h,f,r=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" rx="${r}"/>`, ci=(x,y,r,f)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`, ln=(d,s,w=2)=>`<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}" stroke-linecap="round"/>`;

// Upper village: one place for each lesson in quadratics.js
const quad = [
 a=>pg('M-46 0h98l8 6h-112z','#3d7a30')+rc(-36,-34,72,34,a?'#fff3d6':'#d9d2c0')+pg('M14-34h22V0H14z',a?'#eed9ab':'#c2baa6')+pg('M-48-32L-26-62H28L50-32z',a?'#d2512e':'#9a7f74')+pg('M28-62L50-32H14z',a?'#a83a1f':'#7d665d')+ln('M-42-40H42M-36-48H36M-30-55H30',a?'#b8431f':'#86706a',1.2)+rc(-8,-26,15,26,a?'#7a4522':'#75665a')+rc(-29,-25,14,12,a?'#ffe27a':'#6b6a62')+rc(19,-25,11,12,a?'#ffe27a':'#6b6a62')+(a?ln('M-22-25v12M24-25v12','#7a4522',1.5)+ci(-38,-3,4,'#e8456b')+ci(-31,-1,3,'#ffc62e')+ci(41,-2,4,'#e8456b')+ci(46,1,3,'#fff')+rc(-20,-70,7,10,'#a83a1f')+`<g class="bob" opacity=".8">${ci(-15,-76,4,'#fff')+ci(-10,-84,5.5,'#fff')}</g>`:''),
 a=>pg('M-52-2L-34-40H48L58-2z','#7d5a30')+[['M-46-5L-39-20H2L1-5z',0],['M5-5L6-20H49L54-5z',1],['M-37-23L-31-37H4L3-23z',1],['M7-23L8-37H46L48-23z',0]].map(([d,l])=>pg(d,a?(l?'#b9e04a':'#7cc63a'):(l?'#a98a5c':'#987a4e'))).join('')+(a?[-34,-22,-10,14,26,40].map((x,i)=>ln(`M${x}-8v-8m0 4l-3-4m3 4l3-4`,'#3f8a1e',1.6)+ln(`M${x*.8+3}-26v-7m0 4l-3-4m3 4l3-4`,'#4f9a25',1.5)).join('')+`<g transform="translate(24,-20)">${ln('M-2 0v-9M2 0v-9','#e58a1f',1.3)}${pg('M-8-10q6-9 14-4l-2 5q-8 4-12-1z','#fff')}${ln('M5-13q7-4 2-10','#fff',2.6)}${ci(7,-24,2.6,'#fff')}${pg('M9-25l7 2-7 1z','#ffb000')}</g>`:''),
 a=>rc(-38,-38,76,38,a?'#3b9bb0':'#8b9a99')+rc(-32,-30,64,18,a?'#5b3517':'#6d716c')+(a?ci(-24,-17,4,'#f0482f')+ci(-16,-17,4,'#ffb000')+ci(-8,-17,4,'#7cc63a')+[4,10,16].map((x,i)=>rc(x,-24,5,12,['#fff','#ffc62e','#e8456b'][i],1)).join('')+ln('M24-30v5','#d9c08a',1.5)+pg('M19-25q0 11 8 11-4-4-3-11z','#ffd83b'):ln('M-32-25h64M-32-20h64M-32-15h64','#8d938d',1.5))+rc(-42,-12,84,5,a?'#8a5427':'#77705f')+pg('M-46-34L-38-54H38L46-34z',a?'#fff':'#c5c5bb')+[-3,-1,1].map(i=>pg(`M${i*15.3+8}-34L${i*12.7+6}-54h12.7L${i*15.3+23.3}-34z`,a?'#e23f2c':'#a39f94')).join('')+pg('M-46-34q7 7 15 0 8 7 15 0 8 7 16 0 8 7 15 0 8 7 16 0 8 7 15 0z',a?'#c72f1e':'#928e83'),
 a=>rc(-36,-40,6,40,'#6b3f1d')+rc(30,-40,6,40,'#6b3f1d')+rc(-30,-32,60,32,a?'#5a3a22':'#4d463d')+pg('M-50-34L-24-62H26L52-34z',a?'#d9a441':'#a3957a')+pg('M26-62L52-34H12z',a?'#b27f26':'#867a62')+ln('M-38-40l12-18M-24-38l8-22M-8-38l4-22M8-38l1-22','#8f6a24',1.2)+(a?rc(-24,-15,30,4,'#e7b46a')+ln('M-21-11V0M3-11V0','#c98f43',3.5)+ln('M14 0v-22M26 0v-11M14-11h12','#f2c680',3.5)+ln('M-14-16l12-6','#dfe6e8',3)+ci(0,-28,4,'#ffe27a')+pg('M-46 0l4-5 5 3 5-4 3 6z','#f2c680'):ci(-18,-6,6,'#7a6448')+ci(-6,-6,6,'#7a6448')+ci(-12,-15,6,'#87704f')),
 a=>pg('M-62-2q0-26 62-26t62 26q0 12-62 12T-62-2z','#8a6a3a')+(a?pg('M-55-4q0-20 55-20t55 20q0 9-55 9T-55-4z','#1f8fcf')+ln('M-36-12h22M8-16h26M-14-2h30','#8fd8fa',2)+pg('M-6-14h40l-8 8H2z','#8c4a1e')+ln('M14-14v-28','#5b3517',2)+pg('M16-42q20 10 20 24H16z','#fff')+[[-38,-4],[-26,0],[38,-1]].map(([x,y])=>pg(`M${x-8} ${y+2}h16l-3 3h-10z`,'#2f8f4a')+pg(`M${x-6} ${y}q0-7 3-7 1-4 3-4t3 4q3 0 3 7z`,'#f58fb8')).join(''):pg('M-30-6q0-9 30-9t30 9q0 5-30 5T-30-6z','#6ba5bd')+ln('M-46-10l8 4M42-12l-7 5M-40 0l9-2','#6d5128',1.5)),
 a=>[[-34,'#e8456b','#ba2a4e'],[2,'#ffc62e','#dd9a00'],[36,'#2f9e8f','#1d7468']].map(([x,c,d],i)=>{const h=i===1?-46:-38;return rc(x-13,h+12,3,-h-12,'#6b3f1d')+rc(x+10,h+12,3,-h-12,'#6b3f1d')+(a?pg(`M${x-19} ${h+14}L${x} ${h-6}l19 20z`,c)+pg(`M${x} ${h-6}l19 20h-12z`,d)+rc(x-15,-13,30,13,'#a5662f')+[-9,0,9].map((k,j)=>ci(x+k,-15,4.5,['#f0482f','#7cc63a','#ffb000'][(i+j)%3])).join(''):ln(`M${x-13} ${h+12}h26`,'#8b6a45',3)+rc(x-15,-10,30,3,'#8b6a45'))}).join('')+(a?ln('M-54-50q28 14 56-6 28 20 54 4','#fff',1.3)+[-44,-30,-16,14,28,44].map((x,i)=>pg(`M${x-4}-${i<3?46:47}h8l-4 9z`,['#e8456b','#fff','#ffc62e'][i%3])).join(''):'')];

// Lower village: one place for each lesson in fundamentals.js
const fund = [
 a=>pg('M-46 0h92l6 6h-104z','#3d7a30')+rc(-24,-50,4,40,'#6b3f1d')+rc(20,-50,4,40,'#6b3f1d')+pg('M-36-46L0-68 36-46z',a?'#d2512e':'#9a7f74')+pg('M0-68L36-46H12z',a?'#a83a1f':'#7d665d')+ln('M-22-42h44','#8a5a2c',3)+ln(`M0-42v${a?14:20}`,'#d9c08a',1.6)+(a?pg('M-7-29h14l-2 11H-5z','#7f98a3')+pg('M-7-29h14l-.500 3h-13z','#4db3e6'):'')+pg('M-30-16h60v14q-30 9-60 0z',a?'#b9b2a4':'#8f8c84')+`<ellipse cx="0" cy="-16" rx="30" ry="7" fill="${a?'#d8d1c2':'#a5a198'}"/><ellipse cx="0" cy="-15.500" rx="23" ry="4.500" fill="${a?'#2f9ed8':'#3a3a38'}"/>`+ln('M-28-8h18M-4-6h16M16-9h12M-18-2h14M4 0h14',a?'#958d7d':'#77746c',1.3)+(a?ci(-40,-3,4,'#e8456b')+ci(-34,0,3,'#ffc62e')+ci(40,-2,4,'#fff')+ln('M-9-15q9 3 18 0','#bfe8fb',1.4):''),
 a=>rc(-36,-42,5,42,'#6b3f1d')+rc(32,-42,5,42,'#6b3f1d')+rc(-31,-34,63,22,a?'#7a4a22':'#5f5a52')+pg('M-46-40L-34-60H36L48-40z',a?'#3f9d8b':'#8b958f')+pg('M36-60L48-40H22z',a?'#2b7668':'#737b76')+rc(-40,-14,80,14,a?'#f2c680':'#a59a88')+rc(-40,-14,80,4,a?'#ffe0a6':'#b8ad9a')+(a?pg('M-24-15q-3-12 8-12t8 12z','#c9d3d8')+ln('M-8-21l7-5','#c9d3d8',3)+ci(-16,-28,2,'#5b6b72')+[6,16,26].map(x=>pg(`M${x-3}-22h7l-1 7h-5z`,'#fff')+rc(x-2,-21,5,2,'#a5521f')).join('')+`<g class="bob" opacity=".8">${ci(-18,-37,3.500,'#fff')+ci(-13,-46,5,'#fff')}</g>`+rc(-52,-7,10,3,'#8a5427')+ln('M-50-4v4M-44-4v4','#8a5427',2):''),
 a=>rc(-36,-42,72,42,a?'#ffd9b8':'#cfc7bb')+pg('M20-42h16V0H20z',a?'#efb98c':'#b8afa2')+pg('M-42-40h84l-6-12h-72z',a?'#8a4b2a':'#7a726a')+rc(16,-68,10,18,a?'#b8431f':'#85776e')+rc(-29,-30,34,20,a?'#5b2e14':'#66645e')+rc(11,-28,15,28,a?'#8a4b2a':'#75665a')+pg('M-33-30h42l4 9h-50z',a?'#e8456b':'#a39f94')+(a?[-29,-15,-1].map(x=>pg(`M${x+1}-30h7l1 9h-8z`,'#fff')).join('')+pg('M-26-12q0-7 7-7t7 7z','#e7a34b')+pg('M-9-12q0-7 6-7t6 7z','#f5c26e')+`<g transform="translate(-16,-56)">${pg('M-12 0q-4-11 12-11T12 0z','#f0b45c')+ln('M-5-3l3-5M1-3l3-5','#b8742a',1.6)}</g><g class="bob" opacity=".8">${ci(21,-75,4,'#fff')+ci(26,-84,5.500,'#fff')}</g>`:''),
 a=>rc(-40,-46,80,46,a?'#5a78c9':'#929aa8')+rc(-40,-52,80,9,a?'#34508f':'#7a808c')+rc(-34,-38,42,26,a?'#fff3d6':'#6d7178')+rc(14,-34,18,34,a?'#34508f':'#737a86')+(a?[[-32,'#e8456b',12],[-27,'#ffc62e',10],[-22,'#2f9e8f',13],[-17,'#e23f2c',11],[-12,'#7cc63a',12],[-7,'#5a3f9a',10],[-2,'#ffb000',13]].map(([x,c,h])=>rc(x,-25-h+12,4,h,c)).join('')+rc(-34,-13,42,2,'#8a5427')+[[-30,'#5a3f9a'],[-21,'#e8456b'],[-12,'#2f9e8f']].map(([x,c])=>rc(x,-16,8,3,c)).join('')+`<g transform="translate(24,-58)rotate(8)">${rc(-12,-10,24,18,'#ffc62e',4)}${ci(-4,-4,2.600,'#12312a')+ci(4,3,2.600,'#12312a')+ln('M5-6L-5 5','#12312a',2.200)}</g>`+ci(29,-17,1.600,'#ffc62e'):ln('M-34-32h42M-34-26h42M-34-20h42','#858a92',1.5)),
 a=>rc(-44,-46,4,46,'#6b3f1d')+rc(40,-46,4,46,'#6b3f1d')+pg('M-52-44L-34-62H34L52-44z',a?'#b5673a':'#94867a')+pg('M34-62L52-44H22z',a?'#8c4a26':'#7b6f65')+ln('M-40-38h80','#8a6a45',2)+(a?[[-34,'#6a3fa0','#ffc62e'],[-11,'#0f8f8a','#fff'],[12,'#e0592a','#ffe27a']].map(([x,c,d])=>pg(`M${x}-38h21v26q-5 4-10 0-6-4-11 0z`,c)+ci(x+6,-30,2.600,d)+ci(x+15,-30,2.600,d)+ci(x+10.5,-22,4,d)+ci(x+10.5,-22,1.800,c)+ln(`M${x+2}-14q5-4 9 0t8 0`,d,1.4)).join(''):ln('M-30-38v5M0-38v5M28-38v5','#8a6a45',1.5))+[[-26,'#2f6fd0'],[0,'#ffc62e'],[26,'#e23f2c']].map(([x,c])=>pg(`M${x-9}-9h18l-2 9H${x-7}z`,a?'#7a4a22':'#77706a')+`<ellipse cx="${x}" cy="-9" rx="9" ry="2.800" fill="${a?c:'#5d5953'}"/>`).join(''),
 a=>[[-34,0,1],[2,-4,1.15],[38,0,.95]].map(([x,y,k],i)=>`<g transform="translate(${x},${y})scale(${k})">${pg('M-3 0l1-24h5L4 0z','#7a4a22')+(a?ci(9,-32,11,'url(#leaf)')+ci(-9,-32,11,'url(#leaf)')+ci(0,-41,13,'url(#leaf)')+[[-10,-29],[7,-30],[0,-42],[-4,-34],[11,-37]].map(([p,q])=>ci(p,q,3,['#ffb000','#f0482f','#ffd83b'][i])).join(''):ln('M0-22l-10-14M1-22l9-16M0-22v-20M-6-31l-7-1M6-31l8 0','#7a4a22',2.500))}</g>`).join('')+ln('M-56-12h112M-56-5h112',a?'#fff':'#a39a8a',2.500)+[-54,-36,-18,0,18,36,54].map(x=>rc(x-2,-16,4,17,a?'#fff':'#a39a8a')).join('')+(a?pg('M-16 6h20l-3-9h-14z','#c98f43')+ci(-12,-4,3.500,'#ffb000')+ci(-6,-6,3.500,'#f0482f')+ci(0,-4,3.500,'#ffd83b'):''),
]

const XY = [[88,560],[268,512],[92,424],[266,374],[94,286],[264,236]]
const at = l => l.map(([n, s, up], i) => ({ n, s, up, x: XY[i][0], y: XY[i][1] }))
// name on the map, short lesson name, what is said when the place comes to life
export const PLACES = {
  fund: at([['ළිඳ','සදිශ සංඛ්‍යා','ළිඳේ වතුර පිරුණා!'],['තේ කඩේ','අනුපිළිවෙළ','තේ කඩේ ඇරියා!'],['බේකරිය','භාග','බේකරියේ පාන් පුච්චනවා!'],['පොත් කඩේ','ප්‍රතිශත','පොත් කඩේ ඇරියා!'],['බතික් මඩුව','අනුපාත','බතික් මඩුව පාටින් පිරුණා!'],['පලතුරු වත්ත','වීජීය ප්‍රකාශන','වත්තේ ගස් ගෙඩිවලින් පිරුණා!']]),
  quad: at([['ගෙදර','වරහන්','ගෙදර පහන් දැල්වුණා!'],['කුඹුර','ද්විපද ගුණිත','කුඹුර ගොයමින් පිරුණා!'],['කඩේ','සරල සමීකරණ','කඩේ ඇරියා!'],['වඩු මඩුව','සාධක','වඩු මඩුවේ වැඩ පටන් ගත්තා!'],['වැව','වර්ගජ සමීකරණ','වැව වතුරෙන් පිරුණා!'],['පොළ','වචන ගැටලු','පොළ පටන් ගත්තා!']]),
}
const PIC = { fund, quad }
const SK=['#9b5f3c','#8a5231','#a86c46'];
export function kid(l,cls='bob',up){const s=SK[l],boy=l===1;
 return `<g class="${cls}">`+(boy?pg('M-10-32h20l1 31H3L1-24-2-1h-9z','#f3f6fb')+pg('M4-32h6l1 31H6z','#cfd9e8'):pg('M-6-14h5V-1h-6zM2-14h5l1 13H2z',s)+pg('M-10-40h20l5 27h-30z','#fff')+pg('M4-40h6l5 27H6z','#d3deed'))+pg('M-11-2h10v4h-11zM2-2h10v4H2z','#1b2530')
 +rc(-17,-55,9,20,'#c3381f',4)+pg('M-10-56q10-5 20 0v21h-20z','#fff')+pg('M5-57l5 1v21H4z','#d3deed')+(boy?'':pg('M-1-56h4l1 14-3 4-3-4z','#0e5a45'))
 +(up?ln('M8-53l9-14M-8-53l-9-14',s,5):ln('M8-53l6 10 7 0',s,4.5)+pg('M17-52l12-2 1 11-12 3z','#ffc62e')+ln('M23-53l1 11','#d08a00',1.3))
 +rc(-3,-62,6,7,SK[1])+ci(0,-70,10.5,s)
 +(l===0?pg('M-11-69q-2-14 11-14t11 12q-8 0-13-5-3 6-9 7z','#17120f')+ln('M-10-70q-6 8-3 19','#17120f',4.5)+ln('M10-72q5 9 4 20','#17120f',4.5)+ci(-13,-51,2.6,'#fff')+ci(14,-51,2.6,'#fff'):l===1?pg('M-11-69q-3-15 11-15 12 0 11 11-9 1-14-4-2 7-8 8z','#17120f'):pg('M-13-52q-3-32 13-32t13 32q-13 6-26 0z','#fff')+pg('M6-82q9 6 7 30l-6 2z','#d3deed')+`<ellipse cx="1" cy="-69" rx="8" ry="9" fill="${s}"/>`)
 +ci(-2.5,-69,1.3,'#17120f')+ci(5,-69,1.3,'#17120f')+ln('M-1-64.500q2.500 2.500 5 0','#5a2415',1.4)+'</g>'}
export const bird=(m='')=>`<svg viewBox="-26 -52 52 56" aria-hidden="true"><g class="${m==='yes'?'hop':''}" ${m==='no'?'transform="rotate(-9)"':''}>${pg('M-9-6l-9 9 14-4z','#1f7f3c')+pg('M-14-26q0-22 15-22t14 20q0 26-14 26T-14-26z','#37b24d')+pg('M-14-27q6-3 11 5 4 12-3 17-8-6-8-22z','#1f8a3f')+ln('M-10-31q11 6 23-1','#e8456b',3)+ci(5,-39,4.200,'#fff')+ci(6,-39,2.100,'#17120f')+pg('M12-42q12 1 7 13-3-5-8-5z','#e23f2c')+ln('M-2 0v3M4 0v3','#d08a00',2)}</g></svg>`;
// 0 dawn, 1 day, 2 evening, 3 night
export const timeOfDay=()=>{const h=new Date().getHours();return h<5||h>=19?3:h<8?0:h<16?1:2};
const SKY=[['#ffc9a3','#fff0cf','#e6a17c'],['#4db5ec','#e2f6ff','#79b8a4'],['#5a3f9a','#ffac6b','#7d5590'],['#0f1c49','#3f5594','#2c3f73']];

// ---- Light and depth. The light always comes from the left.
// Outlines of the solid parts of each place, as x,y points. SOLID draws their side faces and shadows from these.
const wall=(x,h,c,d)=>[[-x,0,-x,-h,x,-h,x,0],c,d], roof=(pts,c,d)=>[pts,c,d];
const SHAPE={
 fund:[
  [roof([-36,-46,0,-68,36,-46],'#8a3017','#63564e')],
  [wall(40,14,'#b98548','#7d7466'),roof([-46,-40,-34,-60,36,-60,48,-40],'#1f584d','#5c6560')],
  [wall(36,42,'#c98e62','#968d81'),roof([-42,-40,-36,-52,36,-52,42,-40],'#5f3119','#5a534c')],
  [wall(40,52,'#2a4076','#646a76')],
  [roof([-52,-44,-34,-62,34,-62,52,-44],'#6f3819','#60564d')],
  []],
 quad:[
  [wall(36,34,'#c9ae7d','#9d978a'),roof([-48,-32,-26,-62,28,-62,50,-32],'#7e2814','#5f4f48')],
  [],
  [wall(38,38,'#246678','#677473'),roof([-46,-34,-38,-54,38,-54,46,-34],'#8f1d10','#75726a')],
  [roof([-50,-34,-24,-62,26,-62,52,-34],'#855c17','#635946')],
  [],
  [roof([-53,-24,-34,-44,-15,-24],'#8c1d3a','#6f5539'),roof([-17,-32,2,-52,21,-32],'#ad7900','#6f5539'),roof([17,-24,36,-44,55,-24],'#155449','#6f5539')]]};
const hull=q=>{const p=[...q].sort((a,b)=>a[0]-b[0]||a[1]-b[1]),h=l=>l.reduce((o,c)=>{while(o.length>1&&(o.at(-1)[0]-o.at(-2)[0])*(c[1]-o.at(-2)[1])-(o.at(-1)[1]-o.at(-2)[1])*(c[0]-o.at(-2)[0])<=0)o.pop();o.push(c);return o},[]);return [...h(p),...h(p.reverse())]};
const pairs=a=>a.reduce((o,v,i)=>(i%2?o.at(-1).push(v):o.push([v]),o),[]), poly=p=>'M'+p.map(c=>c.map(v=>+v.toFixed(1)).join(' ')).join('L')+'z';
const DX=13,DY=-7; // how far a building reaches back
const back=q=>hull([...q,...q.map(([x,y])=>[x+DX,y+DY])]);
const solid=(ch,i,on)=>{const s=SHAPE[ch][i].map(([p,c,d])=>[pairs(p),on?c:d]);
 return s.map(([q,c])=>pg(poly(back(q)),c)).join('')+PIC[ch][i](on)+s.map(([q])=>pg(poly(q),'url(#lit)')).join('')};
// Shadow on the ground, falling to the right: long when the sun is low, short at midday.
const LONG=[[1.15,.3,.2],[.55,.34,.24],[1.25,.3,.26],[.5,.26,.3]];
const cast=(ch,i,t)=>{const [a,b,o]=LONG[t],q=SHAPE[ch][i].flatMap(([p])=>pairs(p));
 return `<ellipse cx="6" cy="0" rx="60" ry="10" fill="url(#ao)"/>`+(q.length?pg(poly(hull([...back(q),[-34,0],[40,0]].map(([x,y])=>[x-y*a,-y*b]))),'#0c2a18',`opacity="${o}"`):[-34,0,36].filter(()=>i===5).map(x=>`<ellipse cx="${x+34*a}" cy="${10*b+2}" rx="${20+12*a}" ry="6" fill="#0c2a18" opacity="${o}"/>`).join(''))};
const stop=(o,c,a=1)=>`<stop offset="${o}" stop-color="${c}" stop-opacity="${a}"/>`;
const ball=(id,c,d)=>`<radialGradient id="${id}" cx=".34" cy=".28" r=".8">${stop(0,c)+stop(1,d)}</radialGradient>`;
const DEFS=`<defs><linearGradient id="lit">${stop(0,'#fff',.26)+stop(.45,'#fff',0)+stop(1,'#000',.2)}</linearGradient><radialGradient id="ao">${stop(.3,'#0c2a18',.42)+stop(1,'#0c2a18',0)}</radialGradient><radialGradient id="g">${stop(0,'#ffd76a',.75)+stop(1,'#ffd76a',0)}</radialGradient>${ball('leaf','#7fd05c','#1c6126')+ball('orb','#fff6cf','#ffc21f')+ball('moon','#fffbe8','#b9c2dd')}</defs>`;
const bush=(x,y,r)=>`<ellipse cx="${x+r*.6}" cy="${y}" rx="${r*1.7}" ry="${r*.35}" fill="#0c2a18" opacity=".25"/>`+[[-.8,-.45,.6],[.8,-.4,.55],[0,-.75,.8]].map(([a,b,c])=>ci(x+a*r,y+b*r,c*r,'url(#leaf)')).join('');
const kidShade=t=>`<ellipse cx="${14*LONG[t][0]}" cy="2" rx="${12+18*LONG[t][0]}" ry="4.500" fill="#0c2a18" opacity=".28"/>`;
const palm=(x,y,k=1)=>`<g transform="translate(${x},${y})scale(${k})"><ellipse cx="13" cy="1" rx="22" ry="3.500" fill="#0c2a18" opacity=".22"/>${ln('M0 0q5-24-2-46','#6d431d',5.5)+ln('M-1-1q5-23-2-44','#b07a42',1.8)}${['M-2-46q-14-12-26 2 14-6 26-2','M-2-46q-6-18-20-16 12 4 20 16','M-2-46q4-18 20-16-14 4-20 16','M-2-46q16-10 26 6-12-8-26-6','M-2-46q-14 0-18 14 8-10 18-14','M-2-46q12 2 16 16-6-10-16-16'].map((d,i)=>pg(d,['#55bd52','#6ccb58','#3fa544','#2a7f33','#3a9a40','#226c2b'][i])).join('')}${ci(-4,-43,3,'#e8a63a')+ci(2,-42,3,'#b86d14')}</g>`;
function mango(f,t){const g=Math.min(1,.45+f/45),c=Math.min(10,f);return `<g transform="translate(200,594)scale(${g*.9})"><ellipse cx="${26*LONG[t][0]}" cy="3" rx="${26+20*LONG[t][0]}" ry="7" fill="#0c2a18" opacity=".28"/>${pg('M-5 0q3-20-2-38h14Q3-20 7 0z','#6d431d')+pg('M-5 0q3-20-2-38h4Q1-20-1 0z','#a06c3a')+ci(17,-45,19,'url(#leaf)')+ci(-15,-46,19,'url(#leaf)')+ci(1,-60,23,'url(#leaf)')+Array.from({length:c},(_,i)=>ci([-20,14,-4,24,-10,8,-26,2,18,-14][i],[-40,-38,-52,-50,-66,-64,-52,-38,-62,-34][i],3.800,'url(#orb)')).join('')}</g>`}
// mountains with a sunny left side and a shaded right side
const mount=c=>pg('M-600 210L-420 130-300 190-160 120-60 176 20 118 74 158 150 92 214 156 268 126 340 172 420 118 520 180 660 120 960 210z',c)+pg('M20 118L74 158 62 200 36 160zM150 92L214 156 206 200 172 158 160 130zM268 126L340 172 330 200 292 166zM420 118L520 180 500 205 440 160zM-160 120L-60 176-80 205-140 156z','#0b2b3a','opacity=".2"')+pg('M150 92L74 158 100 166 134 128zM20 118L-60 176-30 186 10 142zM268 126L214 156 236 164z','#fff','opacity=".2"');
const HILL=[['M-600 196Q-200 160 60 190T360 176t600 20','#b9de72','#7fb548'],['M-600 300Q-100 262 130 300T420 288t540 10','#a5d566','#64a03c'],['M-600 440Q-100 400 150 436T420 420t540 10','#8dc657','#4c8a33'],['M-600 566Q-100 540 140 572T420 560t540 10','#76b448','#3c7629']];
// Each hill: soft shadow behind its crest, a rounded body and a bright edge where the light catches it.
const hills=()=>HILL.map(([d,c,e],i)=>(i?ln(d,'#143d1c',16).replace('/>',' opacity=".13"/>')+ln(d,'#143d1c',7).replace('/>',' opacity=".13"/>'):'')+`<linearGradient id="h${i}" gradientUnits="userSpaceOnUse" x1="0" y1="${[176,284,420,558][i]}" x2="30" y2="${[310,440,580,690][i]}">${stop(0,c)+stop(1,e)}</linearGradient>`+pg(d+'V1500H-600z',`url(#h${i})`)+ln(d,'#f3ffc4',2).replace('/>',' opacity=".55"/>')).join('');
const ROAD=[['M60 660Q70 590 120 574 280 560 268 526 250 470 150 456',22],['M150 456Q70 440 100 432 270 420 262 384 240 340 160 326',17],['M160 326Q70 306 110 296 260 280 262 244',12]];
const road=()=>[[3.5,2,'#8d6a3c'],[0,0,'#e4c081'],[-1.5,-7,'#f5dda6']].map(([y,w,c])=>`<g transform="translate(0,${y})">${ROAD.map(([d,k])=>ln(d,c,k+w)).join('')}</g>`).join('');
const SIZE=[1.08,1.08,1.02,1,.94,.9]; // nearer places are bigger

// The village in three layers, far to near. Home.js moves them by different amounts, which gives the depth.
// live: which places are alive; now: the place the student stands at
export function village({ch,live,now,sol,look,t}){const [a,b,m]=SKY[t],PL=PLACES[ch],at=PL[now],night=t===3,alive=i=>live[i],[sx,sy]=[[216,70],[206,62],[216,74],[206,62]][t];
 const lit=PL.map((p,i)=>alive(i)&&(night||t===2)?`<circle cx="${p.x}" cy="${p.y-44}" r="80" fill="url(#g)"/>`:'').join('');
 const each=(f,g)=>PL.map((p,i)=>f(i)?`<g transform="translate(${p.x},${p.y-34})scale(${SIZE[i]})">${g(i)}</g>`:'').reverse().join('');
 const place=f=>each(f,i=>solid(ch,i,alive(i)));
 const svg=x=>`<svg viewBox="0 0 360 640" aria-hidden="true">${x}</svg>`;
 return {
 far:svg(`<defs><linearGradient id="k" x2="0" y2="1">${stop(0,a)+stop(1,b)}</linearGradient><radialGradient id="sun">${stop(0,night?'#cfd9ff':'#fff3c0',.8)+stop(1,night?'#cfd9ff':'#fff3c0',0)}</radialGradient><linearGradient id="haze" x2="0" y2="1">${stop(0,b,0)+stop(1,b,.6)}</linearGradient></defs>${rc(-600,-900,1560,902,a)}<rect x="-600" width="1560" height="260" fill="url(#k)"/>${ci(sx,sy,night?70:120,'url(#sun)')}
 ${night?ci(sx,sy,18,'url(#moon)')+ci(sx-5,sy-4,3.500,'#a9b3d1')+ci(sx+6,sy+5,2.500,'#a9b3d1')+[[30,136],[80,120],[140,84],[270,112],[330,130],[238,92],[-60,60],[420,70]].map(([x,y])=>ci(x,y,1.400,'#fff')).join(''):ci(sx,sy,20,t<2?'url(#orb)':'#fff0b8')}
 ${night?'':`<g class="dr"><path d="M30 121q6-14 20-9 8-13 22-4 14-1 14 13zM256 112q5-10 15-7 7-9 17-2 10 0 10 9z" fill="#5d7fa3" opacity=".3"/><path d="M30 118q6-14 20-9 8-13 22-4 14-1 14 13zM256 109q5-10 15-7 7-9 17-2 10 0 10 9z" fill="#fff" opacity=".92"/></g>`}
 ${mount(m)}<rect x="-600" y="110" width="1560" height="110" fill="url(#haze)"/>`),
 land:svg(`${DEFS}${hills()}${road()}${each(()=>true,i=>cast(ch,i,t))}
 ${palm(24,330)+palm(338,300,.8)+palm(344,452,1.05)+palm(-60,470,1.3)+palm(420,560,1.4)+palm(18,474,.85)+palm(190,214,.55)+bush(196,356,7)+bush(20,392,9)+bush(338,398,8)+bush(158,240,6)+bush(338,214,5)+bush(196,500,9)}
 ${place(i=>!(t>1&&alive(i)))}${mango(sol,t)}
 ${t===1?'':pg(HILL[0][0]+'V1500H-600z',night?'#0b1646':t===2?'#c2401c':'#ffb07a',`opacity="${night?.45:.13}"`)}${lit}${t>1?place(alive):''}
 ${night?[[150,540],[210,480],[40,500],[180,360],[310,330],[170,270],[330,590]].map(([x,y])=>ci(x,y,1.900,'#f6ff9a')).join(''):''}
 <g transform="translate(${at.x>180?at.x-78:at.x+80},${at.y-6})scale(.84)">${kidShade(t)+kid(look||0)}</g>`),
 near:svg(['translate(-6,520)','translate(368,632)scale(-1.1,1.1)'].map(p=>`<g transform="${p}">${[-78,-50,-22,8,34].map((r,i)=>`<g transform="rotate(${r})">${pg('M0 0Q14-24 46-20 24-8 0 0z',night?'#0b2a24':['#1f6b30','#185a29','#237637','#185a29','#1f6b30'][i])+ln('M2-1Q18-17 40-18.500',night?'#1a4238':'#4fa152',1.2)}</g>`).join('')}</g>`).join('')),
 }}
export function strip({ch,i,on,tall,joy,look,t}){const [a,b,m]=SKY[t],k=tall?1.9:1.05,y=tall?232:88,H=tall?270:96,near=`M-900 ${y-2}Q100 ${y-8} 360 ${y}T1260 ${y}`,mid=`M-900 ${y-16}Q100 ${y-34} 360 ${y-14}T1260 ${y-20}`,X=tall?112:78,night=t===3;
 return `<svg viewBox="0 0 360 ${H}" preserveAspectRatio="xMidYMax meet" style="overflow:visible;background:${b}" aria-hidden="true">${DEFS}<linearGradient id="s0" gradientUnits="userSpaceOnUse" x1="0" y1="${y-34}" x2="0" y2="${y+4}">${stop(0,'#a9d96a')+stop(1,'#69a53f')}</linearGradient><linearGradient id="s1" gradientUnits="userSpaceOnUse" x1="0" y1="${y-6}" x2="0" y2="${y+40}">${stop(0,'#8dc657')+stop(1,'#4a8732')}</linearGradient>
 ${rc(-900,-200,2160,600,b)}<g transform="translate(0,${y-190})">${mount(m)}</g>${pg(mid+'V400H-900z','url(#s0)')+ln(mid,'#f3ffc4',1.5).replace('/>',' opacity=".6"/>')}${ln(near,'#143d1c',8).replace('/>',' opacity=".16"/>')+pg(near+'V400H-900z','url(#s1)')+ln(near,'#f3ffc4',1.5).replace('/>',' opacity=".6"/>')}
 ${palm(334,y+1,tall?1.8:1.15)}${night?rc(-900,-200,2160,600,'#0b1646').replace('/>',' opacity=".34"/>'):''}<g transform="translate(${X},${y+2})scale(${k})">${cast(ch,i,t)}${night&&on?`<circle cy="-20" r="74" fill="url(#g)" opacity=".7"/>`:''}${solid(ch,i,on)}</g><g transform="translate(${tall?262:206},${y+5})scale(${tall?1.55:.9})">${kidShade(t)+kid(look||0,joy?'hop':'bob',joy)}</g></svg>`}
export const thumb=(ch,i,on)=>`<svg viewBox="-64 -76 136 92" aria-hidden="true">${solid(ch,i,on)}</svg>`;

// What the parrot says when a student taps it
export const DAILY=['කුඹුරක දිග මීටර 12යි, පළල මීටර 8යි නම් වර්ගඵලය වර්ග මීටර 96යි. පොතේ ගණිතය කුඹුරෙත් තියෙනවා!','පොළේදී රුපියල් 1000ක් දී රුපියල් 640ක බඩු ගත්තොත් ඉතුරු කීයද? ඔබ දැනටමත් `640 + x = 1000` විසඳුවා.','වැරදුණු ගණනක් කියන්නේ ඊළඟට ඉගෙන ගන්න ඕනෑ දේ පෙන්වන පාරක්.','ලී පටියක් කැබලිවලට වෙන් කරන වඩුවා වගේ, අපිත් ප්‍රකාශන සාධකවලට වෙන් කරනවා.','කෙටි වේලාවක් දිනපතා පුහුණු වීම, එක දිගට පැය ගණනක් කරනවාට වඩා හොඳට මතක හිටිනවා.','කඩේ තරාදිය සමබර නම් දෙපැත්ත සමානයි. සමීකරණයකුත් ඒ වගේමයි.','උදාහරණය වසාගෙන පියවර ඔබටම කියලා බලන්න. මතක තියාගන්න හොඳම ක්‍රමයක්.'];
