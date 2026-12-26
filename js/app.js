// The editor: sections on the left, the live email in the middle, settings for the selected section on the right.
{
const $=i=>document.getElementById(i), B=window.BLOCKS, M=window.EMAIL;
const {esc,SRC,SHOW,TEMPLATES,ICON,mkRow,heroOf,rowOf,headOf,nOf,heroN,pairOf,opt,slots,plain,goodLink,canon,tidy,str,sampled,logoAt}=M;
let st=M.fromTemplate(TEMPLATES[0]), name='', cur=null, tab=1, tabs={}, fresh='', hist=[], fut=[], dev='desktop', person='full', html='', job=0, sel='hero', size=0;

/* ---- small parts ---- */
const P={undo:'M9 14L4 9l5-5M4 9h10a6 6 0 010 12h-3',redo:'M15 14l5-5-5-5M20 9H10a6 6 0 000 12h3',code:'M8 7l-5 5 5 5M16 7l5 5-5 5',x:'M6 6l12 12M18 6L6 18',up:'M6 15l6-6 6 6',down:'M6 9l6 6 6-6',prev:'M15 6l-6 6 6 6',next:'M9 6l6 6-6 6',plus:'M12 5v14M5 12h14',
 copy:'M9 9h11v11H9zM5 15H4V4h11v1',bin:'M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13',grid:'M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z',desk:'M3 5h18v11H3zM9 20h6M12 16v4',phone:'M8 3h8a1 1 0 011 1v16a1 1 0 01-1 1H8a1 1 0 01-1-1V4a1 1 0 011-1zM11 18h2',both:'M3 5h12v10H3zM6 19h6M17 8h4v11h-4z',
 grip:'M9 6h.01M15 6h.01M9 12h.01M15 12h.01M9 18h.01M15 18h.01',warn:'M12 4l9 16H3zM12 10v4M12 17h.01',reset:'M4 5v5h5M4.6 10A8 8 0 1112 20',logo:'M4 6h16v5H4zM4 15h9',foot:'M4 5h16M4 14h16v5H4z',tick:'M5 12l5 5 9-10',mail:'M3 6h18v12H3zM3 7l9 7 9-7'};
const ic=k=>`<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="${P[k]}"/></svg>`;
const lay=id=>`<svg class="lay" viewBox="0 0 38 38" aria-hidden="true">${ICON[id]}</svg>`;
const put=(el,h)=>{if(el.dataset.h===h)return;const f=el.contains(document.activeElement)?document.activeElement.id:'';el.dataset.h=h;el.innerHTML=h;if(f)$(f)?.focus({preventScroll:true})};
const press=(box,v)=>box.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v===v));
const rowBy=k=>st.rows.find(r=>'r'+r.id===k), rowName=r=>r.layout==='btn'?r.text||'Button':r.layout==='text'?r.title||str(r.body,60)||'Text':r.on===false?rowOf(r.layout).name:r.title||SRC[r.src].title;
const live=(list,now)=>list.filter(x=>!x.old||x.id===now);          // what the pickers offer: retired designs only show where one is in use
const sw=(id,label,on)=>`<label class="sw"><span>${label}</span><input type="checkbox" role="switch" id="${id}" data-c="${id}"${on?' checked':''}></label>`;
const field=(id,label,v,max,ph='',area)=>`<label class="f"><span>${label}</span>${area?`<textarea id="${id}" data-f="${id}" maxlength="${max}" rows="4" placeholder="${esc(ph)}">${esc(v)}</textarea>`:`<input id="${id}" data-f="${id}" maxlength="${max}" autocomplete="off" placeholder="${esc(ph)}" value="${esc(v)}">`}</label>`;
const slider=(id,label,v,set)=>`<div class="size"><label for="${id}">${label}</label>${set?`<button class="link" data-reset="${id}" aria-label="Reset ${label.toLowerCase()}">Reset</button>`:''}<output id="${id}.o">${v}</output><input type="range" id="${id}" data-z="${id}" min="12" max="72" step="1" value="${v}" style="--p:${(v-12)/60*100}%"></div>`;
const segs=(id,label,opts,v)=>`<div class="f" role="group" aria-label="${label}"><span>${label}</span><div class="seg wide">${Object.entries(opts).map(([k,n])=>`<button id="${id}_${k}" data-s="${id}" data-v="${k}" aria-pressed="${k===v}">${n}</button>`).join('')}</div></div>`;
const chips=(id,can,on)=>`<div class="f" role="group" aria-label="Details to show"><div class="chips">${can.map(k=>`<label class="chip"><input type="checkbox" id="${id}.${k}" data-c="${id}.${k}"${on.includes(k)?' checked':''}><span>${SHOW[k]}</span></label>`).join('')}</div></div>`;
const flip=(id,label,on)=>`<label class="sw"><input type="checkbox" role="switch" aria-label="Show ${label}" id="${id}" data-c="${id}"${on?' checked':''}></label>`;
const group=(title,body,extra='')=>`<section><h3>${title}${extra}</h3>${body}</section>`;
const source=(id,v)=>`<label class="f"><span>Filled by</span><select id="${id}" data-src="${id}">${Object.entries(SRC).map(([k,s])=>`<option value="${k}"${k===v?' selected':''}>${s.name}</option>`).join('')}</select></label>`;
const titles=(picks,n,where)=>`<ul class="slots" data-sort="${where}">${slots(picks,n).map((p,i)=>`<li draggable="${!!p}" data-i="${i}"><button class="slot" id="s_${where}_${i}" data-slot="${where}-${i}">${p?`<img src="${esc(p.poster)}" alt="">`:`<span class="none">${ic('plus')}</span>`}<span><b>${p?esc(p.title):'Add a title'}</b><small>${p?esc([p.type,p.genre].filter(Boolean).join(', ')):`Frame ${i+1} of ${n}`}</small></span></button>${p?`<button class="btn quiet icon" data-clear="${where}-${i}" aria-label="Remove ${esc(p.title)}">${ic('x')}</button>`:''}</li>`).join('')}</ul>`;
let tt;const toast=(t,label,fn)=>{const e=$('toast');clearTimeout(tt);e.innerHTML=`<span>${esc(t)}</span>${label?`<button class="link">${label}</button>`:''}`;if(label)e.querySelector('button').onclick=()=>{e.hidePopover();fn()};if(e.matches(':popover-open'))e.hidePopover();e.showPopover();tt=setTimeout(()=>e.matches(':popover-open')&&e.hidePopover(),label?6000:3500)};

/* ---- live thumbnails: real emails, drawn small, only once they scroll into view ---- */
const seen=new IntersectionObserver(es=>es.forEach(async e=>{if(!e.isIntersecting)return;seen.unobserve(e.target);const t=e.target,s=t.make?.();if(!s)return;
  const f=document.createElement('iframe'),w=t.dataset.w||760,k=t.clientWidth/w;f.tabIndex=-1;f.style.cssText=`width:${w}px;height:${t.clientHeight/k}px;transform:scale(${k})`;
  f.onload=()=>t.classList.add('on');f.srcdoc=(await M.preview(s,'full')).replace('</head>','<style>html{overflow:hidden}</style></head>');t.replaceChildren(f)}),{rootMargin:'200px'});
const thumbs=(box,make)=>box.querySelectorAll('.thumb').forEach((t,i)=>{t.inert=true;t.make=()=>make(t.dataset.id,i);seen.observe(t)});
const card=(attr,id,title,note,on,tag='')=>`<button class="card" ${attr}="${id}"${on===undefined?'':` aria-pressed="${on}"`}><span class="thumb" data-id="${id}"></span><b>${esc(title)}</b><small>${note}</small>${tag}</button>`;

