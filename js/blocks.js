// Email blocks: headers, heroes, rows. Each one returns email-safe HTML with Liquid in it.
window.BLOCKS=(()=>{
const F="font-family:'Helvetica Neue',Helvetica,Arial,sans-serif;", INK='#0C161C', HOME='https://binge.com.au/en-AU/home{{ utm }}';
const APP='universal="true"';                                      // on every BINGE link: opens the app on phones when Braze sends through SendGrid
const DARK={bg:INK,ink:'#F9FAFA',sub:'#C9D3D8',line:'#2B3A43',edge:'#6E808B',ph:'#16232B',btn:'#F9FAFA',bink:INK,soft:'#26343C',logo:'logo_white'};
const LIGHT={bg:'#FFFFFF',ink:INK,sub:'#46545D',line:'#DCE2E5',edge:'#6E808B',ph:'#E2E7EA',btn:INK,bink:'#FFFFFF',soft:'#E9EDEF',logo:'logo_gradient'};
const GRAD={...DARK,ink:'#FFFFFF',sub:'#FFFFFF',edge:'#FFFFFF',btn:'#FFFFFF'};
const lh=z=>z<28?z+6:Math.round(z*1.08)+1, small=z=>z<=18?z:z<=24?z-2:Math.round(22+(z-24)*.62);   // line height, and the size on a phone
const tbl=(rows,st='',at='')=>`<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"${at?' '+at:''}${st?` style="${st}"`:''}>${rows}</table>`;
// Outlook on Windows only honours padding on table cells. Space text with margins (top, bot), and everything else with box() or gap().
const P=(x,z,o={})=>`<${o.tag||'p'}${o.cls?` class="${o.cls}"`:''} style="margin:${o.top||0}px 0 ${o.bot||0}px;${F}font-size:${z}px;line-height:${o.l||lh(z)}px;mso-line-height-rule:exactly;font-weight:${o.w||400};${o.big??z>=28?'letter-spacing:-0.6px;text-wrap:balance;':''}color:${o.c};">${x}</${o.tag||'p'}>`;
// Phones come first: inline styles are the phone layout, because several apps ignore the <style> block. wide() adds what changes above 720px.
const wide=(c,sel,css)=>c.css.add(`${sel}{${css.split(';').map(x=>x+' !important;').join('')}}`);
const gut=d=>{const m=d.split(' ');m[1]='20px';if(m[3])m[3]='20px';return `padding:${m.join(' ')};mso-padding-alt:${d};`};   // for class px: 20px sides on a phone, 32px on a wide screen and in classic Outlook
const pads=(m,d)=>`padding:${m};mso-padding-alt:${d};`;
const box=(x,pad,cls,at='')=>tbl(`<tr><td${cls?` class="${cls}"`:''}${at?' '+at:''} style="${cls==='px'?gut(pad):`padding:${pad};`}">${x}</td></tr>`);
const gap=n=>`<div style="font-size:${n}px;line-height:${n}px;mso-line-height-rule:exactly;">&nbsp;</div>`;
const flat=(x,word)=>x.replace(/<!--\[if !mso\]><!-->([\s\S]*?)<!--<!\[endif\]-->/g,word?'':'$1').replace(/<!--\[if mso\]>([\s\S]*?)<!\[endif\]-->/g,word?'$1':'');   // conditional comments can't nest, so keep only the side that applies
const mso=x=>`<!--[if mso]>${flat(x,1)}<![endif]-->`;                // classic Outlook only
const notMso=x=>`<!--[if !mso]><!-->${flat(x,0)}<!--<![endif]-->`;     // everything else
const HID='display:none;max-height:0;overflow:hidden;';
const deskOnly=x=>mso(x)+notMso(`<div class="desk" style="${HID}">${x}</div>`);
const swap=(phone,desk,word=desk)=>notMso(`<div class="mob" style="display:block;">${phone}</div><div class="desk" style="${HID}">${desk}</div>`)+mso(word);   // two versions of the same thing. Use it for artwork, not to avoid a fluid layout
// Side by side on a wide screen, stacked on a phone. These are divs because the Outlook phone app can't stack table cells. Classic Outlook gets a real table.
// each column: html, w (width), pad and m (padding on a wide screen, and on a phone), va, al and mal (alignment, and on a phone), when (Liquid test)
const cols=(c,k,list,o={})=>{
  const td=x=>`<td${x.w?` width="${x.w}"`:''} align="${x.al||'left'}" valign="${x.va||'middle'}"${x.fit?' nowrap':''} style="padding:${x.pad||0};">`;
  const col=(x,i)=>{const n='c'+k+'abc'[i];wide(c,'.'+n,`display:table-cell${x.w?`;width:${x.w}px`:x.fit?';width:1%;white-space:nowrap':''};padding:${x.pad||0};vertical-align:${x.va||'middle'}`);if((x.mal||'left')!==(x.al||'left'))wide(c,'.'+n,`text-align:${x.al||'left'}`);
    const h=`${i?mso('</td>'+td(x)):''}<div class="${n}" style="padding:${x.m||0};text-align:${x.mal||x.al||'left'};">${x.html}</div>`;return x.when?`{% if ${x.when} %}${h}{% endif %}`:h};
  return `${mso(`<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr>${td(list[0])}`)}<div class="cols${o.auto?' cauto':''}">${list.map(col).join('')}</div>${mso('</td></tr></table>')}`};
const tdw=(c,k,d,m,at='')=>{wide(c,'.'+k,`width:${d}px`);return mso(`<td width="${d}" ${at}>`)+notMso(`<td class="${k}" width="${m}" ${at} style="width:${m}px;">`)};   // a table cell with its own width on a phone
const cap=(w,mid,x)=>`${mso(`<table role="presentation" width="${w}"${mid?' align="center"':''} cellpadding="0" cellspacing="0" border="0"><tr><td${mid?' align="center"':''}>`)}<div style="max-width:${w}px;${mid?'margin:0 auto;':''}">${x}</div>${mso('</td></tr></table>')}`;   // Outlook has no max-width
const sized=(c,x,z,o={})=>{const m=o.m||small(z);if(m===z)return P(x,z,o);wide(c,'.z'+z,`font-size:${z}px;line-height:${lh(z)}px`);return P(x,m,{...o,big:z>=28,cls:['z'+z,o.cls].filter(Boolean).join(' ')})};   // classic Outlook reads only the first class, so the size goes first
const badge=(v,t)=>`<span style="display:inline-block;padding:0 6px;border:1px solid ${t.edge};border-radius:3px;font-size:12px;line-height:18px;font-weight:700;color:${t.ink};white-space:nowrap;">${mso('&nbsp;')}{{ ${v} }}${mso('&nbsp;')}</span>`;
function meta(sh,t,cls,gen,o={}){                                   // classification and genre, either or both
  if(!sh.cls&&!sh.genre)return '';
  const a=sh.cls?`{% if ${cls} != blank %}${badge(cls,t)}{% endif %}`:'', g=sh.genre?`{{ ${gen} }}`:'';
  const j=a&&g?(o.stack==='all'?`${mso('<br>')}<span style="display:block;padding-top:4px;">${g}</span>`:o.stack?`${mso('&nbsp;&nbsp;')}<span class="mb" style="display:block;padding-top:4px;">${g}</span>`:`&nbsp; ${g}`):a||g;
  return P(a&&g?a+j:j,14,{l:20,c:t.sub,cls:o.cls,top:o.pt??8});
}
// mso-padding-alt on the cell gives Outlook the padding it ignores on the link. The space above is a cell too, as Outlook drops margins on tables.
const btn=(link,label,t,o={})=>{                                      // full width on a phone
  const al=o.al||'left',v=o.line?13:14,pad=`${v}px ${o.line?24:o.w?12:36}px`,T='role="presentation" cellpadding="0" cellspacing="0" border="0"';
  const b=`${mso(`<table ${T}${o.w?` width="${o.w}"`:''} style="border-collapse:separate;">`)}${notMso(`<table ${T} class="btn${o.w?' bw':''}" width="100%" style="width:100%;${al==='center'?'margin:0 auto;':al==='right'?'margin:0 0 0 auto;':''}border-collapse:separate;">`)}<tr><td align="center" nowrap${o.line?'':` bgcolor="${t.btn}"`} style="${o.line?`border:1px solid ${t.edge};`:`background-color:${t.btn};`}border-radius:6px;mso-padding-alt:${pad};"><a href="${link}"${o.app===false?'':' '+APP}${o.w?'':` class="${o.line?'bl':'ba'}"`} style="display:block;padding:${v}px 12px;${F}font-size:16px;line-height:22px;font-weight:700;color:${o.line?t.ink:t.bink};text-decoration:none;white-space:nowrap;">${label}</a></td></tr></table>`;
  return tbl(`<tr><td align="${al}" style="padding-top:${o.mt??0}px;">${b}</td></tr>`)};
const textLink=(link,t,top,cls)=>P(`<a href="${link}" ${APP} style="color:${t.ink};text-decoration:underline;">Watch now</a>`,16,{l:22,w:700,c:t.ink,top,cls});
// Samsung Mail zooms the whole email out if anything has a width attribute wider than the phone, so only classic Outlook gets the large ones
const img=(v,w,alt,r,t,link)=>{
  const at=`src="{{ ${v} }}" border="0" alt="{{ ${alt} | escape }}"`,pic=n=>`<img ${at}${n?` width="${n}"`:''} style="display:block;width:100%;max-width:100%;height:auto;border-radius:${typeof r==='number'?r+'px':r};background:${t.ph};color:${t.ink};${F}font-size:16px;">`;
  return `<a href="{{ ${link} }}" ${APP} style="display:block;">${w>320?mso(`<img ${at} width="${w}">`)+notMso(pic()):pic(w)}</a>`};
const LOGO={tile:['logo',76],white:['logo_white',112],colour:['logo_gradient',112]};
const logoImg=(kind,w)=>{const [v,d]=LOGO[kind];return `<a href="${HOME}" ${APP}><img src="{{ ${v} }}" width="${w||d}" border="0" alt="BINGE" style="display:inline-block;width:${w||d}px;height:auto;vertical-align:top;"></a>`};
const logoRow=(c,kind,pb,st='')=>c.logo==='none'?'':tbl(`<tr><td${c.lc?` class="${c.lc}"`:''} align="${c.logo}" style="text-align:${c.lc?'center':c.logo};font-size:0;line-height:0;padding:0 0 ${pb}px;">${logoImg(c.mark||kind)}</td></tr>`,st);   // c.mark: the logo style chosen in the builder
const logoH=(c,kind,pb)=>c.logo==='none'?0:((c.mark||kind)==='tile'?53:25)+pb;
// A background picture. The size is written twice on purpose: Gmail with a non-Google account, or in a phone browser, only reads it inside `background`, and Yahoo only reads background-size.
const back=(v,size,col,pos='center top')=>{const u=`url('{{ ${v} }}')`;return `background-color:${col};background-image:${u};background-position:${pos};background-repeat:no-repeat;background:${col} ${u} ${pos} / ${size} no-repeat;background-size:${size};`};
const GP=back('binge_gradient','100% 100%','#6A1199');
// Outlook on Windows shows solid purple. A VML background would show the gradient there, but it drops the left padding of the tables inside it.
const onGrad=(c,inner,m,d,cls)=>{wide(c,'.'+cls,`padding:${d}`);return `<tr@@H@@><td class="${cls}" background="{{ binge_gradient }}" bgcolor="#6A1199" valign="top" style="${GP}${pads(m,d)}">${inner}</td></tr>`};
// CSS gradients go through c.fx(), never inline: Gmail on Android turns inline ones into a broken image, and every Outlook ignores them.
// So a design must read well with no gradient at all: never let one be the only thing between text and a photo.
const fade=(dir,a,b,u='px',n=9)=>`linear-gradient(${dir},${Array.from({length:n+1},(_,j)=>{const t=j/n,s=t*t*t*(t*(t*6-15)+10);return `rgba(12,22,28,${+s.toFixed(3)}) ${Math.round(a+(b-a)*t)}${u}`}).join(',')})`;

const glow=(size,at,n=8)=>`radial-gradient(${size} at ${at},${Array.from({length:n+1},(_,j)=>{const t=j/n,a=.8*(1-t*t*(3-2*t));return `rgba({{ r2 }},{{ g2 }},{{ b2 }},${+a.toFixed(3)}) ${Math.round(t*100)}%`}).join(',')})`;   // the show colour, gone before it meets the edge. 80% at most, so white text on it stays readable whatever the colour
// heading, short message and button: the text-first hero and the text section
const words=(c,t,x)=>{const mid=x.align==='center';
  return `${x.title?sized(c,x.title,x.size,{tag:x.tag,w:x.size>=28?800:700,c:t.ink}):''}${x.body?cap(560,mid,P(x.body,x.z,{l:x.z+9,c:t.sub,top:x.title?10:0})):''}${x.btn?btn(x.btn.href,x.btn.label,t,{app:x.btn.app,mt:x.title||x.body?22:0,...(mid?{al:'center'}:{})}):''}`};

/* ---------------- headers */
const bar=(t,bg,l,r,o={})=>`${o.top||''}<tr><td class="px" ${o.grad?'background="{{ binge_gradient }}" ':''}bgcolor="${o.grad?'#6A1199':bg}" style="${o.grad?GP:`background-color:${bg};`}${gut(`${o.pad||18}px 32px`)}">${tbl(`<tr><td align="left" valign="middle" style="text-align:left;">${l}</td>${r?`<td align="right" valign="middle" style="text-align:right;padding-left:16px;">${r}</td>`:''}</tr>`)}</td></tr>`;
const right=(c,t)=>c.on&&c.text?sized(c,c.text,c.size,{w:700,c:t.ink,l:lh(c.size)}):'';
const headers=[
 {id:'none',name:'No header'},
 {id:'01',name:'Logo bar, dark',field:'Text on the right',size:14,html:c=>bar(DARK,INK,logoImg('white'),right(c,DARK))},
 {id:'02',name:'Logo bar, white',field:'Text on the right',size:14,html:c=>bar(LIGHT,'#FFFFFF',logoImg('colour'),right(c,LIGHT))},
 {id:'03',name:'Logo bar, gradient',field:'Text on the right',size:14,html:c=>bar(GRAD,'',logoImg('white'),right(c,GRAD),{grad:1})},
 {id:'04',name:'Centred logo',html:()=>`<tr><td align="center" background="{{ binge_gradient }}" bgcolor="#6A1199" style="text-align:center;font-size:0;line-height:0;${GP}padding:23px 32px;">${logoImg('white',128)}</td></tr>`},
 {id:'05',name:'Logo tile bar',field:'Text on the right',size:14,html:c=>bar(DARK,INK,logoImg('tile'),right(c,DARK),{pad:16})},
 {id:'06',name:'Tile with gradient line',field:'Text on the right',size:14,html:c=>bar(DARK,INK,logoImg('tile'),right(c,DARK),{pad:16,top:`<tr><td background="{{ binge_gradient }}" bgcolor="#940789" height="8" style="height:8px;font-size:0;line-height:0;${back('binge_gradient','100% 100%','#940789')}">&nbsp;</td></tr>`})},
 {id:'10',name:'Headline with logo',field:'Headline',size:44,big:1,html:c=>bar(DARK,INK,c.on&&c.text?sized(c,c.text,c.size,{w:800,c:'#F9FAFA'}):'&nbsp;',logoImg('tile'),{pad:24})}
];

/* ---------------- heroes. c: hl, hs (headline size), ts (title size), logo, sh (what to show), css (wide-screen styles, added with wide()), fx (gradients: class, then desktop and phone values), bg (background), t (page colours)
   old: no longer offered, kept so saved designs still open. bgs: backgrounds to choose from, default first. text: starts with words, artwork optional. */
const line=(c,col,o={})=>c.sh.promo?`{% if promo != blank %}${P('{{ promo }}',17,{l:22,w:700,c:col,cls:o.cls,top:6})}{% endif %}`:'';
// col: the text sits in a column beside something else, so Outlook lets it fill the column. cp: centred on a phone only. m: title size on a phone
const desc=(c,t,o={})=>c.sh.desc?`{% if syn != blank %}${(o.col?(w,m,x)=>`<div${o.cp?' class="dl"':''} style="max-width:${w}px;${o.cp?'margin:0 auto;':''}">${x}</div>`:cap)(o.w||500,o.mid,P('{{ syn }}',16,{l:24,c:t.sub,cls:o.cls,top:8}))}{% endif %}`:'';
const about=(c,t,col,o={})=>sized(c,'{{ title }}',c.ts,{tag:'h1',w:800,c:t.ink,cls:o.cls,m:o.m})+meta(c.sh,t,'class','genre',o)+line(c,col,o)+desc(c,t,o);
const headline=(c,t,o={})=>c.hl?sized(c,c.hl,c.hs,{w:c.hs>=28?800:700,c:o.c||t.ink,cls:o.cls,bot:o.bot}):'';
const CTA='{{ cta }}', L='{{ link }}', onDark='{{ line_dark }}', onLight='{{ line_light }}';
const split=(c,t,col,o={})=>cols(c,o.k||'sp',[{html:about(c,t,col,{col:1,cp:o.cp}),va:'bottom',mal:o.cp?'center':'left'},{html:btn(L,CTA,t,{al:'right'}),va:o.va||'bottom',al:'right',mal:'left',pad:'0 0 0 28px',m:'20px 0 0',fit:1}],{auto:1});
const D=INK, PANEL='#17252D';
const card=(c,pic)=>`<tr><td class="px" style="${gut('0 32px')}">${tbl(`<tr><td style="font-size:0;line-height:0;">${pic}</td></tr><tr><td class="cardp" align="left" style="text-align:left;${pads('22px 20px','28px')}">${about(c,DARK,onDark)}${btn(L,CTA,DARK,{mt:20})}</td></tr>`,`table-layout:fixed;background-color:${PANEL};border-radius:12px;border-collapse:separate;`,`bgcolor="${PANEL}"`)}</td></tr>`;
const trio=(c,top,bgRow)=>{
  const side=(v,al,r)=>{wide(c,'.peek'+v,`height:330px;background-position:${al} center;border-radius:${r}`);const a=`href="{{ ${v}_link }}" ${APP}`;
    return mso(`<td width="182" valign="middle"><a ${a}><img src="{{ ${v}_poster }}" width="174" alt="{{ ${v}_title | escape }}"></a></td>`)+notMso(`<td class="side" width="21%" valign="middle" style="width:21%;"><a class="peek peek${v}" ${a} style="display:block;height:240px;height:62vw;max-height:330px;font-size:0;line-height:0;${back(v+'_poster','auto 100%','#26343C','center center')}">&nbsp;</a></td>`)};
  wide(c,'.trio','width:624px;margin:0 auto');wide(c,'.side','width:182px');wide(c,'.mid','width:260px');wide(c,'.t3','padding:22px 90px 40px');
  const pad=mso('<td width="38">&nbsp;</td>'),T='role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%"';
  return `<tr@@H@@>${bgRow(tbl(`${top}<tr><td>${mso(`<table ${T}>`)}${notMso(`<table ${T} class="trio" style="width:100%;table-layout:fixed;">`)}<tr>${pad}${side('b','left','12px 0 0 12px')}${mso('<td width="260" valign="middle">')}${notMso('<td class="mid" width="58%" valign="middle" style="width:58%;">')}${img('poster',260,'title',14,DARK,'link')}</td>${side('c','right','0 12px 12px 0')}${pad}</tr></table></td></tr>`))}</tr>
<tr@@H@@><td class="t3" align="center" bgcolor="${D}" style="text-align:center;background-color:${D};${pads('22px 20px 40px','22px 90px 40px')}">${about(c,DARK,onDark,{mid:1,w:460})}${btn(L,CTA,DARK,{al:'center',mt:20})}</td></tr>`};
const trioTop=(c,kind,ink,bg)=>{const r=logoRow(c,kind,22),h=headline(c,{ink},{});return {html:`<tr><td class="px" align="center"${bg?` bgcolor="${bg}"`:''} style="text-align:center;${bg?`background-color:${bg};`:''}${gut(`28px 32px ${r||h?22:0}px`)}">${r}${h}</td></tr>`,h:28+logoH(c,kind,c.hl?22:0)+(c.hl?lh(c.hs):0)+(r||h?22:0),m:28+logoH(c,kind,c.hl?22:0)+(c.hl?lh(small(c.hs)):0)+(r||h?22:0)}};
// Fades and glows are drawn by code until logos.soft_fade and logos.soft_glow have links. With links they are see-through pictures, which newer Outlooks can show and code can't do there. They are drawn 1% too big, so no line shows at the edge.
// Photo heroes: the photo and the words never overlap, so the words stay readable with no fade. The fade only softens the join.
const cover=(c,v,h,cls,inner)=>{const pic=logos.soft_fade;if(!pic)c.fx.set('.'+cls,[fade('180deg',Math.round(h*.53),h)]);
  return `<div style="${back(v,'cover',D)}"><div${pic?'':` class="${cls}"`} style="${pic?back('soft_fade','101% 101%','transparent'):''}height:${h}px;">${inner}</div></div>`};
// The cell a glow sits in. The picture is solid at the edges and clear in the middle, so the show colour behind it shows through. Classic Outlook stays plain.
const lit=(c,k,fx,at,st)=>{const cell=(bg,x)=>`<td class="glow${k}"${at} bgcolor="${bg}" style="${x}${st}">`,plain=cell(D,`background-color:${D};`);
  if(logos.soft_glow)return mso(plain)+notMso(cell('{{ soft }}',back('soft_glow','101% 101%','{{ soft }}')));
  c.fx.set('.glow'+k,fx);return plain};
const tap=(h,st='')=>`<a href="${L}" ${APP} style="display:block;height:${h}px;font-size:0;line-height:0;${st}">&nbsp;</a>`;       // makes the photo a link
const photoTop=(c,h,k)=>{const lg=c.logo==='none'?0:20+logoH(c,'tile',0);
  return cover(c,'mob',h,'fp'+k,`${lg?`<div style="padding:20px 20px 0;">${logoRow({...c,logo:'center'},'tile',0)}</div>`:''}${tap(h-lg)}`)};
const outlookPhoto=(c,kind)=>`${c.logo==='none'?'':box(logoRow(c,kind,0),'20px 32px')}<a href="${L}" ${APP}><img src="{{ desk }}" width="700" height="394" border="0" alt=""></a>`;
const heroes=[
 {id:'01',name:'Gradient feature',n:1,headline:'Your next watch',hs:22,ts:30,show:['cls','genre','promo','desc'],light:1,html(c){
   wide(c,'.h1c','text-align:left');
   return onGrad(c,`${logoRow({...c,lc:c.logo==='left'?'h1c':''},'white',20)}<div class="h1c" style="text-align:center;">${headline(c,GRAD,{bot:16})}</div>${swap(`<div style="max-width:270px;margin:0 auto;">${img('poster',270,'title',14,DARK,'link')}</div>`,img('tile',636,'title',14,DARK,'link'))}${gap(24)}${split(c,GRAD,'#FFFFFF',{cp:1})}`,'24px 20px 32px','26px 32px 36px','h1p')}},
 {id:'03',name:'Overlapping three',n:3,headline:'Top picks for {name}',hs:44,ts:30,show:['cls','genre','desc'],html(c){
   const t=trioTop(c,'white','#FFFFFF');wide(c,'.band',`background-size:100% ${t.h+186}px`);
   return trio(c,t.html,x=>`<td class="band" bgcolor="${D}" valign="top" style="${back('binge_gradient',`100% ${t.m+125}px`,D)}"><!--[if mso]><img src="{{ binge_gradient }}" width="700" height="40" alt=""><![endif]-->${x}</td>`)}},
 {id:'04',name:'White feature',n:1,headline:'Your next watch',hs:22,ts:30,show:['cls','genre','promo','desc'],light:1,white:1,html(c){
   return `<tr@@H@@><td bgcolor="#FFFFFF" style="background-color:#FFFFFF;">${c.logo==='none'?'':box(logoRow(c,'colour',0),'20px 32px','px')}${img('tile',700,'title',0,LIGHT,'link')}${box(`${headline(c,LIGHT,{c:'#940789',bot:6})}${split(c,LIGHT,onLight)}`,'28px 32px 32px','px')}</td></tr>`}},
 {id:'05',name:'Poster beside text',old:1,n:1,headline:'Your next watch',hs:22,ts:30,show:['cls','genre','promo','desc'],light:1,html(c){
   const post=(w,r)=>`<td width="${w}" valign="middle" style="width:${w}px;">${img('poster',w,'title',r,DARK,'link')}</td>`;
   return `<tr@@H@@><td bgcolor="${PANEL}" style="background-color:${PANEL};">${swap(`<div style="padding:24px 20px 28px;text-align:left;">${logoRow(c,'white',20)}${headline(c,DARK,{bot:16})}${tbl(`<tr>${post(136,10)}<td valign="middle" style="padding-left:18px;">${sized(c,'{{ title }}',c.ts,{w:800,c:'#F9FAFA'})}${meta(c.sh,DARK,'class','genre')}${line(c,onDark)}</td></tr>`)}<div style="padding-top:8px;">${desc(c,DARK)}</div>${btn(L,CTA,DARK,{mt:18})}</div>`,
     box(`${logoRow(c,'white',24)}${tbl(`<tr>${post(232,12)}<td align="left" valign="middle" style="text-align:left;padding-left:32px;">${headline(c,DARK,{bot:10})}${about(c,DARK,onDark,{col:1})}${btn(L,CTA,DARK,{mt:20})}</td></tr>`)}`,'32px'))}</td></tr>`}},
 {id:'06',name:'Full image',n:1,headline:'Your next watch',hs:22,ts:44,show:['promo','desc'],off:1,html(c){
   const H=394,lg=c.logo==='none'?0:24+logoH(c,'tile',0);wide(c,'.h6p','padding:14px 32px 36px');wide(c,'.h6c','text-align:left');
   return `<tr@@H@@><td bgcolor="${D}" style="background-color:${D};">${swap(photoTop(c,420,6),cover(c,'desk',H,'fd6',`${lg?`<div style="padding:24px 32px 0;">${logoRow(c,'tile',0)}</div>`:''}${tap(H-lg)}`),outlookPhoto(c,'tile'))}${tbl(`<tr><td class="h6p" align="left" style="${pads('12px 20px 32px','14px 32px 36px')}"><div class="h6c" style="text-align:center;">${headline(c,GRAD,{bot:4})}${about(c,GRAD,onDark,{m:small(c.ts)+2,cp:1,col:1})}</div>${btn(L,CTA,DARK,{mt:22})}</td></tr>`)}</td></tr>`}},
 {id:'08',name:'Headline then card',old:1,n:1,headline:'Your next watch',hs:44,ts:30,show:['cls','genre','promo','desc'],html(c){
   const top=c.logo!=='none'||c.hl;
   return `<tr@@H@@><td bgcolor="${D}" style="background-color:${D};padding:0 0 40px;">${tbl(`<tr><td class="px" align="left" style="text-align:left;${gut(`32px 32px ${top?20:0}px`)}">${logoRow(c,'white',c.hl?22:0)}${headline(c,DARK)}</td></tr>${card(c,swap(`<a href="${L}" ${APP} style="display:block;height:320px;${back('mob','cover','#16232B','center 25%')}border-radius:12px 12px 0 0;">&nbsp;</a>`,img('desk',636,'title','12px 12px 0 0',DARK,'link')))}`)}</td></tr>`}},
 {id:'09',name:'Headline and card',bgs:['gradient','plain'],n:1,headline:'Your next watch',hs:44,ts:30,show:['cls','genre','promo','desc'],html(c){
   const top=c.logo!=='none'||c.hl,h=32+logoH(c,'white',c.hl?22:0)+(c.hl?lh(c.hs):0)+(top?20:0),m=32+logoH(c,'white',c.hl?22:0)+(c.hl?lh(small(c.hs)):0)+(top?20:0);
   const plain=c.bg==='plain';if(!plain)wide(c,'.band9',`background-size:100% ${h+225}px`);
   return `<tr@@H@@>${plain?`<td bgcolor="${D}" style="background-color:${D};padding:0 0 40px;">`:`<td class="band9" bgcolor="${D}" style="${back('binge_gradient',`100% ${m+125}px`,D)}padding:0 0 40px;"><!--[if mso]><img src="{{ binge_gradient }}" width="700" height="40" alt=""><![endif]-->`}${tbl(`<tr><td class="px" align="left" style="text-align:left;${gut(`32px 32px ${top?20:0}px`)}">${logoRow(c,'white',c.hl?22:0)}${headline(c,GRAD)}</td></tr>${card(c,img('tile',636,'title','12px 12px 0 0',DARK,'link'))}`)}</td></tr>`}},
 {id:'10',name:'Show colour wash',n:1,headline:'Your next watch',hs:22,ts:30,show:['promo','desc'],html(c){
   wide(c,'.glow10','padding:28px 32px 32px');wide(c,'.h10i','max-width:262px');if(c.logo==='none')wide(c,'.h10r','text-align:right');
   return `<tr@@H@@>${lit(c,10,[glow('50% 50%','50% 50%'),'radial-gradient(125% 52% at 50% 34%,{{ deep }},rgba(12,22,28,0))'],'',pads('24px 20px 32px','28px 32px 32px'))}${c.hl&&c.logo==='left'?tbl(`<tr><td align="left" valign="middle" width="124" style="width:124px;padding-bottom:22px;font-size:0;line-height:0;">${logoImg(c.mark||'white')}</td><td align="right" valign="middle" style="text-align:right;padding-bottom:22px;">${headline(c,GRAD)}</td></tr>`):logoRow(c,'white',22)+(c.hl?`<div${c.logo==='none'?' class="h10r"':''} style="text-align:center;">${headline(c,GRAD,{bot:20})}</div>`:'')}${cols(c,'10',[{w:262,m:'0 0 22px',html:`<div class="h10i" style="max-width:250px;margin:0 auto;">${img('poster',262,'title',12,DARK,'link')}</div>`},{pad:'0 0 0 32px',mal:'center',html:about(c,GRAD,'#FFFFFF',{col:1,cp:1})+btn(L,CTA,DARK,{mt:20})}])}</td></tr>`}},
 {id:'11',name:'Spotlight',n:1,headline:'Your next watch',hs:22,ts:44,show:['promo','desc'],html(c){
   wide(c,'.glow11','padding:30px 32px 36px');
   return `<tr@@H@@>${lit(c,11,['radial-gradient(78% 62% at 50% 38%,{{ deep }},rgba(12,22,28,0))','radial-gradient(125% 58% at 50% 32%,{{ deep }},rgba(12,22,28,0))'],' align="center"','text-align:center;'+pads('26px 20px 32px','30px 32px 36px'))}${logoRow(c,'white',c.hl?18:24)}${headline(c,GRAD,{bot:22})}${img('tile',636,'title',14,DARK,'link')}${gap(22)}${about(c,GRAD,'#FFFFFF',{mid:1,w:460})}${btn(L,CTA,DARK,{al:'center',w:260,mt:22})}</td></tr>`}},
 {id:'12',name:'Side fade',old:1,n:1,headline:'Your next watch',hs:18,ts:42,show:['promo','desc'],off:1,html(c){
   const tz=c.ts, sm=Math.round(tz*.8), lg=c.logo==='none'?0:logoH(c,'tile',36);c.fx.set('.fd12',[fade('270deg',50,100,'%')]);c.fx.set('.fb12',[fade('180deg',64,100,'%')]);
   const photo=`<td${lg?' rowspan="2"':''} valign="top" style="width:416px;height:440px;background-color:${D};"><div style="height:100%;min-height:440px;${back('desk','cover',D,'76% top')}"><div class="fd12" style="height:100%;min-height:440px;"><div class="fb12" style="height:100%;min-height:440px;">${tap(440)}</div></div></div></td>`;
   const say=`${headline(c,GRAD,{bot:10})}{% assign tz = ${tz} %}{% if title.size > 26 %}{% assign tz = ${sm} %}{% endif %}<h1 style="margin:0;${F}font-size:{{ tz }}px;line-height:{{ tz | plus: 2 }}px;mso-line-height-rule:exactly;font-weight:800;letter-spacing:-1px;color:#FFFFFF;">{{ title }}</h1>${meta(c.sh,GRAD,'class','genre')}${line(c,onDark)}${desc(c,GRAD,{w:238,col:1})}${btn(L,CTA,DARK,{mt:24})}`;
   const phone=`${photoTop(c,440,12)}<div style="padding:12px 20px 32px;text-align:center;">${c.hl?P(c.hl,small(c.hs),{w:700,c:'#FFFFFF',bot:4}):''}${P('{{ title }}',small(tz)+2,{tag:'h1',w:800,c:'#FFFFFF'})}${meta(c.sh,GRAD,'class','genre')}${line(c,onDark)}${desc(c,GRAD,{mid:1})}${btn(L,CTA,DARK,{mt:22})}</div>`;
   const desk=tbl(`${lg?`<tr><td align="left" valign="top" style="width:284px;height:${lg}px;padding:22px 0 0 32px;box-sizing:border-box;">${logoRow({...c,logo:'left'},'tile',0)}</td>${photo}</tr>`:''}<tr><td align="left" valign="middle" style="width:284px;text-align:left;padding:${lg?0:20}px 14px 24px 32px;box-sizing:border-box;">${say}</td>${lg?'':photo}</tr>`);
   return `<tr@@H@@><td bgcolor="${D}" style="background-color:${D};">${swap(phone,desk,outlookPhoto({...c,logo:lg?'left':'none'},'tile')+box(say,'24px 32px 36px','','align="left"'))}</td></tr>`}},
 {id:'13',name:'Overlapping three, show colour',old:1,n:3,headline:'Top picks for {name}',hs:44,ts:30,show:['cls','genre','desc'],html(c){
   const t=trioTop(c,'tile','{{ band_ink }}','{{ band }}');c.fx.set('.band13',[`linear-gradient(180deg,{{ band }} ${t.h+186}px,${D} ${t.h+186}px)`,`linear-gradient(180deg,{{ band }} ${t.m+125}px,${D} ${t.m+125}px)`]);
   return trio(c,t.html,x=>`<td class="band13" bgcolor="${D}" valign="top" style="background-color:${D};">${x}</td>`)}},
 {id:'19',name:'Gradient frame',n:1,headline:'Your next watch',hs:22,ts:30,show:['promo','desc'],off:1,light:1,html(c){
   return onGrad(c,`${logoRow(c,'white',18)}${tbl(`<tr><td style="font-size:0;line-height:0;">${img('tile',644,'title','14px 14px 0 0',LIGHT,'link')}</td></tr><tr><td class="cardp" style="${pads('22px 20px','28px')}">${headline(c,LIGHT,{c:'#940789',bot:6})}${split(c,LIGHT,onLight,{va:'middle'})}</td></tr>`,'table-layout:fixed;background-color:#FFFFFF;border-radius:14px;border-collapse:separate;','bgcolor="#FFFFFF"')}`,'14px','28px','h19p')}},
 {id:'20',name:'Text first',text:1,n:0,headline:'What’s new on BINGE',hs:44,ts:30,show:[],light:1,bgs:['plain','gradient'],html(c){
   const g=c.bg==='gradient',t=g?GRAD:c.t;
   const inner=`${logoRow(c,'white',28)}${words(c,t,{title:c.hl,tag:'h1',size:c.hs,body:c.body,z:17,btn:c.btn,align:c.align})}${c.art?`${gap(32)}${img('tile',636,'title',14,t,'link')}`:''}`;
   return g?onGrad(c,`<div align="${c.align}" style="text-align:${c.align};">${inner}</div>`,'26px 20px 32px','32px 32px 40px','h20p'):`<tr@@H@@><td class="px" align="${c.align}" bgcolor="${t.bg}" style="text-align:${c.align};background-color:${t.bg};${gut('32px 32px 8px')}">${inner}</td></tr>`}}
];

/* ---------------- which logo suits which hero
   place: where the logo sits by default. marks: logo styles that stay readable, best first. pos: positions the design allows.
   bar: the best header bar if one is wanted. suits: other bars that don't clash. */
const PAIR={
 '01':{place:'left',marks:['white'],bar:'01',suits:['01','02','05']},
 '03':{place:'center',marks:['white'],bar:'01',suits:['01','02','05']},
 '04':{place:'left',marks:['colour','tile'],bar:'02',suits:['01','02','03','04','05']},
 '05':{place:'left',marks:['white','tile'],bar:'01',suits:['01','03','04','05','06']},
 '06':{place:'left',marks:['tile','white'],bar:'01',suits:['01','03','04','05','06','10']},
 '08':{place:'left',marks:['white','tile'],bar:'01',suits:['01','03','04','05','06']},
 '09':{place:'left',marks:['white'],bar:'01',suits:['01','02','05']},
 '10':{place:'left',marks:['white','tile'],bar:'01',suits:['01','03','05','06']},
 '11':{place:'center',marks:['white','tile'],bar:'01',suits:['01','03','04','05','06']},
 '12':{place:'left',marks:['tile','white'],pos:['left'],bar:'01',suits:['01','03','04','05','06','10']},
 '13':{place:'center',marks:['tile'],bar:'01',suits:['01','02','05']},
 '19':{place:'left',marks:['white'],bar:'01',suits:['01','02','05']},
 '20':{place:'left',marks:['white','tile'],bar:'01',suits:['01','03','04','05','06']}};   // changes with its background: see pairOf() in email.js
heroes.forEach(h=>h.pair=PAIR[h.id]);

/* ---------------- rows. v: the list, sh: what to show, t: colours */
const each=(v,x,o='')=>`{% for r in ${v}${o} %}{%- assign f = r | split: '~~' -%}${x}{% endfor %}`;
const T0='f[0]',LK='f[1]',PO='f[2]',TI='f[3]';
const name=(t,z=17,top)=>P(`<a href="{{ f[1] }}" ${APP} style="color:${t.ink};text-decoration:none;">{{ f[0] }}</a>`,z,{l:z+5,w:700,c:t.ink,top});
const say=(sh,t,big,top=6)=>{const x=P('{{ f[4] | truncatewords: 26 }}',14,{l:20,c:t.sub,top});return sh.desc?`{% if f[4] != blank %}${big?deskOnly(x):x}{% endif %}`:''};   // big: left out on phones, where the row is narrow
const tag=(sh,t)=>sh.promo?`{% if f[7] != blank %}{% assign e0 = f[7] | slice: 0, 1 | upcase %}${P('{{ e0 }}{{ f[7] | slice: 1, 200 }}',14,{l:20,w:700,c:t===LIGHT?'#940789':'#FF9A70',top:4})}{% endif %}`:'';
const mt=(sh,t,o)=>meta(sh,t,'f[5]','f[6]',o);
const cells=(v,k,w,gap,pic,sh,t,big)=>{const pct=k===3?'33.33':'50';        // k across, wrapping
  const pads=k===3?`{% if m == 0 %}0 ${gap*2/3|0}px 0 0{% elsif m == 1 %}0 ${gap/3|0}px{% else %}0 0 0 ${gap*2/3|0}px{% endif %}`:`{% if m == 0 %}0 ${gap/2}px 0 0{% else %}0 0 0 ${gap/2}px{% endif %}`;
  return tbl(`<tr>${each(v,`{% assign m = forloop.index0 | modulo: ${k} %}{% if m == 0 and forloop.first == false %}</tr><tr><td colspan="${k}" height="18" style="height:18px;font-size:0;line-height:0;">&nbsp;</td></tr><tr>{% endif %}<td width="${pct}%" valign="top" style="width:${pct}%;padding:${pads};">${img(pic,w,T0,8,t,LK)}${big?big():mt(sh,t,{stack:1})}</td>`)}{% assign m = ${v}.size | modulo: ${k} %}{% if m > 0 %}<td colspan="{{ ${k} | minus: m }}">&nbsp;</td>{% endif %}</tr>`,'table-layout:fixed;')};
const between=(t,p)=>`{% unless forloop.first %}${tbl(`<tr><td height="${p}" style="height:${p}px;font-size:0;line-height:0;border-bottom:1px solid ${t.line};">&nbsp;</td></tr><tr><td height="${p}" style="height:${p}px;font-size:0;line-height:0;">&nbsp;</td></tr>`)}{% endunless %}`;
const rows=[
 {id:'01',name:'Three posters',n:3,can:['cls','genre'],html:(v,sh,t)=>cells(v,3,200,18,PO,sh,t)},
 {id:'02',name:'Four wide',n:4,can:['cls','genre'],html:(v,sh,t)=>cells(v,2,312,12,TI,sh,t)},
 {id:'03',name:'One wide, two tall',n:3,can:['cls','genre'],html:(v,sh,t,c)=>{wide(c,'.r3w','max-width:350px');return cols(c,'r3',[{w:350,va:'top',html:each(v,`<div class="r3w">${img(TI,350,T0,8,t,LK)}</div>`+mt(sh,t),' limit: 1')},{va:'top',pad:'0 0 0 12px',m:'14px 0 0',when:`${v}.size > 1`,html:tbl(`<tr>${each(v,`<td width="50%" valign="top" style="width:50%;padding:{% if forloop.first %}0 6px 0 0{% else %}0 0 0 6px{% endif %};">${img(PO,131,T0,8,t,LK)}${mt(sh,t,{stack:'all'})}</td>`,' offset: 1')}{% if ${v}.size == 2 %}<td width="50%">&nbsp;</td>{% endif %}</tr>`,'table-layout:fixed;')}])}},
 {id:'04',name:'Poster list',n:3,can:['cls','genre','desc'],html:(v,sh,t,c)=>each(v,`${between(t,16)}${tbl(`<tr>${tdw(c,'p4',104,92,'valign="middle"')}${img(PO,104,T0,8,t,LK)}</td><td align="left" valign="middle" style="text-align:left;padding-left:18px;">${name(t)}${mt(sh,t,{pt:6})}${say(sh,t,1)}${textLink('{{ f[1] }}',t,10)}</td></tr>`,'table-layout:fixed;')}`)},
 {id:'05',name:'Two with details',n:2,can:['cls','genre','desc'],html:(v,sh,t)=>cells(v,2,310,16,TI,sh,t,()=>name(t,17,12)+mt(sh,t,{stack:1,pt:6})+say(sh,t,1))},
 {id:'06',name:'Second feature',n:1,can:['cls','genre','promo','desc'],html:(v,sh,t,c)=>each(v,cols(c,'r6',[{w:372,html:img(TI,372,T0,10,t,LK)},{pad:'0 0 0 24px',m:'14px 0 0',html:`${name(t)}${mt(sh,t,{pt:6})}${tag(sh,t)}${say(sh,t)}${btn('{{ f[1] }}','Watch now',t,{line:1,mt:16})}`}]))},
 {id:'07',name:'Ranked list',n:5,can:['cls','genre'],title:'Most watched this week',html:(v,sh,t,c)=>each(v,`${between(t,14)}${tbl(`<tr>${tdw(c,'n7',58,34,'valign="middle"')}${sized(c,'{{ forloop.index }}',44,{m:32,w:800,c:t.ink})}</td>${tdw(c,'p7',176,128,'valign="middle"')}${img(TI,176,T0,8,t,LK)}</td><td align="left" valign="middle" style="text-align:left;padding-left:16px;">${name(t)}${mt(sh,t,{pt:6})}</td></tr>`,'table-layout:fixed;')}`)},
 {id:'08',name:'Six posters',n:6,can:['cls','genre'],html:(v,sh,t)=>cells(v,3,200,18,PO,sh,t)},
 {id:'09',name:'Two posters',old:1,n:2,can:['cls','genre'],html:(v,sh,t,c)=>tbl(`<tr>${each(v,`<td width="50%" valign="top" style="width:50%;padding:{% if forloop.first %}0 6px 0 0{% else %}0 0 0 6px{% endif %};">${cols(c,'r9',[{w:146,html:img(PO,146,T0,8,t,LK)},{pad:'0 0 0 16px',m:'14px 0 0',html:`${name(t)}${mt(sh,t,{pt:6,stack:'all'})}${deskOnly(textLink('{{ f[1] }}',t,12))}`}])}</td>`)}{% if ${v}.size < 2 %}<td width="50%">&nbsp;</td>{% endif %}</tr>`,'table-layout:fixed;')},
 {id:'11',name:'One wide with details',n:1,can:['cls','genre','desc'],html:(v,sh,t)=>each(v,`${img(TI,636,T0,10,t,LK)}${name(t,17,14)}${mt(sh,t,{pt:6})}${say(sh,t)}${textLink('{{ f[1] }}',t,12)}`)}
];
const section=(v,head,inner,c)=>`{% if ${v}.size > 0 %}<tr><td class="px" align="left" bgcolor="${c.t.bg}" style="text-align:left;background-color:${c.t.bg};${gut('40px 32px 0')}">${head}${inner}</td></tr>{% endif %}`;
const LOOKS={outline:'Outlined',solid:'Solid',grey:'Grey',gradient:'Gradient'};
const longBtn=(r,t)=>{                                              // full-width button on its own row
  const g=r.look==='gradient',bg=g?'#6A1199':r.look==='solid'?t.btn:r.look==='grey'?t.soft:'',col=g?'#FFFFFF':r.look==='solid'?t.bink:t.ink;
  return `<tr><td class="px" bgcolor="${t.bg}" style="background-color:${t.bg};${gut(`${r.tight?12:40}px 32px 0`)}">${tbl(`<tr><td align="center" ${g?'background="{{ binge_gradient }}" ':''}${bg?`bgcolor="${bg}" `:''}style="border-radius:6px;mso-padding-alt:${bg?16:15}px 20px;${g?GP:bg?`background-color:${bg};`:`border:1px solid ${t.edge};`}"><a href="${r.href}"${r.app?' '+APP:''} style="display:block;padding:${bg?16:15}px 20px;${F}font-size:16px;line-height:22px;font-weight:700;color:${col};text-decoration:none;text-align:center;">${r.label}</a></td></tr>`,'border-collapse:separate;')}</td></tr>`};
const textRow=(r,t,c)=>{                                             // a heading, a message and a button, anywhere in the email
  const g=r.look==='gradient',p=r.look==='panel',T=g?GRAD:t,x=words(c,T,{...r,tag:'h2',z:16}),a=`align="${r.align}"`;
  const box=g?`<td class="tp" ${a} background="{{ binge_gradient }}" bgcolor="#6A1199" style="text-align:${r.align};${pads('22px 20px','32px')}border-radius:12px;${GP}">`:`<td class="tp" ${a} bgcolor="${t.soft}" style="text-align:${r.align};${pads('22px 20px','32px')}border-radius:12px;background-color:${t.soft};">`;
  return `<tr><td class="px" ${a} bgcolor="${t.bg}" style="text-align:${r.align};background-color:${t.bg};${gut('40px 32px 0')}">${g||p?tbl(`<tr>${box}${x}</td></tr>`,'border-collapse:separate;'):x}</td></tr>`};
const TEXTLOOKS={plain:'Plain',panel:'Panel',gradient:'Gradient'};
const footer=t=>`<tr><td class="px" align="left" bgcolor="${t.bg}" style="text-align:left;background-color:${t.bg};${gut('40px 32px 34px')}">${tbl(`<tr><td style="border-top:1px solid ${t.line};padding-top:28px;"><a href="${HOME}" ${APP}><img src="{{ ${t.logo} }}" width="92" border="0" alt="BINGE" style="display:block;width:92px;height:auto;"></a>${P(`<a href="{{ help_url }}" style="color:${t.sub};text-decoration:underline;">Help</a>&nbsp;&nbsp;&middot;&nbsp;&nbsp;<a href="{{\${preference_center_url}}}" style="color:${t.sub};text-decoration:underline;">Notification preferences</a>&nbsp;&nbsp;&middot;&nbsp;&nbsp;<a href="{{\${unsubscribe_url}}}" style="color:${t.sub};text-decoration:underline;">Unsubscribe</a>`,14,{l:22,c:t.sub,top:16})}${P('Line-up subject to change.@@CLASS@@',12,{l:18,c:t.sub,top:10})}${P('[Legal footer and address]',12,{l:18,c:t.sub,top:4})}</td></tr>`)}</td></tr>`;
const WIDE='@media only screen and (min-width:721px)', WORDOK=/^[^{]+\{(?:(?:font-size|line-height|text-align):[^;]+;)+\}$/;   // the wide-screen rules classic Outlook also needs. It reads them from its own <style>
const page=(css,fx,body,pre,bg)=>`<!doctype html>
<html lang="en" xmlns="http://www.w3.org/1999/xhtml" xmlns:o="urn:schemas-microsoft-com:office:office">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="x-apple-disable-message-reformatting">
<meta name="format-detection" content="telephone=no,date=no,address=no">
<meta name="color-scheme" content="${bg===INK?'dark':'light'}">
<meta name="supported-color-schemes" content="${bg===INK?'dark':'light'}">
<title>BINGE</title>
<!--[if mso]><xml><o:OfficeDocumentSettings><o:AllowPNG/><o:PixelsPerInch>96</o:PixelsPerInch></o:OfficeDocumentSettings></xml><style>table{mso-table-lspace:0pt;mso-table-rspace:0pt;} table,td,div,p,a,span,h1,h2{font-family:Arial,sans-serif !important;} ${[...css].filter(x=>WORDOK.test(x)).join(' ')}</style><![endif]-->
<style>
body{margin:0;padding:0;background:${bg};-webkit-text-size-adjust:100%;-ms-text-size-adjust:100%;}
img{border:0;outline:none;display:block;-ms-interpolation-mode:bicubic;}
a{text-decoration:none;}
${WIDE} {
.px{padding-left:32px !important;padding-right:32px !important;}
.cardp{padding:28px !important;}
.tp{padding:32px !important;}
.cols{display:table !important;width:100% !important;table-layout:fixed !important;}
.cauto{table-layout:auto !important;}
.mob{display:none !important;}
.desk{display:block !important;max-height:none !important;overflow:visible !important;}
.mb{display:inline !important;padding:0 0 0 8px !important;}
.dl{margin:0 !important;}
.btn{width:auto !important;}
.bw{width:260px !important;}
.ba{padding-left:36px !important;padding-right:36px !important;}
.bl{padding-left:24px !important;padding-right:24px !important;}
${[...css].join('\n')}
}
</style>
${fx.size?`<style>
@media screen {
${[...fx].map(([k,[d,m]])=>`${k}{background-image:${m||d};}`).join('\n')}
}
${[...fx].some(([,x])=>x[1])?`${WIDE} {
${[...fx].filter(([,x])=>x[1]).map(([k,[d]])=>`${k}{background-image:${d} !important;}`).join('\n')}
}
`:''}</style>
`:''}</head>
<body style="margin:0;padding:0;background:${bg};">
<div style="display:none;max-height:0;overflow:hidden;mso-hide:all;">${pre}&#847;&zwnj;&nbsp;&#847;&zwnj;&nbsp;&#847;&zwnj;&nbsp;&#847;&zwnj;&nbsp;&#847;&zwnj;&nbsp;</div>
${tbl(`<tr><td align="center" bgcolor="${bg}" style="padding:0;background-color:${bg};">
<!--[if mso]><table role="presentation" width="700" cellpadding="0" cellspacing="0" border="0"><tr><td><![endif]-->
<table role="presentation" class="container" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="${bg}" style="width:100%;max-width:700px;margin:0 auto;table-layout:fixed;background:${bg};word-wrap:break-word;overflow-wrap:break-word;">
${body}
</table>
<!--[if mso]></td></tr></table><![endif]-->
</td></tr>`,`background:${bg};`,`bgcolor="${bg}"`)}
</body>
</html>`;

/* ---------------- Liquid: pick titles, unpack them, work out readable colours */
const loop=`{%- for item in LIST -%}
{%- assign leaves_at = item.title_leaves | date: '%s' | plus: 0 -%}
{%- assign is_kids = item.kids | append: '' | downcase -%}
{%- assign idkey = '|' | append: item.deep_link | append: '|' -%}
{%- if COND item.deep_link != blank and item.poster_url != blank and item.tile_url != blank and is_kids != 'true' and item.classification != 'R18+' -%}{%- if leaves_at == 0 or leaves_at > cutoff -%}{%- unless used contains idkey -%}
BODY
{%- endunless -%}{%- endif -%}{%- endif -%}
{%- endfor -%}`;
const heroRecord=`{%- assign used = used | append: item.deep_link | append: '|' -%}{%- assign n = n | plus: 1 -%}
{%- assign c1 = item.colour_main | append: '' | replace: '##', '#' | strip -%}{%- if c1.size != 7 -%}{%- assign c1 = '' -%}{%- endif -%}
{%- capture row -%}{{ item.title | strip }}~~{{ item.deep_link }}{{ utm }}~~{{ item.poster_url }}~~{{ item.tile_url }}~~{{ item.hero_landscape_url | default: item.tile_url }}~~{{ item.hero_mobile_url | default: item.poster_url }}~~{{ item.synopsis_short | default: item.synopsis_long | strip_html | strip | truncatewords: 36 }}~~{{ item.classification }}~~{{ item.primary_genre }}~~{{ item.promo_line | strip }}~~{{ item.watch_season | default: 0 | round }}~~{{ c1 }}~~end^^{%- endcapture -%}
{%- assign pool_str = pool_str | append: row -%}`;
const rowRecord=`{%- assign used = used | append: item.deep_link | append: '|' -%}{%- assign n = n | plus: 1 -%}
{%- capture row -%}{{ item.title | strip }}~~{{ item.deep_link }}{{ utm }}~~{{ item.poster_url }}~~{{ item.tile_url }}~~{{ item.synopsis_short | default: item.synopsis_long | strip_html | strip }}~~{{ item.classification }}~~{{ item.primary_genre }}~~{{ item.promo_line | strip }}~~end^^{%- endcapture -%}
{%- assign LISTNAME = LISTNAME | append: row -%}`;
const unpack=n=>`{%- assign f = pool[0] | split: '~~' -%}{%- assign title = f[0] -%}{%- assign link = f[1] -%}{%- assign poster = f[2] -%}{%- assign tile = f[3] -%}{%- assign desk = f[4] -%}{%- assign mob = f[5] -%}{%- assign syn = f[6] -%}{%- assign class = f[7] -%}{%- assign genre = f[8] -%}{%- assign promo = f[9] -%}{%- assign season = f[10] -%}{%- assign c1 = f[11] | downcase -%}
{%- assign p0 = promo | slice: 0, 1 | upcase -%}{%- assign p1 = promo | slice: 1, 200 -%}{%- assign promo = p0 | append: p1 -%}
{%- if season != '0' and season != '' -%}{%- assign cta = 'Watch season ' | append: season -%}{%- else -%}{%- assign cta = 'Watch now' -%}{%- endif -%}
${n>1?['b','c'].map((v,i)=>`{%- assign f = pool[${i+1}] | split: '~~' -%}{%- assign ${v}_title = f[0] -%}{%- assign ${v}_link = f[1] -%}{%- assign ${v}_poster = f[2] -%}`).join('\n')+'\n':''}`;
// the show colour as numbers, then: a readable version on dark, one on white, a deep one for glows, the text colour on top of it, and the deep one softened for behind a glow picture
const colours=`{%- assign has_colour = true -%}{%- if c1 == '' or c1 == blank -%}{%- assign has_colour = false -%}{%- assign c1 = '#5d15a6' -%}{%- endif -%}{%- assign hx = '0123456789abcdef' -%}
${[['cr',1],['cg',3],['cb',5]].map(([v,i])=>`{%- assign d = c1 | slice: ${i}, 1 -%}{%- assign hi = hx | split: d | first | size | times: 16 -%}{%- assign d = c1 | slice: ${i+1}, 1 -%}{%- assign lo = hx | split: d | first | size -%}{%- assign ${v} = hi | plus: lo -%}`).join('\n')}
{%- assign gx = cg | times: 587 -%}{%- assign bx = cb | times: 114 -%}{%- assign lum = cr | times: 299 | plus: gx | plus: bx | divided_by: 1000 | floor -%}
{%- assign line_dark = c1 -%}{%- if lum < 95 or has_colour == false -%}{%- assign line_dark = '#FFFFFF' -%}{%- else -%}{%- assign lr = cr -%}{%- assign lg = cg -%}{%- assign lb = cb -%}
{%- for i in (1..8) -%}{%- assign yg = lg | times: lg | times: 715 -%}{%- assign yb = lb | times: lb | times: 72 -%}{%- assign y = lr | times: lr | times: 213 | plus: yg | plus: yb | divided_by: 1000 | floor -%}{%- if y < 19000 -%}{%- assign d = 255 | minus: lr | divided_by: 10 | floor -%}{%- assign lr = lr | plus: d -%}{%- assign d = 255 | minus: lg | divided_by: 10 | floor -%}{%- assign lg = lg | plus: d -%}{%- assign d = 255 | minus: lb | divided_by: 10 | floor -%}{%- assign lb = lb | plus: d -%}{%- capture line_dark -%}rgb({{ lr }},{{ lg }},{{ lb }}){%- endcapture -%}{%- endif -%}{%- endfor -%}{%- endif -%}
{%- assign line_light = c1 -%}{%- if has_colour == false -%}{%- assign line_light = '#940789' -%}{%- elsif lum > 98 -%}{%- assign r9 = cr | times: 96 | divided_by: lum | floor -%}{%- assign g9 = cg | times: 96 | divided_by: lum | floor -%}{%- assign b9 = cb | times: 96 | divided_by: lum | floor -%}{%- capture line_light -%}rgb({{ r9 }},{{ g9 }},{{ b9 }}){%- endcapture -%}{%- endif -%}
{%- assign band = c1 -%}{%- assign band_ink = '#FFFFFF' -%}{%- if lum > 120 -%}{%- assign band_ink = '#0C161C' -%}{%- endif -%}
{%- assign top = cr -%}{%- if cg > top -%}{%- assign top = cg -%}{%- endif -%}{%- if cb > top -%}{%- assign top = cb -%}{%- endif -%}{%- assign top = top | times: 35 -%}
${['r','g','b'].map(k=>`{%- assign ${k}2 = c${k} | times: 135 | minus: top | divided_by: 100 | floor -%}{%- if ${k}2 < 0 -%}{%- assign ${k}2 = 0 -%}{%- endif -%}`).join('')}
{%- assign gx = g2 | times: 587 -%}{%- assign bx = b2 | times: 114 -%}{%- assign l2 = r2 | times: 299 | plus: gx | plus: bx | divided_by: 1000 | floor | plus: 1 -%}{%- assign k2 = 9500 | divided_by: l2 | floor -%}{%- if k2 > 70 -%}{%- assign k2 = 70 -%}{%- endif -%}
{%- assign r2 = r2 | times: k2 | divided_by: 100 | floor -%}{%- assign g2 = g2 | times: k2 | divided_by: 100 | floor -%}{%- assign b2 = b2 | times: k2 | divided_by: 100 | floor -%}{%- capture deep -%}rgb({{ r2 }},{{ g2 }},{{ b2 }}){%- endcapture -%}
${[['r',12],['g',22],['b',28]].map(([k,v])=>`{%- assign ${k}3 = ${k}2 | times: 4 | plus: ${v} | divided_by: 5 | floor -%}`).join('')}{%- capture soft -%}rgb({{ r3 }},{{ g3 }},{{ b3 }}){%- endcapture -%}
`;
const A='https://braze-images.com/appboy/communication/assets/image_assets/images/';
const logos={logo:A+'6ae954a3281f1000858ed725/original.png?1793676450',logo_white:A+'6b2c787826f353008cde39e0/original.png?1798076536',logo_gradient:A+'6b2c7877d10105008abbb855/original.png?1798076535',binge_gradient:A+'6b2bd34ffdd9b6008a7de7bb/original.png?1798034255',
  soft_fade:A+'6b2fd7e9f06d2f0088276b84/original.png?1798297576',soft_glow:A+'6b2fd7e888259f008805bef5/original.png?1798297576'};
return {headers,heroes,rows,DARK,LIGHT,INK,LOOKS,TEXTLOOKS,textRow,HOME,sized,lh,small,P,section,longBtn,footer,page,loop,heroRecord,rowRecord,unpack,colours,logos};
})();
