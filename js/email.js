// The email itself: templates, the Liquid that goes to Braze, and the preview. Nothing here touches the page.
window.EMAIL=(()=>{
const B=window.BLOCKS, S=window.SAMPLE;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const SRC={
 mine:{name:'Chosen by me',note:'hand-picked titles',list:'',title:'Worth a look'},
 for_you:{name:'Personalised for each person',note:'shows_for_you',list:'for_you',back:'top_list',title:'More for you'},
 trending:{name:'Trending shows',note:'shows_trending',list:'ai_trending',back:'trend_list',title:'Trending now'},
 top_shows:{name:'Most watched shows',note:'top_shows',list:'top_list',title:'Most watched shows'},
 top_movies:{name:'Most watched movies',note:'top_movies',list:'movie_list',title:'Most watched movies'}};
const TEMPLATES=[                                               // complete starting points, shown in the library
 {name:'Spotlight',note:'One title, lit by its own colour',s:{hero:'11',rows:[['01','mine'],['btn']]}},
 {name:'Weekly picks',note:'Three favourites, then more',s:{hero:'03',rows:[['02','mine'],['btn']]}},
 {name:'Cinematic',note:'Full-width artwork for a big launch',s:{hero:'06',rows:[['01','mine'],['btn']]}},
 {name:'Editorial',note:'White page, with room for words',s:{hero:'04',rows:[['04','mine'],['btn']]}},
 {name:'Top five',note:'A feature and a ranked list',s:{hero:'09',rows:[['07','top_shows'],['btn']]}},
 {name:'Show colour',note:'Poster and story, side by side',s:{hero:'10',rows:[['05','mine'],['btn']]}},
 {name:'Personalised',note:'Fills itself for each person',s:{hero:'03',hsrc:'for_you',rows:[['08','trending'],['btn']]}},
 {name:'Gradient',note:'Bold, with one clear message',s:{hero:'01',rows:[['btn']]}},
 {name:'Message',note:'Starts with words, then titles',s:{hero:'20',rows:[['01','mine'],['btn']]}}];
const bx=(x,y,w,h)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}"/>`;
const ICON={'01':bx(3,9,9,20)+bx(14.5,9,9,20)+bx(26,9,9,20),'02':bx(3,8,15,10)+bx(20,8,15,10)+bx(3,20,15,10)+bx(20,20,15,10),'03':bx(3,12,15,14)+bx(20,12,7,14)+bx(28,12,7,14),
 '04':bx(4,4,7,9)+bx(14,6,18,2.5)+bx(14,10,11,2)+bx(4,15,7,9)+bx(14,17,18,2.5)+bx(14,21,11,2)+bx(4,26,7,9)+bx(14,28,18,2.5)+bx(14,32,11,2),'05':bx(3,8,15,11)+bx(20,8,15,11)+bx(3,22,13,2.5)+bx(20,22,13,2.5)+bx(3,27,9,2)+bx(20,27,9,2),
 '06':bx(3,10,18,17)+bx(24,12,11,2.5)+bx(24,17,8,2)+bx(24,22,8,4),'07':'<text x="2" y="13" font-size="11" font-weight="700">1</text><text x="2" y="24" font-size="11" font-weight="700">2</text><text x="2" y="35" font-size="11" font-weight="700">3</text>'+bx(11,4,11,9)+bx(25,7,10,2.5)+bx(11,15,11,9)+bx(25,18,10,2.5)+bx(11,26,11,9)+bx(25,29,10,2.5),
 '08':[4,20].map(y=>bx(5,y,8,14)+bx(15,y,8,14)+bx(25,y,8,14)).join(''),'09':bx(3,11,8,15)+bx(13,14,5,2.5)+bx(13,19,4,2)+bx(21,11,8,15)+bx(31,14,5,2.5)+bx(31,19,4,2),'11':bx(4,5,30,17)+bx(4,25,20,2.5)+bx(4,30,26,2),'text':bx(3,8,23,4.5)+bx(3,17,32,2)+bx(3,22,32,2)+bx(3,27,21,2),'btn':'<rect x="3" y="13" width="32" height="12" rx="3"/>'};
const lay=id=>`<svg class="lay" viewBox="0 0 38 38" aria-hidden="true">${ICON[id]}</svg>`;
const heroOf=id=>B.heroes.find(h=>h.id===id), rowOf=id=>B.rows.find(r=>r.id===id), headOf=id=>B.headers.find(h=>h.id===id), nOf=r=>rowOf(r.layout)?.n||0;
const heroN=s=>{const h=heroOf(s.hero);return h.text?+(s.art===true):h.n};   // titles the hero needs. Artwork is optional on the text-first hero
const SHOW={cls:'Classification',genre:'Genre',promo:'Editorial line',desc:'Description'};
let uid=1;
const mkRow=([layout,src])=>layout==='btn'?{id:uid++,layout,text:'See everything on BINGE',link:'',look:'outline'}:layout==='text'?{id:uid++,layout,title:'',body:'',btn:false,cta:'',link:'',align:'left',look:'plain',size:null}:{id:uid++,layout,src,title:rowOf(layout).title||SRC[src].title,on:true,size:null,show:null,picks:[]};
const fromTemplate=p=>({v:2,cat:'binge_shows_movies_ranked',theme:null,hdr:{id:'none',text:'For {name}',on:true,size:null},hsrc:'mine',hline:heroOf(p.s.hero).headline,hlOn:null,hs:null,ts:null,logo:heroOf(p.s.hero).pair.place,mark:null,auto:true,show:null,hcta:'',hlink:'',hbtn:true,body:'',align:'left',art:false,hbg:null,pre:'',camp:'binge_email',picks:[],...p.s,rows:p.s.rows.map(mkRow)});
// each design has its own defaults; a choice of null means "as designed"
const opt={theme:s=>{const h=heroOf(s.hero);return !h.light?'dark':s.theme??(h.white?'light':'dark')}, bg:s=>{const b=heroOf(s.hero).bgs||[''];return b.includes(s.hbg)?s.hbg:b[0]}, logo:s=>s.logo==='none'?'none':(pairOf(s).pos||['left','center']).includes(s.logo)?s.logo:pairOf(s).place, mark:s=>{const m=pairOf(s).marks;return m.includes(s.mark)?s.mark:m[0]}, hl:s=>s.hlOn??!heroOf(s.hero).off, hs:s=>s.hs??heroOf(s.hero).hs, ts:s=>s.ts??heroOf(s.hero).ts, show:s=>heroOf(s.hero).text?[]:s.show??heroOf(s.hero).show, hz:s=>s.hdr.size??headOf(s.hdr.id).size, rs:r=>r.size??(r.layout==='text'?28:22), rshow:r=>(r.show??rowOf(r.layout).can).filter(k=>rowOf(r.layout).can.includes(k))};
// which logo and bars suit the hero as it is now: two designs change with their background
function pairOf(s){
  const h=heroOf(s.hero),bg=opt.bg(s);
  if(h.text)return {...heroOf(bg==='gradient'?'01':opt.theme(s)==='light'?'04':'08').pair,place:s.align==='center'?'center':'left'};
  return h.id==='09'&&bg==='plain'?heroOf('08').pair:h.pair;
}

/* ---- put the email together ---- */
const O='{%',E='%}';
const clean=(s,n)=>s.replace(/[^\w-]/g,'_')||n;                    // names used inside Liquid
const text=s=>esc(s.replace(/\{name\}/gi,'\u0001').replace(/[{}%]/g,'')).replace(/\u0001/g,'{{ who }}').trim();
const lines=s=>text(String(s||'')).replace(/\s*\n\s*\n\s*/g,'<br><br>').replace(/\s*\n\s*/g,'<br>');   // a message keeps its line breaks
const loop=(list,cond,body)=>B.loop.replace('LIST',()=>list).replace('COND',()=>cond+' and').replace('BODY',()=>body);
const plain=v=>String(v??'').replace(/[{}<>]/g,'').replace(/~~|\^\^/g,' ').replace(/\s+/g,' ').trim();
const frame=(w,h)=>{const m=Math.min(w,h),c=m/420;return 'data:image/svg+xml,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}"><rect width="100%" height="100%" fill="#22313b"/><rect x="${6*c}" y="${6*c}" width="${w-12*c}" height="${h-12*c}" rx="${14*c}" fill="none" stroke="#5f7482" stroke-width="${2.5*c}" stroke-dasharray="${11*c} ${9*c}"/><g transform="translate(${w/2} ${h/2}) scale(${c})"><circle r="34" cy="-20" fill="#f9fafa"/><path d="M-13 -20H13M0 -33V-7" stroke="#0c161c" stroke-width="5" stroke-linecap="round"/><text y="54" text-anchor="middle" font-family="Helvetica Neue,Arial,sans-serif" font-size="27" font-weight="700" fill="#e7edf0">Add a title</text></g></svg>`)};
const BLANK={title:'Show title',link:'',poster:frame(420,630),tile:frame(1104,621),land:frame(1400,788),mob:frame(750,980),syn:'The description appears here once you add a title.',cls:'M',genre:'Genre',promo:'Editorial line',c1:''};
const slots=(picks,n)=>Array.from({length:n},(_,i)=>picks?.[i]||null);
const record=(p,link,hero)=>[plain(p.title),link,p.poster,p.tile,...(hero?[p.land||p.tile,p.mob||p.poster]:[]),plain(p.syn),plain(p.cls),plain(p.genre),plain(p.promo),...(hero?['0',p.c1]:[]),'end'].join('~~')+'^^';
function records(picks,n,where,hero,show){                       // show = the preview, where empty frames are drawn and links point back at the frame
  return slots(picks,n).map((p,i)=>p?record(p,show?`#slot-${where}-${i}`:p.link+'{{ utm }}',hero):show?record(BLANK,`#slot-${where}-${i}`,hero):'').join('');
}
const goodLink=u=>/^https?:\/\/[^\s"'<>{}]+$/i.test(u.trim());
const hrefOf=r=>{const u=(r.link||'').trim();return goodLink(u)?esc(u)+(u.includes('?')||u.includes('#')?'':'{{ utm }}'):B.HOME};
const opensApp=r=>{const u=(r.link||'').trim();if(!goodLink(u))return true;try{return /^(www\.)?binge\.com\.au$/.test(new URL(u).hostname)}catch{return false}};   // no usable link means the BINGE home page; help.binge.com.au is not in the app
const FIRST='{{ title }}{% if promo != blank %}: {{ promo }}{% endif %}. More to watch on BINGE.';
const short=(v,n=140)=>{const x=String(v||'').replace(/\s+/g,' ').trim();return x.length<=n?x:x.slice(0,n).replace(/\s+\S*$/,'')+'…'};
const wordsFirst=s=>short(s.body)||short(s.hline)||heroOf(s.hero).headline;
const preview1=s=>s.pre?.trim()?text(s.pre):heroOf(s.hero).text?text(wordsFirst(s)):FIRST;      // the line an inbox shows after the subject
function autoPre(s){                                             // the same line in plain words, for the editor
  if(heroOf(s.hero).text)return wordsFirst(s);const p=s.hsrc==='mine'&&s.picks?.[0],c=p&&plain(p.promo);
  return (p?plain(p.title)+(c?': '+c[0].toUpperCase()+c.slice(1):''):s.hsrc==='mine'?'Show title: editorial line':'Each person’s first title')+'. More to watch on BINGE.';
}
const wordy=r=>!!(r.title?.trim()||r.body?.trim()||r.btn);        // a text section with nothing in it is left out of the email
function build(st,show){                                          // show = the editor's canvas: marks each block and each piece of text you can click
  const ed=(k,x)=>show&&x?`<span data-e="${k}">${x}</span>`:x, mark=k=>show?`<!--@${k}-->`:'';
  const hint=(k,x,ph)=>x?ed(k,x):show?`<span data-e="${k}" data-ph style="opacity:.55;">${ph}</span>`:'';
  const h=heroOf(st.hero), n=heroN(st), light=opt.theme(st)==='light', t=light?B.LIGHT:B.DARK, used=new Set(), cat=clean(st.cat,'catalog'), css=new Set(), fx=new Map();
  const need=k=>{if(k&&k!=='mine')used.add(SRC[k].list);if(SRC[k]?.back)used.add(SRC[k].back)};
  const mine=[...(st.hsrc==='mine'?slots(st.picks,n):[]),...st.rows.flatMap(r=>r.src==='mine'?slots(r.picks,nOf(r)):[])].filter(Boolean);
  const skip=x=>mine.length?x.replaceAll('{%- unless used contains idkey -%}',"{%- assign aid = item.deep_link | append: '' | split: '/' | last -%}{%- unless used contains idkey or picked contains aid -%}"):x;
  if(n)need(st.hsrc);st.rows.forEach(r=>need(r.src));
  const LOAD={for_you:`${O} assign for_you = {{product_recommendation.$`+`{shows_for_you}}} ${E}`,ai_trending:`${O} assign ai_trending = {{product_recommendation.$`+`{shows_trending}}} ${E}`};
  const sel=(v,s)=>`${O} catalog_selection_items ${cat} ${s} ${E}\n${O} assign ${v} = items ${E}`;
  LOAD.top_list=sel('top_list','top_shows');LOAD.trend_list=sel('trend_list','trending_shows');LOAD.movie_list=sel('movie_list','top_movies');
  const hs=SRC[st.hsrc], personal=n>0&&st.hsrc==='for_you';
  let pick=!n?'':st.hsrc==='mine'?`${O}- capture pool_str -${E}${records(st.picks,n,'h',true,show)}${O}- endcapture -${E}\n${O} assign n = ${show?n:slots(st.picks,n).filter(Boolean).length} ${E}\n`:loop(hs.list,`n < ${n}`,B.heroRecord)+'\n'+(personal?`${O} if n > 0 ${E}${O} assign personal = true ${E}${O} endif ${E}\n`:'');
  if(n&&hs.back)pick+=loop(hs.back,`n < ${n}`,B.heroRecord)+'\n';
  let rowSel='', rowHtml='', shown=new Set(opt.show(st));
  st.rows.forEach((r,i)=>{
    if(r.layout==='btn'){rowHtml+=`${mark('r'+r.id)}<!-- BUTTON -->\n${B.longBtn({look:r.look,label:ed('r'+r.id+'.text',text(r.text)||'See everything on BINGE'),href:show?'#':hrefOf(r),app:opensApp(r),tight:st.rows[i-1]?.layout==='btn'},t)}\n`;return}
    if(r.layout==='text'){
      const k='r'+r.id;if(!show&&!wordy(r))return;
      rowHtml+=`${mark(k)}<!-- TEXT -->\n${B.textRow({look:r.look,align:r.align,size:opt.rs(r),title:hint(k+'.title',text(r.title),'Add a heading'),body:hint(k+'.body',lines(r.body),'Add a message'),btn:r.btn?{label:ed(k+'.cta',text(r.cta)||'Explore BINGE'),href:show?'#':hrefOf(r),app:opensApp(r)}:null},t,{css})}\n`;return}
    const L=rowOf(r.layout), s=SRC[r.src], v='row'+(i+1), rec=B.rowRecord.replaceAll('LISTNAME',v+'_str'), on=opt.rshow(r);
    on.forEach(k=>shown.add(k));
    if(r.src==='mine')rowSel+=`\n${O} comment ${E} ROW ${i+1}: hand-picked titles ${O} endcomment ${E}\n${O}- capture ${v}_str -${E}${records(r.picks,L.n,'r'+r.id,false,show)}${O}- endcapture -${E}\n`;
    else{rowSel+=`\n${O} comment ${E} ROW ${i+1}: ${L.n} from ${s.note}${s.back?', gaps filled from '+(s.back==='top_list'?'top_shows':'trending_shows'):''} ${O} endcomment ${E}\n${O}- assign n = 0 -${E}${O}- assign ${v}_str = '' -${E}\n`+loop(s.list,`n < ${L.n}`,rec)+'\n';
    if(r.src==='for_you')rowSel+=`${O}- assign ${v}_ok = false -${E}${O}- if n > 0 -${E}${O}- assign ${v}_ok = true -${E}${O}- endif -${E}\n`;
    if(s.back)rowSel+=loop(s.back,`n < ${L.n}`,rec)+'\n';}
    rowSel+=`${O}- assign ${v} = ${v}_str | split: '^^' -${E}\n`;
    const x=ed('r'+r.id+'.title',text(r.title)||SRC[r.src].title), tt=r.src==='for_you'?`${O} if ${v}_ok ${E}${x}${O} else ${E}More people are watching${O} endif ${E}`:x, z=opt.rs(r);
    const head=r.on===false?'':B.sized({css},tt,z,{tag:'h2',w:z>=28?800:700,c:t.ink,bot:16});
    rowHtml+=`${mark('r'+r.id)}<!-- ROW ${i+1}: ${L.name} -->\n${B.section(v,head,L.html(v,Object.fromEntries(on.map(k=>[k,1])),t,{css}),{t})}\n`;
  });
  const hd=headOf(st.hdr.id), hx=ed('hdr.text',text(st.hdr.text));
  const top=hd.html?`${mark('logo')}<!-- HEADER ${hd.id}: ${hd.name} -->\n${hd.html({css,on:st.hdr.on,text:hx,size:opt.hz(st)})}\n`:'';
  const hl=opt.hl(st)?ed('hline',text(st.hline)||text(h.headline)):'';
  const c={css,fx,hl:hl&&personal&&!h.text?`${O} if personal ${E}${hl}${O} else ${E}Most watched this week${O} endif ${E}`:hl,hs:opt.hs(st),ts:opt.ts(st),logo:opt.logo(st),mark:opt.mark(st),sh:Object.fromEntries(opt.show(st).map(k=>[k,1])),t,bg:opt.bg(st)};
  if(h.text){const own=n>0&&!st.hlink?.trim(),to={link:st.hlink};       // the button opens the title when there is one, unless it has its own link
    Object.assign(c,{align:st.align==='center'?'center':'left',art:n>0,body:hint('body',lines(st.body),'Add a message'),btn:st.hbtn===false?null:own?{label:'{{ cta }}',href:'{{ link }}'}:{label:ed('hcta',text(st.hcta)||'Explore BINGE'),href:show?'#':hrefOf(to),app:opensApp(to)}})}
  let heroHtml=h.html(c).replaceAll('@@H@@','');
  if(show){const own=st.hsrc==='mine'&&st.picks[0];heroHtml=heroHtml.replaceAll('>{{ cta }}</a>',`>${ed('hcta','{{ cta }}')}</a>`);
    if(own)for(const k of ['promo','syn'])heroHtml=heroHtml.replaceAll(`>{{ ${k} }}</p>`,`>${ed('p.'+k,`{{ ${k} }}`)}</p>`)}
  const body=`${top}${mark('hero')}<!-- HERO-${h.id}: ${h.name} -->\n${heroHtml}\n${rowHtml}${mark('foot')}<!-- FOOTER -->\n${B.footer(t).replace('@@CLASS@@',shown.has('cls')?' Classifications shown are Australian classifications.':'')}`;
  const page=B.page(css,fx,body,preview1(st),t.bg);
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

${n?`${O} comment ${E} HERO: ${n} from ${hs.note} ${O} endcomment ${E}
${pick}${O} if n < ${n} ${E}${O} abort_message('Not enough titles for the hero') ${E}${O} endif ${E}
${O} assign pool = pool_str | split: '^^' ${E}
${B.unpack(n)}`:`${O} comment ${E} HERO: text only ${O} endcomment ${E}
`}${n&&st.hcta.trim()?`${O} capture cta ${E}${text(st.hcta)}${O} endcapture ${E}\n`:''}${/\{\{ (line_dark|line_light|band|band_ink|deep|soft) \}\}/.test(page)?`${O} comment ${E} colours worked out from the show colour ${O} endcomment ${E}\n${B.colours}`:''}${rowSel}
${page}`);
}

/* ---- preview the same HTML with sample shows ---- */
const engine=new liquidjs.Liquid({jsTruthy:false});
const pickList=k=>S.lists[k].map(i=>({kids:'',title_leaves:'',synopsis_long:'',...S.titles[i]}));
const LOCAL={logo:IMG['logo.png'],logo_white:IMG['logo_white.png'],logo_gradient:IMG['logo_gradient.png'],binge_gradient:IMG['binge_gradient.jpg'],soft_fade:IMG['soft_fade.png'],soft_glow:IMG['soft_glow.png']};
async function preview(st,person='full'){                         // the finished page as one person would get it
  let t=build(st,true).replace(/\{% abort_message\(.*?\) %\}/g,'').replace(/\{\{product_recommendation\.\$\{(\w+)\}\}\}/g,'$1')
    .replace(/\{% catalog_selection_items \S+ (\w+) %\}/g,'{% assign items = $1 %}')
    .replace(/\{\{\$\{first_name\} \| default: ''\}\}/g,'{{ first }}').replace(/\{\{\$\{\w+\}\}\}/g,'#');
  for(const k in LOCAL)t=t.replace(new RegExp(`(assign ${k} = ')[^']*'`),`$1${LOCAL[k]}'`);
  const no=person==='norecs', d={first:person==='noname'?'':'Hugo'};
  for(const k in S.lists)d[k]=no&&k==='shows_for_you'?[]:pickList(k);
  const out=await engine.parseAndRender(t,d);return out.slice(Math.max(0,out.indexOf('<!doctype')));
}

/* ---- opening and comparing saved designs ---- */
const own=(o,k)=>typeof k==='string'&&Object.hasOwn(o,k), str=(v,n)=>String(v??'').slice(0,n);
const keyOf=a=>(a||[]).map(p=>p?[p.id,p.promo,p.syn,p.link]:0).join('|').replace(/[0|]+$/,'');
const extra=s=>{const x=[s.pre||'',s.body||'',s.hlink||'',s.hbtn!==false,s.art===true,s.align||'left',s.hbg||''];return x.join('|')==='|||true|false|left|'?[]:[x]};   // newer settings, only when used, so older designs compare as before
const canon=s=>JSON.stringify([s.hdr.id,s.hdr.text,s.hdr.on,s.hdr.size,s.hero,s.hsrc,s.hline,s.hlOn,s.hs,s.ts,s.logo,s.show,s.hcta,s.theme??opt.theme(s),s.camp,s.cat,s.rows.map(({id,picks,...r})=>[r.layout,r.src,r.title,r.on,r.size,r.show,r.text,r.link,r.look,keyOf(picks),...(r.layout==='text'?[r.body,r.btn,r.cta,r.align]:[])]),keyOf(s.picks),...(s.mark?[s.mark]:[]),...extra(s)]);
const tidyPicks=a=>(Array.isArray(a)?a:[]).slice(0,6).map(p=>p&&typeof p==='object'&&/^\w+$/.test(p.id)&&/^https:\/\/binge\.com\.au\//.test(p.link)&&[p.poster,p.tile].every(u=>/^https:\/\/image\.discovery\.indazn\.com\//.test(u))?Object.fromEntries(['id','title','type','link','poster','tile','land','mob','syn','cls','genre','promo','c1'].map(k=>[k,str(p[k],400)])):null);
const px=v=>Number.isFinite(v)&&v>=12&&v<=72?Math.round(v):null, tick=v=>typeof v==='boolean'?v:null, some=(a,can)=>Array.isArray(a)?can.filter(k=>a.includes(k)):null;
const WAS={feature:['01','01','none'],overlap:['03','none','center'],card:['09','05','none'],fade:['06','none','left'],wash:['10','none','left'],spotlight:['11','none','left']}, WASROW={pair:'09',three:'01',grid:'02',trio:'03',side:'04',wide:'06'};
function older(s){                                                 // designs saved by the first version
  if(!s||s.v===2||!own(WAS,s.hero)||!Array.isArray(s.rows))return s;const [hero,hd,logo]=WAS[s.hero];
  return {...s,v:2,hero,logo,hlOn:true,hdr:{id:hd,text:'For {name}',on:false},rows:[...s.rows.map(r=>({...r,layout:own(WASROW,r?.layout)?WASROW[r.layout]:r?.layout})),{layout:'btn',text:'See everything on BINGE',link:'',look:'grey'}]};
}
function tidy(s){                                                  // keep only what the builder knows
  s=older(s);
  if(!s||!heroOf(s.hero)||!own(SRC,s.hsrc)||!Array.isArray(s.rows)||!s.rows.every(r=>r&&(r.layout==='btn'||r.layout==='text'||rowOf(r.layout)&&own(SRC,r.src))))return null;
  const d=s.hdr||{};
  return {v:2,hero:s.hero,hsrc:s.hsrc,hline:str(s.hline,60),hlOn:tick(s.hlOn),hs:px(s.hs),ts:px(s.ts),logo:['left','center'].includes(s.logo)?s.logo:'none',mark:['white','tile','colour'].includes(s.mark)?s.mark:null,auto:s.auto===true,show:some(s.show,Object.keys(SHOW)),hcta:str(s.hcta,30),hlink:str(s.hlink,400),hbtn:s.hbtn!==false,body:str(s.body,500),align:s.align==='center'?'center':'left',art:s.art===true,hbg:['plain','gradient'].includes(s.hbg)?s.hbg:null,pre:str(s.pre,140),
    theme:s.theme==='light'?'light':s.theme==='dark'&&heroOf(s.hero).white?'dark':null,camp:str(s.camp,60),cat:str(s.cat,100),
    hdr:{id:headOf(d.id)?d.id:'none',text:str(d.text,60),on:d.on!==false,size:px(d.size)},
    rows:s.rows.slice(0,8).map(r=>r.layout==='btn'?{id:uid++,layout:'btn',text:str(r.text,60),link:str(r.link,400),look:own(B.LOOKS,r.look)?r.look:'outline'}:r.layout==='text'?{id:uid++,layout:'text',title:str(r.title,60),body:str(r.body,500),btn:r.btn===true,cta:str(r.cta,30),link:str(r.link,400),align:r.align==='center'?'center':'left',look:own(B.TEXTLOOKS,r.look)?r.look:'plain',size:px(r.size)}:{id:uid++,layout:r.layout,src:r.src,title:str(r.title,50),on:r.on!==false,size:px(r.size),show:some(r.show,Object.keys(SHOW)),picks:tidyPicks(r.picks)}),picks:tidyPicks(s.picks)};
}

/* ---- helpers for the editor ---- */
const gaps=s=>[...(s.hsrc==='mine'?slots(s.picks,heroN(s)).map((p,i)=>[p,'h-'+i]):[]),...s.rows.flatMap(r=>r.src==='mine'?slots(r.picks,nOf(r)).map((p,i)=>[p,`r${r.id}-${i}`]):[])].filter(([p])=>!p).map(x=>x[1]);
const kb=page=>Math.max(1,Math.round(new Blob([page.replace(/data:image[^'")]+/g,'x'.repeat(130)).replace(/<!--@\w+-->|<span data-e="[^"]*"[^>]*>/g,'')]).size/1024));
/* sample titles stand in for empty frames in the design galleries, never in a real email */
const POOL=Object.entries(S.titles).map(([k,t])=>({id:'sample'+k,title:t.title,type:'Show',link:t.deep_link,poster:t.poster_url,tile:t.tile_url,land:t.hero_landscape_url,mob:t.hero_mobile_url,syn:t.synopsis_short,cls:t.classification,genre:t.primary_genre,promo:t.promo_line,c1:/^#[0-9a-f]{6}$/i.test(t.colour_main||'')?t.colour_main:''}));
function sampled(s,from=0){let i=from;const fill=(a,n)=>slots(a,n).map(p=>p||POOL[i++%POOL.length]);
  return {...s,...(heroOf(s.hero).text&&!s.body?{body:'A short message goes here, before any artwork. Say what’s new and why it’s worth a look.'}:{}),picks:s.hsrc==='mine'?fill(s.picks,heroN(s)):s.picks,rows:s.rows.map(r=>r.src==='mine'?{...r,picks:fill(r.picks,nOf(r))}:r)}}
/* logo: 'hero', 'bar', 'both' or 'none' */
const logoAt=s=>s.hdr.id!=='none'?(s.logo!=='none'?'both':'bar'):s.logo!=='none'?'hero':'none';
function setHero(s,id){                                            // switch design, keeping wording the person wrote and matching the logo if it's on automatic
  const old=heroOf(s.hero),nw=heroOf(id);if(s.hline===old.headline||!s.hline)s.hline=nw.headline;
  s.hero=nw.id;s.hlOn=s.hs=s.ts=s.show=s.mark=s.hbg=null;if(s.auto)matchLogo(s);return s;
}
function matchLogo(s){s.auto=true;s.hdr.id='none';s.logo=pairOf(s).place;s.mark=null;return s}

return {esc,SRC,SHOW,TEMPLATES,ICON,mkRow,fromTemplate,heroOf,rowOf,headOf,nOf,heroN,pairOf,opt,wordy,autoPre,build,preview,slots,plain,goodLink,canon,tidy,str,gaps,kb,sampled,logoAt,setHero,matchLogo};
})();