/* ---- the canvas ---- */
let hov=null, editing='';
const on={hover(b,k){if(hov!==k){hov=k;rings()}},key:e=>keys(e),moved(){rings()},
  click(b,k,ed,slot,e){if(!k)return;pick(k,false);if(ed)type(b,ed,e);else if(slot)find(slot)}};
const desk=new Board('desktop',on), mob=new Board('mobile',on);
$('boards').append(desk.el,mob.el);
const boards=()=>dev==='both'?[desk,mob]:[dev==='mobile'?mob:desk];
function fit(){
  desk.el.hidden=dev==='mobile';mob.el.hidden=dev==='desktop';
  const bs=boards(),room=$('canvas').clientWidth-(innerWidth<900?24:72)-(bs.length-1)*36;if(room<=0)return;
  const k=Math.min(1,room/bs.reduce((n,b)=>n+b.w,0));bs.forEach(b=>b.size(k));rings();
}
const LABEL=k=>k==='logo'?'Logo bar':k==='hero'?'Hero':k==='foot'?'Footer':rowBy(k)?(rowBy(k).layout==='btn'?'Button':rowBy(k).layout==='text'?'Text':rowOf(rowBy(k).layout).name):'';
function rings(){
  boards().forEach((b,n)=>{
    const gap=k=>rowBy(k)?20*b.k:0, box=k=>{const r=b.rect(k);if(r)r.y+=gap(k);return r}, place=(el,r)=>{el.hidden=!r;if(r)el.style.cssText=`left:${r.x}px;top:${r.y}px;width:${r.w}px;height:${r.h}px`};
    place(b.hov,hov&&hov!==sel&&box(hov));b.hov.firstChild.textContent=LABEL(hov);
    const r=box(sel);place(b.sel,r);const show=r&&!n&&!editing,row=rowBy(sel);
    b.bar.hidden=!show;b.plus.hidden=!show||!(row||sel==='hero')||st.rows.length>=8;if(!show)return;
    const h=heroOf(st.hero),i=st.rows.indexOf(row),t=(a,icon,label,off)=>`<button data-t="${a}" aria-label="${label}" title="${label}"${off?' disabled':''}>${ic(icon)}</button>`;
    put(b.bar,sel==='hero'?t('prev','prev','Previous design')+`<button data-t="all" class="name" title="See all designs">${ic('grid')}${h.name}</button>`+t('next','next','Next design'):
      sel==='logo'?`<span class="name">Logo bar</span>`+t('unbar','bin','Remove the bar'):sel==='foot'?'<span class="name">Footer</span>':
      `<span class="name">${esc(LABEL(sel))}</span>`+t('up','up','Move up',!i)+t('down','down','Move down',i===st.rows.length-1)+t('dup','copy','Duplicate',st.rows.length>=8)+t('del','bin','Delete'));
    b.bar.style.left=r.x+'px';b.bar.style.top=r.y-44+'px';b.plus.style.left=r.x+r.w/2+'px';b.plus.style.top=r.y+r.h+'px';
  });
}
$('boards').addEventListener('click',e=>{const t=e.target.closest('[data-t]')?.dataset.t;if(t)return TOOL[t]();if(e.target.closest('.plus'))openAdd(e.target.closest('.plus'),sel==='hero'?0:st.rows.indexOf(rowBy(sel))+1)});
const step=d=>{const a=live(B.heroes,st.hero),i=a.findIndex(h=>h.id===st.hero);change(()=>M.setHero(st,a[(i+d+a.length)%a.length].id))};
const swap=(i,j)=>change(()=>{const [r]=st.rows.splice(i,1);st.rows.splice(j,0,r)});
const TOOL={prev:()=>step(-1),next:()=>step(1),all:()=>openHeroes(),unbar:()=>change(()=>{M.matchLogo(st);sel='hero'}),
  up:()=>{const i=st.rows.indexOf(rowBy(sel));if(i>0)swap(i,i-1)},down:()=>{const i=st.rows.indexOf(rowBy(sel));if(i<st.rows.length-1)swap(i,i+1)},
  dup:()=>{if(st.rows.length<8)change(()=>{const i=st.rows.indexOf(rowBy(sel)),r=JSON.parse(JSON.stringify(st.rows[i]));r.id=mkRow(['btn']).id;st.rows.splice(i+1,0,r);sel='r'+r.id})},
  del:()=>{const r=rowBy(sel);if(!r)return;const n=rowName(r);change(()=>{const i=st.rows.indexOf(r);st.rows.splice(i,1);sel=st.rows[Math.min(i,st.rows.length-1)]?'r'+st.rows[Math.min(i,st.rows.length-1)].id:'hero'});toast(`“${n}” deleted`,'Undo',undo)}};
const LIMIT={hline:60,'hdr.text':60,hcta:30,body:500,'p.promo':80,'p.syn':300}, many=k=>/(^|\.)body$/.test(k);   // many: can run over several lines
const limit=(k,o)=>LIMIT[k]||(many(k)?500:k.endsWith('.cta')?30:k.endsWith('.title')&&o.layout!=='text'?50:60);
function type(b,el,e){
  const k=el.dataset.e,[o,p]=at(k);if(!o)return;
  const raw=o[p]||(k==='hline'?heroOf(st.hero).headline:'ph' in el.dataset?'':el.textContent);
  editing=k;rings();
  b.edit(el,raw,limit(k,o),e,{many:many(k),input:v=>change(()=>o[p]=v,k),done:()=>{editing='';change.key=0;render();draw()}});
}
function pick(k,scroll=true){
  if(sel!==k){sel=k;draw();$('side').scrollTop=0}
  if(scroll){const r=boards()[0].rect(k);if(r)$('canvas').scrollTo({top:Math.max(0,boards()[0].el.offsetTop+r.y-70),behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});}
}
$('canvas').addEventListener('click',e=>{if(e.target===$('canvas')||e.target===$('boards'))pick('email',false)});
async function render(){
  const me=++job;html=M.build(st);if($('source').open)$('html').textContent=html;
  let out;try{out=await M.preview(st,person)}catch(e){toast('The preview couldn’t load: '+e.message);return}
  if(me!==job)return;size=M.kb(out);desk.write(out);mob.write(out);notice();
}

/* ---- left: sections ---- */
const WHERE={hero:'On the hero',bar:'In a bar above the hero',both:'Shown twice',none:'Not shown'};
function outline(){
  const h=heroOf(st.hero),at=logoAt(st),n=M.gaps(st),pre=$('mailPre');
  if(pre)pre.textContent=(st.pre.trim()||M.autoPre(st)).replace(/\{name\}/gi,'Hugo');
  const li=(k,icon,title,note,warn,row)=>`<li data-k="${k}"${row?' draggable="true"':''}><button id="l_${k}" class="layer" aria-current="${sel===k||k==='logo'&&sel==='logo'}">${icon}<span><b>${esc(title)}</b><small${warn?' class="warn"':''}>${note}</small></span>${row?`<i class="grip">${ic('grip')}</i>`:''}</button></li>`;
  const empty=k=>n.filter(x=>x.startsWith(k+'-')).length, says=(k,t)=>empty(k)?`${empty(k)} empty ${empty(k)>1?'frames':'frame'}`:t;
  put($('layers'),li('inbox',`<span class="pic">${ic('mail')}</span>`,'Inbox preview',st.pre.trim()?esc(st.pre):'Set automatically')
   +li('logo',`<span class="pic brand"><img src="img/logo.png" alt=""></span>`,'Logo',WHERE[at],at==='both')
   +li('hero',`<img class="pic" src="${IMG[`hero_${h.id}.jpg`]}" alt="">`,'Hero',says('h',h.name),empty('h'))
   +st.rows.map(r=>li('r'+r.id,`<span class="pic">${lay(r.layout)}</span>`,rowName(r),r.layout==='btn'?'Button':r.layout==='text'?(M.wordy(r)?'Text':'Empty, won’t be sent'):says('r'+r.id,rowOf(r.layout).name),r.layout==='text'?!M.wordy(r):empty('r'+r.id),1)).join('')
   +li('foot',`<span class="pic">${ic('foot')}</span>`,'Footer','Links and legal text'));
  $('add').disabled=st.rows.length>=8;$('add').title=st.rows.length>=8?'8 sections is the most':'';
  press($('theme'),opt.theme(st));$('theme').querySelector('[data-v=light]').disabled=!h.light;
  $('themeHint').textContent=h.light?'':`${h.name} blends into a dark page, so White is off.`;
}

