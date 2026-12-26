// The builder: state, Liquid output, preview, controls, title picker, saved designs.
{
const $=i=>document.getElementById(i), B=window.BLOCKS, S=window.SAMPLE;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const SRC={
 mine:{name:'My picks',note:'hand-picked titles',list:'',title:'Worth a look'},
 for_you:{name:'Personal picks',note:'shows_for_you',list:'for_you',back:'top_list',title:'More for you'},
 trending:{name:'Trending shows',note:'shows_trending',list:'ai_trending',back:'trend_list',title:'Trending now'},
 top_shows:{name:'Most watched shows',note:'top_shows',list:'top_list',title:'Most watched shows'},
 top_movies:{name:'Most watched movies',note:'top_movies',list:'movie_list',title:'Most watched movies'}};
const PRESETS=[
 {name:'Hero only',s:{hero:'01',hline:'Your next watch',rows:[['btn']]}},
 {name:'Hero and 3 titles',s:{hero:'01',hline:'Your next watch',rows:[['01','mine'],['btn']]}},
 {name:'Hero and 7 titles',s:{hero:'03',hline:'Top picks for {name}',rows:[['01','mine'],['02','mine'],['btn']]}}];
const bx=(x,y,w,h)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}"/>`;
const ICON={'01':bx(3,9,9,20)+bx(14.5,9,9,20)+bx(26,9,9,20),'02':bx(3,8,15,10)+bx(20,8,15,10)+bx(3,20,15,10)+bx(20,20,15,10),'03':bx(3,12,15,14)+bx(20,12,7,14)+bx(28,12,7,14),
 '04':bx(4,4,7,9)+bx(14,6,18,2.5)+bx(14,10,11,2)+bx(4,15,7,9)+bx(14,17,18,2.5)+bx(14,21,11,2)+bx(4,26,7,9)+bx(14,28,18,2.5)+bx(14,32,11,2),'05':bx(3,8,15,11)+bx(20,8,15,11)+bx(3,22,13,2.5)+bx(20,22,13,2.5)+bx(3,27,9,2)+bx(20,27,9,2),
 '06':bx(3,10,18,17)+bx(24,12,11,2.5)+bx(24,17,8,2)+bx(24,22,8,4),'07':'<text x="2" y="13" font-size="11" font-weight="700">1</text><text x="2" y="24" font-size="11" font-weight="700">2</text><text x="2" y="35" font-size="11" font-weight="700">3</text>'+bx(11,4,11,9)+bx(25,7,10,2.5)+bx(11,15,11,9)+bx(25,18,10,2.5)+bx(11,26,11,9)+bx(25,29,10,2.5),
 '08':[4,20].map(y=>bx(5,y,8,14)+bx(15,y,8,14)+bx(25,y,8,14)).join(''),'09':bx(3,11,8,15)+bx(13,14,5,2.5)+bx(13,19,4,2)+bx(21,11,8,15)+bx(31,14,5,2.5)+bx(31,19,4,2),'11':bx(4,5,30,17)+bx(4,25,20,2.5)+bx(4,30,26,2),'btn':'<rect x="3" y="13" width="32" height="12" rx="3"/>'};
const lay=id=>`<svg class="lay" viewBox="0 0 38 38" aria-hidden="true">${ICON[id]}</svg>`;
const heroOf=id=>B.heroes.find(h=>h.id===id), rowOf=id=>B.rows.find(r=>r.id===id), headOf=id=>B.headers.find(h=>h.id===id), nOf=r=>r.layout==='btn'?0:rowOf(r.layout).n;
const SHOW={cls:'Classification',genre:'Genre',promo:'Editorial line',desc:'Description'};
let uid=1;
const mkRow=([layout,src])=>layout==='btn'?{id:uid++,layout,text:'See everything on BINGE',link:'',look:'outline'}:{id:uid++,layout,src,title:rowOf(layout).title||SRC[src].title,on:true,size:null,show:null,picks:[]};
const fromPreset=p=>({v:2,cat:'binge_shows_movies_ranked',theme:'dark',hdr:{id:'01',text:'For {name}',on:true,size:null},hsrc:'mine',hlOn:null,hs:null,ts:null,logo:'none',show:null,hcta:'',camp:'binge_email',picks:[],...p.s,rows:p.s.rows.map(mkRow)});
let st=fromPreset(PRESETS[1]), name='', cur=null, tab=1, tabs={}, fresh='', open=null, hist=[], dev='desktop', person='full', html='', job=0;
// each design has its own defaults; a choice of null means "as designed"
const opt={hl:s=>s.hlOn??!heroOf(s.hero).off, hs:s=>s.hs??heroOf(s.hero).hs, ts:s=>s.ts??heroOf(s.hero).ts, show:s=>s.show??heroOf(s.hero).show, hz:s=>s.hdr.size??headOf(s.hdr.id).size, rs:r=>r.size??22, rshow:r=>(r.show??rowOf(r.layout).can).filter(k=>rowOf(r.layout).can.includes(k))};

