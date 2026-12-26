// One live email on the canvas. It updates only the blocks that changed, so the page never flashes, and reports what was clicked.
window.Board=(()=>{
const CSS=`html{overflow:hidden}a{cursor:default}[data-e]{cursor:text;border-radius:3px;transition:box-shadow .12s}[data-e]:hover{box-shadow:0 0 0 3px rgba(79,123,255,.55)}
[data-e][contenteditable]{outline:none;box-shadow:0 0 0 3px #4f7bff!important;min-width:1ch;min-height:1.2em;display:inline-block;cursor:text;user-select:text}
a[href*="#slot-"]{cursor:pointer;position:relative}
a[href*="#slot-"]:is(.peek,:has(img)):hover::after{content:"Change title";position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);padding:8px 14px;border-radius:99px;background:#fff;color:#0c161c;font:600 13px/18px Figtree,"Helvetica Neue",Arial,sans-serif;letter-spacing:0;white-space:nowrap;box-shadow:0 4px 18px rgba(0,0,0,.45)}
a[href*="#slot-"]:has(img[src^="data:"])::after{display:none}a[href*="#slot-"]:hover img[src^="data:"]{filter:brightness(1.25)}`;
const body=d=>{                                                     // the browser parks a comment before the first row outside the table body, so bring it in
  const tb=d.querySelector('.container>tbody'),out=[...tb.parentNode.childNodes].filter(n=>n.nodeType===8);if(out.length)tb.prepend(...out);return tb;
};
function groups(tb){                                               // blocks start at a <!--@key--> comment
  const m=new Map();let k=null;
  for(const n of tb.childNodes){if(n.nodeType===8&&n.data[0]==='@'){k=n.data.slice(1);m.set(k,[])}if(k)m.get(k).push(n)}
  return m;
}
const print=ns=>ns.map(n=>n.outerHTML||n.data||'').join('');
return class{
  constructor(kind,on){
    this.kind=kind;this.w=kind==='mobile'?390:760;this.on=on;this.sig=new Map();this.h=600;this.k=1;
    this.el=document.createElement('section');this.el.className='board '+kind;
    this.el.innerHTML=`<div class="sheet"><iframe title="Email preview, ${kind==='mobile'?'phone':'desktop'}"></iframe></div><div class="over"><div class="ring hov"><span></span></div><div class="ring sel"></div><div class="bar" role="toolbar" aria-label="Section"></div><button class="plus" aria-label="Add a section below" title="Add a section below"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 6v12M6 12h12"/></svg></button></div>`;
    this.frame=this.el.querySelector('iframe');this.sheet=this.el.querySelector('.sheet');
    const q=s=>this.el.querySelector(s);this.hov=q('.hov');this.sel=q('.sel');this.bar=q('.bar');this.plus=q('.plus');
  }
  get doc(){return this.frame.contentDocument}
  write(page){
    if(!this.live){
      if(this.first){this.first=page;return}this.first=page;
      this.frame.onload=()=>{if(this.live||!this.doc.querySelector('.container'))return;this.live=true;const d=this.doc,s=d.createElement('style');s.id='ed';s.textContent=CSS;d.head.append(s);
        const nd=new DOMParser().parseFromString(page,'text/html');for(const [k,ns] of groups(body(nd)))this.sig.set(k,print(ns));
        this.listen(d);new this.frame.contentWindow.ResizeObserver(()=>this.measure()).observe(d.querySelector('body>table'));this.measure();
        if(this.first!==page)this.write(this.first)};
      this.frame.srcdoc=page;return;
    }
    this.patch(new DOMParser().parseFromString(page,'text/html'));this.measure();
  }
  patch(nd){
    const d=this.doc,a=[...d.querySelectorAll('style:not(#ed)')],b=[...nd.querySelectorAll('style')];   // phone styles, then gradients if the hero has any
    b.forEach((y,i)=>{if(!a[i]){const x=d.createElement('style');x.textContent=y.textContent;d.head.insertBefore(x,d.getElementById('ed'))}else if(a[i].textContent!==y.textContent)a[i].textContent=y.textContent});a.slice(b.length).forEach(x=>x.remove());
    for(const s of ['body','body>table','body>table>tbody>tr>td','.container']){const x=d.querySelector(s),y=nd.querySelector(s);for(const n of ['style','bgcolor'])if(y.hasAttribute(n)&&x.getAttribute(n)!==y.getAttribute(n))x.setAttribute(n,y.getAttribute(n))}
    const tb=body(d),was=groups(tb),now=groups(body(nd)),sig=new Map(),out=[];
    const next=new Map([...now].map(([k,ns])=>[k,print(ns)])), busy=k=>was.get(k)?.some(n=>n.querySelector?.('[contenteditable]')), keep=k=>was.has(k)&&(this.sig.get(k)===next.get(k)||busy(k));
    const pics=[...was].filter(([k])=>!now.has(k)||!keep(k)).flatMap(([,ns])=>ns.flatMap(n=>[...(n.querySelectorAll?.('img')||[])]));
    for(const [k,ns] of now){
      if(keep(k)){out.push(...was.get(k));sig.set(k,this.sig.get(k)===next.get(k)?next.get(k):'');continue}
      const use=ns.map(n=>d.importNode(n,true));sig.set(k,next.get(k));
      for(const im of use.flatMap(n=>[...(n.querySelectorAll?.('img')||[])])){   // reuse pictures that are already loaded, so nothing flickers
        const i=pics.findIndex(o=>o.getAttribute('src')===im.getAttribute('src'));if(i<0)continue;const [o]=pics.splice(i,1);
        for(const t of [...o.attributes])if(!im.hasAttribute(t.name))o.removeAttribute(t.name);for(const t of im.attributes)o.setAttribute(t.name,t.value);im.replaceWith(o)}
      out.push(...use);
    }
    const cur=[...tb.childNodes];if(cur.length!==out.length||cur.some((n,i)=>n!==out[i]))tb.replaceChildren(...out);
    this.sig=sig;
  }
  keyOf(node,g=groups(body(this.doc))){for(const [k,ns] of g)if(ns.some(n=>n.contains?.(node)))return k;return null}
  rect(key){                                                       // where a block sits, in canvas pixels
    if(!this.live)return null;const ns=groups(body(this.doc)).get(key);if(!ns)return null;let t=1e9,b=-1;
    for(const n of ns)if(n.getBoundingClientRect&&n.nodeType===1){const r=n.getBoundingClientRect();if(r.height){t=Math.min(t,r.top);b=Math.max(b,r.bottom)}}
    const c=this.doc.querySelector('.container').getBoundingClientRect();
    return b<0?null:{x:c.left*this.k,y:t*this.k,w:c.width*this.k,h:(b-t)*this.k};
  }
  measure(){const t=this.doc?.querySelector('body>table');if(!t)return;const h=Math.ceil(t.getBoundingClientRect().height);if(h&&h!==this.h){this.h=h;this.size(this.k)}this.on.moved(this)}
  size(k){this.k=k;const s=this.sheet.style,f=this.frame.style;s.width=this.el.style.width=this.w*k+'px';s.height=this.el.style.height=Math.round(this.h*k)+'px';f.width=this.w+'px';f.height=this.h+'px';f.transform=`scale(${k})`}
  listen(d){
    d.addEventListener('mousemove',e=>this.on.hover(this,this.keyOf(e.target)));
    d.documentElement.addEventListener('mouseleave',()=>this.on.hover(this,null));
    d.addEventListener('dragstart',e=>e.preventDefault());
    d.addEventListener('keydown',e=>this.on.key(e));
    d.addEventListener('click',e=>{e.preventDefault();const t=e.target.closest?.('[contenteditable]');if(t)return;this.on.click(this,this.keyOf(e.target),e.target.closest?.('[data-e]'),(e.target.closest?.('a[href*="#slot-"]')?.getAttribute('href').match(/#slot-(\w+-\d+)/)||[])[1],e)});
  }
  edit(el,raw,max,e,{input,done,many}){                                 // type straight into the email
    const d=this.doc;el.textContent=raw;el.style.opacity='';el.style.whiteSpace=many?'pre-wrap':'';
    el.contentEditable='plaintext-only';if(el.contentEditable!=='plaintext-only')el.contentEditable='true';
    el.focus({preventScroll:true});
    const s=d.getSelection(),r=e&&(d.caretRangeFromPoint?.(e.clientX,e.clientY));
    if(r&&el.contains(r.startContainer)){s.removeAllRanges();s.addRange(r)}else{s.selectAllChildren(el);s.collapseToEnd()}
    const end=()=>{el.removeEventListener('blur',end);el.removeAttribute('contenteditable');this.sig.set(this.keyOf(el),'');done()};
    el.addEventListener('blur',end);
    el.addEventListener('keydown',x=>{x.stopPropagation();if(x.key==='Enter'&&!many||x.key==='Escape'){x.preventDefault();el.blur()}});
    el.addEventListener('input',()=>{let v=el.textContent.replace(many?/[^\S\n]/g:/\s/g,' ');if(v.length>max){v=v.slice(0,max);el.textContent=v;s.selectAllChildren(el);s.collapseToEnd()}input(v)});
  }
}})();