/* ---- right: settings for whatever is selected ---- */
const BG={plain:'Plain',gradient:'Gradient'}, SIDES={left:'Left',center:'Centre'};
const wordTip='<p class="hint">Type {name} for the person’s first name. If BINGE doesn’t have it, they see “you”.</p>';
const badLink=v=>v?.trim()&&!goodLink(v)?`<p class="flag">${ic('warn')}<span>Start the link with https://. Until then it goes to the BINGE home page.</span></p>`:'';
function words(h,hl){                                              // settings for the text-first hero
  const art=st.art===true;
  return group('Headline',hl?field('hline','Wording',st.hline,60)+slider('hs','Size',opt.hs(st),st.hs!=null):'',flip('hlOn','headline',hl))
    +group('Message',field('body','Wording',st.body,500,'What’s new, and why it’s worth a look',1)+wordTip)
    +group('Button',st.hbtn?field('hcta','Text',st.hcta,30,art&&!st.hlink.trim()?'Watch now':'Explore BINGE')+field('hlink','Link',st.hlink,400,art?'The title below':'BINGE home page')+badLink(st.hlink):'',flip('hbtn','button',st.hbtn))
    +group('Artwork',art?source('hsrc',st.hsrc)+(st.hsrc==='mine'?titles(st.picks,1,'h'):''):'<p class="hint">Show one title under the words.</p>',flip('art','artwork',art))
    +group('Style',segs('align','Align',SIDES,st.align)+segs('hbg','Background',BG,opt.bg(st)));
}
const mini=k=>`<svg viewBox="0 0 72 52" aria-hidden="true"><rect x=".5" y=".5" width="71" height="51" rx="5" class="pg"/>${k==='bar'?'<path d="M1 12V6a5 5 0 015-5h60a5 5 0 015 5v6z" class="br"/><rect x="7" y="4.500" width="16" height="4" rx="1" class="lg"/><rect x="7" y="18" width="58" height="20" rx="2" class="im"/>':`${k==='hero'?'<rect x="7" y="7" width="16" height="4" rx="1" class="lg"/>':''}<rect x="7" y="${k==='hero'?16:7}" width="58" height="${k==='hero'?22:31}" rx="2" class="im"/>`}<rect x="7" y="43" width="26" height="3" rx="1.500" class="tx"/></svg>`;
const MARK={white:'Wordmark',colour:'Wordmark',tile:'Tile'};
const PANEL={
  logo(){
    const h=heroOf(st.hero),at=logoAt(st),pr=pairOf(st),bar=headOf(st.hdr.id);
    let x=group('Placement',`${sw('auto',`Match the hero automatically`,st.auto===true)}
      ${at==='both'?`<p class="flag">${ic('warn')}<span>The logo appears twice: in the bar and on the hero. Choose one below.</span></p>`:''}
      <div class="opts" role="group" aria-label="Logo placement">${[['hero','On the hero'],['bar','Bar above'],['none','No logo']].map(([k,n])=>`<button id="pl_${k}" data-place="${k}" aria-pressed="${at===k}">${mini(k)}<b>${n}</b></button>`).join('')}</div>
      <p class="hint">${at==='none'?'Without a logo at the top, BINGE first appears in the footer.':at==='bar'?'A bar is useful for a personal line, such as “For Hugo”. It adds a hard edge above the hero.':at==='hero'?'The logo blends into the artwork, so the hero starts at the very top of the email.':''}</p>`);
    if(at==='hero'){const m=pr.marks,pos=pr.pos||['left','center'];
      if(pos.length>1)x+=group('Position',segs('logo','Align',{left:'Left',center:'Centre'},opt.logo(st)).replace('<span>Align</span>','')+(['06','12'].includes(h.id)||h.id==='01'&&opt.logo(st)==='left'?'<p class="hint">On phones it’s centred, to match the text.</p>':''));
      x+=group('Style',m.length>1?`<div class="marks" role="group" aria-label="Logo style">${m.map(k=>`<button id="mk_${k}" data-s="mark" data-v="${k}" aria-pressed="${opt.mark(st)===k}" class="${k==='colour'?'lt':''}"><img src="img/${{white:'logo_white',colour:'logo_gradient',tile:'logo'}[k]}.png" alt=""><b>${MARK[k]}</b></button>`).join('')}</div>${['06','12'].includes(h.id)?'<p class="hint">The tile stays readable on bright photos. The wordmark needs a dark one.</p>':''}`
        :`<p class="hint">${h.id==='13'?'Uses the tile, because this background changes colour with the show.':'Uses the white wordmark, which reads best on the gradient.'}</p>`)}
    if(at==='bar'||at==='both'){
      x+=group('Bar style',`<div class="bars">${B.headers.filter(b=>b.id!=='none').map(b=>`<button id="hd_${b.id}" data-hd="${b.id}" aria-pressed="${b.id===st.hdr.id}"><img src="${IMG[`head_${b.id}.jpg`]}" alt=""><span><b>${b.name}</b>${b.id===pr.bar?'<small>Best with this hero</small>':pr.suits.includes(b.id)?'':'<small class="warn">Clashes with this hero</small>'}</span></button>`).join('')}</div>`);
      if(bar.field)x+=group(bar.big?'Headline':'Text on the right',st.hdr.on?field('hdr.text','Wording',st.hdr.text,60)+nameTip+slider('hdr.size','Size',opt.hz(st),st.hdr.size!=null):'',flip('hdr.on','text',st.hdr.on));
    }
    return ['Logo',WHERE[at],x];
  },
  hero(){
    const h=heroOf(st.hero),all=B.heroes.filter(x=>!x.old),i=all.indexOf(h),hl=opt.hl(st),p=st.hsrc==='mine'&&st.picks?.[0];
    return ['Hero',`HERO-${h.id}`,
      `<section class="now"><button id="allHeroes" class="pickd"><img src="${IMG[`hero_${h.id}.jpg`]}" alt=""><span><small>${h.old?'No longer offered':`Design ${i+1} of ${all.length}`}</small><b>${h.name}</b><u>See all designs</u></span></button></section>`
      +(h.text?words(h,hl):group(h.n>1?'Titles':'Title',source('hsrc',st.hsrc)+(st.hsrc==='mine'?titles(st.picks,h.n,'h'):''))
      +group('Headline',hl?field('hline','Wording',st.hline,60)+nameTip+slider('hs','Size',opt.hs(st),st.hs!=null):'',flip('hlOn','headline',hl))
      +group('Details',chips('show',Object.keys(SHOW),opt.show(st))+slider('ts','Title size',opt.ts(st),st.ts!=null)
        +(p&&opt.show(st).includes('promo')?field('p.promo','Editorial line',p.promo||'',80,'None'):'')+(p&&opt.show(st).includes('desc')?field('p.syn','Description',p.syn||'',300,'None',1):'')+field('hcta','Button text',st.hcta,30,'Watch now'))
        +(h.bgs?group('Background',segs('hbg','Background',BG,opt.bg(st)).replace('<span>Background</span>','')):''))
      +group('Logo',`<button class="jump" id="toLogo"><span>${WHERE[logoAt(st)]}</span>${ic('next')}</button>`)];
  },
  inbox:()=>['Inbox preview','',group('Preview text',`<div class="mail"><b>BINGE</b><b>Your subject line</b><span id="mailPre">${esc((st.pre.trim()||M.autoPre(st)).replace(/\{name\}/gi,'Hugo'))}</span></div>`
    +field('pre','Wording',st.pre,140,'Set automatically')+`<p class="hint">Shown after the subject line in most inboxes. Keep the important part in the first 40 characters. Leave it empty and it’s written from the hero.</p>`)
    +group('Subject line','<p class="hint">Write the subject line in Braze, when you set up the campaign.</p>')],
  row(r){
    const i='r'+r.id;
    if(r.layout==='text')return ['Text','',group('Words',field(i+'.title','Heading',r.title,60)+slider(i+'.size','Heading size',opt.rs(r),r.size!=null)+field(i+'.body','Message',r.body,500,'',1)+wordTip)
      +group('Button',r.btn?field(i+'.cta','Text',r.cta,30,'Explore BINGE')+field(i+'.link','Link',r.link,400,'BINGE home page')+badLink(r.link):'',flip(i+'.btn','button',r.btn))
      +group('Style',segs(i+'.align','Align',SIDES,r.align)+segs(i+'.look','Background',B.TEXTLOOKS,r.look))];
    if(r.layout==='btn')return ['Button','',group('Button',field(i+'.text','Text',r.text,60,'See everything on BINGE')+field(i+'.link','Link',r.link,400,'BINGE home page')+badLink(r.link))
      +group('Style',`<div class="looks" role="group" aria-label="Button style">${Object.entries(B.LOOKS).map(([k,n])=>`<button id="${i}.look_${k}" data-s="${i}.look" data-v="${k}" aria-pressed="${k===r.look}" class="lk-${k}">${n}</button>`).join('')}</div>`)];
    const L=rowOf(r.layout);
    return ['Titles',`ROW-${L.id}`,group('Layout',`<div class="lays" role="group" aria-label="Layout">${live(B.rows,r.layout).map(x=>`<button id="${i}_l${x.id}" data-l="${x.id}" aria-pressed="${x.id===r.layout}" aria-label="${x.name}, ${x.n} ${x.n>1?'titles':'title'}" title="${x.name}">${lay(x.id)}</button>`).join('')}</div>`,`<small>${L.name}</small>`)
      +group(L.n>1?'Titles':'Title',source(i+'.src',r.src)+(r.src==='mine'?titles(r.picks,L.n,i):''))
      +group('Heading',r.on!==false?field(i+'.title','Wording',r.title,50)+slider(i+'.size','Size',opt.rs(r),r.size!=null):'',flip(i+'.on','heading',r.on!==false))
      +group('Details',chips(i+'.show',L.can,opt.rshow(r)))];
  },
  foot:()=>['Footer','',group('Always included','<p class="hint">Help, Notification preferences and Unsubscribe stay in every email.</p>')+group('Legal text',`<p class="flag">${ic('warn')}<span>This is still a placeholder. The approved wording and address need adding before anything is sent.</span></p>`)],
  email:()=>['Email settings','',group('Braze',field('camp','Campaign name for links',st.camp,60)+field('cat','Catalog name',st.cat,100))]
};
const nameTip='<p class="hint">Type {name} for the person’s first name.</p>';
function side(){
  const r=rowBy(sel);if(!r&&!PANEL[sel])sel='hero';const [t,code,x]=r?PANEL.row(r):PANEL[sel]();
  put($('side'),`<div class="sh"><h2>${t}</h2><small>${code}</small></div>${x}`);
}
function draw(){outline();side();rings();$('undo').disabled=!hist.length;$('redo').disabled=!fut.length}

