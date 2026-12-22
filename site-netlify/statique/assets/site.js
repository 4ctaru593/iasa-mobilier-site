
{
const I='/img/',ACT='https://www.actiu.com/fr/';
const IM=n=>I+n+'.webp';
const FAM={b:'Sièges de bureau',c:'Chaises et tabourets',a:'Accueil, attente, auditorium',p:'Postes de travail',r:'Direction et réunion',t:'Tables d\'appoint',l:'Fauteuils et canapés',k:'Cloisons et cabines',s:'Rangement'};
const RAW=`A+S Work|b|Chaise de bureau|sieges-contrat/chaise-bureau/aswork/|as-work
Cron|b|Chaise de bureau|sieges-contrat/chaise-bureau/cron/|cron
Efit|b|Chaise de bureau|sieges-contrat/chaise-bureau/efit/|efit
Stay|b|Chaise de bureau|sieges-contrat/chaise-bureau/stay/|stay
TNK500 AUREA|b|Chaise opérationnelle et de direction|sieges-contrat/chaise-bureau/tnk-500/|tnk-500
TNK Flex|b|Chaise de bureau|sieges-contrat/chaise-bureau/tnk-flex/|tnk-flex
Trim|b|Chaise de bureau|sieges-contrat/chaise-bureau/trim/|trim
Bee|c|Chaise polyvalente|sieges-contrat/sieges-collectivites/bee/|bee
Fluit|c|Chaise polyvalente|sieges-contrat/sieges-collectivites/fluit/|fluit
Ikara|c|Chaise polyvalente|sieges-contrat/sieges-collectivites/ikara/|ikara
Karbon|c|Chaise polyvalente|sieges-contrat/sieges-collectivites/karbon/|karbon
Mit|c|Chaise polyvalente|sieges-contrat/sieges-collectivites/mit/|mit
Noom 50|c|Chaise polyvalente|sieges-contrat/sieges-collectivites/noom-50/|noom-50
Noom 60|c|Chaise polyvalente|sieges-contrat/sieges-collectivites/noom-60/|noom-60
Ondula|c|Chaise polyvalente|sieges-contrat/sieges-collectivites/ondula/|ondula
Spacio|c|Chaise polyvalente|sieges-contrat/sieges-collectivites/spacio/|spacio
Urban|c|Chaise polyvalente|sieges-contrat/sieges-collectivites/urban/|urban
Whass|c|Chaise polyvalente|sieges-contrat/sieges-collectivites/whass/|whass
Wing|c|Chaise polyvalente|sieges-contrat/sieges-collectivites/wing/|wing
Tabouret Fluit|c|Tabouret|sieges-contrat/tabourets-et-banquettes/tabouret-fluit/|taburete-fluit
Tabouret Mit|c|Tabouret|sieges-contrat/tabourets-et-banquettes/tabouret-mit/|taburete-mit
Noom 40|c|Tabouret|sieges-contrat/tabourets-et-banquettes/tabouret-noom/|taburete-noom
Tabouret Whass|c|Tabouret|sieges-contrat/tabourets-et-banquettes/tabouret-whass/|taburete-whass
Comptoir Ofimat Plus|a|Banque d'accueil|banques-accueil/contre-ofimat-plus/|mostrador-ofimat-plus
Avant|a|Banquette d'attente|sieges-contrat/sieges-attente/avant/|avant
Banc Mit|a|Banquette d'attente|sieges-contrat/sieges-attente/banc-mit/|bancada-mit
Banc Noom|a|Banquette d'attente|sieges-contrat/sieges-attente/banc-noom/|bancada-noom
Banc Spacio|a|Banquette d'attente|sieges-contrat/sieges-attente/banc-spacio/|bancada-spacio
Banc Urban|a|Banquette d'attente|sieges-contrat/sieges-attente/banc-urban/|bancada-urban
Banc Whass|a|Banquette d'attente|sieges-contrat/sieges-attente/banc-whass/|whass-bancada
Passport|a|Banquette d'attente|sieges-contrat/sieges-attente/passport/|passport
Transit|a|Banquette d'attente|sieges-contrat/sieges-attente/transit/|transit
Audit|a|Fauteuil d'auditorium|sieges-contrat/fauteuils-pour-auditoriums/audit/|audit
Vital Pro|p|Poste de travail|tables/bureaux/vital/|vital-pro
Vital Plus|p|Poste de travail|tables/bureaux/vital-plus/|vital-plus
Talent|p|Poste de travail|tables/bureaux/talent/|talent
Trayy|p|Table collaborative|tables/bureaux/trayy/|trayy
Menssula|p|Bureau assis-debout|tables/tables-elevatrices/menssula/|menssula
Prisma|p|Poste de travail|tables/bureaux/prisma/|prisma
Power|p|Poste de travail|tables/bureaux/power/|power
Plek|p|Poste de travail|tables/bureaux/plek/|plek
Twist|p|Poste de travail|tables/bureaux/twist/|twist
Trama|p|Poste de travail|tables/bureaux/trama/|trama
Mobility|p|Poste de travail|tables/bureaux/mobility/|mobility
Dynamic|p|Poste de travail|tables/bureaux/dynamic/|dynamic
Colectiva|p|Poste de travail|tables/bureaux/colectiva/|colectiva
Ofimat Plus|p|Poste de travail|tables/bureaux/table-ofimat-plus/|mesas-ofimat-plus
Table Longo|p|Poste de travail|tables/bureaux/longo-bureau/|mesa-longo
Collection Agile|p|Mobilier pour espaces agiles|agile/collecte-agile/|coleccion-agile
Arkitek|r|Bureau de direction et table de conseil|tables/bureaux/arkitek/|arkitek
Dorik|r|Table de réunion|tables/tables-de-reunion/table-de-reunion-dorik/|dorik
Dorik hospitality|t|Table hospitality|tables/tables-dhospitalite/table-dhospitalite-dorik/|dorik-hospitality
Tabula accueil|t|Table hospitality|tables/tables-dhospitalite/tabula-hospitalite/|tabula
Table d'appoint Dorik|t|Table d'appoint|tables/tables-auxiliaires-et-basses/dorik/|dorik-auxiliar
Eidos|t|Table d'appoint|tables/tables-auxiliaires-et-basses/eidos/|eidos
Longo appoint|t|Table d'appoint|tables/tables-auxiliaires-et-basses/longo-tables-dappoint/|longo-auxiliar
Table d'appoint Bend|t|Table d'appoint|tables/tables-auxiliaires-et-basses/mesa-auxiliar-bend/|bend-auxiliar
Table d'appoint Tabula|t|Table d'appoint|tables/tables-auxiliaires-et-basses/tabula-auxiliaire/|tabula-auxiliar
Orenga|t|Table d'appoint|tables/tables-auxiliaires-et-basses/orenga/|orenga
Meetia|l|Fauteuil|fauteuils-bureau/meetia/|meetia
Cuff|l|Pouf et assise agile|fauteuils-bureau/cuff/|cuff
Bend|l|Canapé modulable|fauteuils-bureau/bend/|bend
Badminton|l|Fauteuil acoustique|fauteuils-bureau/badminton/|badminton
Cuic|l|Fauteuil|fauteuils-bureau/cuic/|cuic
Globb|l|Canapé|fauteuils-bureau/globb/|globb
Owwi|l|Fauteuil|fauteuils-bureau/owwi/|owwi
Fauteuils Longo|l|Canapé|fauteuils-bureau/longo/|sillones-longo
Noom 10|l|Fauteuil lounge|fauteuils-bureau/noom-10/|noom-10
Noom 20|l|Fauteuil lounge|fauteuils-bureau/noom/|noom-20
Noom 30|l|Fauteuil|fauteuils-bureau/noom-30/|noom-30
Qyos|k|Cabine acoustique|cabines/qyos/|qyos
Link|k|Cloison légère|cloisons/link/|link
Folia|k|Cloison mobile|cloisons/folia/|folia
Caddy 500|k|Cloison mobile|cloisons/caddy-500/|caddy-500
D500|k|Cloison modulaire|cloisons/d500/|d500
360|k|Cloison|cloisons/360/|360
Split|k|Cloison|cloisons/split/|split
Séparateurs de bureau|k|Écran de bureau|cloisons/separateurs-de-table/|separateurs
Armoire Arkitek|s|Meuble de direction|stockage/armoires-bureau/armoire-arkitek/|arkitek-armoire
Armoires métalliques|s|Armoire|stockage/armoires-bureau/armoires-metalliques/|armarios-metal
Armoires modulaires|s|Armoire|stockage/armoires-bureau/armoires-modulaires/|armarios-modulares
Armoires Longo|s|Crédence|stockage/armoires-bureau/longo-armoires/|longo-armarios
Bucks|s|Caisson|stockage/armoires-bureau/bucks/|bucks
Postal|s|Casiers|stockage/armoires-bureau/casiers/|taquillas
Class|s|Bibliothèque|stockage/librairies/class/|class
Tubbe|s|Étagère|stockage/tubbe/|tubbe`;
const P=RAW.split('\n').map(l=>{const[n,f,s,u,i]=l.split('|');return{n,f,s,u:ACT+u,i:I+'p-'+i+'.webp'}});
const BY=Object.fromEntries(P.map(p=>[p.n,p]));
const MODES=[
 {n:'Présentiel',ratio:1,room:18,booth:25,lounge:.05,d:'Un poste attitré par collaborateur, présent sur site toute la semaine.'},
 {n:'Hybride',ratio:.7,room:14,booth:15,lounge:.1,d:'Deux à trois jours sur site : environ 7 postes pour 10 collaborateurs, des casiers pour les postes partagés.'},
 {n:'Flexible',ratio:.55,room:12,booth:12,lounge:.15,d:'Flex office et télétravail fréquent : environ 5,5 postes pour 10, davantage de salles, de cabines et d\'espaces informels.'}
];
const RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
/* Le même script sert plusieurs pages : un élément absent est remplacé par un élément détaché, sans effet. */
const has=s=>!!document.querySelector(s);
const vide=()=>{const d=document.createElement('div');document.createElement('div').append(d);return d};
const $=s=>document.querySelector(s)||vide(),$$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ARW='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 12h15M13 6l6 6-6 6"/></svg>';
const PLUS='<svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>';
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
const fmt=n=>n.toLocaleString('fr-FR').replace(/ | /g,' ');
/* Ofifran : noms préfixés pour que la demande reçue par IASA dise de quelle marque il s'agit */
const OFI=window.OFIFRAN||[],OBY={};
OFI.forEach(o=>{const n='Ofifran '+o.n;BY[n]={n,s:o.t,i:o.i};OBY[o.s]=n});
let sel=new Map();
try{JSON.parse(localStorage.getItem('iasa-sel')||'[]').forEach(([n,q])=>BY[n]&&sel.set(n,q))}catch(e){}
const tagB=(n,c='')=>`<button type="button" class="tag ${c}" data-add="${esc(n)}" aria-pressed="${sel.has(n)}">${PLUS}${esc(n)}</button>`;
const plB=n=>`<button type="button" class="pl" data-add="${esc(n)}" aria-pressed="${sel.has(n)}" aria-label="${sel.has(n)?'Retirer':'Ajouter'} ${esc(n)} ${sel.has(n)?'de':'à'} ma sélection">${PLUS}</button>`;

/* barre, index */
const bar=$('#bar'),idx=$('#index');
function openIdx(o){if(o){idx.hidden=false;requestAnimationFrame(()=>idx.classList.add('on'));$('#idxx').focus()}else{idx.classList.remove('on');setTimeout(()=>idx.hidden=true,260);$('#idxb').focus()}$('#idxb').setAttribute('aria-expanded',o);document.body.style.overflow=o?'hidden':''}
$('#idxb').onclick=()=>openIdx(true);$('#idxx').onclick=()=>openIdx(false);
idx.addEventListener('click',e=>{const a=e.target.closest('a');if(a&&a.id!=='idxx'){openIdx(false)}});
addEventListener('keydown',e=>{if(e.key==='Escape'&&!idx.hidden)openIdx(false)});

/* catalogue */
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'');
function sheet(){const it=[...sel];
 $('#sel').innerHTML=it.map(([n,q])=>{const p=BY[n];return`<li><img src="${p.i}" alt=""><div><b>${esc(n)}</b><small>${esc(p.s)}</small><br><button class="rm" data-rm="${esc(n)}">Retirer</button></div><div class="qty"><button type="button" data-q="-1" data-n="${esc(n)}" aria-label="Moins">−</button><input value="${q}" data-qi="${esc(n)}" inputmode="numeric" aria-label="Quantité ${esc(n)}"><button type="button" data-q="1" data-n="${esc(n)}" aria-label="Plus">+</button></div></li>`}).join('');
 $('#none').style.display=it.length?'none':'';
 $$('[data-count]').forEach(e=>{e.textContent=it.length;if(e.closest('.bar'))e.hidden=!it.length});
 $('#pill').classList.toggle('on',it.length>0&&!inSec.demande);
 try{localStorage.setItem('iasa-sel',JSON.stringify(it))}catch(e){}}
