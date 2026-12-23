/* Demande « une question à la fois ». Sans ce script, toutes les questions s'affichent et le formulaire part quand même. */
(()=>{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],F=$('#demande'),C=window.CATALOGUE;
const WA='237699946913',MAIL='contact@iasa-cameroun.com',MAX=4e6,CLE='iasa-demande',ORDRE=['besoin','secteur','effectif','delai'],AO="Appel d'offres";
const NOMS={besoin:'Besoin',secteur:'Secteur',effectif:'Personnes',delai:'Échéance'};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
F.noValidate=true;

/* menu de la page */
const idx=$('#index'),menu=o=>{idx.hidden=!o;requestAnimationFrame(()=>idx.classList.toggle('on',o));$('#idxb').setAttribute('aria-expanded',o);document.body.style.overflow=o?'hidden':'';$(o?'#idxx':'#idxb').focus()};
$('#idxb').onclick=()=>menu(true);$('#idxx').onclick=()=>menu(false);addEventListener('keydown',e=>{if(e.key==='Escape'&&!idx.hidden)menu(false)});

/* mémoire : réponses 1 à 4 seulement, jamais le nom ni le téléphone */
let S={r:{},saut:[]};
try{S=Object.assign(S,JSON.parse(sessionStorage.getItem(CLE)||'{}'))}catch(e){}
const garder=()=>{try{sessionStorage.setItem(CLE,JSON.stringify(S))}catch(e){}};
/* compteur maison : le nom de l'étape seulement, une fois par demande, sans cookie ni réponse */
const mesure=n=>{S.vu=S.vu||[];if(S.vu.includes(n))return;S.vu.push(n);garder();try{navigator.sendBeacon('/api/mesure',n)}catch(e){}};
let sel=[];try{sel=JSON.parse(localStorage.getItem('iasa-sel')||'[]')}catch(e){}
const garderSel=()=>{try{localStorage.setItem('iasa-sel',JSON.stringify(sel))}catch(e){}$$('[data-count]').forEach(e=>{e.textContent=sel.length;e.hidden=!sel.length})};

const radio=(n,k)=>F.querySelector(`[name="${n}"][data-k="${CSS.escape(k)}"]`);
const estAO=()=>S.r.besoin===AO;
const manque=n=>!S.r[n];
const chemin=()=>estAO()?['besoin','final']:[...ORDRE,'final'];
const etapes=()=>chemin().filter(e=>e==='final'||!S.saut.includes(e));

/* ce que l'on sait déjà : adresse, simulateur, réponses de la visite */
const arrivee=!history.state||!history.state.e;
if(arrivee){
 if(S.ref)S={r:{},saut:[]};
 const u=new URLSearchParams(location.search),lu=(n,k)=>{const i=k&&radio(n,k.toLowerCase());if(i)S.r[n]=i.value};
 lu('besoin',u.get('besoin'));lu('secteur',u.get('secteur'));lu('effectif',u.get('effectif'));lu('delai',u.get('delai'));
 const pr=u.get('produit'),of=u.get('ofifran'),nom=(pr&&C.actiu[pr])||(of&&C.ofifran[of]);
 if(nom){if(!sel.some(x=>x[0]===nom))sel.push([nom,1]);if(!u.get('besoin'))S.r.besoin=radio('besoin',pr==='qyos'?'cabines':'achat').value}
 if(of||u.get('marque')==='ofifran')S.r.marque='Ofifran';
 const PR={entreprise:'Entreprise',institution:'Institution publique',architecte:"Architecte d'intérieur"}[u.get('profil')];if(PR)S.r.profil=PR;
 S.saut=ORDRE.filter(n=>S.r[n]);
 garder();
}
garderSel();
ORDRE.forEach(n=>{const i=[...F.elements[n]].find(x=>x.value===S.r[n]);if(i)i.checked=true});
if(S.r.surface)F.surface.value=S.r.surface;

/* écrans */
let ecran='',mod=false;
function montrer(e,focus=true){
 if(S.ref&&e!=='envoye')e='envoye';
 if(e!=='envoye'){const c=chemin();if(!c.includes(e))e=c.find(x=>x!=='final'&&manque(x))||'final';if(e==='final'){const m=c.find(x=>x!=='final'&&manque(x));if(m)e=m}}
 ecran=e;const ao=estAO();
 $$('.qe').forEach(f=>f.classList.toggle('on',f.dataset.e===e||(e==='final'&&ao&&f.dataset.e==='ao')||(e==='envoye'&&!S.complet&&f.dataset.e==='plus')));
 $('#panne').hidden=true;
 $('#bien').hidden=e!=='envoye'||!!S.complet;$('#fini').hidden=e!=='envoye'||!S.complet;$('#neuf').hidden=e!=='envoye';
 let cible;
 if(e==='envoye'){$('#ref').textContent=$('#ref2').textContent=S.ref;if(!ao)$('#mail-plus').append($('.qmail'));messages();cible=S.complet?$('#fini'):$('#bien')}
 else{
  const L=etapes(),i=L.indexOf(e),txt=mod?'Modifier votre réponse':L.length>1&&i>=0?`Question ${i+1} sur ${L.length}`:'';
  $$('.qn').forEach(x=>x.textContent='');
  const f=$(`.qe[data-e="${e==='final'&&ao?'ao':e}"]`);f.querySelector('.qn').textContent=txt;cible=f.querySelector('legend');
  $$('[data-retour]').forEach(b=>b.hidden=!(history.state&&history.state.n>0));
  if(e==='final')final(ao);
 }
 if(e!=='envoye')mesure(e==='final'?ao?'ao':'coordonnees':e);
 if(focus){cible.focus({preventScroll:true});const y=$('.qcadre').getBoundingClientRect().top;if(y<60||y>innerHeight*.5)scrollTo({top:scrollY+y-88,behavior:'instant'})}
}
function final(ao){
 $('.qe[data-e=final] .qt').textContent=ao?'Vos coordonnées':'Où vous envoyer notre réponse ?';
 $('#lsoc').textContent=ao?'Institution':'Société ou institution';
 const m=$('.qmail');$('#mail-ao').append(m);$('#mail-ao').hidden=!ao;F.email.required=ao;
 m.querySelector('span').innerHTML=ao?'E-mail <i>*</i>':'E-mail';
 recap()}
function recap(){
 const L=(estAO()?['besoin']:ORDRE).map(n=>`<div><dt>${NOMS[n]}</dt><dd>${esc(S.r[n]||'')}</dd><button type="button" data-mod="${n}" aria-label="Modifier : ${NOMS[n]}">Modifier</button></div>`);
 [['profil','Profil'],['marque','Marque'],['sim','Simulateur']].forEach(([k,t])=>{if(S.r[k])L.push(`<div><dt>${t}</dt><dd>${esc(S.r[k])}</dd><button type="button" data-ote="${k}" aria-label="Retirer : ${t}">Retirer</button></div>`)});
 const P=sel.map(([n,q],i)=>`<li><span>${esc(n)}</span><input data-q="${i}" value="${esc(q)}" inputmode="numeric" aria-label="Quantité ${esc(n)}"><button type="button" data-rm="${i}" aria-label="Retirer ${esc(n)}">Retirer</button></li>`).join('');
 $('#recap').innerHTML=`<dl>${L.join('')}</dl>${P?`<p>Votre sélection</p><ul>${P}</ul>`:''}`}
$('#recap').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
 if(b.dataset.mod)aller(b.dataset.mod,true);
 else if(b.dataset.ote){delete S.r[b.dataset.ote];garder();recap();$('.qe[data-e=final] legend').focus({preventScroll:true})}
 else if(b.dataset.rm){sel.splice(+b.dataset.rm,1);garderSel();recap();$('.qe[data-e=final] legend').focus({preventScroll:true})}});
