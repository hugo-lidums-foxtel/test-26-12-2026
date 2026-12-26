// Email blocks: headers, heroes, rows. Each one returns email-safe HTML with Liquid in it.
window.BLOCKS=(()=>{
const F="font-family:'Helvetica Neue',Helvetica,Arial,sans-serif;", INK='#0C161C', HOME='https://binge.com.au/en-AU/home{{ utm }}';
const APP='universal="true"';                                      // on every BINGE link: opens the app on phones when Braze sends through SendGrid
const DARK={bg:INK,ink:'#F9FAFA',sub:'#C9D3D8',line:'#2B3A43',edge:'#6E808B',ph:'#16232B',btn:'#F9FAFA',bink:INK,soft:'#26343C',logo:'logo_white'};
const LIGHT={bg:'#FFFFFF',ink:INK,sub:'#46545D',line:'#DCE2E5',edge:'#6E808B',ph:'#E2E7EA',btn:INK,bink:'#FFFFFF',soft:'#E9EDEF',logo:'logo_gradient'};
const GRAD={...DARK,ink:'#FFFFFF',sub:'#FFFFFF',edge:'#FFFFFF',btn:'#FFFFFF'};
const lh=z=>z<28?z+6:Math.round(z*1.08)+1, small=z=>z<=18?z:z<=24?z-2:Math.round(22+(z-24)*.62);   // line height, and the size on a phone
const tbl=(rows,st='',at='')=>`<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"${at?' '+at:''}${st?` style="${st}"`:''}>${rows}</table>`;
const P=(x,z,o={})=>`<${o.tag||'p'}${o.cls?` class="${o.cls}"`:''} style="margin:0;${F}font-size:${z}px;line-height:${o.l||lh(z)}px;font-weight:${o.w||400};${z>=28?'letter-spacing:-0.6px;text-wrap:balance;':''}color:${o.c};${o.st||''}">${x}</${o.tag||'p'}>`;
const sized=(c,x,z,o={})=>{const m=o.m||small(z);if(m!==z)c.css.add(`.z${z}{font-size:${m}px !important;line-height:${lh(m)}px !important;}`);return P(x,z,{...o,cls:[o.cls,m!==z?'z'+z:''].filter(Boolean).join(' ')})};
const badge=(v,t)=>`<span style="display:inline-block;padding:0 6px;border:1px solid ${t.edge};border-radius:3px;font-size:12px;line-height:18px;font-weight:700;color:${t.ink};white-space:nowrap;">{{ ${v} }}</span>`;
function meta(sh,t,cls,gen,o={}){                                   // classification and genre, either or both
  if(!sh.cls&&!sh.genre)return '';
  const a=sh.cls?`{% if ${cls} != blank %}${badge(cls,t)}{% endif %}`:'', g=sh.genre?`{{ ${gen} }}`:'';
  const j=a&&g?(o.stack==='all'?`<span style="display:block;padding-top:4px;">${g}</span>`:o.stack?`<span class="hide">&nbsp;&nbsp;</span><span class="mb">${g}</span>`:`&nbsp; ${g}`):a||g;
  return P(a&&g?a+j:j,14,{l:20,c:t.sub,cls:o.cls,st:`padding-top:${o.pt??8}px;`});
}
const btn=(link,label,t,o={})=>`<table role="presentation" class="btn" cellpadding="0" cellspacing="0" border="0"${o.al?` align="${o.al}"`:''}${o.w?` width="${o.w}"`:''} style="margin-top:${o.mt??0}px;${o.w?`width:${o.w}px;`:''}"><tr><td align="center"${o.line?'':` bgcolor="${t.btn}"`} style="${o.line?`border:1px solid ${t.edge};`:`background-color:${t.btn};`}border-radius:6px;"><a href="${link}"${o.app===false?'':' '+APP} style="display:block;padding:14px ${o.line?24:o.w?12:36}px;${F}font-size:16px;line-height:22px;font-weight:700;color:${o.line?t.ink:t.bink};text-decoration:none;white-space:nowrap;">${label}</a></td></tr></table>`;
const textLink=(link,t)=>`<a href="${link}" ${APP} style="${F}font-size:16px;line-height:22px;font-weight:700;color:${t.ink};text-decoration:underline;">Watch now</a>`;
const img=(v,w,alt,r,t,link,cls='full')=>`<a href="{{ ${link} }}" ${APP} style="display:block;"><img class="${cls}" src="{{ ${v} }}" width="${w}" alt="{{ ${alt} | escape }}" style="width:100%;max-width:${w}px;height:auto;border-radius:${r}px;background:${t.ph};color:${t.ink};${F}font-size:16px;"></a>`;
const phone=x=>`<!--[if !mso]><!--><div class="mob" style="display:none;max-height:0;overflow:hidden;mso-hide:all;">${x}</div><!--<![endif]-->`;
const LOGO={tile:['logo',76],white:['logo_white',112],colour:['logo_gradient',112]};
const logoImg=(kind,w)=>{const [v,d]=LOGO[kind];return `<a href="${HOME}" ${APP}><img src="{{ ${v} }}" width="${w||d}" alt="BINGE" style="display:inline-block;width:${w||d}px;height:auto;vertical-align:top;"></a>`};
const logoRow=(c,kind,pb,st='')=>c.logo==='none'?'':tbl(`<tr><td${c.lc?` class="${c.lc}"`:''} align="${c.logo}" style="text-align:${c.logo};font-size:0;line-height:0;padding:0 0 ${pb}px;">${logoImg(c.mark||kind)}</td></tr>`,st);   // c.mark: the logo style chosen in the builder
const logoH=(c,kind,pb)=>c.logo==='none'?0:((c.mark||kind)==='tile'?53:25)+pb;
const vmlOpen=w=>`<!--[if gte mso 9]><v:rect xmlns:v="urn:schemas-microsoft-com:vml" fill="true" stroke="false" style="width:700px;"><v:fill type="frame" src="{{ binge_gradient }}" color="#6A1199" /><v:textbox style="mso-fit-shape-to-text:true" inset="0,0,0,0"><![endif]-->`, vmlClose='<!--[if gte mso 9]></v:textbox></v:rect><![endif]-->';
const onGrad=(inner,pad,cls)=>`<tr@@H@@><td background="{{ binge_gradient }}" bgcolor="#6A1199" valign="top" style="background-color:#6A1199;background-image:url('{{ binge_gradient }}');background-size:100% 100%;background-position:center top;background-repeat:no-repeat;">${vmlOpen()}${tbl(`<tr><td class="${cls}" valign="top" style="padding:${pad};">${inner}</td></tr>`,'table-layout:fixed;')}${vmlClose}</td></tr>`;
const fade=(dir,a,b,u='px',n=9)=>`linear-gradient(${dir},${Array.from({length:n+1},(_,j)=>{const t=j/n,s=t*t*t*(t*(t*6-15)+10);return `rgba(12,22,28,${+s.toFixed(3)}) ${Math.round(a+(b-a)*t)}${u}`}).join(',')})`;

const glow=(size,at,n=8)=>`radial-gradient(${size} at ${at},${Array.from({length:n+1},(_,j)=>{const t=j/n,a=.8*(1-t*t*(3-2*t));return `rgba({{ r2 }},{{ g2 }},{{ b2 }},${+a.toFixed(3)}) ${Math.round(t*100)}%`}).join(',')})`;   // the show colour, gone before it meets the edge. 80% at most, so white text on it stays readable whatever the colour
// heading, short message and button: the text-first hero and the text section
const words=(c,t,x)=>{const mid=x.align==='center';
  return `${x.title?sized(c,x.title,x.size,{tag:x.tag,w:x.size>=28?800:700,c:t.ink}):''}${x.body?`<div style="max-width:560px;${mid?'margin:0 auto;':''}">${P(x.body,x.z,{l:x.z+9,c:t.sub,st:x.title?'padding-top:10px;':''})}</div>`:''}${x.btn?btn(x.btn.href,x.btn.label,t,{app:x.btn.app,mt:x.title||x.body?22:0,...(mid?{al:'center'}:{})}):''}`};

/* ---------------- headers */
const bar=(t,bg,l,r,o={})=>`${o.top||''}<tr><td class="px" ${o.grad?'background="{{ binge_gradient }}" ':''}bgcolor="${o.grad?'#6A1199':bg}" style="background-color:${o.grad?'#6A1199':bg};${o.grad?"background-image:url('{{ binge_gradient }}');background-size:100% 100%;background-repeat:no-repeat;":''}padding:${o.pad||18}px 32px;">${tbl(`<tr><td align="left" valign="middle" style="text-align:left;">${l}</td>${r?`<td align="right" valign="middle" style="text-align:right;padding-left:16px;">${r}</td>`:''}</tr>`)}</td></tr>`;
const right=(c,t)=>c.on&&c.text?sized(c,c.text,c.size,{w:700,c:t.ink,l:lh(c.size)}):'';
const headers=[
 {id:'none',name:'No header'},
 {id:'01',name:'Logo bar, dark',field:'Text on the right',size:14,html:c=>bar(DARK,INK,logoImg('white'),right(c,DARK))},
 {id:'02',name:'Logo bar, white',field:'Text on the right',size:14,html:c=>bar(LIGHT,'#FFFFFF',logoImg('colour'),right(c,LIGHT))},
 {id:'03',name:'Logo bar, gradient',field:'Text on the right',size:14,html:c=>bar(GRAD,'',logoImg('white'),right(c,GRAD),{grad:1})},
 {id:'04',name:'Centred logo',html:()=>`<tr><td align="center" background="{{ binge_gradient }}" bgcolor="#6A1199" style="text-align:center;font-size:0;line-height:0;background-color:#6A1199;background-image:url('{{ binge_gradient }}');background-size:100% 100%;background-repeat:no-repeat;padding:23px 32px;">${logoImg('white',128)}</td></tr>`},
 {id:'05',name:'Logo tile bar',field:'Text on the right',size:14,html:c=>bar(DARK,INK,logoImg('tile'),right(c,DARK),{pad:16})},
 {id:'06',name:'Tile with gradient line',field:'Text on the right',size:14,html:c=>bar(DARK,INK,logoImg('tile'),right(c,DARK),{pad:16,top:`<tr><td background="{{ binge_gradient }}" bgcolor="#940789" height="8" style="height:8px;font-size:0;line-height:0;background-color:#940789;background-image:url('{{ binge_gradient }}');background-size:100% 100%;background-repeat:no-repeat;">&nbsp;</td></tr>`})},
 {id:'10',name:'Headline with logo',field:'Headline',size:44,big:1,html:c=>bar(DARK,INK,c.on&&c.text?sized(c,c.text,c.size,{w:800,c:'#F9FAFA'}):'&nbsp;',logoImg('tile'),{pad:24})}
];

/* ---------------- heroes. c: hl, hs (headline size), ts (title size), logo, sh (what to show), css, bg (background), t (page colours)
   old: no longer offered, kept so saved designs still open. bgs: backgrounds to choose from, default first. text: starts with words, artwork optional. */
const line=(c,col,o={})=>c.sh.promo?`{% if promo != blank %}${P('{{ promo }}',17,{l:22,w:700,c:col,cls:o.cls,st:'padding-top:6px;'})}{% endif %}`:'';
const desc=(c,t,o={})=>c.sh.desc?`{% if syn != blank %}<div style="max-width:${o.w||500}px;${o.mid?'margin:0 auto;':''}">${P('{{ syn }}',16,{l:24,c:t.sub,cls:o.cls,st:'padding-top:8px;'})}</div>{% endif %}`:'';
const about=(c,t,col,o={})=>sized(c,'{{ title }}',c.ts,{tag:'h1',w:800,c:t.ink,cls:o.cls})+meta(c.sh,t,'class','genre',o)+line(c,col,o)+desc(c,t,o);
const headline=(c,t,o={})=>c.hl?sized(c,c.hl,c.hs,{w:c.hs>=28?800:700,c:o.c||t.ink,cls:o.cls,st:o.st}):'';
const CTA='{{ cta }}', L='{{ link }}', onDark='{{ line_dark }}', onLight='{{ line_light }}';
const split=(c,t,col,pad)=>tbl(`<tr><td class="stk" align="left" valign="bottom" style="text-align:left;">${about(c,t,col)}</td><td class="stk ctap" align="right" valign="${pad||'bottom'}" style="padding-left:28px;">${btn(L,CTA,t,{al:'right'})}</td></tr>`);
const D=INK, PANEL='#17252D';
const card=(c,pic)=>`<tr><td class="px" style="padding:0 32px;">${tbl(`<tr><td style="font-size:0;line-height:0;">${pic}</td></tr><tr><td class="cardp" align="left" style="text-align:left;padding:28px;">${about(c,DARK,onDark)}${btn(L,CTA,DARK,{mt:20})}</td></tr>`,`table-layout:fixed;background-color:${PANEL};border-radius:12px;border-collapse:separate;`,`bgcolor="${PANEL}"`)}</td></tr>`;
const trio=(c,top,bgRow)=>{
  const side=(v,al,r)=>`<td class="side" width="182" valign="middle" style="width:182px;"><!--[if mso]><a href="{{ ${v}_link }}" ${APP}><img src="{{ ${v}_poster }}" width="174" alt="{{ ${v}_title | escape }}"></a><![endif]--><!--[if !mso]><!--><a class="peek" href="{{ ${v}_link }}" ${APP} style="display:block;height:330px;font-size:0;line-height:0;background-color:#26343C;background-image:url('{{ ${v}_poster }}');background-size:auto 100%;background-position:${al} center;background-repeat:no-repeat;border-radius:${r};">&nbsp;</a><!--<![endif]--></td>`;
  c.css.add('.side{width:21% !important;}').add('.mid{width:58% !important;}').add('.peek{height:240px !important;height:62vw !important;border-radius:0 !important;background-position:center center !important;}').add('.edge{display:none !important;}');
  const pad='<td class="edge" width="38" style="width:38px;font-size:0;line-height:0;">&nbsp;</td>';
  return `<tr@@H@@>${bgRow(tbl(`${top}<tr><td>${tbl(`<tr>${pad}${side('b','left','12px 0 0 12px')}<td class="mid" width="260" valign="middle" style="width:260px;">${img('poster',260,'title',14,DARK,'link')}</td>${side('c','right','0 12px 12px 0')}${pad}</tr>`,'table-layout:fixed;')}</td></tr>`))}</tr>
<tr@@H@@><td class="px" align="center" bgcolor="${D}" style="text-align:center;background-color:${D};padding:22px 90px 40px;">${about(c,DARK,onDark,{mid:1,w:460})}${btn(L,CTA,DARK,{al:'center',mt:20})}</td></tr>`};
const trioTop=(c,kind,ink)=>{const r=logoRow(c,kind,22),h=headline(c,{ink},{});return {html:`<tr><td class="px" align="center" style="text-align:center;padding:28px 32px ${r||h?22:0}px;">${r}${h}</td></tr>`,h:28+logoH(c,kind,c.hl?22:0)+(c.hl?lh(c.hs):0)+(r||h?22:0),m:28+logoH(c,kind,c.hl?22:0)+(c.hl?lh(small(c.hs)):0)+(r||h?22:0)}};
const photoPhone=(c,h,start)=>phone(`<div style="background-color:${D};background-image:url('{{ mob }}');background-size:100% auto;background-position:center top;background-repeat:no-repeat;"><div style="background-image:${fade('180deg',h-300,h-20)};padding:20px 20px 32px;text-align:center;">${logoRow({...c,logo:c.logo==='none'?'none':'center'},'tile',0)}<div style="height:${start-20-logoH(c,'tile',0)}px;font-size:0;line-height:0;"><a href="${L}" ${APP} style="display:block;height:100%;">&nbsp;</a></div>${c.hl?P(c.hl,small(c.hs),{w:700,c:'#FFFFFF',st:'padding-bottom:4px;'}):''}${P('{{ title }}',small(c.ts)+2,{w:800,c:'#FFFFFF'})}${meta(c.sh,GRAD,'class','genre')}${line(c,onDark)}${desc(c,GRAD,{mid:1})}<div style="padding-top:22px;"><a href="${L}" ${APP} style="display:block;padding:15px 12px;background-color:#F9FAFA;border-radius:6px;${F}font-size:16px;line-height:22px;font-weight:700;color:${INK};text-decoration:none;">${CTA}</a></div></div></div>`);
const outlookPhoto=`<!--[if mso]><img src="{{ desk }}" width="700" height="394" alt=""><![endif]-->`;
const heroes=[
 {id:'01',name:'Gradient feature',n:1,headline:'Your next watch',hs:22,ts:30,show:['cls','genre','promo','desc'],light:1,html(c){
   c.css.add('.h1p{padding:24px 20px 32px !important;}').add('.h1c,.h1c p,.h1c h1{text-align:center !important;}').add('.h1i{width:270px !important;max-width:100% !important;margin:0 auto !important;}');
   if(c.logo==='left')c.css.add('.lgc{text-align:center !important;}');
   return onGrad(`${logoRow({...c,lc:c.logo==='left'?'lgc':''},'white',20)}<div class="h1c">${headline(c,GRAD,{st:'padding-bottom:16px;'})}</div><div class="hide">${img('tile',636,'title',14,DARK,'link','')}</div>${phone(`<div class="h1i">${img('poster',270,'title',14,DARK,'link')}</div>`)}<div class="h1c" style="padding-top:24px;">${split(c,GRAD,'#FFFFFF')}</div>`,'26px 32px 36px','h1p')}},
 {id:'03',name:'Overlapping three',n:3,headline:'Top picks for {name}',hs:44,ts:30,show:['cls','genre','desc'],html(c){
   const t=trioTop(c,'white','#FFFFFF');c.css.add(`.band{background-size:100% ${t.m+125}px !important;}`);
   return trio(c,t.html,x=>`<td class="band" bgcolor="${D}" valign="top" style="background-color:${D};background-image:url('{{ binge_gradient }}');background-size:100% ${t.h+186}px;background-position:center top;background-repeat:no-repeat;"><!--[if mso]><img src="{{ binge_gradient }}" width="700" height="40" alt=""><![endif]-->${x}</td>`)}},
 {id:'04',name:'White feature',n:1,headline:'Your next watch',hs:22,ts:30,show:['cls','genre','promo','desc'],light:1,white:1,html(c){
   return `<tr@@H@@><td bgcolor="#FFFFFF" style="background-color:#FFFFFF;">${c.logo==='none'?'':`<div class="px" style="padding:20px 32px 0;">${logoRow(c,'colour',20)}</div>`}${img('tile',700,'title',0,LIGHT,'link')}<div class="px" style="padding:28px 32px 32px;">${headline(c,LIGHT,{c:'#940789',st:'padding-bottom:6px;'})}${split(c,LIGHT,onLight)}</div></td></tr>`}},
 {id:'05',name:'Poster beside text',old:1,n:1,headline:'Your next watch',hs:22,ts:30,show:['cls','genre','promo','desc'],light:1,html(c){
   const post=(w,r)=>`<td width="${w}" valign="middle" style="width:${w}px;">${img('poster',w,'title',r,DARK,'link')}</td>`;
   return `<tr@@H@@><td bgcolor="${PANEL}" style="background-color:${PANEL};"><div class="hide" style="padding:32px;">${logoRow(c,'white',24)}${tbl(`<tr>${post(232,12)}<td align="left" valign="middle" style="text-align:left;padding-left:32px;">${headline(c,DARK,{st:'padding-bottom:10px;'})}${about(c,DARK,onDark)}${btn(L,CTA,DARK,{mt:20})}</td></tr>`)}</div>${phone(`<div style="padding:24px 20px 28px;text-align:left;">${logoRow(c,'white',20)}${headline(c,DARK,{st:'padding-bottom:16px;'})}${tbl(`<tr>${post(136,10)}<td valign="middle" style="padding-left:18px;">${sized(c,'{{ title }}',c.ts,{w:800,c:'#F9FAFA'})}${meta(c.sh,DARK,'class','genre')}${line(c,onDark)}</td></tr>`)}<div style="padding-top:8px;">${desc(c,DARK)}</div>${btn(L,CTA,DARK,{mt:18})}</div>`)}</td></tr>`}},
 {id:'06',name:'Full image',n:1,headline:'Your next watch',hs:22,ts:44,show:['promo','desc'],off:1,html(c){
   const H=420;return `<tr@@H@@><td bgcolor="${D}" style="background-color:${D};"><div class="hide" style="background-color:${D};background-image:url('{{ desk }}');background-size:auto ${H}px;background-position:center top;background-repeat:no-repeat;">${outlookPhoto}<div style="background-image:${fade('180deg',H-250,H-18)};padding:24px 32px 36px;text-align:left;">${logoRow(c,'tile',0)}<!--[if !mso]><!--><div style="height:${H-76-logoH(c,'tile',0)-(c.hl?lh(c.hs)+4:0)}px;font-size:0;line-height:0;"><a href="${L}" ${APP} style="display:block;height:100%;">&nbsp;</a></div><!--<![endif]-->${headline(c,GRAD,{st:'padding-bottom:4px;'})}${about(c,GRAD,onDark)}${btn(L,CTA,DARK,{mt:24})}</div></div>${photoPhone(c,440,384)}</td></tr>`}},
 {id:'08',name:'Headline then card',old:1,n:1,headline:'Your next watch',hs:44,ts:30,show:['cls','genre','promo','desc'],html(c){
   const top=c.logo!=='none'||c.hl;
   return `<tr@@H@@><td bgcolor="${D}" style="background-color:${D};padding:0 0 40px;">${tbl(`<tr><td class="px" align="left" style="text-align:left;padding:32px 32px ${top?20:0}px;">${logoRow(c,'white',c.hl?22:0)}${headline(c,DARK)}</td></tr>${card(c,`<div class="hide">${img('desk',636,'title','12px 12px 0 0;border-bottom-left-radius:0;border-bottom-right-radius:0',DARK,'link','').replace('px;background',';background')}</div>${phone(`<a href="${L}" ${APP} style="display:block;height:320px;background-color:#16232B;background-image:url('{{ mob }}');background-size:cover;background-position:center 25%;border-radius:12px 12px 0 0;">&nbsp;</a>`)}`)}`)}</td></tr>`}},
 {id:'09',name:'Headline and card',bgs:['gradient','plain'],n:1,headline:'Your next watch',hs:44,ts:30,show:['cls','genre','promo','desc'],html(c){
   const top=c.logo!=='none'||c.hl,h=32+logoH(c,'white',c.hl?22:0)+(c.hl?lh(c.hs):0)+(top?20:0),m=32+logoH(c,'white',c.hl?22:0)+(c.hl?lh(small(c.hs)):0)+(top?20:0);
   const plain=c.bg==='plain';if(!plain)c.css.add(`.band9{background-size:100% ${m+125}px !important;}`);
   return `<tr@@H@@>${plain?`<td bgcolor="${D}" style="background-color:${D};padding:0 0 40px;">`:`<td class="band9" bgcolor="${D}" style="background-color:${D};background-image:url('{{ binge_gradient }}');background-size:100% ${h+225}px;background-position:center top;background-repeat:no-repeat;padding:0 0 40px;"><!--[if mso]><img src="{{ binge_gradient }}" width="700" height="40" alt=""><![endif]-->`}${tbl(`<tr><td class="px" align="left" style="text-align:left;padding:32px 32px ${top?20:0}px;">${logoRow(c,'white',c.hl?22:0)}${headline(c,GRAD)}</td></tr>${card(c,img('tile',636,'title',12,DARK,'link').replace('border-radius:12px','border-radius:12px 12px 0 0'))}`)}</td></tr>`}},
 {id:'10',name:'Show colour wash',n:1,headline:'Your next watch',hs:22,ts:30,show:['promo','desc'],html(c){
   c.css.add('.glow10{background-image:radial-gradient(125% 52% at 50% 34%,{{ deep }},rgba(12,22,28,0)) !important;padding:24px 20px 32px !important;}').add('.h10i{padding:0 0 22px !important;}').add('.h10i img{width:250px !important;margin:0 auto !important;}').add('.h10c,.h10c p,.h10c h1{text-align:center !important;}');
   return `<tr@@H@@><td class="glow10" bgcolor="${D}" style="background-color:${D};background-image:${glow('50% 50%','50% 50%')};padding:28px 32px 32px;">${c.hl&&c.logo==='left'?tbl(`<tr><td align="left" valign="middle" width="124" style="width:124px;padding-bottom:22px;font-size:0;line-height:0;">${logoImg(c.mark||'white')}</td><td align="right" valign="middle" style="text-align:right;padding-bottom:22px;">${headline(c,GRAD)}</td></tr>`):logoRow(c,'white',22)+(c.hl?`<div class="${c.logo==='none'?'h10c':''}" style="text-align:${c.logo==='none'?'right':'center'};padding-bottom:20px;">${headline(c,GRAD)}</div>`:'')}${tbl(`<tr><td class="stk h10i" width="262" valign="middle" style="width:262px;">${img('poster',262,'title',12,DARK,'link','')}</td><td class="stk h10c" align="left" valign="middle" style="text-align:left;padding-left:32px;">${about(c,GRAD,'#FFFFFF')}${btn(L,CTA,DARK,{mt:20})}</td></tr>`)}</td></tr>`}},
 {id:'11',name:'Spotlight',n:1,headline:'Your next watch',hs:22,ts:44,show:['promo','desc'],html(c){
   c.css.add('.glow11{background-image:radial-gradient(125% 58% at 50% 32%,{{ deep }},rgba(12,22,28,0)) !important;padding:26px 20px 32px !important;}');
   return `<tr@@H@@><td class="glow11" align="center" bgcolor="${D}" style="text-align:center;background-color:${D};background-image:radial-gradient(78% 62% at 50% 38%,{{ deep }},rgba(12,22,28,0));padding:30px 32px 36px;">${logoRow(c,'white',c.hl?18:24)}${headline(c,GRAD,{st:'padding-bottom:22px;'})}${img('tile',636,'title',14,DARK,'link')}<div style="padding-top:22px;">${about(c,GRAD,'#FFFFFF',{mid:1,w:460})}</div>${btn(L,CTA,DARK,{al:'center',w:260,mt:22})}</td></tr>`}},
 {id:'12',name:'Side fade',n:1,headline:'Your next watch',hs:18,ts:42,show:['promo','desc'],off:1,html(c){
   const tz=c.ts, sm=Math.round(tz*.8);
   return `<tr@@H@@><td bgcolor="${D}" style="background-color:${D};"><div class="hide" style="background-color:${D};background-image:url('{{ desk }}');background-size:auto 440px;background-position:5px top;background-repeat:no-repeat;">${outlookPhoto}<div style="background-image:${fade('270deg',105,512)};"><div style="background-image:${fade('180deg',57,100,'%')};">${tbl(`${c.logo==='none'?'':`<tr><td align="left" style="padding:22px 32px 0;">${logoRow({...c,logo:'left'},'tile',0)}</td></tr>`}<tr><td height="${440-logoH(c,'tile',22)}" align="left" valign="middle" style="height:${440-logoH(c,'tile',22)}px;text-align:left;padding:${c.logo==='none'?20:0}px 396px 24px 32px;">${headline(c,GRAD,{st:'padding-bottom:10px;'})}{% assign tz = ${tz} %}{% if title.size > 26 %}{% assign tz = ${sm} %}{% endif %}<h1 style="margin:0;${F}font-size:{{ tz }}px;line-height:{{ tz | plus: 2 }}px;font-weight:800;letter-spacing:-1px;color:#FFFFFF;">{{ title }}</h1>${meta(c.sh,GRAD,'class','genre')}${line(c,onDark)}${desc(c,GRAD,{w:250})}${btn(L,CTA,DARK,{mt:24})}</td></tr>`,'table-layout:fixed;')}</div></div></div>${photoPhone(c,470,400)}</td></tr>`}},
 {id:'13',name:'Overlapping three, show colour',old:1,n:3,headline:'Top picks for {name}',hs:44,ts:30,show:['cls','genre','desc'],html(c){
   const t=trioTop(c,'tile','{{ band_ink }}');c.css.add(`.band13{background-image:linear-gradient(180deg,{{ band }} ${t.m+125}px,${D} ${t.m+125}px) !important;}`);
   return trio(c,t.html,x=>`<td class="band13" bgcolor="${D}" valign="top" style="background-color:${D};background-image:linear-gradient(180deg,{{ band }} ${t.h+186}px,${D} ${t.h+186}px);">${x}</td>`)}},
 {id:'19',name:'Gradient frame',n:1,headline:'Your next watch',hs:22,ts:30,show:['promo','desc'],off:1,light:1,html(c){
   c.css.add('.h19p{padding:14px !important;}');
   return onGrad(`${logoRow(c,'white',18)}${tbl(`<tr><td style="font-size:0;line-height:0;">${img('tile',644,'title',14,LIGHT,'link').replace('border-radius:14px','border-radius:14px 14px 0 0')}</td></tr><tr><td class="cardp" style="padding:28px;">${headline(c,LIGHT,{c:'#940789',st:'padding-bottom:6px;'})}${split(c,LIGHT,onLight,'middle')}</td></tr>`,'table-layout:fixed;background-color:#FFFFFF;border-radius:14px;border-collapse:separate;','bgcolor="#FFFFFF"')}`,'28px','h19p')}},
 {id:'20',name:'Text first',text:1,n:0,headline:'What’s new on BINGE',hs:44,ts:30,show:[],light:1,bgs:['plain','gradient'],html(c){
   const g=c.bg==='gradient',t=g?GRAD:c.t;c.css.add('.h20p{padding:26px 20px 32px !important;}');
   const inner=`${logoRow(c,'white',28)}${words(c,t,{title:c.hl,tag:'h1',size:c.hs,body:c.body,z:17,btn:c.btn,align:c.align})}${c.art?`<div style="padding-top:32px;">${img('tile',636,'title',14,t,'link')}</div>`:''}`;
   return g?onGrad(`<div style="text-align:${c.align};">${inner}</div>`,'32px 32px 40px','h20p'):`<tr@@H@@><td class="px" align="${c.align}" bgcolor="${t.bg}" style="text-align:${c.align};background-color:${t.bg};padding:32px 32px 8px;">${inner}</td></tr>`}}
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
const name=(t,z=17,st='')=>`<a href="{{ f[1] }}" ${APP} style="display:block;${F}font-size:${z}px;line-height:${z+5}px;font-weight:700;color:${t.ink};text-decoration:none;${st}">{{ f[0] }}</a>`;
const say=(sh,t,cls,st='padding-top:6px;')=>sh.desc?`{% if f[4] != blank %}${P('{{ f[4] | truncatewords: 26 }}',14,{l:20,c:t.sub,cls,st})}{% endif %}`:'';
const tag=(sh,t)=>sh.promo?`{% if f[7] != blank %}{% assign e0 = f[7] | slice: 0, 1 | upcase %}${P('{{ e0 }}{{ f[7] | slice: 1, 200 }}',14,{l:20,w:700,c:t===LIGHT?'#940789':'#FF9A70',st:'padding-top:4px;'})}{% endif %}`:'';
const mt=(sh,t,o)=>meta(sh,t,'f[5]','f[6]',o);
const cells=(v,k,w,gap,pic,sh,t,big)=>{const pct=k===3?'33.33':'50';        // k across, wrapping
  const pads=k===3?`{% if m == 0 %}0 ${gap*2/3|0}px 0 0{% elsif m == 1 %}0 ${gap/3|0}px{% else %}0 0 0 ${gap*2/3|0}px{% endif %}`:`{% if m == 0 %}0 ${gap/2}px 0 0{% else %}0 0 0 ${gap/2}px{% endif %}`;
  return tbl(`<tr>${each(v,`{% assign m = forloop.index0 | modulo: ${k} %}{% if m == 0 and forloop.first == false %}</tr><tr><td colspan="${k}" height="18" style="height:18px;font-size:0;line-height:0;">&nbsp;</td></tr><tr>{% endif %}<td width="${pct}%" valign="top" style="width:${pct}%;padding:${pads};">${img(pic,w,T0,8,t,LK)}${big?big():mt(sh,t,{stack:1})}</td>`)}{% assign m = ${v}.size | modulo: ${k} %}{% if m > 0 %}<td colspan="{{ ${k} | minus: m }}">&nbsp;</td>{% endif %}</tr>`,'table-layout:fixed;')};
const between=(t,p)=>`{% unless forloop.first %}${tbl(`<tr><td height="${p}" style="height:${p}px;font-size:0;line-height:0;border-bottom:1px solid ${t.line};">&nbsp;</td></tr><tr><td height="${p}" style="height:${p}px;font-size:0;line-height:0;">&nbsp;</td></tr>`)}{% endunless %}`;
const rows=[
 {id:'01',name:'Three posters',n:3,can:['cls','genre'],html:(v,sh,t)=>cells(v,3,204,18,PO,sh,t)},
 {id:'02',name:'Four wide',n:4,can:['cls','genre'],html:(v,sh,t)=>cells(v,2,312,12,TI,sh,t)},
 {id:'03',name:'One wide, two tall',n:3,can:['cls','genre'],html:(v,sh,t)=>tbl(`<tr>${each(v,`<td class="stk" width="350" valign="top" style="width:350px;">${img(TI,350,T0,8,t,LK)}${mt(sh,t)}</td>`,' limit: 1')}{% if ${v}.size > 1 %}<td class="stk gap" valign="top" style="padding-left:12px;">${tbl(`<tr>${each(v,`<td width="50%" valign="top" style="width:50%;padding:{% if forloop.first %}0 6px 0 0{% else %}0 0 0 6px{% endif %};">${img(PO,131,T0,8,t,LK)}${mt(sh,t,{stack:'all'})}</td>`,' offset: 1')}{% if ${v}.size == 2 %}<td width="50%">&nbsp;</td>{% endif %}</tr>`,'table-layout:fixed;')}</td>{% endif %}</tr>`,'table-layout:fixed;')},
 {id:'04',name:'Poster list',n:3,can:['cls','genre','desc'],html:(v,sh,t,c)=>{c.css.add('.p4{width:92px !important;}');return each(v,`${between(t,16)}${tbl(`<tr><td class="p4" width="104" valign="middle" style="width:104px;">${img(PO,104,T0,8,t,LK)}</td><td align="left" valign="middle" style="text-align:left;padding-left:18px;">${name(t)}${mt(sh,t,{pt:6})}${say(sh,t,'hide')}<div style="padding-top:10px;">${textLink('{{ f[1] }}',t)}</div></td></tr>`,'table-layout:fixed;')}`)}},
 {id:'05',name:'Two with details',n:2,can:['cls','genre','desc'],html:(v,sh,t)=>cells(v,2,310,16,TI,sh,t,()=>name(t,17,'padding-top:12px;')+mt(sh,t,{stack:1,pt:6})+say(sh,t,'hide'))},
 {id:'06',name:'Second feature',n:1,can:['cls','genre','promo','desc'],html:(v,sh,t)=>each(v,tbl(`<tr><td class="stk" width="372" valign="middle" style="width:372px;">${img(TI,372,T0,10,t,LK)}</td><td class="stk gap" align="left" valign="middle" style="text-align:left;padding-left:24px;">${name(t)}${mt(sh,t,{pt:6})}${tag(sh,t)}${say(sh,t)}${btn('{{ f[1] }}','Watch now',t,{line:1,mt:16})}</td></tr>`,'table-layout:fixed;'))},
 {id:'07',name:'Ranked list',n:5,can:['cls','genre'],title:'Most watched this week',html:(v,sh,t,c)=>{c.css.add('.p7{width:128px !important;}').add('.n7{width:34px !important;}').add('.n7 p{font-size:32px !important;line-height:36px !important;}');return each(v,`${between(t,14)}${tbl(`<tr><td class="n7" width="58" valign="middle" style="width:58px;">${P('{{ forloop.index }}',44,{w:800,c:t.ink})}</td><td class="p7" width="176" valign="middle" style="width:176px;">${img(TI,176,T0,8,t,LK)}</td><td align="left" valign="middle" style="text-align:left;padding-left:16px;">${name(t)}${mt(sh,t,{pt:6})}</td></tr>`,'table-layout:fixed;')}`)}},
 {id:'08',name:'Six posters',n:6,can:['cls','genre'],html:(v,sh,t)=>cells(v,3,204,18,PO,sh,t)},
 {id:'09',name:'Two posters',old:1,n:2,can:['cls','genre'],html:(v,sh,t)=>tbl(`<tr>${each(v,`<td width="50%" valign="top" style="width:50%;padding:{% if forloop.first %}0 6px 0 0{% else %}0 0 0 6px{% endif %};">${tbl(`<tr><td class="stk" width="146" valign="middle" style="width:146px;">${img(PO,146,T0,8,t,LK)}</td><td class="stk gap" align="left" valign="middle" style="text-align:left;padding-left:16px;">${name(t)}${mt(sh,t,{pt:6,stack:'all'})}<div class="hide" style="padding-top:12px;">${textLink('{{ f[1] }}',t)}</div></td></tr>`,'table-layout:fixed;')}</td>`)}{% if ${v}.size < 2 %}<td width="50%">&nbsp;</td>{% endif %}</tr>`,'table-layout:fixed;')},
 {id:'11',name:'One wide with details',n:1,can:['cls','genre','desc'],html:(v,sh,t)=>each(v,`${img(TI,636,T0,10,t,LK)}${name(t,17,'padding-top:14px;')}${mt(sh,t,{pt:6})}${say(sh,t)}<div style="padding-top:12px;">${textLink('{{ f[1] }}',t)}</div>`)}
];
const section=(v,head,inner,c)=>`{% if ${v}.size > 0 %}<tr><td class="px" align="left" bgcolor="${c.t.bg}" style="text-align:left;background-color:${c.t.bg};padding:40px 32px 0;">${head}${inner}</td></tr>{% endif %}`;
const LOOKS={outline:'Outlined',solid:'Solid',grey:'Grey',gradient:'Gradient'};
const longBtn=(r,t)=>{                                              // full-width button on its own row
  const g=r.look==='gradient',bg=g?'#6A1199':r.look==='solid'?t.btn:r.look==='grey'?t.soft:'',col=g?'#FFFFFF':r.look==='solid'?t.bink:t.ink;
  return `<tr><td class="px" bgcolor="${t.bg}" style="background-color:${t.bg};padding:${r.tight?12:40}px 32px 0;">${tbl(`<tr><td align="center" ${g?'background="{{ binge_gradient }}" ':''}${bg?`bgcolor="${bg}" `:''}style="border-radius:6px;${bg?`background-color:${bg};`:`border:1px solid ${t.edge};`}${g?"background-image:url('{{ binge_gradient }}');background-size:100% 100%;":''}"><a href="${r.href}"${r.app?' '+APP:''} style="display:block;padding:${bg?16:15}px 20px;${F}font-size:16px;line-height:22px;font-weight:700;color:${col};text-decoration:none;text-align:center;">${r.label}</a></td></tr>`,'border-collapse:separate;')}</td></tr>`};
const textRow=(r,t,c)=>{                                             // a heading, a message and a button, anywhere in the email
  const g=r.look==='gradient',p=r.look==='panel',T=g?GRAD:t,x=words(c,T,{...r,tag:'h2',z:16}),a=`align="${r.align}"`;
  const box=g?`<td class="cardp" ${a} background="{{ binge_gradient }}" bgcolor="#6A1199" style="text-align:${r.align};padding:32px;border-radius:12px;background-color:#6A1199;background-image:url('{{ binge_gradient }}');background-size:100% 100%;background-repeat:no-repeat;">`:`<td class="cardp" ${a} bgcolor="${t.soft}" style="text-align:${r.align};padding:32px;border-radius:12px;background-color:${t.soft};">`;
  return `<tr><td class="px" ${a} bgcolor="${t.bg}" style="text-align:${r.align};background-color:${t.bg};padding:40px 32px 0;">${g||p?tbl(`<tr>${box}${x}</td></tr>`,'border-collapse:separate;'):x}</td></tr>`};
const TEXTLOOKS={plain:'Plain',panel:'Panel',gradient:'Gradient'};
const footer=t=>`<tr><td class="px" align="left" bgcolor="${t.bg}" style="text-align:left;background-color:${t.bg};padding:40px 32px 34px;">${tbl(`<tr><td style="border-top:1px solid ${t.line};padding-top:28px;"><a href="${HOME}" ${APP}><img src="{{ ${t.logo} }}" width="92" alt="BINGE" style="width:92px;height:auto;"></a>${P(`<a href="{{ help_url }}" style="color:${t.sub};text-decoration:underline;">Help</a>&nbsp;&nbsp;&middot;&nbsp;&nbsp;<a href="{{\${preference_center_url}}}" style="color:${t.sub};text-decoration:underline;">Notification preferences</a>&nbsp;&nbsp;&middot;&nbsp;&nbsp;<a href="{{\${unsubscribe_url}}}" style="color:${t.sub};text-decoration:underline;">Unsubscribe</a>`,14,{l:22,c:t.sub,st:'padding-top:16px;'})}${P('Line-up subject to change.@@CLASS@@',12,{l:18,c:t.sub,st:'padding-top:10px;'})}${P('[Legal footer and address]',12,{l:18,c:t.sub,st:'padding-top:4px;'})}</td></tr>`)}</td></tr>`;
const page=(css,body,pre,bg)=>`<!doctype html>
<html lang="en" xmlns="http://www.w3.org/1999/xhtml" xmlns:o="urn:schemas-microsoft-com:office:office">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="x-apple-disable-message-reformatting">
<meta name="format-detection" content="telephone=no,date=no,address=no">
<meta name="color-scheme" content="${bg===INK?'dark':'light'}">
<meta name="supported-color-schemes" content="${bg===INK?'dark':'light'}">
<title>BINGE</title>
<!--[if mso]><xml><o:OfficeDocumentSettings><o:PixelsPerInch>96</o:PixelsPerInch></o:OfficeDocumentSettings></xml><style>table,td,p,a,span,h1,h2{font-family:Arial,sans-serif!important;}</style><![endif]-->
<style>
body{margin:0;padding:0;background:${bg};-webkit-text-size-adjust:100%;-ms-text-size-adjust:100%;}
img{border:0;outline:none;display:block;-ms-interpolation-mode:bicubic;}
a{text-decoration:none;}
@media only screen and (max-width:720px){
.container{width:100% !important;}
.px{padding-left:20px !important;padding-right:20px !important;}
.stk{display:block !important;width:100% !important;box-sizing:border-box !important;padding-left:0 !important;padding-right:0 !important;}
.gap{padding-top:14px !important;}
.ctap{padding-top:20px !important;}
.cardp{padding:22px 20px !important;}
.hide{display:none !important;}
.mob{display:block !important;max-height:none !important;overflow:visible !important;}
.mb{display:block !important;padding-top:4px !important;}
.btn,.btn tbody,.btn tr,.btn td{display:block !important;width:100% !important;box-sizing:border-box !important;}
.btn a{padding-left:12px !important;padding-right:12px !important;}
.full{width:100% !important;max-width:100% !important;}
${[...css].join('\n')}
}
</style>
</head>
<body style="margin:0;padding:0;background:${bg};">
<div style="display:none;max-height:0;overflow:hidden;mso-hide:all;">${pre}&#847;&zwnj;&nbsp;&#847;&zwnj;&nbsp;&#847;&zwnj;&nbsp;&#847;&zwnj;&nbsp;&#847;&zwnj;&nbsp;</div>
${tbl(`<tr><td align="center" bgcolor="${bg}" style="padding:0;background-color:${bg};">
<!--[if mso]><table role="presentation" width="700" cellpadding="0" cellspacing="0" border="0"><tr><td><![endif]-->
<table role="presentation" class="container" width="700" cellpadding="0" cellspacing="0" border="0" bgcolor="${bg}" style="width:700px;max-width:700px;table-layout:fixed;background:${bg};word-wrap:break-word;overflow-wrap:break-word;">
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
// the show colour as numbers, then: a readable version on dark, one on white, a deep one for glows, and the text colour on top of it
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
`;
const A='https://braze-images.com/appboy/communication/assets/image_assets/images/';
const logos={logo:A+'6ae954a3281f1000858ed725/original.png?1793676450',logo_white:A+'6b2c787826f353008cde39e0/original.png?1798076536',logo_gradient:A+'6b2c7877d10105008abbb855/original.png?1798076535',binge_gradient:A+'6b2bd34ffdd9b6008a7de7bb/original.png?1798034255'};
return {headers,heroes,rows,DARK,LIGHT,INK,LOOKS,TEXTLOOKS,textRow,HOME,sized,lh,small,P,section,longBtn,footer,page,loop,heroRecord,rowRecord,unpack,colours,logos};
})();