/* ---- what still needs doing, under the email ---- */
function notice(){
  const n=M.gaps(st).length,both=logoAt(st)==='both',near=size>95;$('notice').hidden=!n&&!both&&!near;$('srcT').textContent=`Email HTML, about ${size} KB`;
  put($('notice'),(n?`<span>${n} empty ${n>1?'frames':'frame'}</span><button class="btn small" id="fill">Fill with popular titles</button>`:both?`<span class="warn">The logo appears twice</span><button class="btn small" id="fixLogo">Fix it</button>`:'')+(near?`<span class="warn">${size} KB, close to where Gmail cuts emails off (102 KB)</span>`:''));
}
$('notice').onclick=e=>{const b=e.target.closest('button');if(b?.id==='fill')fillAll(b);if(b?.id==='fixLogo')change(()=>M.matchLogo(st))};

/* ---- changes, undo and redo ---- */
let timer;
const save=()=>{try{localStorage.setItem('binge-local-1',JSON.stringify(st));localStorage.setItem('binge-local-2',JSON.stringify({cur,name,fresh}))}catch{}};
const snap=()=>JSON.stringify({st,name,tab});                     // tab says which design an undo step belongs to
const past=s=>{hist.push(s);if(hist.length>80)hist.shift();fut=[]};
function change(fn,key){                                          // key groups typing or dragging into one undo step
  const before=snap();fn();if(snap()===before)return;
  if(!key||key!==change.key)past(before);change.key=key;
  if(key){outline();$('undo').disabled=false;$('redo').disabled=true;const f=$(key);if(f&&f!==document.activeElement&&'value' in f){const [o,p]=at(key);f.value=o[p]}}else draw();
  save();state();if(key==='dname')return;clearTimeout(timer);timer=setTimeout(render,key?60:0);
}
function back(from,to){if(!from.length)return;to.push(snap());const h=JSON.parse(from.pop());st=h.st;name=h.name;if(h.tab!==tab){tab=h.tab;setCur(tabs[tab]||null)}change.key=0;draw();save();state();render()}
const undo=()=>back(hist,fut), redo=()=>back(fut,hist);
$('undo').onclick=undo;$('redo').onclick=redo;
// 'hline', 'hdr.text', 'p.syn' and 'r12.title' each name one setting
const at=path=>{const [a,b]=path.split('.');return b===undefined?[st,a]:a==='hdr'?[st.hdr,b]:a==='p'?[st.picks[0],b]:[rowBy(a),b]};
function keys(e){
  const mod=e.metaKey||e.ctrlKey,k=e.key.toLowerCase(),field=e.target.closest?.('input:not([type=range]):not([type=checkbox]),textarea,select');
  if(mod&&k==='s'){e.preventDefault();if(!$('save').disabled)$('save').click();return}
  if(document.querySelector('dialog[open]'))return;
  if(mod&&k==='z'&&(!field||field.id!=='findQ')){e.preventDefault();e.shiftKey?redo():undo();return}
  if(field||mod)return;
  if(e.altKey&&(k==='arrowup'||k==='arrowdown')&&rowBy(sel)){e.preventDefault();TOOL[k==='arrowup'?'up':'down']();return}
  if((k==='backspace'||k==='delete')&&rowBy(sel)){e.preventDefault();TOOL.del()}
  if(k==='escape'&&!$('adder').matches(':popover-open'))pick('email',false);
}
addEventListener('keydown',keys);