function mark(n){const on=sel.has(n);$$(`[data-add="${CSS.escape(n)}"]`).forEach(b=>{b.setAttribute('aria-pressed',on);if(b.classList.contains('pl'))b.setAttribute('aria-label',`${on?'Retirer':'Ajouter'} ${n} ${on?'de':'à'} ma sélection`);if(b.classList.contains('btn'))b.innerHTML=(on?'Dans ma sélection ✓':'Ajouter à ma sélection')})}
function toggle(n){const had=sel.has(n);had?sel.delete(n):sel.set(n,1);mark(n);sheet();if(!had){const p=$('#pill');p.classList.remove('bump');void p.offsetWidth;p.classList.add('bump')}}
/* projets ACTIU dans le monde : sur la page ACTIU seulement */
const PRJ=[['Endesa','Séville, Espagne','Bureaux','pr-endesa'],['AAMI Park Lounge','Melbourne, Australie','Hospitality','pr-aami'],['CEMDOE','Saint-Domingue','Santé','pr-cemdoe'],['Aéroport de Majorque','Espagne','Aéroports','pr-majorque'],['Santa María Business','Panamá','Éducation','pr-panama']];
$('#projs').innerHTML=PRJ.map(([n,l,c,im])=>`<div class="proj"><div class="ph"><img loading="lazy" src="${IM(im)}" alt="${esc(n)}, projet du fabricant ACTIU"></div><dl><div><dt>Projet</dt><dd>${esc(n)}</dd></div><div><dt>Lieu</dt><dd>${esc(l)}</dd></div><div><dt>Secteur</dt><dd>${esc(c)}</dd></div></dl></div>`).join('');
/* simulateur + plan qui se dessine */
let mode=1,simData=null;const effIn=$('#eff');
const SECS=[
 {k:'admin',n:'Ministères et administrations',img:'arkitek',t:'Cabinets ministériels, directions, salles de conseil et accueil du public : un mobilier représentatif, durable, documenté pour vos marchés publics.',sp:['Bureaux de ministre et de direction','Salles de conseil','Auditoriums et salles de conférence','Accueil et attente du public'],c:['arkitek','tnk-500','karbon','noom-60','trama','spacio','passport','armarios']},
 {k:'hotel',n:'Hôtels',img:'meetia',t:'Halls, lobbies, salles de séminaire et bureaux administratifs : des assises qui reçoivent bien et supportent un usage intensif.',sp:['Hall et réception','Lobby lounge','Salles de séminaire','Bureaux administratifs'],c:['meetia','bend','globb','noom-10-20','dorik','whass','talent','qyos']},
 {k:'sante',n:'Hôpitaux et cliniques',img:'passport',t:'Salles d\'attente, accueil, bureaux médicaux et administratifs : des poutres d\'attente et des sièges faciles à entretenir.',sp:['Salles d\'attente','Accueil des patients','Bureaux médicaux et administratifs','Salles de staff'],c:['transit','passport','avant','spacio','stay','vital-pro','armarios','taquillas']},
 {k:'telecom',n:'Télécoms et technologies',img:'vital-pro',t:'Open spaces denses, centres d\'appels, cabines pour les appels et salles agiles : de la concentration et de la flexibilité.',sp:['Open spaces','Centres d\'appels','Cabines pour appels et visioconférences','Salles agiles'],c:['vital-pro','mobility','trim','efit','qyos','link','caddy','grada']},
 {k:'auto',n:'Concessionnaires automobiles',img:'longo-lounge',t:'Showroom, espace client, bureaux de vente et attente atelier : un accueil au niveau des véhicules que vous présentez.',sp:['Showroom et espace client','Bureaux de vente','Attente atelier','Bureau de direction'],c:['longo-lounge','smara','eidos','tabula','urban','prisma','cron','passport']},
 {k:'industrie',n:'Industries',img:'qyos',t:'Bureaux insonorisés au cœur des ateliers, salles de contrôle, vestiaires et formation : on travaille au calme, même à côté des machines.',sp:['Bureaux d\'atelier insonorisés','Salles de contrôle','Vestiaires et casiers','Salles de formation'],c:['qyos','folia','360','taquillas','armarios','talent','trim','spacio']},
 {k:'banque',n:'Banques et assurances',img:'ofimat-plus',t:'Sièges sociaux, agences, guichets et espaces d\'attente : une image homogène dans tout le réseau.',sp:['Sièges sociaux','Agences et guichets','Salles de conseil','Espaces d\'attente'],c:['vital-pro','ofimat-plus','stay','uma','noom-30','avant','credenza','bucks']},
 {k:'edu',n:'Écoles et universités',img:'talent',t:'Salles de cours, amphithéâtres, bibliothèques et cafétérias : des tables rabattables et des chaises empilables pour des salles qui changent d\'usage.',sp:['Salles de cours','Amphithéâtres','Bibliothèques','Cafétérias'],c:['talent','trama','colectiva','fluit','whass','tubbe','tabula','grada']}
];
const MATS=[
 {k:'tables',n:'Tables et bureaux',img:'vital-plus',t:'Le plateau et le piètement font la durée de vie d\'un bureau. Nous les choisissons avec vous selon l\'usage, l\'entretien et l\'image recherchée.',
  L:[['Mélaminé','Le standard des postes de travail : résistant aux rayures, facile à nettoyer, large choix de coloris.'],['Stratifié haute pression','Plus dur que le mélaminé, pour les tables de réunion et les postes très sollicités.'],['Placage bois','Bois naturel pour les bureaux de direction et les salles de conseil.'],['Compact','Panneau massif très résistant à l\'humidité et aux chocs, pour la formation et les cafétérias.'],['Acier peint','Piètements des postes opératifs, robustes et recyclables.'],['Aluminium','Piètements architecturaux des gammes Arkitek, Longo et Trama.']],c:['vital-pro','arkitek','mobility','talent','longo']},
 {k:'chaises',n:'Chaises et fauteuils',img:'efit',t:'Pour une chaise, le dossier compte autant que l\'assise : ventilation sous le climat de Douala, entretien, maintien sur une journée entière.',
  L:[['Maille respirante','Le dossier reste frais : le bon choix pour les postes occupés huit heures par jour.'],['Tissu','Chaleureux et durable, une large gamme de coloris pour les salles de réunion et l\'accueil.'],['Cuir et simili-cuir','Pour les fauteuils de direction et les salons de réception.'],['Polypropylène et fibre de verre','Coques légères et solides (Efit), jusqu\'à 100 % recyclées pour Fluit.'],['Mousse injectée','Assises qui gardent leur forme dans le temps, comme sur Uma.'],['Aluminium poli et chrome','Bases et accoudoirs des sièges de travail et de direction.']],c:['efit','trim','tnk-500','fluit','noom-30','uma']},
 {k:'rangement',n:'Meubles de rangement',img:'armarios',t:'Archives, dossiers, effets personnels : le rangement libère les bureaux et structure l\'espace.',
  L:[['Mélaminé','Armoires, caissons et casiers assortis aux plateaux des bureaux.'],['Métal','Armoires métalliques et caissons pour les archives et les usages intensifs.'],['Casiers à serrure','Indispensables en flex office et dans les vestiaires industriels.'],['Étagères tubulaires','Tubbe : rangement ouvert et modulable qui sépare aussi les espaces.'],['Crédences','Assorties aux gammes Longo, Prisma et Arkitek pour les bureaux de direction.']],c:['armarios','bucks','taquillas','tubbe','credenza']},
 {k:'auditoriums',n:'Auditoriums et salles de conférence',img:'spacio',t:'Amphithéâtres, salles de conférence et de formation : des assises en rangées, des tables rabattables et des salles qui se reconfigurent.',
  L:[['Poutres d\'assises','Spacio, Passport et Transit : assises en rangées pour l\'attente et les salles de conférence.'],['Tables de formation rabattables','Talent et Trama : plateaux qui se replient, roulettes, rangement rapide après l\'événement.'],['Chaises empilables','Whass et Fluit : on vide une salle en quelques minutes.'],['Fauteuils d\'auditorium fixes','Sur demande : nous étudions les gradins et les références avec ACTIU projet par projet.']],c:['spacio','talent','trama','whass','fluit','passport']},
 {k:'insonorises',n:'Bureaux insonorisés pour l\'industrie',img:'qyos',t:'Un bureau calme au milieu d\'un atelier, une cabine pour téléphoner dans un open space : l\'acoustique se traite avec des volumes fermés et des panneaux.',
  L:[['Cabines Qyos','Parois vitrées, ventilation, éclairage LED et connectivité intégrés. Montage rapide par panneaux pré-assemblés.'],['Qyos 100 déplaçable','Système de levage et de transport intégré : la cabine change de place avec l\'atelier.'],['Panneaux acoustiques Folia','Panneaux coniques qui isolent un poste du bruit ambiant.'],['Cloisons 360º et Link','Cloisons à panneaux pivotants ou modulaires pour créer des espaces dans l\'espace.'],['Fauteuil acoustique Badminton','Haut dossier enveloppant pour s\'isoler dans un hall ou un open space.']],c:['qyos','folia','360','link','badminton']}
];
/* précisions produit vérifiées dans le catalogue ACTIU Workplace 2024 */
const SPEC={efit:['Dossier souple et respirant','Coque en polypropylène et fibre de verre','Nombreuses personnalisations'],fluit:['Fibre de verre et polypropylène 100 % recyclés','Matière issue de cagettes agricoles'],qyos:['Parois vitrées','Ventilation intégrée','Éclairage LED','Connectivité','Panneaux pré-assemblés','Qyos 100 : système de levage et de transport intégré'],karbon:['Finitions artisanales','45 jours de fabrication par pièce'],uma:['Mousse injectée','Lignes organiques'],wing:['Structure en bois'],dorik:['Pied moulé d\'une seule pièce'],tubbe:['Structure tubulaire modulaire'],armarios:['Mélaminé ou métal','Portes battantes ou coulissantes'],bucks:['Mélaminé ou métal','Caissons mobiles'],taquillas:['Mélaminé','Conçus pour un usage intensif'],mobility:['Réglage en hauteur par vérin gaz ou moteur électrique'],arkitek:['Piètement en aluminium'],trama:['Plateaux fixes, rabattables ou sur roulettes'],talent:['Plateaux fixes, rabattables ou mobiles'],folia:['Panneaux acoustiques coniques'],'360':['Panneaux pivotants','Plus de 18 coloris'],spacio:['Version poutre de 2 à 4 places'],whass:['Ultra-empilable'],passport:['Adaptable aux personnes à mobilité réduite'],longo:['Plateforme qui relie postes et assises lounge']};
const CATMAT={desks:'tables',task:'chaises',multi:'chaises',conf:'chaises',lounge:'chaises',acoustic:'insonorises',agile:'tables',storage:'rangement',bench:'auditoriums'};

const effOf=v=>{const n=10*Math.pow(100,v/100);return n<50?Math.round(n):n<200?Math.round(n/5)*5:Math.round(n/10)*10};
const rp=(x,y,w,h)=>`M${x} ${y}h${w}v${h}h${-w}Z`;
const cp=(cx,cy,r)=>`M${cx-r} ${cy}a${r} ${r} 0 1 0 ${2*r} 0a${r} ${r} 0 1 0 ${-2*r} 0`;
let B3=[];
function plan(d){const F=Math.max(1,Math.ceil(d.postes/96)),n=Math.ceil(d.postes/F),r=Math.ceil(d.rooms/F),b=Math.ceil(d.booths/F),l=Math.ceil(d.lounge/F),di=Math.min(3,Math.ceil(d.dir/F));
 const el=[];B3=[];const P_=(path,o,c='')=>el.push(`<path pathLength="1" d="${path}" style="--o:${o.toFixed(3)}" class="${c}"/>`);const T=(x,y,t,o,c='')=>el.push(`<text x="${x}" y="${y}" style="--o:${o.toFixed(3)}" class="${c}">${t}</text>`);
 const X3=(k,x,y,w,dd,h,o)=>B3.push({k,x:x+w/2,y:y+dd/2,w,d:dd,h,o});
 const ring=(k,x,y,w,dd,h,o,t=3)=>{X3(k,x,y,w,t,h,o);X3(k,x,y+dd-t,w,t,h,o);X3(k,x,y,t,dd,h,o);X3(k,x+w-t,y,t,dd,h,o)};
 const seat=(cx,cy,rr,o)=>B3.push({k:'chair',x:cx,y:cy,w:rr*2,d:rr*2,h:9,o,c:1});
 let g='';for(let x=40;x<1000;x+=40)g+=`M${x} 20V620`;for(let y=40;y<640;y+=40)g+=`M20 ${y}H980`;el.push(`<path class="grid" d="${g}"/>`);
 P_(rp(20,20,960,600),0,'w');ring('wall',17,17,966,606,46,0,6);
 for(let x=60;x<960;x+=90){P_(`M${x} 20h60`,.02,'hair');P_(`M${x} 620h60`,.02,'hair')}
 P_(rp(440,40,120,110),.05);for(let k=0;k<6;k++)P_(`M${440+k*20} 40l20 110`,.06,'hair');T(476,100,'NOYAU',.07);X3('core',440,40,120,110,46,.05);
 let y=40;for(let i=0;i<di;i++){const o=.09+i*.01;P_(rp(40,y,200,96),o);P_(rp(80,y+28,90,34),o+.01);P_(cp(125,y+76,9),o+.02);P_(`M240 ${y+60}a30 30 0 0 0 -30 30`,.11,'hair');ring('glass',40,y,200,96,40,o,2);X3('desk',80,y+28,90,34,12,o+.01);seat(125,y+76,9,o+.02);y+=106}
 if(di)T(48,y-4,'DIRECTION',.12);
 const room=(x,yy,o)=>{P_(rp(x,yy,200,92),o,'acc');P_(rp(x+50,yy+30,100,32),o+.02,'acc');ring('glassO',x,yy,200,92,40,o,2);X3('table',x+50,yy+30,100,32,12,o+.02);for(let k=0;k<3;k++){P_(cp(x+68+k*32,yy+20,7),o+.03);P_(cp(x+68+k*32,yy+72,7),o+.03);seat(x+68+k*32,yy+20,7,o+.03);seat(x+68+k*32,yy+72,7,o+.03)}};
 let rl=Math.min(r,Math.floor((600-y)/102)),rr=r-rl;
 for(let i=0;i<rl;i++){room(40,y+6,.14+i*.012);y+=102}
 if(rl)T(48,y,'RÉUNION',.2);
 const dw=32,dd=22;let placed=0;const cols=3,cw=4*dw,gx=(440-cols*cw)/(cols-1),x0=280;
 for(let row=0;row<4&&placed<n;row++)for(let c=0;c<cols&&placed<n;c++){const X=x0+c*(cw+gx),Y=176+row*108;
  for(let k=0;k<8&&placed<n;k++){const sx=X+(k%4)*dw,sy=Y+(k<4?0:dd),o=.3+.5*(placed/Math.max(1,n));P_(rp(sx,sy,dw,dd),o);P_(cp(sx+dw/2,k<4?sy-9:sy+dd+9,7),o+.01);X3('desk',sx+1,sy+1,dw-2,dd-2,12,o);seat(sx+dw/2,k<4?sy-9:sy+dd+9,7,o+.01);placed++}}
 T(280,600,`OPEN SPACE · ${n} POSTES`,.6,'big');
 let ry=40;const bx=760;for(let i=0;i<Math.min(b,8);i++){const X=bx+(i%2)*104,Y=ry+Math.floor(i/2)*78,o=.2+i*.01;P_(rp(X,Y,96,70),o,'acc');P_(rp(X+14,Y+16,40,24),o+.01);P_(cp(X+72,Y+28,7),.22);X3('booth',X+4,Y+4,88,62,38,o)}
 const brows=Math.ceil(Math.min(b,8)/2);ry+=brows*78;if(b)T(bx,ry+4,`CABINES${b>8?' · '+b:''}`,.24);ry+=18;
 for(let i=0;i<Math.min(rr,Math.floor(((l?470:600)-ry)/100));i++){room(bx,ry,.25+i*.01);ry+=100}
 const ly=Math.max(ry+10,470);if(ly<590){P_(`M${bx+10} ${ly+20}h120a12 12 0 0 1 12 12v30h-144v-30a12 12 0 0 1 12 -12z`,.85);X3('sofa',bx+10,ly+20,144,42,13,.85);const seats=Math.min(l,6);for(let i=0;i<seats;i++){P_(cp(bx+30+i*28,ly+90,10),.86+i*.01);B3.push({k:'lounge',x:bx+30+i*28,y:ly+90,w:20,d:20,h:12,o:.86+i*.01,c:1})}P_(cp(bx+170,ly+60,14),.88);B3.push({k:'table',x:bx+170,y:ly+60,w:28,d:28,h:9,o:.88,c:1});T(bx+10,ly+12,'LOUNGE',.9)}
 P_('M40 600h80',.92);P_('M40 594v12M120 594v12',.92);T(44,590,'5 m',.93);
 return {svg:el.join(''),F,n}}