$('#recap').addEventListener('change',e=>{const i=e.target.dataset.q;if(i==null)return;sel[i][1]=Math.max(1,parseInt(e.target.value,10)||1);e.target.value=sel[i][1];garderSel()});

function aller(e,m=false){const n=(history.state&&history.state.n||0)+1;mod=m;history.pushState({e,n,m},'');montrer(e)}
addEventListener('popstate',e=>{const s=e.state;if(!s||!s.e)return;mod=!!s.m;montrer(s.e)});
function valider(){
 const f=$(`.qe[data-e="${ecran}"]`),i=f.querySelector('input:checked');
 if(!i){f.querySelector('.qerr').textContent='Choisissez une réponse pour continuer.';(f.querySelector('input')).focus();return}
 S.r[ecran]=i.value;garder();if(ecran==='besoin')mesure('q1');
 const m=chemin().find(x=>x!=='final'&&manque(x));
 if(mod){if(m)aller(m);else history.back();return}
 const L=etapes(),k=L.indexOf(ecran);aller(k>=0&&L[k+1]||m||'final')}
/* souris et doigt : le clic sur la réponse avance. Les flèches du clavier ne touchent que l'input et n'avancent pas. */
let attente=0;
$$('.qr label').forEach(l=>l.addEventListener('click',e=>{if(e.target.tagName==='INPUT')return;clearTimeout(attente);attente=setTimeout(valider,180)}));
$$('.qr input').forEach(i=>{i.addEventListener('change',()=>i.closest('.qe').querySelector('.qerr').textContent='');i.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();valider()}})});
F.addEventListener('click',e=>{if(e.target.closest('[data-suite]'))valider();else if(e.target.closest('[data-retour]'))history.back()});