const S=$('side');
S.addEventListener('input',e=>{
  const k=e.target.dataset.f,z=e.target.dataset.z;
  if(k){const [o,p]=at(k);if(o)change(()=>{const v=e.target.value.replace(many(k)?/[^\S\n]/g:/\s/g,' ');if(k[0]==='p'&&k[1]==='.')st.picks=[{...st.picks[0],[p]:v},...st.picks.slice(1)];else o[p]=v},k)}
  if(z){const [o,p]=at(z),v=+e.target.value;$(z+'.o').textContent=v;e.target.style.setProperty('--p',(v-12)/60*100+'%');if(o)change(()=>o[p]=v,z)}
});
S.addEventListener('change',e=>{
  const t=e.target,k=t.dataset.c;
  if(t.dataset.f||t.dataset.z){change.key=0;side();return}
  if(t.dataset.src){const v=t.value;change(()=>{
    if(t.id==='hsrc'){const h=heroOf(st.hero),auto=[h.headline,...Object.values(SRC).map(s=>s.title)];if(!h.text&&auto.includes(st.hline))st.hline=v==='for_you'||v==='mine'?h.headline:SRC[v].title;st.hsrc=v}
    else{const [r]=at(t.id);if(!r.title||Object.values(SRC).some(s=>s.title===r.title))r.title=SRC[v].title;r.src=v}});return}
  if(!k)return;const on=t.checked,s=k.match(/^(?:(r\d+)\.)?show\.(\w+)$/);
  change(()=>{
    if(k==='auto'){if(on)M.matchLogo(st);else st.auto=false;return}
    if(s){const o=s[1]?rowBy(s[1]):st,had=s[1]?opt.rshow(o):opt.show(st);o.show=Object.keys(SHOW).filter(x=>x===s[2]?on:had.includes(x));return}
    const [o,p]=at(k);if(o)o[p]=on;
  });
});
S.addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;const d=b.dataset;
  if(d.slot)return find(d.slot);
  if(d.clear)return setPick(d.clear,null);
  if(d.reset){const [o,p]=at(d.reset);return change(()=>o[p]=null)}
  if(d.s){const [o,p]=at(d.s);return change(()=>{o[p]=d.v;if(p==='logo'||p==='mark')st.auto=false;if(d.s==='align'&&st.auto)M.matchLogo(st)})}
  if(d.l){const r=rowBy(sel);return change(()=>{const old=rowOf(r.layout),nw=rowOf(d.l);if(r.title===(old.title||SRC[r.src].title))r.title=nw.title||SRC[r.src].title;r.layout=nw.id;r.show=null})}
  if(d.place)return change(()=>{st.auto=false;const pr=pairOf(st);if(d.place==='hero'){st.hdr.id='none';if(st.logo==='none')st.logo=pr.place}else if(d.place==='bar'){st.logo='none';if(st.hdr.id==='none')st.hdr.id=pr.bar}else{st.logo='none';st.hdr.id='none'}});
  if(d.hd)return change(()=>{st.auto=false;st.logo='none';const nw=headOf(d.hd),a=st.hdr;a.size=null;if(nw.field){if(nw.big&&a.text==='For {name}')a.text='Top picks for {name}';else if(!nw.big&&a.text==='Top picks for {name}')a.text='For {name}'}a.id=nw.id});
  if(b.id==='allHeroes')openHeroes();if(b.id==='toLogo')pick('logo');
});

/* ---- drag to reorder: sections, and titles within a section ---- */
function sortable(box,list,drop){
  let from=null;const li=e=>e.target.closest?.('li[data-k],li[data-i]'),clear=()=>box.querySelectorAll('.above,.below').forEach(x=>x.classList.remove('above','below'));
  box.addEventListener('dragstart',e=>{const l=li(e);if(!l?.draggable)return;from=l;e.dataTransfer.effectAllowed='move';e.dataTransfer.setData('text/plain','');requestAnimationFrame(()=>l.classList.add('drag'))});
  box.addEventListener('dragover',e=>{const l=li(e);if(!from||!l||l.parentNode!==from.parentNode||!list(l))return;e.preventDefault();clear();const r=l.getBoundingClientRect();if(l!==from)l.classList.add(e.clientY<r.top+r.height/2?'above':'below')});
  box.addEventListener('drop',e=>{const l=li(e);if(!from||!l)return;e.preventDefault();const down=l.classList.contains('below');if(l!==from&&(down||l.classList.contains('above')))drop(from,l,down)});
  box.addEventListener('dragend',()=>{from?.classList.remove('drag');from=null;clear()});
}
sortable($('layers'),l=>!!rowBy(l.dataset.k),(a,b,below)=>{const i=st.rows.indexOf(rowBy(a.dataset.k));let j=st.rows.indexOf(rowBy(b.dataset.k))+(below?1:0);if(j>i)j--;if(i!==j){sel=a.dataset.k;swap(i,j)}});
sortable(S,()=>true,(a,b,below)=>{const w=a.closest('ul').dataset.sort,s=spot(w+'-0'),i=+a.dataset.i;let j=+b.dataset.i+(below?1:0);if(j>i)j--;if(i!==j)change(()=>{const x=slots(s.own.picks,Math.max(s.n,s.own.picks.length)),[p]=x.splice(i,1);x.splice(j,0,p);s.own.picks=x})});
$('layers').onclick=e=>{const k=e.target.closest('li')?.dataset.k;if(k){pick(k);if(innerWidth<900)view('side')}};
$('settings').onclick=()=>{pick('email',false);if(innerWidth<900)view('side')};
$('theme').onclick=e=>{const v=e.target.dataset.v;if(v)change(()=>st.theme=v)};

/* ---- add a section ---- */
let addAt=0;
$('adder').innerHTML=`<h3>Add titles</h3><div class="grid">${live(B.rows).map(r=>`<button data-add="${r.id}">${lay(r.id)}<b>${r.name}</b><small>${r.n} ${r.n>1?'titles':'title'}</small></button>`).join('')}</div><h3>Add words</h3><div class="grid"><button data-add="text">${lay('text')}<b>Text</b><small>Heading, message</small></button><button data-add="btn">${lay('btn')}<b>Button</b><small>Full width</small></button></div>`;
function openAdd(from,i){
  addAt=i;const p=$('adder');p.showPopover();const r=from.getBoundingClientRect(),w=p.offsetWidth,h=p.offsetHeight;
  const beside=from===$('add')&&innerWidth>=900;p.style.left=beside?r.right+20+'px':Math.max(12,Math.min(innerWidth-w-12,r.left+r.width/2-w/2))+'px';p.style.top=beside?Math.max(68,Math.min(innerHeight-h-12,r.top-60))+'px':Math.max(12,Math.min(innerHeight-h-12,r.bottom+8+h>innerHeight?r.top-h-8:r.bottom+8))+'px';p.querySelector('button').focus();
}
$('add').onclick=()=>{const i=st.rows.indexOf(rowBy(sel));openAdd($('add'),i>=0&&st.rows[i].layout!=='btn'?i+1:st.rows.at(-1)?.layout==='btn'?st.rows.length-1:st.rows.length)};
$('adder').onclick=e=>{const id=e.target.closest('[data-add]')?.dataset.add;if(!id||st.rows.length>=8)return;$('adder').hidePopover();change(()=>{const r=mkRow(id==='btn'||id==='text'?[id]:[id,'mine']);st.rows.splice(addAt,0,r);sel='r'+r.id});setTimeout(()=>pick(sel),220)};