let ssec='admin',boothU=null,aud=0,finP='Mélaminé',finA='Maille',simLines=[];
const SECM={admin:{dir:20,rooms:1.3,att:.2},hotel:{lounge:3,rooms:1.5,booth:.6},sante:{att:.6,lounge:.5},telecom:{booth:1.8},auto:{lounge:2.5,att:.3},industrie:{booth:1.2,boothAdd:2,lock:1},banque:{att:.3,dir:40},edu:{rooms:1.2,booth:.6}};
const SPK={desk:{banque:'ofimat-plus',edu:'talent'},task:{telecom:'trim',banque:'stay',sante:'stay'},mt:{admin:'arkitek',banque:'vital-pro'},mc:{admin:'noom-60',hotel:'noom-30',banque:'uma'},lounge:{hotel:'meetia',auto:'longo-lounge',banque:'noom-30',admin:'noom-30'},att:{sante:'transit',banque:'avant'},aud:{edu:'talent'}};
const SDEF={desk:'vital-pro',task:'efit',mt:'trama',mc:'whass',lounge:'noom-10-20',att:'passport',aud:'spacio'};
const pk=r=>(SPK[r]||{})[ssec]||SDEF[r];
const secN=k=>(SECS.find(s=>s.k===k)||{n:''}).n;
function sim(redraw){const e=effOf(+effIn.value),M=MODES[mode],S=SECM[ssec]||{};effIn.style.setProperty('--v',effIn.value+'%');$('#effo').textContent=fmt(e);$('#mdesc').textContent=M.d;
 const postes=Math.max(1,Math.ceil(e*M.ratio)),rooms=Math.max(1,Math.ceil(e/M.room*(S.rooms||1))),boothC=Math.max(1,Math.ceil(e/M.booth*(S.booth||1))+(S.boothAdd||0)),booths=boothU==null?boothC:boothU,
  lounge=Math.max(2,Math.ceil(e*M.lounge*(S.lounge||1))),dir=Math.max(1,Math.round(e/(S.dir||60))),att=Math.ceil(e*(S.att||0)),lk=!!(mode||S.lock),lock=lk?e:postes;
 $('#boo').textContent=booths;$('#auo').textContent=aud;
 const prev=simData;simData={e,postes,rooms,booths,lounge,dir,lock,mode,att,aud,ssec};
 const L=[['Postes de travail',postes,pk('desk')],['Sièges de travail',postes,pk('task')],['Salles de réunion',rooms,pk('mt')],['Chaises de réunion',rooms*6,pk('mc')],['Cabines insonorisées',booths,'qyos'],['Places accueil et lounge',lounge,pk('lounge')]];
 if(att)L.push(['Places d\'attente',att,pk('att')]);if(aud)L.push(['Places d\'auditorium',aud,pk('aud')]);
 L.push([lk?'Casiers':'Caissons',lock,lk?'taquillas':'bucks'],['Bureaux de direction',dir,'arkitek'],['Fauteuils de direction',dir,'tnk-500']);
 simLines=L;const pm=prev&&prev._m||{};const nm={};
 $('#qtyt').innerHTML=L.map(([k,v,s])=>{nm[k]=v;const o=CBY[s];return`<li class="${pm[k]!==undefined&&pm[k]!==v?'fl':''}"><span>${k}<a href="/collections/${s}/">${esc(o?o.n:s)}</a></span><b>${fmt(v)}</b></li>`}).join('')+`<li><span>Surface indicative</span><b>${fmt(postes*10+aud)} à ${fmt(postes*12+Math.round(aud*1.3))} m²</b></li><li><span>Finitions</span><b>${finP.toLowerCase()} · ${finA.toLowerCase()}</b></li>`;
 simData._m=nm;
 const pl=plan(simData);$('#dwg').innerHTML=pl.svg;
 $('#tblock').innerHTML=`<div><span>Secteur</span><b>${esc(secN(ssec))}</b></div><div><span>Effectif</span><b>${fmt(e)} · ${MODES[mode].n.toLowerCase()}</b></div><div><span>Étages</span><b>${pl.F>1?pl.F+' étages comme celui-ci':'1 étage'}</b></div><div><span>Mobilier</span><b>ACTIU</b></div>`;
 $('#qline').innerHTML=`${cap(spell(e))} personnes, ${esc(secN(ssec).toLowerCase())}. <span>À quoi ressemblent vos espaces ?</span>`;
 if(M3.ok)M3.rebuild();
 if(redraw&&(drawn>=.99||built>0))replay()}
$('#ssec').innerHTML=SECS.map(s=>`<option value="${s.k}">${esc(s.n)}</option>`).join('');
$('#ssec').addEventListener('change',e=>{ssec=e.target.value;boothU=null;sim(true)});
$('.stp2').addEventListener('click',e=>{const b=e.target.closest('[data-st]');if(!b)return;const d=+b.dataset.d;if(b.dataset.st==='booth'){boothU=Math.max(0,Math.min(40,(boothU==null?simData.booths:boothU)+d))}else{aud=Math.max(0,Math.min(1000,aud+d*10))}sim(false)});
[['#sfp',v=>finP=v],['#sfa',v=>finA=v]].forEach(([id,f])=>$(id).addEventListener('click',e=>{const b=e.target.closest('[data-v]');if(!b)return;f(b.dataset.v);$$(id+' button').forEach(x=>x.setAttribute('aria-checked',x===b));sim(false)}));
function setSector(k,go){if(!has('#simulateur')){if(go)location.href='/?secteur='+k+'#simulateur';return}if(!SECM[k]&&!SECS.find(s=>s.k===k))return;ssec=k;boothU=null;$('#ssec').value=k;sim(true);if(go)$('#simulateur').scrollIntoView({behavior:RM?'auto':'smooth'})}
$('#simadd').addEventListener('click',()=>{const d=simData,agg=new Map();simLines.forEach(([k,q,s])=>{const n=CBY[s]?CBY[s].n:s;agg.set(n,(agg.get(n)||0)+q)});
 agg.forEach((q,n)=>{sel.set(n,q);mark(n)});sheet();
 const txt=`${secN(d.ssec)} · ${d.e} personnes (${MODES[d.mode].n.toLowerCase()}) · ${simLines.map(([k,q])=>k.toLowerCase()+' : '+q).join(', ')} · finitions ${finP.toLowerCase()} / ${finA.toLowerCase()}`;
 const f=$('#form');$('#fsim').value=txt;f.effectif.value=d.e;f.surface.value=d.postes*11+d.aud;setFormSector(d.ssec);
 if(!f.msg.value.trim()||f.msg.dataset.auto){f.msg.value=`Programme issu du simulateur : ${txt}.`;f.msg.dataset.auto=1}
 const b=$('#simadd');b.innerHTML='Programme ajouté ✓';setTimeout(()=>b.innerHTML='Envoyer ce programme dans ma demande '+ARW,2400);
 $('#demande').scrollIntoView({behavior:RM?'auto':'smooth'})});

const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
function spell(n){const u=['zéro','un','deux','trois','quatre','cinq','six','sept','huit','neuf','dix','onze','douze','treize','quatorze','quinze','seize'],t={2:'vingt',3:'trente',4:'quarante',5:'cinquante',6:'soixante'};
 if(n<=16)return u[n];if(n<20)return 'dix-'+u[n-10];if(n<70){const d=Math.floor(n/10),r=n%10;return t[d]+(r===0?'':r===1?' et un':'-'+u[r])}if(n<80)return 'soixante-'+spell(n-60);if(n<100)return 'quatre-vingt'+(n===80?'s':'-'+spell(n-80));if(n<1000){const c=Math.floor(n/100),r=n%100;return (c>1?u[c]+' cent':'cent')+(r?' '+spell(r):c>1?'s':'')}return 'mille'}
let drawn=0,built=0,tl=0,rp_=0,manualV=null;const dwg=$('#dwg');
function setDraw(v){drawn=v;dwg.style.setProperty('--dp',v.toFixed(3))}
function set3(b,t){built=b;tl=t;M3.set(b,t)}
function replay(full){if(RM){setDraw(1);set3(1,manualV===0?0:1);return}cancelAnimationFrame(rp_);const t0=performance.now(),seq=full||drawn<.99,tg=manualV===0?0:1;
 const st=t=>{const s=(t-t0)/1000;if(seq){setDraw(clamp(s/1.3));const k=clamp((s-1.4)/1.6);set3(k,tg?Math.min(1,k*1.4):0)}else{setDraw(1);const k=clamp(s/1.4);set3(k,tl)}if(s<(seq?3.1:1.5))rp_=requestAnimationFrame(st)};rp_=requestAnimationFrame(st)}