/* contrôles */
function numero(v){let d=v.replace(/\D/g,'');const inter=/^\s*(\+|00)/.test(v);if(/^\s*00/.test(v))d=d.slice(2);
 if(!inter&&/^[26]\d{8}$/.test(d))d='237'+d;else if(!inter&&!/^237[26]\d{8}$/.test(d))return'';
 if(d.startsWith('237'))return/^237[26]\d{8}$/.test(d)?d:'';return/^[1-9]\d{7,14}$/.test(d)?d:''}
const jour=()=>{const d=new Date();return new Date(d-d.getTimezoneOffset()*6e4).toISOString().slice(0,10)};
const faute=(i,t)=>{const r=i.closest('.qf');r.querySelector('.qerr').textContent=t;r.classList.toggle('ko',!!t);i.setAttribute('aria-invalid',!!t);return t?i:null};
const vide=i=>i.value.trim()?'':'À compléter';
const REGLES={societe:vide,nom:vide,
 telephone:i=>vide(i)||(numero(i.value)?'':"Indiquez 9 chiffres pour le Cameroun, ou l'indicatif du pays (ex. +33…)"),
 email:i=>i.required&&vide(i)||(i.value.trim()&&!/^\S+@\S+\.\S+$/.test(i.value.trim())?'Adresse incomplète':''),
 date_limite:i=>vide(i)||(i.value<jour()?'Cette date est passée':''),
 reference_dao:i=>i.value.trim()||F.dao.files[0]?'':'Joignez le DAO ou indiquez sa référence'};
function controler(){
 const ko=(estAO()?['reference_dao','date_limite']:[]).concat(['societe','nom','telephone'],estAO()?['email']:[]).map(n=>faute(F.elements[n],REGLES[n](F.elements[n]))).filter(Boolean);
 const ok=F.accord.checked;$('#eok').textContent=ok?'':'Votre accord est nécessaire pour vous recontacter.';if(!ok)ko.push(F.accord);
 if(ko[0])ko[0].focus();return!ko.length}
F.addEventListener('input',e=>{const n=e.target.name,r=e.target.closest('.qf.ko');if(r&&REGLES[n])faute(e.target,REGLES[n](e.target));if(n==='accord'&&e.target.checked)$('#eok').textContent=''});
const mo=f=>(f.size/1e6).toFixed(1).replace('.',',')+' Mo';
['dao','plan'].forEach(n=>F.elements[n].addEventListener('change',e=>{const f=e.target.files[0],l=f&&f.size>MAX;
 faute(e.target,l?`Fichier trop lourd (${mo(f)}). ${S.ref?`Envoyez-le par WhatsApp ou e-mail en indiquant votre référence ${S.ref}.`:'Envoyez votre demande sans attendre : vous transmettrez le fichier par WhatsApp ou e-mail, avec la référence affichée ensuite.'}`:'');
 if(n==='dao')faute(F.reference_dao,'')}));