/* ---- galleries ---- */
const head=(id,t,note)=>`<div class="dh"><div><h2 id="${id}" tabindex="-1" autofocus>${t}</h2>${note?`<p>${note}</p>`:''}</div><button class="btn quiet icon" data-close aria-label="Close">${ic('x')}</button></div>`;
const copyOfSt=()=>JSON.parse(JSON.stringify(st));
function openHeroes(){
  const d=$('gallery'),any=M.slots(st.picks,1)[0];
  d.innerHTML=head('galT','Choose a hero',any?'Each design is shown with your title and its best logo placement.':'Shown with sample titles. Each one has its best logo placement.')+`<div class="cards">${live(B.heroes,st.hero).map(h=>card('data-hero',h.id,h.name,h.old?'No longer offered':h.text?'Words first, artwork optional':h.n>1?`${h.n} titles`:'1 title',h.id===st.hero)).join('')}</div>`;
  d.showModal();const all=[...st.picks,...st.rows.flatMap(r=>r.picks||[])].filter(Boolean);
  thumbs(d,(id,i)=>{const s=M.setHero(copyOfSt(),id),n=heroN(s),own=[...new Map([...s.picks.filter(Boolean),...all].map(p=>[p.id,p])).values()];s.hsrc='mine';s.picks=any?own.slice(0,n):[];s.rows=[];return sampled(s,any?3:i*2)});
}
$('gallery').onclick=e=>{const id=e.target.closest('[data-hero]')?.dataset.hero;if(!id)return;$('gallery').close();sel='hero';change(()=>M.setHero(st,id));draw();pick('hero')};
function openLibrary(){
  const d=$('lib'),all=[...docs].sort((a,b)=>b[1].updated-a[1].updated);
  d.innerHTML=head('libT','Designs')+`<div class="scroll">${all.length?`<h3>Saved in this browser</h3><div class="cards">${all.map(([id,x])=>`<div class="saved">${card('data-open',id,x.name,when(x.updated),cur?.id===id)}<span class="acts"><button class="btn quiet icon" data-dup="${id}" aria-label="Duplicate ${esc(x.name)}" title="Duplicate">${ic('copy')}</button><button class="btn quiet icon" data-del="${id}" aria-label="Delete ${esc(x.name)}" title="Delete">${ic('bin')}</button></span></div>`).join('')}</div>`:''}<h3>Start from a template</h3><div class="cards">${TEMPLATES.map((t,i)=>card('data-tpl',i,t.name,t.note)).join('')}</div></div>`;
  if(!d.open)d.showModal();
  d.querySelectorAll('.cards').forEach(c=>thumbs(c,(id,i)=>docs.has(id)?sampled(docs.get(id).st,i):sampled(M.fromTemplate(TEMPLATES[id]),[3,9,6,8,1,0,2,4,5][id])));
}
$('library').onclick=openLibrary;
$('lib').onclick=async e=>{
  const b=e.target.closest('button');if(!b||busy)return;const d=b.dataset;
  if(d.del){await remove(d.del);openLibrary();return}
  const go=d.tpl?()=>startNew(TEMPLATES[d.tpl]):d.dup?()=>copyOf(d.dup):d.open?()=>openDesign(d.open):null;if(!go)return;
  $('lib').close();await go();
};
document.querySelectorAll('dialog').forEach(d=>d.addEventListener('click',e=>{if(e.target===d||e.target.closest('[data-close]'))d.close()}));