function goWalk(){manualV=2;$$('.vt button').forEach(x=>x.setAttribute('aria-pressed',x.dataset.v==='2'));cancelAnimationFrame(rp_);setDraw(1);built=1;M3.walk(true);$('#walkgo').hidden=true}
$('#walkgo').onclick=()=>{if(!M3.ok)return;goWalk();$('#pwrap').scrollIntoView({block:'center',behavior:RM?'auto':'smooth'})};
$('#wtour').onclick=()=>M3.tour();
$('#wfs').onclick=()=>{const w=$('#pwrap');document.fullscreenElement?document.exitFullscreen():(w.requestFullscreen&&w.requestFullscreen())};
$$('.vt button').forEach(b=>b.addEventListener('click',()=>{if(b.dataset.v==='2'){goWalk();return}M3.walk(false);$('#walkgo').hidden=false;manualV=+b.dataset.v;$$('.vt button').forEach(x=>x.setAttribute('aria-pressed',x===b));cancelAnimationFrame(rp_);const f=tl,to=manualV,t0=performance.now();const st=t=>{const k=clamp((t-t0)/900);set3(Math.max(built,to?1:built),f+(to-f)*k);if(k<1)rp_=requestAnimationFrame(st)};setDraw(1);rp_=requestAnimationFrame(st)}));
effIn.addEventListener('input',()=>sim(true));
$('#seg').addEventListener('click',e=>{const b=e.target.closest('[data-m]');if(!b)return;mode=+b.dataset.m;$$('#seg button').forEach(x=>x.setAttribute('aria-checked',x===b));sim(true)});
$('#seg').addEventListener('keydown',e=>{const k={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[e.key];if(!k)return;e.preventDefault();mode=(mode+k+3)%3;$$('#seg button').forEach((x,j)=>x.setAttribute('aria-checked',j===mode));$$('#seg button')[mode].focus();sim(true)});


/* maquette 3D + visite à pied (three.js) */
const M3=(()=>{const wrap=$('#pwrap'),cv=$('#cv3');let R,S,C,P,meshes=[],build=0,tilt=0,az=0,azU=0,live=false,t0=performance.now();
 try{if(!window.THREE)throw 0;R=new THREE.WebGLRenderer({canvas:cv,antialias:true,alpha:true})}catch(e){wrap.classList.add('no3d');return{ok:false,set(){},rebuild(){},walk(){},state:()=>0}}
 R.setPixelRatio(Math.min(2,devicePixelRatio||1));R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;R.outputEncoding=THREE.sRGBEncoding;
 S=new THREE.Scene();C=new THREE.OrthographicCamera(-500,500,320,-320,1,6000);P=new THREE.PerspectiveCamera(68,1.6,1,3000);
 S.add(new THREE.HemisphereLight(0xffffff,0xcfc6ba,.62));
 const sun=new THREE.DirectionalLight(0xfff1e2,1.05);sun.position.set(-500,900,450);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-620,right:620,top:420,bottom:-420,near:100,far:2400});sun.shadow.bias=-.0006;S.add(sun);
 const floor=new THREE.Mesh(new THREE.PlaneGeometry(966,606),new THREE.MeshStandardMaterial({color:0xF7F5F1,roughness:.95}));floor.rotation.x=-Math.PI/2;floor.receiveShadow=true;S.add(floor);
 const ceil=new THREE.Mesh(new THREE.PlaneGeometry(966,606),new THREE.MeshBasicMaterial({color:0xF3F0EB,side:THREE.BackSide,fog:false}));ceil.rotation.x=-Math.PI/2;ceil.position.y=46;ceil.visible=false;S.add(ceil);
 const lamps=[];for(let x=-400;x<=400;x+=160)for(let z=-220;z<=220;z+=110){const l=new THREE.Mesh(new THREE.BoxGeometry(70,1,12),new THREE.MeshBasicMaterial({color:0xffffff}));l.position.set(x,45.4,z);l.visible=false;S.add(l);lamps.push(l)}
 const gp=[];for(let x=40;x<1000;x+=40)gp.push(x-500,.3,-300,x-500,.3,300);for(let y=40;y<640;y+=40)gp.push(-483,.3,y-320,483,.3,y-320);
 const gg=new THREE.BufferGeometry();gg.setAttribute('position',new THREE.Float32BufferAttribute(gp,3));const grid=new THREE.LineSegments(gg,new THREE.LineBasicMaterial({color:0xE2DCD3}));S.add(grid);
 const box=new THREE.BoxGeometry(1,1,1);box.translate(0,.5,0);const cyl=new THREE.CylinderGeometry(.5,.5,1,22);cyl.translate(0,.5,0);
 const mat=(c,o={})=>new THREE.MeshStandardMaterial(Object.assign({color:c,roughness:.75,metalness:0},o));
 const MAT={wall:mat(0xDCD5CB),core:mat(0xBDB4A8),desk:mat(0xD8C2A2,{roughness:.6}),chair:mat(0x2B2926,{roughness:.6}),table:mat(0xE2602A,{roughness:.5}),booth:mat(0xE98A5E,{roughness:.65}),sofa:mat(0xCFC6BA),lounge:mat(0x8E867B),glass:mat(0xA9B8BF,{transparent:true,opacity:.3,roughness:.1,depthWrite:false}),glassO:mat(0xE2602A,{transparent:true,opacity:.22,roughness:.1,depthWrite:false})};
 const dummy=new THREE.Object3D();let items=[],solids=[];
 function rebuild(){meshes.forEach(m=>S.remove(m));meshes=[];const by={};B3.forEach(b=>{const k=b.k+(b.c?'_c':'');(by[k]=by[k]||[]).push(b)});
  items=[];Object.entries(by).forEach(([k,list])=>{const kind=k.replace('_c',''),m=new THREE.InstancedMesh(k.endsWith('_c')?cyl:box,MAT[kind]||MAT.desk,list.length);m.castShadow=!kind.startsWith('glass');m.receiveShadow=true;S.add(m);meshes.push(m);items.push({m,list})});
  solids=B3.filter(b=>['wall','core','booth','glass','glassO'].includes(b.k));pose()}
 function pose(){items.forEach(({m,list})=>{list.forEach((b,i)=>{const k=clamp((build-b.o*.85)*5),e=1-Math.pow(1-k,3);dummy.position.set(b.x-500,0,b.y-320);dummy.scale.set(b.w,Math.max(.001,b.h*e),b.d);dummy.updateMatrix();m.setMatrixAt(i,dummy.matrix)});m.instanceMatrix.needsUpdate=true})}
 function size(){const w=wrap.clientWidth,h=wrap.clientHeight;if(!w||!h)return;R.setSize(w,h,false);const A=w/h;let hw,hh;if(A>1000/640){hh=320;hw=320*A}else{hw=500;hh=500/A}Object.assign(C,{left:-hw,right:hw,top:hh,bottom:-hh});C.updateProjectionMatrix();P.aspect=A;P.updateProjectionMatrix()}
 function cam(){const e=tilt*tilt*(3-2*tilt),pol=.0001+e*1.0,a=e*-.55+az+azU,r=2000;C.position.set(Math.sin(a)*Math.sin(pol)*r,Math.cos(pol)*r,Math.cos(a)*Math.sin(pol)*r);C.up.set(-Math.sin(a),0,-Math.cos(a)).lerp(new THREE.Vector3(0,1,0),e);C.lookAt(0,e*-20,0);C.zoom=1-e*.13;C.updateProjectionMatrix()}
 /* visite à pied */
 const EYE=26,W={on:false,x:0,z:270,yaw:0,pitch:-.05,keys:{},tour:null,last:0};
 const hit=(x,z)=>{const sx=x+500,sy=z+320;if(sx<30||sx>970||sy<30||sy>610)return true;return solids.some(b=>b.k!=='wall'&&Math.abs(sx-b.x)<b.w/2+9&&Math.abs(sy-b.y)<b.d/2+9)};
 function tourPts(){const wp=[[500,596,500,300],[262,596,262,300],[262,330,120,330],[262,158,500,158],[500,158,500,420],[745,158,860,110],[745,470,870,540],[560,596,450,330]];
  const room=B3.find(b=>b.k==='table'&&b.x<300);if(room){wp[2]=[262,room.y,room.x-40,room.y]}return wp}
 function startTour(){W.tour={pts:tourPts(),i:0,t:0};const p=W.tour.pts[0];W.x=p[0]-500;W.z=p[1]-320;W.yaw=Math.atan2(-(p[2]-p[0]),-(p[3]-p[1]));wrap.classList.add('touring')}
 function stopTour(){W.tour=null;wrap.classList.remove('touring')}
 const lerpA=(a,b,k)=>{let d=((b-a+Math.PI*3)%(Math.PI*2))-Math.PI;return a+d*k};
 function stepWalk(dt){if(W.tour){const T=W.tour,a=T.pts[T.i],b=T.pts[(T.i+1)%T.pts.length];T.t+=dt/3.6;const k=T.t<1?T.t*T.t*(3-2*T.t):1;
   W.x=a[0]+(b[0]-a[0])*k-500;W.z=a[1]+(b[1]-a[1])*k-320;const ya=Math.atan2(-(b[2]-W.x-500),-(b[3]-W.z-320));W.yaw=lerpA(W.yaw,ya,Math.min(1,dt*2.2));
   if(T.t>=1.25){T.i=(T.i+1)%T.pts.length;T.t=0}return}
  const K=W.keys,f=(K.f?1:0)-(K.b?1:0),turn=(K.l?1:0)-(K.r?1:0);W.yaw+=turn*dt*1.6;
  if(f){const sp=46*dt*f,nx=W.x-Math.sin(W.yaw)*sp,nz=W.z-Math.cos(W.yaw)*sp;if(!hit(nx,W.z))W.x=nx;if(!hit(W.x,nz))W.z=nz}}
 function frame(){if(!live)return;requestAnimationFrame(frame);const now=performance.now(),dt=Math.min(.05,(now-(W.last||now))/1000);W.last=now;
  if(W.on){stepWalk(dt);P.position.set(W.x,EYE,W.z);const d=new THREE.Vector3(-Math.sin(W.yaw)*Math.cos(W.pitch),Math.sin(W.pitch),-Math.cos(W.yaw)*Math.cos(W.pitch));P.lookAt(P.position.clone().add(d));R.render(S,P);return}
  if(!RM&&tilt>.98&&!drag)az=Math.sin((now-t0)/5200)*.12;cam();R.render(S,C)}
 let drag=null;cv.addEventListener('pointerdown',e=>{if(!W.on&&tilt<.9)return;drag={x:e.clientX,y:e.clientY,a:azU,yaw:W.yaw,p:W.pitch};if(W.on)stopTour();cv.setPointerCapture(e.pointerId)});
 cv.addEventListener('pointermove',e=>{if(!drag)return;if(W.on){W.yaw=drag.yaw-(e.clientX-drag.x)/260;W.pitch=clamp(drag.p-(e.clientY-drag.y)/300,-.6,.5)}else azU=drag.a+(e.clientX-drag.x)/240});
 cv.addEventListener('pointerup',()=>drag=null);cv.addEventListener('pointercancel',()=>drag=null);
 const KM={ArrowUp:'f',KeyW:'f',KeyZ:'f',ArrowDown:'b',KeyS:'b',ArrowLeft:'l',KeyA:'l',KeyQ:'l',ArrowRight:'r',KeyD:'r'};
 addEventListener('keydown',e=>{if(!W.on||!KM[e.code])return;const r=wrap.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return;e.preventDefault();stopTour();W.keys[KM[e.code]]=1});
 addEventListener('keyup',e=>{if(KM[e.code])W.keys[KM[e.code]]=0});
 $$('.pad [data-k]').forEach(b=>{const k=b.dataset.k,on=e=>{e.preventDefault();stopTour();W.keys[k]=1},off=()=>W.keys[k]=0;b.addEventListener('pointerdown',on);['pointerup','pointerleave','pointercancel'].forEach(ev=>b.addEventListener(ev,off))});
 function walk(on){W.on=on;wrap.classList.toggle('walking',on);ceil.visible=on;lamps.forEach(l=>l.visible=on);grid.visible=!on;S.background=on?new THREE.Color(0xEEEAE4):null;S.fog=on?new THREE.Fog(0xEEEAE4,380,1100):null;setTimeout(size,60);if(on){build=1;pose();cv.style.opacity=1;wrap.style.setProperty('--t3',1);startTour()}else{stopTour();W.keys={}}}
 new IntersectionObserver(es=>es.forEach(x=>{const was=live;live=x.isIntersecting;if(live&&!was){size();W.last=0;frame()}})).observe(wrap);
 addEventListener('resize',size);document.addEventListener('fullscreenchange',()=>setTimeout(size,60));size();
 return{ok:true,set(b,t){build=b;tilt=t;pose();wrap.style.setProperty('--t3',t.toFixed(3));cv.style.opacity=t>0.001?1:0},rebuild,walk,tour:startTour,state:()=>tilt}})();