/* messages et envoi */
let nonJoint='';
const lignes=()=>sel.map(([n,q])=>`${n} × ${q}`);
const dateFr=v=>v?v.split('-').reverse().join('/'):'';
const titre=()=>estAO()?`APPEL D'OFFRES · limite le ${dateFr(F.date_limite.value)}`:[S.r.besoin,S.r.secteur,S.r.effectif,S.r.delai].filter(Boolean).map((x,i)=>i>1?x.toLowerCase():x).join(' · ');
const net=v=>v.trim().replace(/\s+/g,' ');
const objet=()=>`[${S.ref||refer}] ${[titre(),net(F.societe.value)].filter(Boolean).join(' · ')}`;
function texte(){const v=n=>net(F.elements[n].value),L=['Bonjour IASA,','',S.ref?`Ma demande porte la référence ${S.ref}.`:`Voici ma demande (référence ${refer}).`,''];
 const a=(t,x)=>{if(x)L.push(`${t} : ${x}`)};
 a('Besoin',S.r.besoin);if(estAO()){a('Référence du DAO',v('reference_dao'));a('Date limite',dateFr(F.date_limite.value))}else{a('Secteur',S.r.secteur);a('Personnes',S.r.effectif);a('Échéance',S.r.delai)}
 a('Profil',S.r.profil);a('Marque',S.r.marque);a('Société',v('societe'));a('Nom',v('nom'));a('Téléphone',v('telephone'));a('E-mail',v('email'));
 a('Ville',v('ville'));a('Surface',v('surface')&&v('surface')+' m²');a('Espaces',$$('[name=espaces]:checked').map(x=>x.value).join(', '));a('Budget',v('budget'));
 if(sel.length)L.push('','Sélection :',...lignes());a('Simulateur',S.r.sim);if(F.message.value.trim())L.push('',F.message.value.trim());
 return L.join('\n')}
function messages(){const t=texte();$$('[data-wam]').forEach(a=>a.href=`https://wa.me/${WA}?text=${encodeURIComponent(t)}`);$$('[data-mam]').forEach(a=>a.href=`mailto:${MAIL}?subject=${encodeURIComponent(S.ref||refer?objet():'Demande')}&body=${encodeURIComponent(t)}`)}
document.addEventListener('click',e=>{if(e.target.closest('a[href^="https://wa.me/"]'))mesure('whatsapp')});
/* sans 0, O, 1, I ni L : la référence se dicte au téléphone */
const tirer=()=>'IASA-'+[...crypto.getRandomValues(new Uint8Array(4))].map(x=>'23456789ABCDEFGHJKMNPQRSTUVWXYZ'[x%31]).join('');
let refer='';

async function poster(champs,fichier){
 const d=new FormData(),v=(k,x)=>{if(x)d.append(k,x)};
 const tel=numero(F.telephone.value);
 d.append('form-name','demande-etude');d.append('bot-field',F.elements['bot-field'].value);
 if(tel)v('repondre',/^2372/.test(tel)?`Ligne fixe, à rappeler : +${tel}`:`https://wa.me/${tel}`);
 Object.entries(champs).forEach(([k,x])=>v(k,x));
 if(fichier)d.append(fichier[0],fichier[1]);
 const stop=new AbortController(),t=setTimeout(()=>stop.abort(),fichier?45e3:25e3);
 try{return(await fetch('/',{method:'POST',body:d,signal:stop.signal})).ok}catch(e){return false}finally{clearTimeout(t)}}