/* ---- put the email together ---- */
const O='{%',E='%}';
const clean=(s,n)=>s.replace(/[^\w-]/g,'_')||n;                    // names used inside Liquid
const text=s=>esc(s.replace(/\{name\}/gi,'\u0001').replace(/[{}%]/g,'')).replace(/\u0001/g,'{{ who }}').trim();
const loop=(list,cond,body)=>B.loop.replace('LIST',()=>list).replace('COND',()=>cond+' and').replace('BODY',()=>body);
const plain=v=>String(v??'').replace(/[{}<>]/g,'').replace(/~~|\^\^/g,' ').replace(/\s+/g,' ').trim();
const frame=(w,h)=>'data:image/svg+xml,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}"><rect width="100%" height="100%" fill="#33434d"/><rect x="${w*.02}" y="${w*.02}" width="${w*.96}" height="${h-w*.04}" rx="${w*.03}" fill="none" stroke="#8fa1ab" stroke-width="${w*.008}" stroke-dasharray="${w*.03} ${w*.02}"/><g transform="translate(${w/2} ${h/2}) scale(${Math.min(w,h)/200})" stroke="#fff" stroke-width="7" stroke-linecap="round"><path d="M-20 0H20M0-20V20"/></g></svg>`);
const BLANK={title:'Pick a title',link:'',poster:frame(420,630),tile:frame(1104,621),land:frame(1400,788),mob:frame(750,980),syn:'The description fills in when you pick a title.',cls:'Rating',genre:'Genre',promo:'Editorial line',c1:''};
const slots=(picks,n)=>Array.from({length:n},(_,i)=>picks?.[i]||null);
const record=(p,link,hero)=>[plain(p.title),link,p.poster,p.tile,...(hero?[p.land||p.tile,p.mob||p.poster]:[]),plain(p.syn),plain(p.cls),plain(p.genre),plain(p.promo),...(hero?['0',p.c1]:[]),'end'].join('~~')+'^^';
function records(picks,n,where,hero,show){                       // show = the preview, where empty frames are drawn and links point back at the frame
  return slots(picks,n).map((p,i)=>p?record(p,show?`#slot-${where}-${i}`:p.link+'{{ utm }}',hero):show?record(BLANK,`#slot-${where}-${i}`,hero):'').join('');
}
const goodLink=u=>/^https?:\/\/[^\s"'<>{}]+$/i.test(u.trim());
const hrefOf=r=>{const u=(r.link||'').trim();return goodLink(u)?esc(u)+(u.includes('?')||u.includes('#')?'':'{{ utm }}'):B.HOME};
function build(st,show){
  const h=heroOf(st.hero), light=st.theme==='light'&&!!h.light, t=light?B.LIGHT:B.DARK, used=new Set(), cat=clean(st.cat,'catalog'), css=new Set();
  const need=k=>{if(k&&k!=='mine')used.add(SRC[k].list);if(SRC[k]?.back)used.add(SRC[k].back)};
  const mine=[...(st.hsrc==='mine'?slots(st.picks,h.n):[]),...st.rows.flatMap(r=>r.src==='mine'?slots(r.picks,nOf(r)):[])].filter(Boolean);
  const skip=x=>mine.length?x.replaceAll('{%- unless used contains idkey -%}',"{%- assign aid = item.deep_link | append: '' | split: '/' | last -%}{%- unless used contains idkey or picked contains aid -%}"):x;
  need(st.hsrc);st.rows.forEach(r=>need(r.src));
  const LOAD={for_you:`${O} assign for_you = {{product_recommendation.$`+`{shows_for_you}}} ${E}`,ai_trending:`${O} assign ai_trending = {{product_recommendation.$`+`{shows_trending}}} ${E}`};
  const sel=(v,s)=>`${O} catalog_selection_items ${cat} ${s} ${E}\n${O} assign ${v} = items ${E}`;
  LOAD.top_list=sel('top_list','top_shows');LOAD.trend_list=sel('trend_list','trending_shows');LOAD.movie_list=sel('movie_list','top_movies');
  const hs=SRC[st.hsrc], personal=st.hsrc==='for_you';
  let pick=st.hsrc==='mine'?`${O}- capture pool_str -${E}${records(st.picks,h.n,'h',true,show)}${O}- endcapture -${E}\n${O} assign n = ${show?h.n:slots(st.picks,h.n).filter(Boolean).length} ${E}\n`:loop(hs.list,`n < ${h.n}`,B.heroRecord)+'\n'+(personal?`${O} if n > 0 ${E}${O} assign personal = true ${E}${O} endif ${E}\n`:'');
  if(hs.back)pick+=loop(hs.back,`n < ${h.n}`,B.heroRecord)+'\n';
  let rowSel='', rowHtml='', shown=new Set(opt.show(st));
  st.rows.forEach((r,i)=>{
    if(r.layout==='btn'){rowHtml+=`<!-- BUTTON -->\n${B.longBtn({look:r.look,label:text(r.text)||'See everything on BINGE',href:show?'#':hrefOf(r),tight:st.rows[i-1]?.layout==='btn'},t)}\n`;return}
    const L=rowOf(r.layout), s=SRC[r.src], v='row'+(i+1), rec=B.rowRecord.replaceAll('LISTNAME',v+'_str'), on=opt.rshow(r);
    on.forEach(k=>shown.add(k));
    if(r.src==='mine')rowSel+=`\n${O} comment ${E} ROW ${i+1}: hand-picked titles ${O} endcomment ${E}\n${O}- capture ${v}_str -${E}${records(r.picks,L.n,'r'+r.id,false,show)}${O}- endcapture -${E}\n`;
    else{rowSel+=`\n${O} comment ${E} ROW ${i+1}: ${L.n} from ${s.note}${s.back?', gaps filled from '+(s.back==='top_list'?'top_shows':'trending_shows'):''} ${O} endcomment ${E}\n${O}- assign n = 0 -${E}${O}- assign ${v}_str = '' -${E}\n`+loop(s.list,`n < ${L.n}`,rec)+'\n';
    if(r.src==='for_you')rowSel+=`${O}- assign ${v}_ok = false -${E}${O}- if n > 0 -${E}${O}- assign ${v}_ok = true -${E}${O}- endif -${E}\n`;
    if(s.back)rowSel+=loop(s.back,`n < ${L.n}`,rec)+'\n';}
    rowSel+=`${O}- assign ${v} = ${v}_str | split: '^^' -${E}\n`;
    const x=text(r.title)||SRC[r.src].title, tt=r.src==='for_you'?`${O} if ${v}_ok ${E}${x}${O} else ${E}More people are watching${O} endif ${E}`:x, z=opt.rs(r);
    const head=r.on===false?'':B.sized({css},tt,z,{tag:'h2',w:z>=28?800:700,c:t.ink,st:'padding-bottom:16px;'});
    rowHtml+=`<!-- ROW ${i+1}: ${L.name} -->\n${B.section(v,head,L.html(v,Object.fromEntries(on.map(k=>[k,1])),t,{css}),{t})}\n`;
  });
  const hd=headOf(st.hdr.id), hx=text(st.hdr.text);
  const top=hd.html?`<!-- HEADER ${hd.id}: ${hd.name} -->\n${hd.html({css,on:st.hdr.on,text:hx,size:opt.hz(st)})}\n`:'';
  const hl=opt.hl(st)?text(st.hline)||text(h.headline):'';
  const c={css,hl:hl&&personal?`${O} if personal ${E}${hl}${O} else ${E}Most watched this week${O} endif ${E}`:hl,hs:opt.hs(st),ts:opt.ts(st),logo:st.logo,sh:Object.fromEntries(opt.show(st).map(k=>[k,1]))};
  const heroHtml=h.html(c).replaceAll('@@H@@',show?' data-h':'');
  const body=`${top}<!-- HERO-${h.id}: ${h.name} -->\n${heroHtml}\n${rowHtml}<!-- FOOTER -->\n${B.footer(t).replace('@@CLASS@@',shown.has('cls')?' Classifications shown are Australian classifications.':'')}`;
  const page=B.page(css,body,`{{ title }}${O} if promo != blank ${E}: {{ promo }}${O} endif ${E}. More to watch on BINGE.`,t.bg);
  const logos=Object.entries(B.logos).filter(([k])=>page.includes('{{ '+k+' }}')).map(([k,u])=>`${O} assign ${k} = '${u}' ${E}`).join('\n');
  return skip(`${O} comment ${E} ================= SETTINGS ================= ${O} endcomment ${E}
${logos}
${O} assign help_url = 'https://help.binge.com.au' ${E}
${O} assign utm = '?utm_source=braze&utm_medium=email&utm_campaign=${clean(st.camp,'binge_email')}' ${E}
${O} assign cutoff = 'now' | date: '%s' | plus: 604800 ${E}${O} comment ${E} skips titles leaving in the next 7 days ${O} endcomment ${E}
${O} capture fname ${E}{{$`+`{first_name} | default: ''}}${O} endcapture ${E}${O} assign fname = fname | strip | escape ${E}
${O} if fname.size > 14 or fname == '' ${E}${O} assign who = 'you' ${E}${O} assign fname = '' ${E}${O} else ${E}${O} assign who = fname ${E}${O} endif ${E}

${O} comment ${E} ================= LISTS ================= ${O} endcomment ${E}
${Object.keys(LOAD).filter(k=>used.has(k)).map(k=>LOAD[k]).join('\n')}
${mine.length?`${O} assign picked = '${mine.map(p=>p.id).join('|')}' ${E}${O} comment ${E} keeps hand-picked titles out of the automatic rows ${O} endcomment ${E}\n`:''}${O} assign used = '|' ${E}${O} assign n = 0 ${E}${O} assign pool_str = '' ${E}${O} assign personal = false ${E}

${O} comment ${E} HERO: ${h.n} from ${hs.note} ${O} endcomment ${E}
${pick}${O} if n < ${h.n} ${E}${O} abort_message('Not enough titles for the hero') ${E}${O} endif ${E}
${O} assign pool = pool_str | split: '^^' ${E}
${B.unpack(h.n)}${st.hcta.trim()?`${O} capture cta ${E}${text(st.hcta)}${O} endcapture ${E}\n`:''}${/\{\{ (line_dark|line_light|band|band_ink|deep) \}\}/.test(page)?`${O} comment ${E} colours worked out from the show colour ${O} endcomment ${E}\n${B.colours}`:''}${rowSel}
${page}`);
}

/* ---- preview the same HTML with sample shows ---- */
const engine=new liquidjs.Liquid({jsTruthy:false});
const pickList=k=>S.lists[k].map(i=>({kids:'',title_leaves:'',synopsis_long:'',...S.titles[i]}));
const LOCAL={logo:IMG['logo.png'],logo_white:IMG['logo_white.png'],logo_gradient:IMG['logo_gradient.png'],binge_gradient:IMG['binge_gradient.jpg']};
async function preview(src){
  let t=src.replace(/\{% abort_message\(.*?\) %\}/g,'').replace(/\{\{product_recommendation\.\$\{(\w+)\}\}\}/g,'$1')
    .replace(/\{% catalog_selection_items \S+ (\w+) %\}/g,'{% assign items = $1 %}')
    .replace(/\{\{\$\{first_name\} \| default: ''\}\}/g,'{{ first }}').replace(/\{\{\$\{\w+\}\}\}/g,'#');
  for(const k in LOCAL)t=t.replace(new RegExp(`(assign ${k} = ')[^']*'`),`$1${LOCAL[k]}'`);
  t+=st.rows.map((r,i)=>r.layout==='btn'?'<!--count 0-->':`<!--count {{ row${i+1}.size }}-->`).join('');
  const no=person==='norecs', d={first:person==='noname'?'':'Hugo'};
  for(const k in S.lists)d[k]=no&&k==='shows_for_you'?[]:pickList(k);
  return engine.parseAndRender(t,d);
}
function fit(){
  const f=$('fit'),v=$('view'),w=dev==='mobile'?390:760,W=f.clientWidth,H=f.clientHeight;if(!W||!H)return;
  const k=Math.min(1,W/w);
  v.style.width=w+'px';v.style.height=H/k+'px';v.style.transform=`scale(${k})`;v.style.marginLeft=-w*k/2+'px';
}
async function render(){
  const me=++job;html=build(st);$('code').textContent=locked()?LOCKED:html;
  let out;try{out=await preview(build(st,true))}catch(e){$('status').textContent='The preview couldn’t load: '+e.message;return}
  if(me!==job)return;
  const at=out.indexOf('<!doctype');out=out.slice(at<0?0:at);
  const counts=[...out.matchAll(/<!--count (\d+)-->/g)].map(m=>+m[1]);
  const kb=Math.max(1,Math.round(new Blob([out.replace(/data:image[^'")]+/g,'x'.repeat(130))]).size/1024));
  const v=$('view');let y=0;try{y=v.contentWindow.scrollY}catch{}
  v.onload=()=>{try{v.contentWindow.scrollTo(0,y);v.contentDocument.addEventListener('click',frameClick)}catch{}};
  v.srcdoc=out.replace('</head>','<style>a{pointer-events:none}a[href*="#slot-"]{pointer-events:auto;cursor:pointer}a[href*="#slot-"]:hover img,a.peek[href*="#slot-"]:hover{outline:3px solid #fff;outline-offset:-3px}</style></head>');
  const short=st.rows.map((r,i)=>r.src&&r.src!=='mine'&&counts[i]<nOf(r)?`Row ${i+1}`:0).filter(Boolean);
  $('status').textContent=`${[st.hsrc,...st.rows.map(r=>r.src)].some(x=>x&&x!=='mine')?'Automatic parts use sample shows. ':''}${gaps()?`${gaps()} empty ${gaps()>1?'frames':'frame'}: click one to fill it. `:''}About ${kb} KB when sent${kb>95?', which is close to where Gmail cuts emails off (102 KB)':', well under Gmail’s 102 KB cut-off'}.`+(short.length?` ${short.join(' and ')} ${short.length>1?'are':'is'} short here because the sample only has a few titles.`:'');
}

/* ---- controls ---- */
const press=(box,v)=>box.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v===v));
const srcOpts=v=>Object.entries(SRC).map(([k,s])=>`<option value="${k}"${k===v?' selected':''}>${s.name}</option>`).join('');
const svg=p=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${p}"/></svg>`;
const chk=(id,label,on)=>`<label class="chk"><input type="checkbox" id="${id}" data-c="${id}"${on?' checked':''}>${label}</label>`;
const sizer=(id,label,v)=>`<div class="size" role="group" aria-label="${label}"><span>${label}</span><button id="${id}-" data-z="${id}" data-d="-2" aria-label="Smaller"${v<=12?' disabled':''}>−</button><output>${v}</output><button id="${id}+" data-z="${id}" data-d="2" aria-label="Larger"${v>=72?' disabled':''}>+</button></div>`;
const segs=(id,label,opts,v)=>`<div class="f"><span>${label}</span><div class="seg wide" role="group" aria-label="${label}">${Object.entries(opts).map(([k,n])=>`<button id="${id}_${k}" data-s="${id}" data-v="${k}" aria-pressed="${k===v}">${n}</button>`).join('')}</div></div>`;
const field=(id,label,v,max,ph='')=>`<label class="f">${label}<input id="${id}" data-f="${id}" maxlength="${max}" autocomplete="off" placeholder="${esc(ph)}" value="${esc(v)}"></label>`;
const showing=(id,can,on)=>`<div class="f"><span>Show</span><div class="chks">${can.map(k=>chk(`${id}.${k}`,SHOW[k],on.includes(k))).join('')}</div></div>`;
const rowName=r=>r.layout==='btn'?r.text||'Button':r.on===false?rowOf(r.layout).name:r.title||SRC[r.src].title;
const hdrPanel=()=>{const h=headOf(st.hdr.id);return h.field?chk('hdr.on',h.big?'Headline':'Text on the right',st.hdr.on)+(st.hdr.on?field('hdr.text',h.big?'Headline text':'Wording',st.hdr.text,60)+sizer('hdr.size','Text size',opt.hz(st)):''):h.id==='none'?'<p class="hint">The email starts with the hero. You can turn on a BINGE logo there.</p>':''};
const heroPanel=()=>{const h=heroOf(st.hero),on=opt.hl(st);return (st.hsrc==='mine'?slotList(st.picks,h.n,'h')+heroText():'')
  +`<div class="grp">${chk('hlOn','Headline',on)}${on?field('hline','Headline text',st.hline,60)+'<p class="hint">Type {name} to add the person’s first name. If it’s missing, the email says “you”.</p>'+sizer('hs','Headline size',opt.hs(st)):''}</div>`
  +sizer('ts','Show title size',opt.ts(st))+segs('logo','BINGE logo',{none:'None',left:'Left',center:'Centre'},st.logo)+showing('show',Object.keys(SHOW),opt.show(st))+field('hcta','Button text',st.hcta,30,'Watch now')};
const rowPanel=r=>{const i='r'+r.id;if(r.layout==='btn')return field(i+'.text','Button text',r.text,60,'See everything on BINGE')+field(i+'.link','Link',r.link,400,'BINGE home page')+(r.link&&!goodLink(r.link)?'<p class="hint">Start the link with https://. Until then the button goes to the BINGE home page.</p>':'')+segs(i+'.look','Style',B.LOOKS,r.look);
  const L=rowOf(r.layout);return `<div class="lays">${B.rows.map(x=>`<button id="${i}_l${x.id}" data-l="${x.id}" aria-pressed="${x.id===r.layout}">${lay(x.id)}<b>ROW-${x.id}</b>${x.name}</button>`).join('')}</div><label class="f">Filled by<select id="${i}.src" data-k="src">${srcOpts(r.src)}</select></label>${r.src==='mine'?slotList(r.picks,L.n,i):''}<div class="grp">${chk(i+'.on','Heading',r.on!==false)}${r.on!==false?field(i+'.title','Heading text',r.title,50)+sizer(i+'.size','Heading size',opt.rs(r)):''}</div>${showing(i+'.show',L.can,opt.rshow(r))}`};
function draw(){
  const h=heroOf(st.hero);
  put($('headers'),B.headers.map(x=>`<button id="hd_${x.id}" data-hd="${x.id}" aria-pressed="${x.id===st.hdr.id}">${x.id==='none'?'<span class="none">None</span>':`<span><img src="${IMG[`head_${x.id}.jpg`]}" alt=""></span>`}<span>${x.id==='none'?x.name:`<b>HEAD-${x.id}</b> ${x.name}`}</span></button>`).join(''));
  put($('hdrc'),hdrPanel());
  put($('heroes'),B.heroes.map(x=>`<button id="he_${x.id}" data-h="${x.id}" aria-pressed="${x.id===st.hero}"><img src="${IMG[`hero_${x.id}.jpg`]}" alt=""><b>HERO-${x.id}</b><span>${x.name}</span></button>`).join(''));
  $('hsrc').innerHTML=srcOpts(st.hsrc);put($('heroc'),heroPanel());
  for(const k of ['camp','cat'])$(k).value=st[k];
  put($('rows'),st.rows.map((r,i)=>{const b=r.layout==='btn',o=r.id===open,note=b?'Long button':`${rowOf(r.layout).name}, ${r.src==='mine'?`${slots(r.picks,nOf(r)).filter(Boolean).length} of ${nOf(r)} filled`:SRC[r.src].name.toLowerCase()}`;return `<div class="row" data-r="${r.id}"><div><button class="open" id="open${r.id}" aria-expanded="${o}">${lay(r.layout)}<span><b>${esc(rowName(r))}</b><small>${note}</small></span></button>
<button class="ic" data-a="up" aria-label="Move row ${i+1} up"${i?'':' disabled'}>${svg('M6 15l6-6 6 6')}</button><button class="ic" data-a="down" aria-label="Move row ${i+1} down"${i<st.rows.length-1?'':' disabled'}>${svg('M6 9l6 6 6-6')}</button><button class="ic" data-a="del" aria-label="Remove row ${i+1}">${svg('M6 6l12 12M18 6L6 18')}</button></div>
${o?`<div class="edit">${rowPanel(r)}</div>`:''}</div>`}).join('')||'<p class="hint">No rows yet. The email will be the hero and footer only.</p>');
  const full=st.rows.length>=8;$('add').disabled=$('addb').disabled=full;$('full').hidden=!full;
  press($('theme'),h.light?st.theme:'dark');$('theme').querySelector('[data-v=light]').disabled=!h.light;
  $('themeHint').textContent=h.light?'':`${h.name} blends into a dark page, so white isn’t available for it.`;
  press($('device'),dev);press($('tabs'),document.body.dataset.tab);$('undo').disabled=!hist.length;
}
let timer;
const save=()=>{try{localStorage.setItem('binge-local-1',JSON.stringify(st));localStorage.setItem('binge-local-2',JSON.stringify({cur,name,fresh}))}catch{}};
const snap=()=>JSON.stringify({st,name,tab});                     // tab says which design an undo step belongs to
function change(fn,key){                                          // key groups typing into one undo step
  const before=snap();fn();if(snap()===before)return;
  if(!key||key!==change.key){hist.push(before);if(hist.length>50)hist.shift()}change.key=key;
  const f=document.activeElement?.id;
  if(!key)draw();else{const r=st.rows.find(r=>key.startsWith('r'+r.id+'.'));if(r)$('open'+r.id).querySelector('b').textContent=rowName(r);$('undo').disabled=false}
  if(f&&$(f)&&document.activeElement!==$(f))$(f).focus();
  save();drawDesign();if(key==='dname')return;clearTimeout(timer);timer=setTimeout(render,key?250:0);
}
// 'hline', 'hdr.text' and 'r12.title' all name one setting
const at=path=>{const [a,b]=path.split('.');return b===undefined?[st,a]:a==='hdr'?[st.hdr,b]:[st.rows.find(r=>'r'+r.id===a),b]};
const now={'hdr.size':()=>opt.hz(st),hs:()=>opt.hs(st),ts:()=>opt.ts(st)};
$('edit').addEventListener('input',e=>{const k=e.target.dataset.f;if(!k)return;const [o,p]=at(k);if(o)change(()=>o[p]=e.target.value,k)});
$('edit').addEventListener('change',e=>{
  if(e.target.dataset.f?.endsWith('.link')){draw();return}
  const k=e.target.dataset.c;if(!k)return;const on=e.target.checked,s=k.match(/^(?:(r\d+)\.)?show\.(\w+)$/);
  change(()=>{
    if(s){const o=s[1]?st.rows.find(r=>'r'+r.id===s[1]):st,had=s[1]?opt.rshow(o):opt.show(st);o.show=Object.keys(SHOW).filter(x=>x===s[2]?on:had.includes(x));return}
    const [o,p]=at(k);if(o)o[p]=on;
  });
});
$('edit').addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;
  if(b.dataset.z){const k=b.dataset.z,[o,p]=at(k);if(o)change(()=>o[p]=Math.min(72,Math.max(12,(now[k]?now[k]():opt.rs(o))+ +b.dataset.d)),k+'.z'),draw(),$(b.id)?.focus()}
  else if(b.dataset.s){const [o,p]=at(b.dataset.s);if(o)change(()=>o[p]=b.dataset.v)}
});
$('presets').innerHTML=PRESETS.map((p,i)=>`<button data-p="${i}">${p.name}</button>`).join('');
$('presets').onclick=e=>{const b=e.target.closest('[data-p]');if(b)startNew(PRESETS[b.dataset.p])};
$('headers').onclick=e=>{const b=e.target.closest('[data-hd]');if(!b)return;change(()=>{const nw=headOf(b.dataset.hd),a=st.hdr;a.size=null;
  if(nw.field){if(nw.big&&a.text==='For {name}')a.text='Top picks for {name}';else if(!nw.big&&a.text==='Top picks for {name}')a.text='For {name}'}a.id=nw.id})};
$('heroes').onclick=e=>{const b=e.target.closest('[data-h]');if(!b)return;change(()=>{const old=heroOf(st.hero),nw=heroOf(b.dataset.h);if(st.hline===old.headline||!st.hline)st.hline=nw.headline;st.hero=nw.id;st.hlOn=st.hs=st.ts=st.show=null})};
$('hsrc').onchange=e=>change(()=>{const v=e.target.value,h=heroOf(st.hero),auto=[h.headline,...Object.values(SRC).map(s=>s.title)];if(auto.includes(st.hline))st.hline=v==='for_you'||v==='mine'?h.headline:SRC[v].title;st.hsrc=v});
$('add').onclick=()=>change(()=>{const r=mkRow(['01','mine']),i=st.rows.at(-1)?.layout==='btn'?st.rows.length-1:st.rows.length;st.rows.splice(i,0,r);open=r.id});
$('addb').onclick=()=>change(()=>{const r=mkRow(['btn']);if(st.rows.some(x=>x.layout==='btn'))r.text='Browse all movies';st.rows.push(r);open=r.id});
$('rows').onclick=e=>{
  if(slotClick(e))return;
  const box=e.target.closest('[data-r]');if(!box)return;const id=+box.dataset.r,i=st.rows.findIndex(r=>r.id===id),b=e.target.closest('button');if(!b)return;
  if(b.classList.contains('open')){open=open===id?null:id;draw();$('open'+id).focus();return}
  if(b.dataset.l){change(()=>{const r=st.rows[i],old=rowOf(r.layout),nw=rowOf(b.dataset.l);if(r.title===(old.title||SRC[r.src].title))r.title=nw.title||SRC[r.src].title;r.layout=nw.id;r.show=null});return}
  const a=b.dataset.a;if(!a)return;
  change(()=>{if(a==='del')st.rows.splice(i,1);else{const j=a==='up'?i-1:i+1;[st.rows[i],st.rows[j]]=[st.rows[j],st.rows[i]]}});
  ($('rows').querySelector(`[data-r="${id}"] [data-a=${a}]:enabled`)||$(`open${id}`)||$('add')).focus();
};
$('rows').onchange=e=>{if(e.target.dataset.k!=='src')return;const r=st.rows.find(r=>r.id===+e.target.closest('[data-r]').dataset.r),v=e.target.value;change(()=>{if(!r.title||Object.values(SRC).some(s=>s.title===r.title))r.title=SRC[v].title;r.src=v})};
/* ---- frames and the title picker ---- */
const gaps=()=>[st.hsrc==='mine'?slots(st.picks,heroOf(st.hero).n):[],...st.rows.map(r=>r.src==='mine'?slots(r.picks,nOf(r)):[])].flat().filter(x=>!x).length;
const slotList=(picks,n,where)=>`<ul class="slots">${slots(picks,n).map((p,i)=>`<li><button class="slot" id="s_${where}_${i}" data-slot="${where}-${i}">${p?`<img src="${esc(p.poster)}" alt="">`:'<span class="plus" aria-hidden="true">+</span>'}<span><b>${p?esc(p.title):'Pick a title'}</b><small>${p?esc([p.type,p.genre].filter(Boolean).join(', ')):`Frame ${i+1} is empty`}</small></span></button>${p?`<button class="ic" data-clear="${where}-${i}" aria-label="Clear ${esc(p.title)}">${svg('M6 6l12 12M18 6L6 18')}</button>`:''}</li>`).join('')}</ul>`;
const heroText=()=>st.picks?.[0]?`<label class="f">Editorial line<input id="psub" data-p="promo" maxlength="80" autocomplete="off" placeholder="None" value="${esc(st.picks[0].promo)}"></label><label class="f">Description<textarea id="psyn" data-p="syn" maxlength="300" rows="4">${esc(st.picks[0].syn)}</textarea></label>`:'';
function spot(key){                                               // 'h-0' or 'r12-2'
  const [w,i]=key.split('-'),row=w==='h'?null:st.rows.find(r=>'r'+r.id===w);if(w!=='h'&&!row)return null;
  const own=row||st;own.picks??=[];return {where:w,i:+i,own,n:row?nOf(row):heroOf(st.hero).n,name:row?(row.title||'Row'):'Hero'};
}
const setPick=(key,p)=>change(()=>{const s=spot(key);if(!s)return;const a=slots(s.own.picks,Math.max(s.n,s.own.picks.length));a[s.i]=p;s.own.picks=a});
function slotClick(e){const b=e.target.closest('[data-slot],[data-clear]');if(!b)return false;b.dataset.clear?setPick(b.dataset.clear,null):find(b.dataset.slot);return true}
$('heroc').onclick=e=>{slotClick(e)};
$('heroc').oninput=e=>{const k=e.target.dataset.p;if(k&&st.picks[0])change(()=>{st.picks=[{...st.picks[0],[k]:e.target.value},...st.picks.slice(1)]},'p_'+k)};
function frameClick(e){
  e.preventDefault();const a=e.target.closest?.('a[href*="#slot-"]');let key=a&&(a.getAttribute('href').match(/#slot-(\w+-\d+)/)||[])[1];
  if(!key&&st.hsrc==='mine'&&heroOf(st.hero).n===1&&e.target.closest?.('tr[data-h]'))key='h-0';
  if(key)find(key);
}
const SEARCH=q=>'https://search-binge.discovery.indazn.com/v1/search?searchTerm='+encodeURIComponent(q)+'&langCode=en&country=au&openBrowse=false&brand=binge&llmEnabled=false';
const RAIL=(params,id)=>`https://ruleset-rail-router.discovery.indazn.com/jp/v1/Rail?params=${encodeURIComponent(params).replace(/%3A/g,':')}&id=${id}&platform=web&country=au&brand=binge&languageCode=en`;
const PIC=(id,w,h)=>id?`https://image.discovery.indazn.com/jp/v3/jp/none/${encodeURIComponent(id)}/fill/none/top/none/80/${w}/${h}/jpg/image?brand=binge`:'';
const get=async(u,signal)=>{const r=await fetch(u,{credentials:'omit',signal});if(!r.ok)throw new Error('HTTP '+r.status);return r.json()};
const usable=x=>x&&(x.Type==='Show'||x.Type==='Movie')&&x.AssetId&&x.Image?.Id&&x.PortraitImage?.Id;
const hex=v=>/^#[0-9a-f]{6}$/i.test(v||'')?v:'';
let slot='',seen1=[],kind='all',ctl=null,wait=0,popular=null;
async function find(key){
  if(!spot(key))return;slot=key;const s=spot(key),had=s.own.picks[s.i];
  $('findT').textContent=`${s.name}: ${had?`change ${had.title}`:s.n>1?`frame ${s.i+1} of ${s.n}`:'pick a title'}`;$('findQ').value='';
  if(!$('find').open)$('find').showModal();$('findQ').focus();suggest();
}
async function suggest(){
  ctl?.abort();$('findM').textContent='Loading what’s popular';results([]);
  try{popular??=(await get(RAIL('PageType:Home;ContentType:None','5574e6de-6510-4956-a385-fbc78c974f3c'))).Tiles.filter(usable);if($('findQ').value.trim())return;seen1=popular;results(popular,'Popular on BINGE now, or search for a title.')}
  catch{if(!$('findQ').value.trim())$('findM').textContent='Type at least two letters to search BINGE.'}
}
function results(list,msg){
  const a=list.filter(x=>kind==='all'||x.Type===kind),inUse=new Set([st.picks,...st.rows.map(r=>r.picks||[])].flat().filter(Boolean).map(p=>p.id));
  $('findR').innerHTML=a.map(x=>`<button data-id="${esc(x.AssetId)}"><img src="${PIC(x.PortraitImage.Id,210,315)}" alt="" loading="lazy"><b>${esc(x.Title)}</b><small>${inUse.has(x.AssetId)?'Already in this email':esc([x.Type,x.PrimaryGenre].filter(Boolean).join(', '))}</small></button>`).join('');
  if(msg!==undefined)$('findM').textContent=a.length?msg:list.length?`No ${kind==='Show'?'shows':'movies'} in these results.`:msg;
}
$('findQ').oninput=()=>{clearTimeout(wait);const q=$('findQ').value.trim();if(!q){suggest();return}if(q.length<2){ctl?.abort();$('findM').textContent='Type at least two letters.';return}wait=setTimeout(()=>search(q),300)};
async function search(q){
  ctl?.abort();const c=ctl=new AbortController();$('findM').textContent='Searching';
  try{
    const j=await get(SEARCH(q),c.signal);if(c.signal.aborted)return;
    const m=j.metadata||{},ids=[...new Set([...(j.categories?.all||[]),...(j.categories?.shows||[]),...(j.categories?.movies||[])])],w=q.toLowerCase();
    seen1=ids.map(i=>m[i]).filter(usable);const rank=x=>{const t=x.Title.toLowerCase();return t===w?0:t.startsWith(w)?1:t.includes(w)?2:3};
    seen1=seen1.map((x,i)=>[rank(x),i,x]).sort((a,b)=>a[0]-b[0]||a[1]-b[1]).map(x=>x[2]).slice(0,60);
    results(seen1,seen1.length?`${seen1.length===60?'First 60':seen1.length} ${seen1.length===1?'match':'matches'}`:`Nothing on BINGE matches “${q}”.`);
  }catch(e){if(e.name!=='AbortError'&&!c.signal.aborted){results([]);$('findM').textContent='BINGE’s search didn’t answer. Check your connection, then try again.'}}
}
$('findK').onclick=e=>{const v=e.target.dataset.v;if(v){kind=v;press($('findK'),v);results(seen1,$('findM').textContent)}};
$('findR').onclick=async e=>{
  const b=e.target.closest('[data-id]');if(!b||$('findR').dataset.busy)return;const key=slot,id=b.dataset.id;$('findR').dataset.busy=1;$('findM').textContent='Getting the details';
  try{                                                           // search results carry the wrong link for a title, so ask for the title itself
    const x=(await get(RAIL(`PageType:ShowDetail;ContentType:ShowDetail;ContentId:${id}`,'Hero'))).Tiles?.[0];
    if(!usable(x)||!x.Article?.Id)throw new Error('incomplete');
    const h=x.HeroImage||{};
    setPick(key,{id,title:plain(x.Title),type:x.Type,link:`https://binge.com.au/en-AU/${x.Type==='Movie'?'movie-detail':'show-detail'}/watch/ArticleId:${encodeURIComponent(x.Article.Id)}/${encodeURIComponent(id)}`,poster:PIC(x.PortraitImage.Id,420,630),tile:PIC(x.Image.Id,1104,621),land:PIC(h.Landscape,1400,788),mob:PIC(h.Potrait_Mobile,750,980),syn:plain(x.ShortSynopsis||x.Synopsis||x.LongSynopsis).slice(0,300),cls:plain(x.Classification).replace(/ /g,''),genre:plain(x.PrimaryGenre),promo:plain(x.EditorialLabel).slice(0,80),c1:hex(x.ColourThemeMain)});
    const s=spot(key),next=s?slots(s.own.picks,s.n).findIndex(p=>!p):-1;
    if(next>=0)find(s.where+'-'+next);else $('find').close();
  }catch{$('findM').textContent='That title is missing its artwork or link, so it can’t be used. Pick another.'}
  finally{delete $('findR').dataset.busy}
};
$('findX').onclick=()=>$('find').close();
$('find').onclick=e=>{if(e.target===$('find'))$('find').close()};
$('theme').onclick=e=>{const v=e.target.dataset.v;if(v)change(()=>st.theme=v)};
$('undo').onclick=()=>{if(!hist.length)return;const h=JSON.parse(hist.pop());st=h.st;name=h.name;if(h.tab!==tab){tab=h.tab;setCur(tabs[tab]||null)}change.key=0;draw();save();drawDesign();render()};
const show=()=>{$('fit').hidden=dev==='code';$('code').hidden=dev!=='code';$('who').hidden=dev==='code';press($('device'),dev);fit()};
$('device').onclick=e=>{if(e.target.dataset.v){dev=e.target.dataset.v;show()}};
$('who').onchange=e=>{person=e.target.value;render()};
$('tabs').onclick=e=>{const v=e.target.dataset.v;if(v){document.body.dataset.tab=v;press($('tabs'),v);fit()}};
$('copy').onclick=async()=>{const b=$('copy'),h=heroOf(st.hero),e=st.hsrc==='mine'?slots(st.picks,h.n).findIndex(p=>!p):-1;
  if(e>=0){if(await ask('The hero isn’t finished',`${h.name} needs ${h.n===1?'a title':h.n+' titles'} before you can copy the HTML.`,[['go','Pick a title']]))find('h-'+e);return}
  if(gaps()&&!await ask('Copy with empty frames?',`${gaps()} empty ${gaps()>1?'frames':'frame'} will be left out of the email.`,[['go','Copy anyway']]))return;
  html=isOk()?oks.get(cur.id).html:build(st);$('code').textContent=html;let ok=true;
  try{await navigator.clipboard.writeText(html)}catch{ok=false;dev='code';document.body.dataset.tab='preview';press($('tabs'),'preview');show();getSelection().selectAllChildren($('code'));try{ok=document.execCommand('copy')}catch{}}
  b.textContent=ok?'Copied':'Press Ctrl or Cmd + C';setTimeout(()=>b.textContent='Copy HTML',2500)};
const sizes=new ResizeObserver(fit);sizes.observe($('fit'));

/* ---- saved designs: one shared document each; approvals sit apart because only the owner may write them ---- */
const LINK='https://claude.ai/artifact/S5MjZiHz5SAWMvT766Uu3i';
const LOCKED='The HTML unlocks here once this design is approved.';
let db=null, user=null, me={id:null,isOwner:false}, state='wait', docs=new Map(), oks=new Map(), notes=[], people={}, busy=false, pane='edit', said='', want='', noteOff=null, noteFor='', seen='', loadedDocs=false;
const own=(o,k)=>typeof k==='string'&&Object.hasOwn(o,k), str=(v,n)=>String(v??'').slice(0,n), newId=()=>'d'+Array.from(crypto.getRandomValues(new Uint8Array(9)),b=>(b%36).toString(36)).join('');
const keyOf=a=>(a||[]).map(p=>p?[p.id,p.promo,p.syn,p.link]:0).join('|').replace(/[0|]+$/,'');
const canon=s=>JSON.stringify([s.hdr.id,s.hdr.text,s.hdr.on,s.hdr.size,s.hero,s.hsrc,s.hline,s.hlOn,s.hs,s.ts,s.logo,s.show,s.hcta,s.theme,s.camp,s.cat,s.rows.map(({id,picks,...r})=>[r.layout,r.src,r.title,r.on,r.size,r.show,r.text,r.link,r.look,keyOf(picks)]),keyOf(s.picks)]);
const tidyPicks=a=>(Array.isArray(a)?a:[]).slice(0,6).map(p=>p&&typeof p==='object'&&/^\w+$/.test(p.id)&&/^https:\/\/binge\.com\.au\//.test(p.link)&&[p.poster,p.tile].every(u=>/^https:\/\/image\.discovery\.indazn\.com\//.test(u))?Object.fromEntries(['id','title','type','link','poster','tile','land','mob','syn','cls','genre','promo','c1'].map(k=>[k,str(p[k],400)])):null);
const px=v=>Number.isFinite(v)&&v>=12&&v<=72?Math.round(v):null, tick=v=>typeof v==='boolean'?v:null, some=(a,can)=>Array.isArray(a)?can.filter(k=>a.includes(k)):null;
const WAS={feature:['01','01','none'],overlap:['03','none','center'],card:['09','05','none'],fade:['06','none','left'],wash:['10','none','left'],spotlight:['11','none','left']}, WASROW={pair:'09',three:'01',grid:'02',trio:'03',side:'04',wide:'06'};
function older(s){                                                 // designs saved by the first version
  if(!s||s.v===2||!own(WAS,s.hero)||!Array.isArray(s.rows))return s;const [hero,hd,logo]=WAS[s.hero];
  return {...s,v:2,hero,logo,hlOn:true,hdr:{id:hd,text:'For {name}',on:false},rows:[...s.rows.map(r=>({...r,layout:own(WASROW,r?.layout)?WASROW[r.layout]:r?.layout})),{layout:'btn',text:'See everything on BINGE',link:'',look:'grey'}]};
}
function tidy(s){                                                  // keep only what the builder knows
  s=older(s);
  if(!s||!heroOf(s.hero)||!own(SRC,s.hsrc)||!Array.isArray(s.rows)||!s.rows.every(r=>r&&(r.layout==='btn'||rowOf(r.layout)&&own(SRC,r.src))))return null;
  const d=s.hdr||{};
  return {v:2,hero:s.hero,hsrc:s.hsrc,hline:str(s.hline,60),hlOn:tick(s.hlOn),hs:px(s.hs),ts:px(s.ts),logo:['left','center'].includes(s.logo)?s.logo:'none',show:some(s.show,Object.keys(SHOW)),hcta:str(s.hcta,30),theme:s.theme==='light'?'light':'dark',camp:str(s.camp,60),cat:str(s.cat,100),
    hdr:{id:headOf(d.id)?d.id:'none',text:str(d.text,60),on:d.on!==false,size:px(d.size)},
    rows:s.rows.slice(0,8).map(r=>r.layout==='btn'?{id:uid++,layout:'btn',text:str(r.text,60),link:str(r.link,400),look:own(B.LOOKS,r.look)?r.look:'outline'}:{id:uid++,layout:r.layout,src:r.src,title:str(r.title,50),on:r.on!==false,size:px(r.size),show:some(r.show,Object.keys(SHOW)),picks:tidyPicks(r.picks)}),picks:tidyPicks(s.picks)};
}
const setCur=c=>{cur=c;tabs[tab]=c;save();watchNotes()};
const dirty=()=>cur?canon(st)!==cur.key||name.trim()!==cur.name:canon(st)!==fresh||!!name.trim();
const isOk=()=>!!cur&&oks.get(cur.id)?.key===canon(st);
const locked=()=>!!user&&!me.isOwner&&!isOk();                    // a guardrail against copying too early, not security
const nameOf=id=>id&&id===me.id?'you':people[id]||'Someone';
const when=t=>{const d=new Date(+t||0),n=new Date();return d.toDateString()===n.toDateString()?d.toLocaleTimeString('en-AU',{hour:'numeric',minute:'2-digit'}):d.toLocaleDateString('en-AU',{day:'numeric',month:'short'})};
function statusOf(id){const d=docs.get(id),a=oks.get(id);if(!d)return['','Draft'];if(a&&a.key===d.key)return['ok','Approved'];
  return d.status==='review'?['review','Ready to review']:['ok','Saved']}
const put=(el,h)=>{if(el.dataset.h===h)return;const f=el.contains(document.activeElement)?document.activeElement.id:'';el.dataset.h=h;el.innerHTML=h;if(f)$(f)?.focus()};
const say=t=>{said=t;drawDesign()};

function drawDesign(){
  const d=cur&&docs.get(cur.id), chg=dirty(), can=state==='on', [cls,label]=cur?statusOf(cur.id):['','Not saved yet'], ok=isOk();
  if(document.activeElement!==$('dname')||$('dname').value.trim()!==name.trim())if($('dname').value!==name)$('dname').value=name;
  const newer=d&&d.rev!==cur.rev;
  put($('dstate'),state==='off'?'Saving isn’t available in this view. You can still build an email.':state==='read'?'You can build here, but saving needs Contributor access.':
    newer?`${esc(nameOf(d.updatedBy))} saved a newer version while you were editing. Save to choose which to keep.`:
    `<span class="st ${ok?'ok':chg&&cls==='ok'?'':cls}">${ok?'Approved':chg&&cur?'Unsaved changes':label}</span>${d&&!chg?` ${when(d.updated)}`:''}${said?`<br>${esc(said)}`:''}`);
  const b=(a,t,main)=>`<button id="act_${a}" data-a="${a}"${main?' class="main"':''}${busy?' disabled':''}>${t}</button>`, go=[];
  if(can&&cur){
    go.push(b('dup','Make a copy'));
  }
  put($('dacts'),go.join(''));
  $('save').disabled=!can||busy||(!!cur&&!chg);$('save').textContent=cur&&!chg?'Saved':'Save';
  $('undo').disabled=!hist.length;
  $('copy').disabled=locked();$('copy').title=locked()?'Unlocks once this design is approved':'';
  $('code').textContent=locked()?LOCKED:html;
  $('notes').hidden=true;
  put($('nlist'),notes.map(n=>`<li>${esc(n.text)}<small>${esc(nameOf(n.by))}, ${when(n.at)}</small></li>`).join(''));
  const all=[...docs].sort((a,b)=>(statusOf(b[0])[0]==='review')-(statusOf(a[0])[0]==='review')||b[1].updated-a[1].updated);
  $('savedTab').textContent='Saved designs'+(all.length?` (${all.length})`:'');
  $('listMsg').hidden=state==='on'&&!!all.length;
  $('listMsg').textContent=state==='wait'||state==='on'&&!loadedDocs?'Loading saved designs':state==='on'?'Nothing saved yet. Name an email and press Save, and it will show here. Designs are kept in this browser on this computer.':state==='read'?'Saved designs are only shown to people with Contributor access.':state==='slow'?'Saved designs are taking a while to load. They’ll appear here when they do.':'Saved designs aren’t available in this view.';
  put($('list'),all.map(([id,x])=>{const [c,l]=statusOf(id),n=esc(x.name);return `<div class="row${cur?.id===id?' on':''}" data-d="${id}"><div><button class="open" id="o_${id}"><img src="${IMG[`hero_${x.st.hero}.jpg`]}" alt=""><span><b>${n}</b><small><span class="st ${c}">${l}</span><br>${when(x.updated)}</small></span></button><button class="ic" id="c_${id}" data-a="dup" aria-label="Copy ${n}" title="Make a copy">${svg('M9 9h11v11H9zM5 15H4V4h11v1')}</button>${me.isOwner||x.by===me.id?`<button class="ic" id="x_${id}" data-a="del" aria-label="Delete ${n}" title="Delete">${svg('M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13')}</button>`:''}</div></div>`}).join(''));
}
const showPane=p=>{pane=p;$('edit').hidden=p!=='edit';$('saved').hidden=p!=='saved';press($('pane'),p);$('panel').scrollTop=0};

let askDone=null;
function ask(title,body,buttons,note){                            // resolves the chosen value, or '' when closed
  $('askT').textContent=title;$('askP').textContent=body;$('askN').hidden=!note;$('askN').value='';
  $('askB').innerHTML=buttons.map(([v,t],i)=>`<button data-v="${v}"${i?'':' class="main"'}>${t}</button>`).join('')+'<button data-v="">Cancel</button>';
  $('ask').returnValue='';$('ask').showModal();
  return new Promise(r=>askDone=r);
}
$('askB').onclick=e=>{const v=e.target.dataset.v;if(v===undefined)return;if(v&&!$('askN').hidden&&!$('askN').value.trim()){$('askN').focus();return}$('ask').close(v)};
$('ask').onclose=()=>{const f=askDone;askDone=null;f?.($('ask').returnValue)};

const failed=e=>{if(e?.code==='invalid_argument'){state='read';said=''}else said=e?.code==='quota_exceeded'?'There’s no room left for saved designs. Delete some old ones, then save again.':'That didn’t save. Check your connection and try again.';drawDesign()};
async function work(fn){if(busy)return;busy=true;said='';drawDesign();try{return await fn()}catch(e){failed(e)}finally{busy=false;drawDesign()}}
async function write(status){                                     // true once the design is stored
  name=name.trim();
  if(!name){showPane('edit');document.body.dataset.tab='build';press($('tabs'),'build');said='Give the email a name, then save.';$('dname').focus();return false}
  let old=null;
  if(cur){
    const s=await db.doc('designs/'+cur.id).get();old=s.exists?s.data():null;
    if(old&&old.rev!==cur.rev){
      const a=await ask('There’s a newer version',`${nameOf(old.updatedBy)} saved this design after you opened it.`,[['copy','Save mine as a copy'],['over','Replace theirs']]);
      if(!a)return false;if(a==='copy'){name=str(name+' (copy)',80);tab=nextTab();setCur(null);old=null}
    }
  }
  const prev=cur,id=cur?.id||newId(),rev=newId(),now=Date.now(),{rows,...rest}=st;
  setCur({id,rev,key:canon(st),name});
  try{await db.doc('designs/'+id).set({name,st:{...rest,rows:rows.map(({id,...r})=>r)},rev,status:status||old?.status||'draft',by:old?.by||me.id,created:old?.created||now,updated:now,updatedBy:me.id})}
  catch(e){setCur(prev);throw e}
  if(location.hash.slice(1)!==id)location.hash=id;
  return true;
}
const nextTab=()=>Math.max(tab,...Object.keys(tabs).map(Number))+1;
const addNote=(id,t)=>db.doc(`designs/${id}/notes/${newId()}`).set({text:str(t.trim(),600),by:me.id,at:Date.now()});
function load(s,n,c,step=true){                                   // put a design in the editor; Undo brings back what was there
  if(step){hist.push(snap());if(hist.length>50)hist.shift();tab=nextTab()}
  change.key=0;st=s;name=n;open=null;fresh=canon(s);setCur(c);draw();save();drawDesign();render();
}
async function leave(){                                           // false means stay
  if(!dirty())return true;
  const a=await ask('Save your changes first?',cur?`“${cur.name}” has changes you haven’t saved.`:'The email you’re working on isn’t saved.',state==='on'?[['save','Save'],['drop','Don’t save']]:[['drop','Continue without saving']]);
  if(a==='save'){let ok=false;await work(async()=>{ok=await write()});return ok}
  return a==='drop';
}
const asCur=(id,d)=>({id,rev:d.rev,key:d.key,name:d.name});
async function openDesign(id){
  if(cur?.id===id&&!dirty()){showPane('edit');return}
  if(!await leave())return;const d=docs.get(id);if(!d)return;
  said='';load(tidy(d.st),d.name,asCur(id,d));if(location.hash.slice(1)!==id)location.hash=id;showPane('edit');
}
async function startNew(p){if(!await leave())return;said='';load(fromPreset(p),'',null);if(location.hash.length>1)location.hash='';showPane('edit')}
async function copyOf(id){if(!await leave())return;const d=id===cur?.id?{st,name}:docs.get(id);if(!d)return;said='';const s=tidy(d.st);load(s,str(d.name+' (copy)',80),null);if(location.hash.length>1)location.hash='';showPane('edit');$('dname').focus();$('dname').select()}
async function remove(id){const d=docs.get(id);if(!d||!await ask(`Delete “${d.name}”?`,'This can’t be undone.',[['yes','Delete']]))return;
  await work(async()=>{const n=await db.collection(`designs/${id}/notes`).get();for(const x of n.docs)await db.doc(`designs/${id}/notes/${x.id}`).delete();if(me.isOwner&&oks.has(id))await db.doc('approvals/'+id).delete();await db.doc('designs/'+id).delete()})}
async function shareLink(){const u=LINK+'#'+cur.id;try{await navigator.clipboard.writeText(u);say('Link copied. Send it to whoever needs to see this design.')}catch{say('Copy this link: '+u)}}
const ACT={
  approve:()=>work(async()=>{
    if((!cur||dirty())&&!await write('draft'))return;
    const id=cur.id,key=canon(st),{rows,...rest}=st;
    await db.doc('approvals/'+id).set({key,name,html:build(st),st:{...rest,rows:rows.map(({id,...r})=>r)},at:Date.now(),by:me.id});
    await db.doc('designs/'+id).update({status:'draft'});}),
  review:()=>work(async()=>{if(await write('review'))said='Sent for review. Copy the link and message it to your reviewer, as they won’t be notified.'}),
  back:async()=>{if(!await ask('What needs changing?','Your note stays with the design.',[['ok','Send note']],true))return;const t=$('askN').value,id=cur.id;await work(async()=>{await addNote(id,t);await db.doc('designs/'+id).update({status:'changes'})})},
  restore:()=>{const a=oks.get(cur.id),s=tidy(a?.st);if(s)change(()=>{st=s;name=a.name;open=null})},
  link:shareLink, dup:()=>copyOf(cur.id)};
$('dacts').onclick=e=>{const a=e.target.closest('[data-a]')?.dataset.a;if(a&&!busy)ACT[a]()};
$('save').onclick=()=>work(()=>write());
$('fresh').onclick=()=>startNew(PRESETS[1]);
$('pane').onclick=e=>{if(e.target.dataset.v)showPane(e.target.dataset.v)};
$('dname').oninput=e=>{said='';change(()=>name=e.target.value,'dname')};
$('list').onclick=e=>{const id=e.target.closest('[data-d]')?.dataset.d,b=e.target.closest('button');if(!id||!b||busy)return;b.dataset.a==='del'?remove(id):b.dataset.a==='dup'?copyOf(id):openDesign(id)};
$('nform').onsubmit=e=>{e.preventDefault();const t=$('note').value,id=cur?.id;if(!t.trim()||!id||busy)return;work(async()=>{await addNote(id,t);$('note').value=''})};
addEventListener('hashchange',()=>{const id=location.hash.slice(1);if(id&&id!==cur?.id){want=id;follow()}});
function follow(){                                                // a link to one design, once the list has arrived
  if(!want||!loadedDocs)return;const id=want;want='';
  if(docs.has(id))openDesign(id);else say('That design isn’t here. It may have been deleted.');
}
async function learnNames(){
  const ids=[...new Set([...[...docs.values()].flatMap(d=>[d.by,d.updatedBy]),...notes.map(n=>n.by)].filter(x=>typeof x==='string'&&x))];if(!user||!ids.length)return;
  const p=await user.profiles(ids);let c=false;for(const i of ids){const n=p[i]?.name||'';if(people[i]!==n){people[i]=n;c=true}}if(c)drawDesign();
}
function watchNotes(){
  const id=cur?.id||'';if(!db||id===noteFor)return;noteOff?.();noteOff=null;noteFor=id;notes=[];$('note').value='';
  if(id)noteOff=db.collection(`designs/${id}/notes`).onSnapshot(s=>{notes=s.docs.map(x=>x.data()).filter(n=>n&&typeof n.text==='string').sort((a,b)=>a.at-b.at).slice(-50);drawDesign();learnNames()},()=>{});
}
async function connect(){
  if(!window.claude?.use){state='off';drawDesign();return}
  [db,user]=await Promise.all([window.claude.use('db'),window.claude.use('user')]);
  if(user){const m=await user.me();me={id:m.id,isOwner:m.isOwner}}
  if(!db){state='off';drawDesign();return}
  if(user&&await user.can('data.write')===false){state='read';drawDesign();return}
  state='on';drawDesign();
  const slow=setTimeout(()=>{if(!loadedDocs){state='slow';drawDesign()}},10000);
  const dead=()=>{clearTimeout(slow);state='off';drawDesign()};
  db.collection('designs').onSnapshot(s=>{
    const had=cur&&docs.has(cur.id),m=new Map();
    for(const x of s.docs){const d=x.data(),t=tidy(d?.st);if(t)m.set(x.id,{...d,name:str(d.name,80)||'Untitled email',st:t,key:canon(t),updated:+d.updated||0})}
    docs=m;if(!s.metadata.fromCache){loadedDocs=true;clearTimeout(slow);if(state==='slow')state='on'}
    const d=cur&&docs.get(cur.id);if(d&&d.status!==seen){seen=d.status;if(d.updatedBy===me.id&&d.status==='changes')said=''}
    if(d&&d.rev!==cur.rev&&!dirty()&&!busy){const w=nameOf(d.updatedBy);load(tidy(d.st),d.name,asCur(cur.id,d),false);said=`Updated with ${w==='Someone'?'the':w==='you'?'your':w+'’s'} latest changes.`}
    else if(!d&&had&&!s.metadata.fromCache&&!busy){setCur(null);said='This design was deleted. Save to keep your copy.'}
    drawDesign();learnNames();follow();
  },dead);
  db.collection('approvals').onSnapshot(s=>{oks=new Map(s.docs.map(x=>[x.id,x.data()]).filter(([,a])=>typeof a?.html==='string'));drawDesign()},dead);
  watchNotes();
}

function start(d){
  let s=d?.st,x=d?.x;if(!s)try{s=JSON.parse(localStorage.getItem('binge-local-1'));x=JSON.parse(localStorage.getItem('binge-local-2'))}catch{}
  const old=s&&s.v!==2;s=tidy(s);if(s){st=s;if(old&&x?.cur)x.cur.key=canon(s)}
  fresh=typeof x?.fresh==='string'?x.fresh:canon(fromPreset(PRESETS[1]));name=str(x?.name,80);if(s&&x?.cur?.id)cur=tabs[tab]=x.cur;
  want=location.hash.slice(1);if(want===cur?.id)want='';
  document.body.dataset.tab='build';if(innerWidth<900)dev='mobile';
  draw();show();showPane('edit');drawDesign();render();connect();
}
const hot=window.claude?.hot;hot?.snapshot?.(()=>({st,x:{cur,name,fresh}}));
hot?.ready?hot.ready(start):start(hot?.data);

}