/* visite : un étage, pièce par pièce */
const SCN=[
 {img:'s0',f:[.5,.42],par:.55},
 {img:'s1',t:"L'accueil",k:'Canapés Globb',d:"Le premier regard d'un client ou d'un candidat sur votre entreprise : assises modulaires, tables basses, banque d'accueil.",p:'Globb',f:[.72,.42],par:.6,r:0},
 {img:'s2',t:'Le plateau',k:'Sièges TNK 500',d:"Huit heures par jour sur le même siège. Le TNK 500 se règle à la morphologie de chacun.",p:'TNK 500',f:[.56,.42],par:.65,r:1},
 {img:'s3',t:'La cabine',k:'Cabines acoustiques Qyos',d:"Un appel avec le siège du groupe, un entretien RH : une cabine Qyos isole sans cloison ni travaux.",p:'Qyos',f:[.5,.48],par:.12,r:2},
 {img:'s4',t:'La salle de réunion',k:'Fauteuils Noom 60',d:"Six à huit personnes autour d'une table, des fauteuils pivotants pour se tourner vers l'écran.",p:'Noom 60',f:[.5,.5],par:.55,r:3},
 {img:'s5',t:'La direction',k:'Bureaux Ofimat Plus',d:"Des bureaux de direction et un coin salon pour recevoir sans quitter l'étage.",p:'Ofimat Plus',f:[.6,.5],par:.55,r:4},
 {img:'s6',t:'La salle du conseil',k:'Sièges Cron',d:"Là où se prennent les décisions qui engagent l'entreprise. Sièges à dossier haut, table sur mesure.",p:'Cron',f:[.42,.46],par:.6,r:5},
 {img:'s7',t:'Le lounge',k:'Chaises Karbon',d:"La pause, les échanges informels, les rendez-vous courts, sous une grande lumière.",p:'Karbon',f:[.5,.5],par:.55,r:6}
];
if(!BY['TNK 500']){const x={n:'TNK 500',f:'b',s:'Siège de bureau',u:ACT+'sieges-contrat/chaise-bureau/',i:IM('p-tnk500')};P.push(x);BY['TNK 500']=x}
const visit=$('#visite'),vstk=$('#vstk');visit.style.setProperty('--n',SCN.length);
/* légendes */
vstk.insertAdjacentHTML('beforeend',SCN.map((s,i)=>i?`<div class="vcap" data-cap="${i}"><span class="k">${esc(s.k)}</span><h2>${esc(s.t)}</h2><p>${esc(s.d)}</p><div class="r"><button type="button" class="vbtn pri" data-add="${esc(s.p)}" aria-pressed="${sel.has(s.p)}">${PLUS}${esc(s.p)}</button>${BY[s.p]?`<a class="vbtn sec" href="${BY[s.p].u}" target="_blank" rel="noopener">Fiche ACTIU</a>`:''}</div></div>`:'').join(''));
/* plan de situation */
const RMS=[[8,64,58,40,"L'accueil"],[70,40,92,64,'Le plateau'],[166,40,26,30,'La cabine'],[166,74,54,30,'La salle de réunion'],[8,8,58,52,'La direction'],[70,8,92,28,'La salle du conseil'],[196,8,24,62,'Le lounge']];
const ctr=r=>[r[0]+r[2]/2,r[1]+r[3]/2];
$('#mm').innerHTML=`<svg viewBox="0 0 228 112" aria-hidden="true"><rect class="wall" x="2" y="2" width="224" height="108" rx="2"/>${RMS.map((r,i)=>`<rect class="rm" data-rm="${i}" x="${r[0]}" y="${r[1]}" width="${r[2]}" height="${r[3]}" rx="2"/>`).join('')}<polyline class="route" points="${RMS.map(r=>ctr(r).join(',')).join(' ')}"/><circle class="halo" id="mmh" r="8"/><circle class="dot" id="mmd" r="3.5"/></svg><p>Vous êtes ici : <b id="mml">l'entrée</b></p>`;
/* rendu WebGL : photo + carte de profondeur, poussée de caméra */
const V=!has('#visite')?{draw(){},ok:false}:(()=>{const cv=$('#gl');let gl=null;try{if(!RM)gl=cv.getContext('webgl',{antialias:false,alpha:false,premultipliedAlpha:false})}catch(e){}
 const fb=$('#vfb');
 if(!gl){vstk.classList.add('nogl');fb.innerHTML=SCN.map((s,i)=>`<img src="${IM(s.img)}" alt="" class="${i?'':'on'}" style="object-position:${s.f[0]*100}% ${s.f[1]*100}%">`).join('');return{draw(s){const i=Math.min(SCN.length-1,Math.round(s));$$('#vfb img').forEach((im,j)=>im.classList.toggle('on',j===i))},ok:false}}
 const VS='attribute vec2 a;varying vec2 v;void main(){v=a*.5+.5;v.y=1.-v.y;gl_Position=vec4(a,0,1);}';
 const FS=`precision mediump float;varying vec2 v;uniform sampler2D tA,dA,tB,dB;uniform float pA,pB,mx,bl,parA,parB,ia,ib,ra;uniform vec2 fA,fB,mo;
 vec2 cov(vec2 u,float ir,vec2 f){vec2 s=vec2(1.);if(ra>ir)s.y=ir/ra;else s.x=ra/ir;vec2 c=clamp(f,s*.5,1.-s*.5);return c+(u-.5)*s;}
 vec3 smp(sampler2D t,sampler2D d,vec2 u,float p,float par,float ir,vec2 f){vec2 c=cov(u,ir,f);vec2 q=c;float z=1.05+p*.2;float dd=.5;
  for(int k=0;k<3;k++){dd=texture2D(d,q).r;float s=z*(1.+max(p,0.)*par*.38*dd);q=f+(c-f)/s+mo*par*.012*(dd-.4);}
  return texture2D(t,clamp(q,.001,.999)).rgb;}
 vec3 sc(vec2 u){vec3 a=smp(tA,dA,u,pA,parA,ia,fA);if(mx>0.){vec3 b=smp(tB,dB,u,pB,parB,ib,fB);a=mix(a,b,mx);}return a;}
 void main(){vec2 u=v;vec3 c=sc(u);if(bl>.01){vec2 dir=(u-.5)*bl*.05;for(int k=1;k<6;k++){c+=sc(u-dir*float(k)/6.);}c/=6.;}
  c=pow(c,vec3(1.04))*vec3(1.02,.985,.94)*.94;float vg=smoothstep(1.05,.35,length((v-.5)*vec2(1.,.9))*1.25);c*=mix(.6,1.,vg);gl_FragColor=vec4(c,1);}`;
 const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);return o};
 const pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,VS));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(pr);
 if(!gl.getProgramParameter(pr,gl.LINK_STATUS)){vstk.classList.add('nogl');return{draw(){},ok:false}}
 gl.useProgram(pr);const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);
 const al=gl.getAttribLocation(pr,'a');gl.enableVertexAttribArray(al);gl.vertexAttribPointer(al,2,gl.FLOAT,false,0,0);
 const U={};['tA','dA','tB','dB','pA','pB','mx','bl','parA','parB','ia','ib','ra','fA','fB','mo'].forEach(n=>U[n]=gl.getUniformLocation(pr,n));
 const blank=()=>{const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array([18,17,15,255]));return t};
 const T=SCN.map(()=>({c:null,d:null,r:16/9}));
 const tex=(src,cb)=>{const im=new Image();im.onload=()=>{const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,false);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,im);[gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T].forEach(w=>gl.texParameteri(gl.TEXTURE_2D,w,gl.CLAMP_TO_EDGE));gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);cb(t,im.width/im.height);draw(last)};im.src=src};
 const B0=blank(),D0=blank();
 SCN.forEach((s,i)=>{tex(IM(s.img),(t,r)=>{T[i].c=t;T[i].r=r});tex(IM(s.img+'-d'),t=>T[i].d=t)});
 let last=0,mo=[0,0],mt=[0,0],moR=0;
 function size(){const d=Math.min(1.75,devicePixelRatio||1),w=cv.clientWidth,h=cv.clientHeight;cv.width=Math.round(w*d);cv.height=Math.round(h*d);gl.viewport(0,0,cv.width,cv.height)}
 function bind(unit,t,name){gl.activeTexture(gl.TEXTURE0+unit);gl.bindTexture(gl.TEXTURE_2D,t);gl.uniform1i(U[name],unit)}
 function draw(s){last=s;const n=SCN.length,i=Math.min(n-1,Math.floor(s)),u=s-i,j=Math.min(n-1,i+1);
  const mx=i<n-1?clamp((u-.72)/.28):0,e=mx*mx*(3-2*mx),A=SCN[i],Bs=SCN[j];
  bind(0,T[i].c||B0,'tA');bind(1,T[i].d||D0,'dA');bind(2,T[j].c||B0,'tB');bind(3,T[j].d||D0,'dB');
  gl.uniform1f(U.pA,u*(1+mx*.6));gl.uniform1f(U.pB,(u-1)*.55);gl.uniform1f(U.mx,T[j].c?e:0);gl.uniform1f(U.bl,Math.sin(e*Math.PI)*.9);
  gl.uniform1f(U.parA,A.par);gl.uniform1f(U.parB,Bs.par);gl.uniform1f(U.ia,T[i].r);gl.uniform1f(U.ib,T[j].r);gl.uniform1f(U.ra,cv.width/cv.height);
  gl.uniform2f(U.fA,A.f[0],A.f[1]);gl.uniform2f(U.fB,Bs.f[0],Bs.f[1]);gl.uniform2f(U.mo,mo[0],mo[1]);gl.drawArrays(gl.TRIANGLE_STRIP,0,4)}
 if(matchMedia('(pointer:fine)').matches)vstk.addEventListener('pointermove',e=>{mt=[e.clientX/innerWidth*2-1,e.clientY/innerHeight*2-1];if(!moR)moR=requestAnimationFrame(step)});
 function step(){mo[0]+=(mt[0]-mo[0])*.08;mo[1]+=(mt[1]-mo[1])*.08;draw(last);moR=Math.abs(mt[0]-mo[0])+Math.abs(mt[1]-mo[1])>.002?requestAnimationFrame(step):0}
 addEventListener('resize',()=>{size();draw(last)});size();draw(0);
 return{draw,ok:true}})();
let capOn=-1;
function visitFx(){if(!has('#visite'))return;const n=SCN.length,p=visit.classList.contains('go')?pOf(visit):0,s=Math.min(n-1+.6,p*(n-.4)),i=Math.min(n-1,Math.floor(s)),u=s-i;
 V.draw(Math.min(s,n-1+.6-1e-4));
 const ho=1-clamp(s/.35);visit.style.setProperty('--ho',ho.toFixed(3));visit.style.setProperty('--hpe',ho>.2?'auto':'none');visit.style.setProperty('--vp',(p).toFixed(4));
 const c=(i>0&&u>.06&&(u<.74||i===n-1))?i:-1;if(c!==capOn){capOn=c;$$('.vcap').forEach(el=>el.classList.toggle('on',+el.dataset.cap===c))}
 const mxv=i<n-1?clamp((u-.72)/.28):0,ri=SCN[i].r,rj=SCN[Math.min(n-1,i+1)].r;
 const a=ri===undefined?[-6,84]:ctr(RMS[ri]),b=rj===undefined?a:ctr(RMS[rj]),x=a[0]+(b[0]-a[0])*mxv,y=a[1]+(b[1]-a[1])*mxv;
 const d=$('#mmd'),h=$('#mmh');d.setAttribute('cx',x);d.setAttribute('cy',y);h.setAttribute('cx',x);h.setAttribute('cy',y);
 const cur=mxv>.5?rj:ri;$$('.mm .rm').forEach(r=>r.classList.toggle('on',+r.dataset.rm===cur));$('#mml').textContent=cur===undefined?"l'entrée":SCN[cur+1].t.charAt(0).toLowerCase()+SCN[cur+1].t.slice(1)}

/* clics */
document.addEventListener('click',e=>{const t=e.target.closest('button,a,[data-star]');if(!t)return;
 if(t.dataset.add){e.stopPropagation();toggle(t.dataset.add);return}
 if(t.dataset.rm){toggle(t.dataset.rm)}
 else if(t.dataset.q){const n=t.dataset.n;sel.set(n,Math.max(1,(sel.get(n)||1)+ +t.dataset.q));sheet()}
});
document.addEventListener('change',e=>{const n=e.target.dataset.qi;if(n){sel.set(n,Math.max(1,parseInt(e.target.value,10)||1));sheet()}});



/* compteurs, apparitions */
const count=el=>{const to=+el.dataset.to,suf=el.dataset.suf||'',f=v=>el.dataset.sep?fmt(v):v;if(RM){el.textContent=f(to)+suf;return}const t0=performance.now();const st=t=>{const k=Math.min(1,(t-t0)/1600),v=1-Math.pow(1-k,4);el.textContent=f(Math.round(to*v))+suf;if(k<1)requestAnimationFrame(st)};requestAnimationFrame(st)};
const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');x.target.querySelectorAll('[data-to]').forEach(count);io.unobserve(x.target)}}),{rootMargin:'0px 0px -8% 0px'});
const inSec={};
new IntersectionObserver(es=>es.forEach(x=>{inSec[x.target.id]=x.isIntersecting;if(x.target.id==='demande')$('#pill').classList.toggle('on',sel.size>0&&!x.isIntersecting)}),{threshold:.15}).observe($('#demande'));
const mobPlan=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting&&(innerWidth<=980||RM)&&drawn<.99){replay(true);}}),{threshold:.3});mobPlan.observe($('.paper'));

/* défilement : une seule boucle */
const planx=$('#simulateur'),prog=$('#prog');
const navA=$$('.bar nav a[href^="#"]'),secs=navA.map(a=>$(a.getAttribute('href')));
const pOf=el=>{const r=el.getBoundingClientRect();return clamp(-r.top/Math.max(1,r.height-innerHeight))};
function fx(){const y=scrollY,vh=innerHeight;
 prog.style.transform=`scaleX(${clamp(y/Math.max(1,document.documentElement.scrollHeight-vh))})`;
 bar.classList.toggle('on',!has('#visite')||y>visit.offsetHeight-80);
 visitFx();
 let cur=-1;secs.forEach((s,i)=>{if(s&&s.getBoundingClientRect().top<vh*.4)cur=i});navA.forEach((a,i)=>a.classList.toggle('cur',i===cur))}
let raf=0;addEventListener('scroll',()=>{if(!raf)raf=requestAnimationFrame(()=>{raf=0;fx()})},{passive:true});
addEventListener('resize',fx);

