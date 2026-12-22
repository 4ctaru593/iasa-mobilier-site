/* Fiche produit : galerie, agrandissement, sélection, partage. Les données viennent de window.FICHE. */
(()=>{const {nom:N,titre:T,marque:M,photos:IM}=window.FICHE,$=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
let i=0;const ims=$$('#gm img'),th=$$('#gt button');
function show(k){i=(k+IM.length)%IM.length;ims.forEach((m,j)=>{if(j===i&&!m.src)m.src=m.dataset.src;m.classList.toggle('on',j===i)});th.forEach((b,j)=>b.setAttribute('aria-current',j===i));th[i].scrollIntoView({block:'nearest',inline:'nearest'});$('#gc').textContent=(i+1)+' / '+IM.length;const n=ims[(i+1)%IM.length];if(n&&!n.src)n.src=n.dataset.src}
$('#gp').onclick=()=>show(i-1);$('#gx').onclick=()=>show(i+1);$('#gt').onclick=e=>{const b=e.target.closest('[data-i]');if(b)show(+b.dataset.i)};
if(IM.length<2){$('#gp').hidden=$('#gx').hidden=true}
let x0=0;$('#gm').addEventListener('touchstart',e=>x0=e.touches[0].clientX,{passive:true});$('#gm').addEventListener('touchend',e=>{const d=e.changedTouches[0].clientX-x0;if(Math.abs(d)>40)show(i+(d<0?1:-1))});
const lb=$('#lb');let li=0;function lbs(k){li=(k+IM.length)%IM.length;$('#lbi').src=IM[li];$('#lbi').alt=T+', photo '+(li+1)}
function lbo(k){lbs(k);lb.classList.add('on');document.body.style.overflow='hidden';$('#lbx').focus()}function lbc(){lb.classList.remove('on');document.body.style.overflow=''}
$('#gz').onclick=()=>lbo(i);$('#grid').onclick=e=>{const b=e.target.closest('[data-i]');if(b)lbo(+b.dataset.i)};$('#lbx').onclick=lbc;$('#lbp').onclick=()=>lbs(li-1);$('#lbn').onclick=()=>lbs(li+1);lb.onclick=e=>{if(e.target===lb)lbc()};
/* menu */
const idx=$('#index'),menu=o=>{idx.hidden=!o;requestAnimationFrame(()=>idx.classList.toggle('on',o));$('#idxb').setAttribute('aria-expanded',o);document.body.style.overflow=o?'hidden':'';$(o?'#idxx':'#idxb').focus()};
$('#idxb').onclick=()=>menu(true);$('#idxx').onclick=()=>menu(false);addEventListener('keydown',e=>{if(e.key==='Escape'&&!idx.hidden)menu(false)});
addEventListener('keydown',e=>{if(!idx.hidden)return;if(lb.classList.contains('on')){if(e.key==='Escape')lbc();if(e.key==='ArrowRight')lbs(li+1);if(e.key==='ArrowLeft')lbs(li-1)}else{if(e.key==='ArrowRight')show(i+1);if(e.key==='ArrowLeft')show(i-1)}});
const K='iasa-sel';let sel=[];try{sel=JSON.parse(localStorage.getItem(K)||'[]')}catch(e){}
function ui(){const on=sel.some(x=>x[0]===N);$('#add').setAttribute('aria-pressed',on);$('#add').textContent=on?'Dans ma demande ✓':'Ajouter à ma demande';$$('[data-count]').forEach(e=>{e.textContent=sel.length;e.hidden=!sel.length})}
$('#add').onclick=()=>{const k=sel.findIndex(x=>x[0]===N);if(k>-1)sel.splice(k,1);else sel.push([N,1]);try{localStorage.setItem(K,JSON.stringify(sel))}catch(e){}ui();toast(k>-1?'Retiré de votre demande':'Ajouté à votre demande')};ui();
const url=location.href.split('#')[0],txt=`${T}, mobilier ${M}, présenté par IASA au Cameroun : ${url}`;
$('#wa').href='https://wa.me/?text='+encodeURIComponent(txt);$('#ml').href='mailto:?subject='+encodeURIComponent(`${T}, mobilier ${M}`)+'&body='+encodeURIComponent(txt);
$('#cp').onclick=async()=>{try{await navigator.clipboard.writeText(url);toast('Lien copié')}catch(e){toast('Copie impossible')}};
function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(t._t);t._t=setTimeout(()=>t.classList.remove('on'),1800)}
})();