/* un fichier de plus de 4 Mo ne part pas, et ne bloque pas le reste */
function piece(n,sans){const f=F.elements[n].files[0];nonJoint='';if(!f)return null;if(f.size>MAX||sans){nonJoint=`${f.name} (${mo(f)}), à recevoir par WhatsApp ou e-mail`;return null}return[n,f]}
const dire=(el)=>{el.hidden=!nonJoint;el.textContent=nonJoint?`Votre fichier n'est pas joint. Envoyez-le par WhatsApp ou e-mail en indiquant votre référence ${S.ref}.`:''};
let occupe=false;
async function envoyer(sans=false){
 if(occupe)return;const plus=!!S.ref,b=$(plus?'#envoi2':'#envoi'),h=b.innerHTML,v=n=>net(F.elements[n].value);
 let champs;const p=piece(plus?'plan':'dao',sans||!plus&&!estAO());
 if(plus){
  const esp=$$('[name=espaces]:checked').map(x=>x.value).join(', ');
  champs={email:v('email'),ville:v('ville'),surface:v('surface'),espaces:esp,budget:v('budget'),message:F.message.value.trim()};
  if(!Object.entries(champs).some(([k,x])=>x&&!(k==='email'&&estAO()))&&!p&&!nonJoint){$('#eplus').textContent='Renseignez au moins un élément.';return}
  if(faute(F.email,REGLES.email(F.email))){F.email.focus();return}
  $('#eplus').textContent='';
  champs={subject:`[${S.ref}] Complément${v('societe')?' · '+v('societe'):''}`,reference:S.ref,etape:'Complément de dossier',societe:v('societe'),nom:v('nom'),telephone:v('telephone'),...champs,fichier_non_joint:nonJoint};
 }else{
  if(!controler())return;
  refer=refer||tirer();const ao=estAO();if(!ao)nonJoint='';
  champs={subject:objet(),reference:refer,etape:'Demande',profil:S.r.profil,besoin:S.r.besoin,...(ao?{reference_dao:v('reference_dao'),date_limite:dateFr(F.date_limite.value)}:{secteur:S.r.secteur,effectif:S.r.effectif,delai:S.r.delai}),
   societe:v('societe'),nom:v('nom'),telephone:v('telephone'),email:ao?v('email'):'',accord:'oui',marque:S.r.marque,selection:lignes().join(', '),simulateur:S.r.sim,fichier_non_joint:nonJoint};
 }
 occupe=true;b.disabled=true;b.textContent='Envoi en cours…';$('#encore').disabled=true;$('#panne').hidden=true;
 const ok=await poster(champs,p);
 occupe=false;b.disabled=false;b.innerHTML=h;$('#encore').disabled=false;
 if(!ok){messages();$('#sansf').hidden=!p;$('#panne').hidden=false;$('#panne').focus();$('#panne').scrollIntoView({block:'center'});return}
 if(plus){S.complet=true;garder();mesure('complement');montrer('envoye');dire($('#lourd2'));return}
 S.ref=refer;garder();mesure('envoi');mod=false;
 history.replaceState({e:'envoye',n:history.state&&history.state.n||0},'');montrer('envoye');dire($('#lourd'))}
F.addEventListener('submit',e=>{e.preventDefault();if(ORDRE.includes(ecran))valider();else envoyer()});
$('#encore').onclick=()=>envoyer();$('#sansf').onclick=()=>envoyer(true);
$('#neuf button').onclick=()=>{S={r:{},saut:[]};garder();history.replaceState(null,'');location.assign('/demande/')};

/* « Demander une étude » depuis cette page : on repart de zéro après un envoi, sinon on garde la saisie en cours */
document.addEventListener('click',e=>{const a=e.target.closest('a[href="/demande/"]');if(!a)return;e.preventDefault();if(S.ref){$('#neuf button').click();return}if(!idx.hidden)menu(false);montrer(ecran)});

const debut=arrivee?etapes().find(e=>e==='final'||manque(e)):history.state.e;
if(arrivee)history.replaceState({e:debut,n:0},'');else mod=!!history.state.m;
if(arrivee&&S.r.besoin)mesure('q1');F.classList.add('pret');montrer(debut,false);
})();