/* ===== v9 : catalogue complet ACTIU, univers, méga-menu, lookbook, fiche rapide ===== */
const COL=[["vital-plus","Vital Plus","desks","Actiu Team","Bureaux aux lignes droites, montage simple, du poste individuel à la table de conférence.","cut-vital-plus",["vital-plus-2","vital-plus-3","vital-plus-11","vital-plus-1","vital-plus-4","vital-plus-5","vital-plus-6","vital-plus-7","vital-plus-8","vital-plus-9","vital-plus-10","vital-plus-0"]],["vital-pro","Vital Pro","desks","Actiu Team","La gamme qui couvre tout : postes opératifs, bureaux de direction, bench partagés, tables de réunion.","cut-vital-pro",["vital-pro-1","vital-pro-3","vital-pro-2","vital-pro-0"]],["prisma","Prisma","desks","Sylvain Carlet & Isern Serra","Postes de travail d'inspiration nordique, piètement à assemblage apparent, rangements assortis.","cut-prisma",["prisma-2","prisma-3","prisma-4","prisma-1","prisma-0"]],["twist","Twist","desks","Enrico Frigerio","Structure légère à l'œil, très robuste, système d'assemblage pensé pour les grands chantiers.","cut-twist",["twist-2","twist-4","twist-5","twist-1","twist-3","twist-0"]],["arkitek","Arkitek","desks","Alegre Studio","Piètement en aluminium aux formes architecturales : bureaux de direction et salles de conseil.","cut-arkitek",["arkitek-1","arkitek-4","arkitek-2","arkitek-3","arkitek-0"]],["longo","Longo","desks","Ramos & Bassols","Plateforme qui relie postes de travail et assises lounge sur une même structure.","cut-longo",["longo-1","longo-2","longo-3","longo-0"]],["mobility","Mobility","desks","Actiu Team","Bureaux réglables en hauteur, à vérin gaz ou électriques, pour alterner assis et debout.","cut-mobility",["mobility-8","mobility-9","mobility-1","mobility-2","mobility-3","mobility-4","mobility-5","mobility-6","mobility-7","mobility-0"]],["talent","Talent","desks","Alegre Studio","Tables de formation fixes, rabattables ou mobiles, pour salles de cours et ateliers.","cut-talent",["talent-2","talent-7","talent-1","talent-3","talent-4","talent-5","talent-6","talent-0"]],["trama","Trama","desks","Alegre Studio","Tables fixes, rabattables ou sur roulettes, pour la formation comme pour la direction.","cut-trama",["trama-1","trama-2","trama-4","trama-3","trama-0"]],["ofimat-plus","Ofimat Plus","desks","Actiu Team","Programme complet et robuste, de l'open space à l'accueil, avec comptoirs assortis.","cut-ofimt-plus",["ofimat-plus-1","ofimat-plus-6","ofimat-plus-2","ofimat-plus-3","ofimat-plus-4","ofimat-plus-5","ofimat-plus-0"]],["colectiva","Colectiva, Dynamic, Cool","desks","Actiu Team","Tables de collectivité reconfigurables en quelques minutes : salles polyvalentes, formation.","cut-colectiva",["colectiva-3","colectiva-6","colectiva-1","colectiva-2","colectiva-4","colectiva-5","colectiva-7","colectiva-0"]],["tabula","Tabula","desks","Actiu Team","Tables polyvalentes pour cafétérias, espaces de pause et petites réunions.","cut-tabula",["tabula-1","tabula-4","tabula-5","tabula-2","tabula-3","tabula-0"]],["as-work","A+S Work","task","Alegre Studio","Siège de travail haut de gamme qui combine deux mécanismes de basculement.","cut-a-s-work",["as-work-2","as-work-3","as-work-6","as-work-7","as-work-1","as-work-4","as-work-5","as-work-0"]],["trim","Trim","task","Alegre Studio","Siège de travail ergonomique et polyvalent, en trois modèles, pour équiper un plateau entier.","cut-trim",["trim-3","trim-4","trim-1","trim-2","trim-0"]],["tnk-flex","Tnk Flex","task","Alegre Studio","Assise qui suit les mouvements du corps pour réduire la fatigue sur de longues journées.","cut-tnk-flex",["tnk-flex-3","tnk-flex-4","tnk-flex-1","tnk-flex-2","tnk-flex-0"]],["efit","Efit","task","Alegre Studio","Dossier souple et respirant en polypropylène et fibre de verre, nombreuses personnalisations.","cut-efit",["efit-4","efit-5","efit-1","efit-2","efit-3","efit-0"]],["stay","Stay","task","Alegre Studio","Le best-seller ACTIU : ergonomie complète et ligne soignée pour l'open space.","cut-stay",["stay-1","stay-2","stay-5","stay-3","stay-4","stay-0"]],["cron","Cron","task","Alegre Studio","Fauteuil de direction élancé, avec chaises visiteurs assorties.","cut-cron",["cron-1","cron-3","cron-2","cron-0"]],["tnk-500","Tnk 500","task","Alegre Studio","Siège de direction intemporel, matériaux durables à forte valeur ajoutée.","cut-tnk-500",["tnk-500-3","tnk-500-4","tnk-500-5","tnk-500-1","tnk-500-2","tnk-500-0"]],["fluit","Fluit","multi","Archirivolto Design","Chaise en fibre de verre et polypropylène 100 % recyclés, issus de cagettes agricoles.","cut-fluit",["fluit-4","fluit-5","fluit-1","fluit-2","fluit-3","fluit-0"]],["bee","Bee","multi","Vicent Berbegal","Chaise haut de gamme inspirée de la nature, pour salles de réunion et espaces d'accueil.","cut-bee",["bee-3","bee-1","bee-2","bee-0"]],["wing","Wing","multi","Ramos & Bassols","Relecture technique de la chaise en bois, Red Dot et iF Design Award.","cut-wing",["wing-1","wing-2","wing-3","wing-4","wing-0"]],["urban","Urban","multi","NACAR Design","Chaise polyvalente qui accompagne la journée, de la réunion à la pause.","cut-urban-10-20",["urban-3","urban-1","urban-2","urban-0"]],["whass","Whass","multi","NACAR Design","Chaise ultra-empilable pour optimiser les salles polyvalentes et cafétérias.","cut-whass",["whass-2","whass-3","whass-4","whass-1","whass-5","whass-0"]],["noom-50","Noom 50","multi","Alegre Studio","Chaise très personnalisable, pour halls, salles de réunion et hôtellerie.","cut-noom-50",["noom-50-4","noom-50-5","noom-50-1","noom-50-2","noom-50-3","noom-50-0"]],["spacio","Spacio","multi","Alegre Studio","Simple et stable : réunion, formation, attente, avec version poutre de 2 à 4 places.","cut-spacio",["spacio-1","spacio-2","spacio-3","spacio-4","spacio-0"]],["karbon","Karbon","conf","NACAR Design","Chaise de prestige, finitions artisanales : 45 jours de fabrication par pièce.","cut-karbon",["karbon-1","karbon-4","karbon-2","karbon-3","karbon-0"]],["uma","Uma","conf","Lledó & Campos","Lignes organiques et mousse injectée : accueil, visiteurs, salles de conseil.","cut-uma",["uma-1","uma-5","uma-2","uma-3","uma-4","uma-0"]],["noom-30","Noom 30","conf","Alegre Studio","Fauteuil visiteur enveloppant pour salles de réunion, halls et hôtels.","cut-noom-30",["noom-30-3","noom-30-7","noom-30-1","noom-30-2","noom-30-4","noom-30-5","noom-30-6","noom-30-0"]],["urban-plus","Urban Plus","conf","NACAR Design","Chaise robuste aux lignes fluides pour réunions et sessions de travail.","cut-urban-30-50",["urban-plus-4","urban-plus-5","urban-plus-6","urban-plus-1","urban-plus-2","urban-plus-3","urban-plus-0"]],["noom-60","Noom 60","conf","Alegre Studio","Siège de réunion de nouvelle génération, confort et ergonomie avancés.","cut-noom-60",["noom-60-3","noom-60-1","noom-60-2","noom-60-0"]],["noom-10-20","Noom 10/20","lounge","Alegre Studio","Fauteuils et canapés chaleureux pour les espaces de rencontre.","cut-noom-10-20",["noom-10-20-3","noom-10-20-5","noom-10-20-6","noom-10-20-7","noom-10-20-1","noom-10-20-2","noom-10-20-4","noom-10-20-8","noom-10-20-0"]],["badminton","Badminton","lounge","NACAR Design","Fauteuil enveloppant à haut dossier, pièce signature d'un hall ou d'un salon.","cut-badminton",["badminton-3","badminton-1","badminton-2","badminton-4","badminton-0"]],["bend","Bend","lounge","Stone Designs","Soft seating modulaire aux formes organiques, configurable sans limite.","cut-bend",["bend-2","bend-3","bend-4","bend-1","bend-0"]],["longo-lounge","Longo lounge","lounge","Ramos & Bassols","Canapés et plateformes Longo, Best of NeoCon Gold Award.","cut-longo",["longo-lounge-2","longo-lounge-3","longo-lounge-5","longo-lounge-7","longo-lounge-1","longo-lounge-4","longo-lounge-6","longo-lounge-0"]],["eidos","Eidos","lounge","Actiu Team","Tables d'appoint carrées, rectangulaires ou rondes pour halls et espaces d'attente.","cut-eidos",["eidos-3","eidos-1","eidos-2","eidos-0"]],["dorik","Dorik","lounge","Odosdesign","Tables inspirées des colonnes doriques, moulées d'une seule pièce.","cut-dorik",["dorik-1","dorik-2","dorik-3","dorik-4","dorik-0"]],["whass-lounge","Whass lounge","lounge","NACAR Design","Fauteuil confortable au grand dossier enveloppant.","",["whass-lounge-3","whass-lounge-1","whass-lounge-2","whass-lounge-0"]],["globb","Globb","lounge","Actiu Team","Collection d'assises aux lignes sinueuses inspirées d'un globe étiré.","cut-globb",["globb-3","globb-1","globb-2","globb-0"]],["smara","Smara","lounge","Actiu Team","Fauteuils dans la continuité de Longo, plus doux et plus enveloppants.","cut-smara",["smara-1","smara-2","smara-0"]],["meetia","Meetia","lounge","Ramón Esteve Estudio","Assises au travail de tapisserie précis, pour l'accueil comme la direction.","cut-meetia",["meetia-2","meetia-3","meetia-1","meetia-0"]],["cuic","Cuic","lounge","Actiu Team","Soft seating simple et fonctionnel, adaptable à toutes les pièces.","cut-cuic",["cuic-1","cuic-2","cuic-3","cuic-0"]],["ypse","Ypse","lounge","Archirivolto","Banc en forme de Y qui organise et divise l'espace.","cut-ypse",["ypse-3","ypse-1","ypse-2","ypse-0"]],["qyos","Qyos","acoustic","Actiu Team","Cabines insonorisées en plusieurs formats (Qyos 100 à 400), montage rapide par panneaux pré-assemblés.","cut-qyos",["qyos-7","qyos-1","qyos-2","qyos-3","qyos-4","qyos-5","qyos-6","qyos-0"]],["folia","Folia","acoustic","estudi{H}ac","Panneaux acoustiques coniques qui créent un espace isolé du bruit.","cut-folia",["folia-1","folia-2","folia-0"]],["link","Link","acoustic","Actiu Team","Système modulaire de cloisons de différentes hauteurs pour gagner en intimité.","cut-link",["link-1","link-3","link-4","link-5","link-2","link-0"]],["360","360º","acoustic","Actiu Team","Cloisons à panneaux pivotants, plus de 18 coloris, pour créer des espaces dans l'espace.","cut-360",["360-2","360-3","360-1","360-0"]],["caddy","Caddy 500 et Caddy VC","agile","Actiu Team","Supports mobiles pour tableaux blancs et écrans interactifs.","cut-caddy-500",["caddy-1","caddy-0"]],["grada","Grada et table auxiliaire","agile","Actiu Team","Gradins mobiles avec rangement intégré pour les ateliers collaboratifs.","cut-grada",["grada-1","grada-2","grada-0"]],["tubbe","Tubbe","storage","Actiu Team","Étagères tubulaires modulaires, configurations illimitées.","cut-tubbe",["tubbe-3","tubbe-1","tubbe-2","tubbe-0"]],["armarios","Armoires modulaires et métalliques","storage","Actiu Team","Armoires mélaminées ou métalliques, portes battantes ou coulissantes.","cut-mfc-storage",["armarios-1","armarios-3","armarios-4","armarios-5","armarios-2","armarios-6","armarios-0"]],["bucks","Caissons","storage","Actiu Team","Caissons mobiles en mélaminé ou en métal pour chaque poste.","cut-mfc-pedestal",["bucks-1","bucks-3","bucks-5","bucks-2","bucks-4","bucks-0"]],["taquillas","Casiers","storage","Actiu Team","Casiers mélaminés pour usage intensif, indispensables en flex office.","cut-s10-lockers",["taquillas-1","taquillas-2","taquillas-0"]],["credenza","Crédences Longo, Prisma, Arkitek","storage","Actiu Team","Crédences et meubles de classement assortis aux gammes de bureaux.","cut-longo-credenza",["credenza-1","credenza-4","credenza-6","credenza-2","credenza-3","credenza-5","credenza-0"]],["passport","Passport","bench","Actiu Team","Poutre d'attente ergonomique, adaptable aux personnes à mobilité réduite.","cut-passport",["passport-1","passport-0"]],["avant","Avant","bench","Actiu Team","Système modulaire de poutres d'attente aux lignes douces.","cut-avant",["avant-0","avant-1","avant-2"]],["transit","Transit","bench","Actiu Team","Poutre d'attente inspirée de l'architecture, robuste et ergonomique.","cut-transit",["transit-1","transit-0"]]];

const CATS={desks:'Bureaux et tables',task:'Sièges de travail',multi:'Chaises polyvalentes',conf:'Visiteurs et réunion',lounge:'Accueil et lounge',acoustic:'Acoustique et cloisons',agile:'Collection Agile',storage:'Rangement',bench:'Bancs d\'attente'};
const CI='/img/c/';
const CO=COL.map(([s,n,c,ds,tx,cut,im],k)=>({s,n,c,ds,tx,cut,im,k}));
const CBY={};CO.forEach(o=>{CBY[o.s]=o;
 const pv=P.find(p=>norm(p.n)===norm(o.n)||(p.i&&p.i.indexOf('p-'+o.s+'.webp')>-1));o.u=pv?pv.u:'';
 BY[o.n]=Object.assign({},BY[o.n]||{},{n:o.n,s:CATS[o.c],i:CI+o.im[0]+'-s.webp',f:BY[o.n]?BY[o.n].f:'x'})});
const CN={};CO.forEach(o=>CN[o.c]=(CN[o.c]||0)+1);
const CPH={};CO.forEach(o=>CPH[o.c]=(CPH[o.c]||0)+o.im.length);
const TOTPH=CO.reduce((a,o)=>a+o.im.length,0);
try{sheet()}catch(e){}

/* titres découpés en mots */
$$('.sh').forEach(h=>{let i=0;h.innerHTML=h.textContent.trim().split(/\s+/).map(w=>`<span class="w"><i style="--i:${i++}">${esc(w)}</i></span>`).join(' ');io.observe(h)});

/* manifeste : les mots s'allument au défilement */
(()=>{const m=document.querySelector('#manitx');if(!m)return;m.innerHTML=m.textContent.trim().split(/\s+/).map(w=>w.startsWith('*')?`<span class="or">${esc(w.replace(/\*/g,''))}</span>`:`<span>${esc(w)}</span>`).join(' ');
 const ws=[...m.querySelectorAll('span')];
 const upd=()=>{const r=m.getBoundingClientRect(),vh=innerHeight,p=clamp((vh*.85-r.top)/(r.height+vh*.35));const n=RM?ws.length:Math.round(p*ws.length);ws.forEach((w,i)=>w.classList.toggle('lit',i<n))};
 addEventListener('scroll',()=>requestAnimationFrame(upd),{passive:true});upd();
 const row=m.closest('.wrap').querySelector('.row');if(row)io.observe(row)})();

/* univers */
const UORD=['desks','task','lounge','conf','multi','acoustic','storage','agile','bench'];
$('#ugrid').innerHTML=UORD.map(c=>`<button class="ut clip" type="button" data-cat="${c}"><img loading="lazy" src="${CI}sec-${c}-s.webp" alt="${esc(CATS[c])} ACTIU"><span class="tx"><b>${esc(CATS[c])}</b><small>${CN[c]} coll.</small></span><span class="go">${ARW}</span></button>`).join('');
$$('#ugrid .ut').forEach(el=>io.observe(el));