/* ---- the title picker ---- */
function spot(key){                                               // 'h-0' or 'r12-2'
  const [w,i]=key.split('-'),row=w==='h'?null:rowBy(w);if(w!=='h'&&!row)return null;
  const own=row||st;own.picks??=[];return {where:w,i:+i,own,n:row?nOf(row):heroN(st),name:row?(row.title||'Titles'):'Hero'};
}
const place=(key,p)=>{const s=spot(key);if(!s)return;const a=slots(s.own.picks,Math.max(s.n,s.own.picks.length));a[s.i]=p;s.own.picks=a};
const setPick=(key,p)=>change(()=>place(key,p));
const SEARCH=q=>'https://search-binge.discovery.indazn.com/v1/search?searchTerm='+encodeURIComponent(q)+'&langCode=en&country=au&openBrowse=false&brand=binge&llmEnabled=false';
const RAIL=(params,id)=>`https://ruleset-rail-router.discovery.indazn.com/jp/v1/Rail?params=${encodeURIComponent(params).replace(/%3A/g,':')}&id=${id}&platform=web&country=au&brand=binge&languageCode=en`;
const PIC=(id,w,h)=>id?`https://image.discovery.indazn.com/jp/v3/jp/none/${encodeURIComponent(id)}/fill/none/top/none/80/${w}/${h}/jpg/image?brand=binge`:'';
const get=async(u,signal)=>{const r=await fetch(u,{credentials:'omit',signal});if(!r.ok)throw new Error('HTTP '+r.status);return r.json()};
const usable=x=>x&&(x.Type==='Show'||x.Type==='Movie')&&x.AssetId&&x.Image?.Id&&x.PortraitImage?.Id;
const hex=v=>/^#[0-9a-f]{6}$/i.test(v||'')?v:'';
let slot='',seen1=[],kind='all',ctl=null,wait=0,popular=null;
const loadPopular=async()=>popular??=(await get(RAIL('PageType:Home;ContentType:None','5574e6de-6510-4956-a385-fbc78c974f3c'))).Tiles.filter(usable);
async function details(id){                                       // search results carry the wrong link for a title, so ask for the title itself
  const x=(await get(RAIL(`PageType:ShowDetail;ContentType:ShowDetail;ContentId:${id}`,'Hero'))).Tiles?.[0];
  if(!usable(x)||!x.Article?.Id)throw new Error('incomplete');const h=x.HeroImage||{};
  return {id,title:plain(x.Title),type:x.Type,link:`https://binge.com.au/en-AU/${x.Type==='Movie'?'movie-detail':'show-detail'}/watch/ArticleId:${encodeURIComponent(x.Article.Id)}/${encodeURIComponent(id)}`,poster:PIC(x.PortraitImage.Id,420,630),tile:PIC(x.Image.Id,1104,621),land:PIC(h.Landscape,1400,788),mob:PIC(h.Potrait_Mobile,750,980),syn:plain(x.ShortSynopsis||x.Synopsis||x.LongSynopsis).slice(0,300),cls:plain(x.Classification).replace(/ /g,''),genre:plain(x.PrimaryGenre),promo:plain(x.EditorialLabel).slice(0,80),c1:hex(x.ColourThemeMain)};
}
const inUse=()=>new Set([...(st.hsrc==='mine'?slots(st.picks,heroN(st)):[]),...st.rows.flatMap(r=>r.src==='mine'?slots(r.picks,nOf(r)):[])].filter(Boolean).map(p=>p.id));
function strip(){                                                 // every frame in the email, so you can see where you are and jump about
  const part=(w,n,picks,t)=>`<div class="fr"><small>${esc(t)}</small><div>${slots(picks,n).map((p,i)=>`<button data-go="${w}-${i}" aria-current="${slot===w+'-'+i}" aria-label="${esc(t)}, frame ${i+1}: ${p?esc(p.title):'empty'}">${p?`<img src="${esc(p.poster)}" alt="">`:ic('plus')}</button>`).join('')}</div></div>`;
  $('frames').innerHTML=(st.hsrc==='mine'&&heroN(st)?part('h',heroN(st),st.picks,'Hero'):'')+st.rows.filter(r=>r.src==='mine').map(r=>part('r'+r.id,nOf(r),r.picks,rowName(r))).join('');
  $('frames').querySelector('[aria-current=true]')?.scrollIntoView({block:'nearest',inline:'center'});
}
function find(key,keep){
  const s=spot(key);if(!s)return;slot=key;const had=s.own.picks[s.i];
  $('findT').textContent=had?`Replace ${had.title}`:'Add a title';strip();
  if(!$('find').open)$('find').showModal();
  if(!keep||$('findQ').value){$('findQ').value='';suggest()}else results(seen1);
  $('findQ').focus();
}
$('frames').onclick=e=>{const k=e.target.closest('[data-go]')?.dataset.go;if(k)find(k,true)};
async function suggest(){
  ctl?.abort();if(!popular){$('findM').textContent='Loading what’s popular';results([])}
  try{await loadPopular();if($('findQ').value.trim())return;seen1=popular;results(popular,'Popular on BINGE now')}
  catch{if(!$('findQ').value.trim())$('findM').textContent='Type at least two letters to search BINGE.'}
}
function results(list,msg){
  const a=list.filter(x=>kind==='all'||x.Type===kind),used=inUse();
  $('findR').innerHTML=a.map(x=>`<button data-id="${esc(x.AssetId)}"${used.has(x.AssetId)?' class="used"':''}><span class="ph"><img src="${PIC(x.PortraitImage.Id,210,315)}" alt="" loading="lazy">${used.has(x.AssetId)?`<i>${ic('tick')}In this email</i>`:''}</span><b>${esc(x.Title)}</b><small>${esc([x.Type,x.PrimaryGenre].filter(Boolean).join(', '))}</small></button>`).join('');
  if(msg!==undefined)$('findM').textContent=a.length?msg:list.length?`No ${kind==='Show'?'shows':'movies'} in these results.`:msg;
}
$('findQ').oninput=()=>{clearTimeout(wait);const q=$('findQ').value.trim();if(!q){suggest();return}if(q.length<2){ctl?.abort();$('findM').textContent='Type at least two letters.';return}wait=setTimeout(()=>search(q),300)};
async function search(q){
  ctl?.abort();const c=ctl=new AbortController();$('findM').textContent='Searching';
  try{
    const j=await get(SEARCH(q),c.signal);if(c.signal.aborted)return;
    const m=j.metadata||{},ids=[...new Set([...(j.categories?.all||[]),...(j.categories?.shows||[]),...(j.categories?.movies||[])])],w=q.toLowerCase();
    const rank=x=>{const t=x.Title.toLowerCase();return t===w?0:t.startsWith(w)?1:t.includes(w)?2:3};
    const a=ids.map(i=>m[i]).filter(usable).map((x,i)=>[rank(x),i,x]).sort((a,b)=>a[0]-b[0]||a[1]-b[1]).slice(0,60);seen1=a.map(x=>x[2]);
    results(seen1,!a.length?`Nothing on BINGE matches “${q}”.`:a[0][0]===3?`No title contains “${q}”. These are the closest.`:`${a.length===60?'First 60':a.length} ${a.length===1?'result':'results'}`);
  }catch(e){if(e.name!=='AbortError'&&!c.signal.aborted){results([]);$('findM').textContent='BINGE’s search didn’t answer. Check your connection, then try again.'}}
}
$('findK').onclick=e=>{const v=e.target.dataset.v;if(v){kind=v;press($('findK'),v);results(seen1,$('findM').textContent)}};
$('findR').onclick=async e=>{
  const b=e.target.closest('[data-id]');if(!b||$('findR').dataset.busy)return;const key=slot,id=b.dataset.id,had=!!spot(key)?.own.picks[spot(key).i];$('findR').dataset.busy=1;b.classList.add('wait');
  try{
    setPick(key,await details(id));const left=M.gaps(st);
    if(had||!left.length)$('find').close();else{const s=key.split('-')[0];find(left.find(x=>x.startsWith(s+'-'))||left[0],true)}
  }catch{$('findM').textContent='That title is missing its artwork or link, so it can’t be used. Pick another.'}
  finally{delete $('findR').dataset.busy;b.classList.remove('wait')}
};
async function fillAll(b){                                        // a quick way to see a design with real artwork
  b.disabled=true;b.textContent='Filling';
  try{
    const used=inUse(),pool=(await loadPopular()).filter(x=>!used.has(x.AssetId)),need=M.gaps(st),got=[];
    while(got.length<need.length&&pool.length)got.push(...(await Promise.allSettled(pool.splice(0,need.length-got.length).map(x=>details(x.AssetId)))).filter(r=>r.status==='fulfilled').map(r=>r.value));
    if(!got.length)throw 0;change(()=>M.gaps(st).forEach((k,i)=>got[i]&&place(k,got[i])));toast('Filled with popular titles. Click any artwork to change it.','Undo',undo);
  }catch{toast('BINGE didn’t answer. Check your connection, then try again.')}
  delete $('notice').dataset.h;notice();
}

/* ---- top bar ---- */
$('device').innerHTML=[['desktop','desk','Desktop'],['mobile','phone','Phone'],['both','both','Both']].map(([v,i,t])=>`<button data-v="${v}">${ic(i)}<span>${t}</span></button>`).join('');
$('device').onclick=e=>{const v=e.target.closest('button')?.dataset.v;if(v){dev=v;press($('device'),v);fit()}};
$('who').onchange=e=>{person=e.target.value;render()};
const view=v=>{document.body.dataset.tab=v;press($('tabs'),v);fit()};
$('tabs').onclick=e=>{if(e.target.dataset.v)view(e.target.dataset.v)};
$('code').onclick=()=>{$('html').textContent=html;$('source').showModal()};
const showCode=()=>{$('html').textContent=html;if(!$('source').open)$('source').showModal();getSelection().selectAllChildren($('html'))};
$('copy').onclick=$('copy2').onclick=async e=>{
  const h=heroOf(st.hero),left=M.gaps(st),first=left.find(k=>k.startsWith('h-'));
  if(first){if(await ask('The hero isn’t finished',`${h.name} needs ${heroN(st)===1?'a title':heroN(st)+' titles'} before you can copy the HTML.`,[['go','Add a title']]))find(first);return}
  if(left.length&&!await ask('Copy with empty frames?',`${left.length} empty ${left.length>1?'frames':'frame'} will be left out of the email.`,[['go','Copy anyway']]))return;
  html=M.build(st);let ok=true;try{await navigator.clipboard.writeText(html)}catch{showCode();try{ok=document.execCommand('copy')}catch{ok=false}}
  toast(ok?'HTML copied. The legal text in the footer is still a placeholder.':'Press ⌘C to copy the selected HTML.');
};