/* catalogue */
const CLIM=matchMedia('(max-width:640px)').matches?8:16;let ccat='all',cq='',csort=0,clim=CLIM;
$('#chips').innerHTML=[['all','Tout',CO.length],...UORD.map(c=>[c,CATS[c],CN[c]])].map(([k,v,n])=>`<button type="button" class="chip" data-cat="${k}" aria-pressed="${k===ccat}">${esc(v)}<small>${n}</small></button>`).join('');
function clist(){const q=norm(cq);let L=CO.filter(o=>(ccat==='all'||o.c===ccat)&&(!q||norm(o.n+' '+o.ds+' '+CATS[o.c]+' '+o.tx).includes(q)));
 if(csort==1)L=[...L].sort((a,b)=>a.n.localeCompare(b.n,'fr'));if(csort==2)L=[...L].sort((a,b)=>b.im.length-a.im.length);return L}
const card=(o,i)=>`<article class="cc rv" style="--d:${i%4}"><a class="ph" href="/collections/${o.s}/" aria-label="${esc(o.n)}, ${o.im.length} photos"><span class="badge">${esc(CATS[o.c])}</span><img loading="lazy" src="${CI}${o.im[0]}-s.webp" alt="${esc(o.n)} ACTIU">${o.im[1]?`<img class="b" loading="lazy" src="${CI}${o.im[1]}-s.webp" alt="">`:''}<span class="nph">${o.im.length} photos</span></a><div class="lb2"><div><h3><a href="/collections/${o.s}/">${esc(o.n)}</a></h3><p>${esc(o.ds)}</p></div>${plB(o.n)}</div></article>`;
function cgrid(){const L=clist(),S=L.slice(0,clim);
 $('#cgrid').innerHTML=S.length?S.map(card).join(''):`<p class="cempty">Aucune collection ne correspond. Essayez un autre mot ou <a href="/#demande" style="text-decoration:underline">décrivez votre besoin</a>.</p>`;
 $('#ccount').textContent=`${L.length} collection${L.length>1?'s':''}`;$('#cphotos').textContent=`${fmt(L.reduce((a,o)=>a+o.im.length,0))} photos`;
 const m=$('#cmore');m.parentNode.style.display=L.length>clim?'':'none';m.textContent=`Afficher ${Math.min(16,L.length-clim)} collections de plus`;
 $$('#cgrid .rv').forEach(el=>io.observe(el))}
function setCat(c,go){if(!has('#cgrid')){location.href='/?univers='+c+'#collections';return}ccat=c;clim=CLIM;$$('#chips .chip').forEach(b=>b.setAttribute('aria-pressed',b.dataset.cat===c));cgrid();if(go)$('#collections').scrollIntoView({behavior:RM?'auto':'smooth'})}
$('#chips').addEventListener('click',e=>{const b=e.target.closest('[data-cat]');if(b)setCat(b.dataset.cat)});
$('#ugrid').addEventListener('click',e=>{const b=e.target.closest('[data-cat]');if(b)setCat(b.dataset.cat,true)});
$('#cq').addEventListener('input',e=>{cq=e.target.value;clim=CLIM;cgrid()});
$('#csort').addEventListener('change',e=>{csort=+e.target.value;cgrid()});
$('#cmore').addEventListener('click',()=>{clim+=16;cgrid()});
const openFrom=e=>{if(e.target.closest('[data-add]'))return;const c=e.target.closest('[data-col]');if(c)qOpen(c.dataset.col,+(c.dataset.ix||0))};
cgrid();

/* bandeau */
const mqH=CO.map(o=>`<span>${esc(o.n.split(/[,(]/)[0])}<i>●</i></span>`).join('');$('#mqtr').innerHTML=mqH+mqH;

/* méga-menu */
if(has('#mega')){
const mega=$('#mega'),nvc=$('#nvc');let mTO=0,mcur='';
$('#mlist').innerHTML=UORD.map(c=>`<li><button type="button" data-mcat="${c}">${esc(CATS[c])}<small>${CN[c]} collections</small></button></li>`).join('');
$('#mprev').insertAdjacentHTML('afterbegin',UORD.map(c=>`<img src="${CI}sec-${c}-s.webp" alt="" data-m="${c}" loading="lazy">`).join(''));
function mShow(c){if(c===mcur)return;mcur=c;$$('#mprev>img').forEach(i=>i.classList.toggle('on',i.dataset.m===c));$$('#mlist button').forEach(b=>b.classList.toggle('on',b.dataset.mcat===c));
 const cuts=CO.filter(o=>o.c===c&&o.cut).slice(0,5);$('#mcuts').innerHTML=cuts.map(o=>`<img src="${CI}${o.cut}.webp" alt="${esc(o.n)}" loading="lazy">`).join('')+`<span>${CPH[c]} photos →</span>`}
function mOpen(o){clearTimeout(mTO);mega.classList.toggle('on',o);nvc.setAttribute('aria-expanded',o);if(o&&!mcur)mShow('desks')}
/* le survol ouvre le menu juste avant le clic : ce clic-là ne doit pas le refermer */
let mAt=0;nvc.addEventListener('click',()=>mOpen(!mega.classList.contains('on')||performance.now()-mAt<500));
nvc.addEventListener('mouseenter',()=>{if(matchMedia('(hover:hover)').matches&&!mega.classList.contains('on')){mAt=performance.now();mOpen(true)}});
mega.addEventListener('mouseleave',()=>{mTO=setTimeout(()=>mOpen(false),220)});
mega.addEventListener('mouseenter',()=>clearTimeout(mTO));
$('#mlist').addEventListener('mouseover',e=>{const b=e.target.closest('[data-mcat]');if(b)mShow(b.dataset.mcat)});
$('#mlist').addEventListener('focusin',e=>{const b=e.target.closest('[data-mcat]');if(b)mShow(b.dataset.mcat)});
$('#mlist').addEventListener('click',e=>{const b=e.target.closest('[data-mcat]');if(b){mOpen(false);setCat(b.dataset.mcat,true)}});
addEventListener('keydown',e=>{if(e.key==='Escape'&&mega.classList.contains('on')){mOpen(false);nvc.focus()}});
addEventListener('scroll',()=>{if(mega.classList.contains('on')&&!mega.matches(':hover'))mOpen(false)},{passive:true});
}

/* lookbook : toutes les photos, par collection */
const LB=[];{const mx=Math.max(...CO.map(o=>o.im.length));for(let r=1;r<mx;r++)CO.forEach(o=>{if(o.im[r])LB.push([o,r])});CO.forEach(o=>LB.push([o,0]))}
let lcat='all',llim=24;
$('#lchips').innerHTML=[['all','Tout'],...UORD.map(c=>[c,CATS[c]])].map(([k,v])=>`<button type="button" class="chip" data-lc="${k}" aria-pressed="${k===lcat}">${esc(v)}</button>`).join('');
function look(){const L=LB.filter(([o])=>lcat==='all'||o.c===lcat),S=L.slice(0,llim);
 $('#lcols').innerHTML=S.map(([o,r])=>`<figure class="li rv" data-col="${o.s}" data-ix="${r}" tabindex="0"><img loading="lazy" src="${CI}${o.im[r]}-s.webp" alt="${esc(o.n)}, photo du catalogue ACTIU"><figcaption><span><b>${esc(o.n)}</b> · ${esc(CATS[o.c])}</span><span>Ouvrir →</span></figcaption></figure>`).join('');
 $('#lcnt').textContent=`${S.length} sur ${L.length} photos`;$('#lmore').style.display=L.length>llim?'':'none';
 $$('#lcols .rv').forEach(el=>io.observe(el))}
$('#lchips').addEventListener('click',e=>{const b=e.target.closest('[data-lc]');if(!b)return;lcat=b.dataset.lc;llim=24;$$('#lchips .chip').forEach(x=>x.setAttribute('aria-pressed',x===b));look()});
$('#lmore').addEventListener('click',()=>{llim+=36;look()});
$('#lcols').addEventListener('click',openFrom);
$('#lcols').addEventListener('keydown',e=>{if(e.key==='Enter')openFrom(e)});
look();

/* fiche rapide */
const qv=$('#qv');let qo=null,qi=0,qlast=null;
function qPhoto(i){const n=qo.im.length;qi=(i+n)%n;$$('#qmain img').forEach((im,j)=>{if(j===qi&&!im.src)im.src=im.dataset.src;im.classList.toggle('on',j===qi)});
 $$('#qth button').forEach((b,j)=>b.setAttribute('aria-current',j===qi));const t=$$('#qth button')[qi];t&&t.scrollIntoView({block:'nearest',inline:'nearest'});
 $('#qnum').textContent=`${qi+1} / ${n}`;const nx=$$('#qmain img')[(qi+1)%n];if(nx&&!nx.src)nx.src=nx.dataset.src}
function qActs(){const on=sel.has(qo.n);$('#qact').innerHTML=`<button class="btn" type="button" data-add="${esc(qo.n)}" aria-pressed="${on}">${on?'Dans ma sélection ✓':'Ajouter à ma sélection'}</button><a class="btn ghost" href="/#demande" data-qask="1">Demander un devis pour ${esc(qo.n)}</a><a class="btn ghost" href="/collections/${qo.s}/">Ouvrir la page produit →</a>`}
function qOpen(s,i=0){qo=CBY[s];if(!qo)return;qlast=document.activeElement;
 $('#qcat').textContent=CATS[qo.c];$('#qtt').textContent=qo.n;$('#qds').innerHTML=`Design <b>${esc(qo.ds)}</b> · ${qo.im.length} photos`;$('#qd').textContent=qo.tx;
 $('#qcut').innerHTML=qo.cut?`<img src="${CI}${qo.cut}.webp" alt="${esc(qo.n)}, vue produit">`:'';$('#qcut').style.display=qo.cut?'':'none';
 $$('#qmain img').forEach(x=>x.remove());$('#qmain').insertAdjacentHTML('afterbegin',qo.im.map(m=>`<img data-src="${CI}${m}.webp" alt="${esc(qo.n)}, photo ACTIU">`).join(''));
 $('#qth').innerHTML=qo.im.map((m,j)=>`<button type="button" data-qi="${j}" aria-label="Photo ${j+1}"><img loading="lazy" src="${CI}${m}-s.webp" alt=""></button>`).join('');
 $('#qp').hidden=$('#qn').hidden=qo.im.length<2;qActs();qPhoto(i);
 $('#cur').classList.remove('on');qv.classList.add('on');qv.setAttribute('aria-hidden','false');document.body.style.overflow='hidden';setTimeout(()=>$('#qx').focus(),60)}
function qClose(){qv.classList.remove('on');qv.setAttribute('aria-hidden','true');document.body.style.overflow='';qlast&&qlast.focus&&qlast.focus()}
$('#qx').onclick=qClose;qv.addEventListener('click',e=>{if(e.target===qv)qClose()});
$('#qp').onclick=()=>qPhoto(qi-1);$('#qn').onclick=()=>qPhoto(qi+1);
$('#qth').addEventListener('click',e=>{const b=e.target.closest('[data-qi]');if(b)qPhoto(+b.dataset.qi)});
const qStep=d=>{const L=clist().length?clist():CO;const k=L.indexOf(qo);qOpen(L[(k+d+L.length)%L.length].s)};
$('#qpc').onclick=()=>qStep(-1);$('#qnc').onclick=()=>qStep(1);
$('#qact').addEventListener('click',e=>{if(e.target.closest('[data-add]'))setTimeout(qActs,0);
 if(e.target.closest('[data-qask]')){if(!sel.has(qo.n))toggle(qo.n);const f=$('#form');if(!f.msg.value.trim()||f.msg.dataset.auto){f.msg.value=`Je souhaite un devis pour la collection ${qo.n} (${CATS[qo.c].toLowerCase()}).`;f.msg.dataset.auto=1}qClose()}});
addEventListener('keydown',e=>{if(!qv.classList.contains('on'))return;if(e.key==='Escape')qClose();else if(e.key==='ArrowRight')qPhoto(qi+1);else if(e.key==='ArrowLeft')qPhoto(qi-1);
 else if(e.key==='Tab'){const f=[...qv.querySelectorAll('button:not([hidden]),a[href]')].filter(x=>x.offsetParent);const a=f[0],z=f[f.length-1];if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}}});
let tx0=0;$('#qmain').addEventListener('touchstart',e=>tx0=e.touches[0].clientX,{passive:true});$('#qmain').addEventListener('touchend',e=>{const d=e.changedTouches[0].clientX-tx0;if(Math.abs(d)>40)qPhoto(qi+(d<0?1:-1))});

/* curseur « Voir » */
if(matchMedia('(hover:hover)').matches&&!RM){const cu=$('#cur');let cx=0,cy=0,tx=0,ty=0,on=false;
 addEventListener('pointermove',e=>{tx=e.clientX;ty=e.clientY;const t=e.target.closest&&e.target.closest('.cc .ph,.li,.ut,.mini,.sfig');const o=!!t&&!qv.classList.contains('on');if(o!==on){on=o;cu.classList.toggle('on',o)}if(t)cu.textContent=t.classList.contains('ut')?'Filtrer':'Voir'},{passive:true});
 const lp=()=>{cx+=(tx-cx)*.2;cy+=(ty-cy)*.2;cu.style.setProperty('--x',cx+'px');cu.style.setProperty('--y',cy+'px');requestAnimationFrame(lp)};lp();
 }

/* ===== v10 : matériaux, cabines, secteurs, formulaire en 3 étapes, sélection partagée ===== */
const PURL=s=>`/collections/${s}/`;
const mini=s=>{const o=CBY[s];if(!o)return'';return`<a class="mini" href="${PURL(s)}"><img loading="lazy" src="${CI}${o.im[0]}-s.webp" alt=""><span><b>${esc(o.n)}</b><small>${esc(CATS[o.c])}</small></span></a>`};

/* matériaux */
let mi=0;
$('#mtabs').innerHTML=MATS.map((m,i)=>`<button type="button" role="tab" class="mtab" id="mt${i}" aria-selected="${i===0}" data-mi="${i}"><span>0${i+1}</span>${esc(m.n)}</button>`).join('');
function matShow(i){mi=i;const m=MATS[i],o=CBY[m.img];$$('.mtab').forEach((t,j)=>t.setAttribute('aria-selected',j===i));
 $('#mpanel').innerHTML=`<div class="mpi swap"><figure class="mfig"><img loading="lazy" src="${CI}${o.im[0]}.webp" alt="${esc(m.n)} ACTIU"><figcaption>${esc(o.n)}</figcaption></figure><div><p class="mt">${esc(m.t)}</p><dl class="mlist">${m.L.map(([a,b])=>`<div><dt>${esc(a)}</dt><dd>${esc(b)}</dd></div>`).join('')}</dl><p class="lb" style="margin:26px 0 12px">Collections concernées</p><div class="minis">${m.c.map(mini).join('')}</div></div></div>`}
$('#mtabs').addEventListener('click',e=>{const b=e.target.closest('[data-mi]');if(b)matShow(+b.dataset.mi)});
$('#mtabs').addEventListener('keydown',e=>{const k={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[e.key];if(!k)return;e.preventDefault();const i=(mi+k+MATS.length)%MATS.length;matShow(i);$('#mt'+i).focus()});
matShow(0);

/* cabines */
{const q=CBY.qyos;$('#cabimg').innerHTML=q.im.slice(0,4).map((m,i)=>`<figure class="ci${i} clip"><img loading="lazy" src="${CI}${m}${i?'-s':''}.webp" alt="Cabine insonorisée Qyos ACTIU"></figure>`).join('');$$('#cabimg .clip').forEach(el=>io.observe(el))}

/* secteurs */
let si=0;
$('#stabs').innerHTML=SECS.map((s,i)=>`<button type="button" role="tab" class="stab" id="st${i}" aria-selected="${i===0}" data-si="${i}">${esc(s.n)}</button>`).join('');
function secShow(i){si=i;const s=SECS[i],o=CBY[s.img];$$('.stab').forEach((t,j)=>t.setAttribute('aria-selected',j===i));
 $('#spanel').innerHTML=`<div class="spi swap"><figure class="sfig"><img loading="lazy" src="${CI}${o.im[0]}.webp" alt="${esc(s.n)} : mobilier ACTIU"></figure><div class="stx"><h3>${esc(s.n)}</h3><p>${esc(s.t)}</p><p class="lb" style="margin:22px 0 10px">Espaces concernés</p><ul class="sps">${s.sp.map(x=>`<li>${esc(x)}</li>`).join('')}</ul><div class="scta"><button class="btn" type="button" data-simsec="${s.k}">Simuler pour ce secteur ${ARW}</button><a class="btn ghost" href="/#demande" data-fsec="${s.k}">Demander une étude</a></div></div></div><p class="lb" style="margin:34px 0 14px">Collections recommandées</p><div class="minis wide">${s.c.map(mini).join('')}</div>`}
$('#stabs').addEventListener('click',e=>{const b=e.target.closest('[data-si]');if(b)secShow(+b.dataset.si)});
$('#stabs').addEventListener('keydown',e=>{const k={ArrowRight:1,ArrowLeft:-1}[e.key];if(!k)return;e.preventDefault();const i=(si+k+SECS.length)%SECS.length;secShow(i);$('#st'+i).focus()});
$('#spanel').addEventListener('click',e=>{const b=e.target.closest('[data-simsec]');if(b)setSector(b.dataset.simsec,true);const f=e.target.closest('[data-fsec]');if(f)setFormSector(f.dataset.fsec)});
secShow(0);

/* services : pré-remplissage */
/* entrées par profil : le formulaire s'ouvre déjà réglé */
const PROFILS={entreprise:{},institution:{type:"Appel d'offres",sec:'admin'},architecte:{service:'Vente de mobilier'}};
function setProfil(k){const p=PROFILS[k];if(!p)return;form.querySelector(`[name=profil][data-k="${k}"]`).checked=true;
 if(p.type)form.type.value=p.type;if(p.sec&&!form.secteur.value)setFormSector(p.sec);if(p.service)form.querySelector(`[name=service][value="${p.service}"]`).checked=true}
$$('[data-profil]').forEach(b=>b.addEventListener('click',()=>setProfil(b.dataset.profil)));
$$('[data-svc]').forEach(b=>b.addEventListener('click',()=>{const r=$(`#fsvc input[value="${b.dataset.svc}"]`);if(r)r.checked=true}));

/* sélection partagée avec les pages produit (localStorage) */
const SK='iasa-sel';
try{const raw=JSON.parse(localStorage.getItem(SK)||'[]');raw.forEach(([n,q])=>{if(BY[n]){sel.set(n,q);mark(n)}})}catch(e){}
const _sheet=sheet;sheet=function(){_sheet();try{localStorage.setItem(SK,JSON.stringify([...sel]))}catch(e){}};
sheet();

/* formulaire en 3 étapes */
let setFormSector=()=>{};
if(has('#form')){
const form=$('#form'),WA='237699946913',MAIL='contact@iasa-cameroun.com';let msg='',fstep=0;
$('#fsec').innerHTML=SECS.map(s=>`<button type="button" role="radio" aria-checked="false" data-k="${s.k}">${esc(s.n)}</button>`).concat(`<button type="button" role="radio" aria-checked="false" data-k="autre">Autre secteur</button>`).join('');
setFormSector=k=>{const b=$(`#fsec [data-k="${k}"]`);if(!b)return;$$('#fsec button').forEach(x=>x.setAttribute('aria-checked',x===b));form.secteur.value=b.textContent;b.closest('.fr').classList.remove('err')};
$('#fsec').addEventListener('click',e=>{const b=e.target.closest('[data-k]');if(b)setFormSector(b.dataset.k)});
function bad(i){const v=i.type==='checkbox'?i.checked:i.value.trim();const r=i.closest('.fr,.fchk');const ko=!v||(i.type==='email'&&v&&!/^\S+@\S+\.\S+$/.test(v))||(i.name==='tel'&&v.replace(/\D/g,'').length<8);r&&r.classList.toggle('err',ko);if(i.type!=='hidden')i.setAttribute('aria-invalid',ko);return ko}
function valid(s){let ok=true;$$(`.fstep[data-step="${s}"] [required], .fstep[data-step="${s}"] input[type=email]`).forEach(i=>{if((i.required||i.value)&&bad(i)){if(ok){const f=i.type==='hidden'?i.closest('.fr').querySelector('button'):i;f&&f.focus()}ok=false}});return ok}
function go(s){fstep=s;$$('.fstep').forEach(f=>f.classList.toggle('on',+f.dataset.step===s));$$('.fsteps li').forEach(l=>{const k=+l.dataset.s;l.classList.toggle('on',k===s);l.classList.toggle('done',k<s)});if(s===2)recap();const t=$('.fsteps');if(t.getBoundingClientRect().top<70)t.scrollIntoView({behavior:RM?'auto':'smooth',block:'start'});const fi=$(`.fstep[data-step="${s}"] input:not([type=hidden]),.fstep[data-step="${s}"] button`);fi&&setTimeout(()=>fi.focus({preventScroll:true}),50)}
form.addEventListener('click',e=>{if(e.target.closest('[data-next]')){if(valid(fstep))go(fstep+1)}else if(e.target.closest('[data-prev]'))go(fstep-1)});
$$('.fsteps li').forEach(l=>l.addEventListener('click',()=>{const k=+l.dataset.s;if(k<fstep||(k===fstep+1&&valid(fstep)))go(k)}));
form.addEventListener('input',e=>{const r=e.target.closest('.fr,.fchk');if(r&&r.classList.contains('err'))bad(e.target)});
form.msg.addEventListener('input',e=>delete e.target.dataset.auto);
/* une réponse par e-mail suppose une adresse */
form.addEventListener('change',e=>{if(e.target.name!=='contact')return;const on=e.target.value==='E-mail';form.email.required=on;$('#emreq').hidden=!on;if(!on)form.email.closest('.fr').classList.remove('err')});
function data(){const d=Object.fromEntries(new FormData(form));d.espaces=new FormData(form).getAll('espaces');return d}
function selLines(){return[...sel].map(([n,q])=>`• ${n} (${BY[n].s}) × ${q}`)}
function recap(){const d=data(),L=selLines();$('#frec').innerHTML=`<p class="lb" style="margin-bottom:10px">Récapitulatif</p><dl><div><dt>Organisation</dt><dd>${esc(d.societe||'—')} · ${esc(d.secteur||'—')} · ${esc(d.ville)}</dd></div><div><dt>Besoin</dt><dd>${esc(d.service)}${d.espaces.length?' · '+esc(d.espaces.join(', ').toLowerCase()):''}</dd></div><div><dt>Projet</dt><dd>${esc(d.type)}${d.effectif?' · '+esc(d.effectif)+' personnes':''}${d.surface?' · '+esc(d.surface)+' m²':''} · ${esc(d.delai.toLowerCase())}</dd></div><div><dt>Sélection</dt><dd>${L.length?L.length+' modèle'+(L.length>1?'s':''):'à définir ensemble'}</dd></div></dl>`}
function buildMsg(d){const L=selLines();return[`Bonjour IASA, je souhaite une étude pour l'aménagement et l'équipement de nos espaces.`,'',`Profil : ${d.profil}`,`Société : ${d.societe}`,`Secteur : ${d.secteur}`,`Contact : ${d.nom}${d.fonction?' ('+d.fonction+')':''}`,`Téléphone : ${d.tel}`,...(d.email?[`E-mail : ${d.email}`]:[]),`Ville : ${d.ville}`,`Besoin : ${d.service}`,...(d.espaces.length?[`Espaces : ${d.espaces.join(', ')}`]:[]),`Projet : ${d.type}${d.effectif?', '+d.effectif+' personnes':''}${d.surface?', '+d.surface+' m²':''}, ${d.delai.toLowerCase()}`,`Budget : ${d.budget}`,`Recontact par : ${d.contact}`,'',L.length?`Sélection (${L.length} modèle${L.length>1?'s':''}) :\n${L.join('\n')}`:'Sélection : à définir ensemble',...(d.msg?['',`Détails : ${d.msg}`]:[])].join('\n')}
form.addEventListener('submit',async e=>{e.preventDefault();if(!valid(2))return;
 const f=form.plan.files[0];if(f&&f.size>8e6){form.plan.closest('.fr').classList.add('err');go(1);return}
 $('#fsel').value=selLines().join('\n');const d=data();msg=buildMsg(d);
 $('#wa').href=`https://wa.me/${WA}?text=${encodeURIComponent(msg)}`;$('#mail').href=`mailto:${MAIL}?subject=${encodeURIComponent('Demande d\'étude, '+d.societe)}&body=${encodeURIComponent(msg)}`;
 const bt=$('#fsend');bt.disabled=true;bt.textContent='Envoi en cours…';let ok=false;
 const fd=new FormData(form);fd.set('subject',`Demande d'étude : ${d.societe} (${d.ville})`);fd.delete('espaces');fd.set('espaces',d.espaces.join(', '));if(!f)fd.delete('plan');
 try{const r=await fetch('/',{method:'POST',body:fd});ok=r.ok}catch(err){ok=false}
 bt.disabled=false;bt.innerHTML='Envoyer ma demande '+ARW;
 $('#wa').textContent=ok?'Envoyer aussi par WhatsApp':'Envoyer par WhatsApp';$('#rtitle').textContent=ok?'Demande envoyée, merci':'Votre demande est prête';
 $('#rtext').textContent=ok?`Votre demande est partie. Un conseiller vous recontacte par ${{WhatsApp:'WhatsApp',Appel:'téléphone','E-mail':'e-mail'}[d.contact]||d.contact} pour préciser le projet. Vous pouvez aussi nous écrire directement :`:'L\'envoi automatique n\'a pas abouti. Envoyez-la en un clic, le message s\'ouvre pré-rempli :';
 $('#ready').classList.add('on');$$('.fstep').forEach(x=>x.classList.remove('on'));$('.fsteps').classList.add('fin');$('#ready').focus();$('#ready').scrollIntoView({block:'center',behavior:RM?'auto':'smooth'})});
$('#copy').addEventListener('click',async e=>{try{await navigator.clipboard.writeText(msg);e.target.textContent='Texte copié ✓'}catch(err){e.target.textContent='Copie impossible'}});

/* liens entrants : ?produit=slug, ?ofifran=slug, ?secteur=k */
try{const u=new URLSearchParams(location.search),p=u.get('produit'),s=u.get('secteur'),o=u.get('ofifran');
 if(o&&OBY[o]){const n=OBY[o];if(!sel.has(n))toggle(n);form.msg.value=`Je souhaite un devis pour ${n}.`;form.msg.dataset.auto=1}
 if(p&&CBY[p]){const n=CBY[p].n;if(!sel.has(n))toggle(n);form.msg.value=`Je souhaite un devis pour la collection ${n}.`;form.msg.dataset.auto=1}
 if(s){setSector(s);setFormSector(s);const i=SECS.findIndex(x=>x.k===s);if(i>=0)secShow(i)}}catch(e){}
}
/* secteur et univers passés dans l'adresse, sur les pages sans formulaire */
try{const u=new URLSearchParams(location.search),k=u.get('secteur'),c=u.get('univers');if(k&&has('#simulateur'))setSector(k);if(c&&CATS[c]&&has('#cgrid'))setCat(c)}catch(e){}

{const pw=$('#pwrap');let once=0;new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting&&!once){once=1;replay(true)}}),{threshold:.35}).observe(pw)}

if(has('#simulateur')){sim(false);setDraw(0)}
$('#vgo').onclick=e=>{e.preventDefault();if(RM){$('#profils').scrollIntoView();return}visit.classList.add('go');fx();scrollTo({top:visit.offsetTop+innerHeight*1.15,behavior:RM?'auto':'smooth'})};
$$('.rv').forEach(el=>io.observe(el));$$('.kpis').forEach(el=>io.observe(el));
fx();
const ready=()=>document.body.classList.add('ready');
requestAnimationFrame(ready);
}