/* ---- saved designs, kept in this browser ---- */
let db=null, me={id:null}, on2=false, docs=new Map(), busy=false, want='';
const newId=()=>'d'+Array.from(crypto.getRandomValues(new Uint8Array(9)),b=>(b%36).toString(36)).join('');
const setCur=c=>{cur=c;tabs[tab]=c;save()};
const dirty=()=>cur?canon(st)!==cur.key||name.trim()!==cur.name:canon(st)!==fresh||!!name.trim();
const when=t=>{const d=new Date(+t||0),n=new Date();return d.toDateString()===n.toDateString()?'Today, '+d.toLocaleTimeString('en-AU',{hour:'numeric',minute:'2-digit'}):d.toLocaleDateString('en-AU',{day:'numeric',month:'short'})};
function state(){
  const d=$('dname'),chg=dirty();if(document.activeElement!==d&&d.value!==name)d.value=name;d.style.width=Math.min(280,Math.max(120,(name||'Untitled email').length*8.2+22))+'px';
  put($('dstate'),cur&&!chg?`${ic('tick')}Saved`:cur?'Unsaved changes':chg?'Not saved':'');
  $('save').disabled=!on2||busy||!!cur&&!chg;$('undo').disabled=!hist.length;$('redo').disabled=!fut.length;
}
let askDone=null;
function ask(title,body,buttons){                                 // resolves the chosen value, or '' when closed
  $('askT').textContent=title;$('askP').textContent=body;$('askB').innerHTML='<button class="btn" data-v="">Cancel</button>'+buttons.map(([v,t],i)=>`<button class="btn${i===buttons.length-1?' main':''}" data-v="${v}">${t}</button>`).join('');
  $('ask').returnValue='';$('ask').showModal();return new Promise(r=>askDone=r);
}
$('askB').onclick=e=>{const v=e.target.dataset.v;if(v!==undefined)$('ask').close(v)};
$('ask').onclose=()=>{const f=askDone;askDone=null;f?.($('ask').returnValue)};
async function work(fn){if(busy)return;busy=true;state();try{return await fn()}catch{toast('That didn’t save. The browser may be out of space for saved designs.')}finally{busy=false;state()}}
async function write(){                                           // true once the design is stored
  name=name.trim()||str(`${heroN(st)&&st.hsrc==='mine'&&st.picks?.[0]?.title||(heroOf(st.hero).text?str(st.hline,50).replace(/\s*\{name\}/gi,''):'')||heroOf(st.hero).name}, ${new Date().toLocaleDateString('en-AU',{day:'numeric',month:'short'})}`,80);
  let old=null;
  if(cur){
    const s=await db.doc('designs/'+cur.id).get();old=s.exists?s.data():null;
    if(old&&old.rev!==cur.rev){
      const a=await ask('There’s a newer version','This design was saved in another tab after you opened it here.',[['over','Replace it'],['copy','Save as a copy']]);
      if(!a)return false;if(a==='copy'){name=str(name+' (copy)',80);tab=nextTab();setCur(null);old=null}
    }
  }
  const prev=cur,id=cur?.id||newId(),rev=newId(),now=Date.now(),{rows,...rest}=st;setCur({id,rev,key:canon(st),name});
  try{await db.doc('designs/'+id).set({name,st:{...rest,rows:rows.map(({id,...r})=>r)},rev,status:old?.status||'draft',by:old?.by||me.id,created:old?.created||now,updated:now,updatedBy:me.id})}
  catch(e){setCur(prev);throw e}
  if(location.hash.slice(1)!==id)location.hash=id;return true;
}
const nextTab=()=>Math.max(tab,...Object.keys(tabs).map(Number))+1;
function load(s,n,c,step=true){                                   // put a design in the editor; Undo brings back what was there
  if(step){past(snap());tab=nextTab()}
  change.key=0;st=s;name=n;sel='hero';fresh=canon(s);setCur(c);draw();save();state();render();$('canvas').scrollTop=0;
}
async function leave(){                                           // false means stay
  if(!dirty())return true;
  const a=await ask('Save your changes first?',cur?`“${cur.name}” has changes you haven’t saved.`:'The email you’re working on isn’t saved.',[['drop','Don’t save'],['save','Save']]);
  if(a==='save'){let ok=false;await work(async()=>{ok=await write()});return ok}
  return a==='drop';
}
const noHash=()=>{if(location.hash.length>1)history.replaceState(null,'',location.pathname+location.search)};
async function openDesign(id){if(cur?.id===id&&!dirty())return;if(!await leave())return;const d=docs.get(id);if(!d)return;load(tidy(d.st),d.name,{id,rev:d.rev,key:d.key,name:d.name});if(location.hash.slice(1)!==id)location.hash=id}
async function startNew(p){if(!await leave())return;load(M.fromTemplate(p),'',null);noHash()}
async function copyOf(id){if(!await leave())return;const d=docs.get(id);if(!d)return;load(tidy(d.st),str(d.name+' (copy)',80),null);noHash();$('dname').select()}
async function remove(id){const d=docs.get(id);if(d&&await ask(`Delete “${d.name}”?`,'This can’t be undone.',[['yes','Delete']]))await work(()=>db.doc('designs/'+id).delete())}
$('save').onclick=()=>work(async()=>{if(await write())toast('Saved in this browser')});
$('dname').oninput=e=>change(()=>name=e.target.value,'dname');
$('dname').onkeydown=e=>{if(e.key==='Enter')e.target.blur()};
$('dname').onblur=()=>{change.key=0;state()};
addEventListener('hashchange',()=>{const id=location.hash.slice(1);if(id&&id!==cur?.id&&docs.has(id))openDesign(id)});
async function connect(){
  if(!window.claude?.use)return;db=await window.claude.use('db');me=await (await window.claude.use('user'))?.me?.()||me;if(!db)return;on2=true;state();
  db.collection('designs').onSnapshot(s=>{
    const m=new Map(),had=cur&&docs.has(cur.id);
    for(const x of s.docs){const d=x.data(),t=tidy(d?.st);if(t)m.set(x.id,{...d,name:str(d.name,80)||'Untitled email',st:t,key:canon(t),updated:+d.updated||0})}
    docs=m;const d=cur&&m.get(cur.id);
    if(d&&d.rev!==cur.rev&&!dirty()&&!busy)load(tidy(d.st),d.name,{id:cur.id,rev:d.rev,key:d.key,name:d.name},false);
    else if(!d&&had&&!busy)setCur(null);
    state();if(want){const id=want;want='';if(m.has(id))openDesign(id);else toast('That design isn’t in this browser.')}
  },()=>{});
}

/* ---- start ---- */
function start(d){
  let s=d?.st,x=d?.x;if(!s)try{s=JSON.parse(localStorage.getItem('binge-local-1'));x=JSON.parse(localStorage.getItem('binge-local-2'))}catch{}
  const old=s&&s.v!==2;s=tidy(s);const first=!s;if(s){st=s;if(old&&x?.cur)x.cur.key=canon(s)}
  fresh=typeof x?.fresh==='string'?x.fresh:canon(M.fromTemplate(TEMPLATES[0]));name=str(x?.name,80);if(s&&x?.cur?.id)cur=tabs[tab]=x.cur;
  want=location.hash.slice(1);if(want===cur?.id)want='';
  $('library').innerHTML=ic('grid')+'<span>Designs</span>';$('undo').innerHTML=ic('undo');$('redo').innerHTML=ic('redo');$('code').innerHTML=ic('code');$('add').innerHTML=ic('plus')+'Add a section';
  document.querySelectorAll('[data-close]:empty').forEach(b=>b.innerHTML=ic('x'));
  if(innerWidth<900)dev='mobile';press($('device'),dev);press($('tabs'),'canvas');
  draw();state();fit();new ResizeObserver(fit).observe($('canvas'));render();connect().then(()=>{if(first&&!want)openLibrary()});
}
const hot=window.claude?.hot;hot?.snapshot?.(()=>({st,x:{cur,name,fresh}}));
hot?.ready?hot.ready(start):start(hot?.data);
}
