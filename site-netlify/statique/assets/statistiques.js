/* Tableau des étapes du formulaire. La clé est dans le lien, après le #, et n'est donc jamais journalisée. */
(()=>{const $=s=>document.querySelector(s),L=[['besoin','Formulaire ouvert à la question 1'],['q1','Question 1 répondue'],['secteur','Écran secteur'],['effectif','Écran nombre de personnes'],['delai','Écran échéance'],['coordonnees','Écran coordonnées'],['ao',"Écran appel d'offres"],['envoi','Demandes envoyées'],['complement','Dossiers complétés'],['whatsapp','Clics WhatsApp sur la page du formulaire']];
let D;const dire=t=>$('#etat').textContent=t;
function voir(){const n=+$('#periode').value,lim=n?new Date(Date.parse(D.aujourdhui)-(n-1)*864e5).toISOString().slice(0,10):'',T={};
 for(const[j,c]of Object.entries(D.jours))if(j>=lim)for(const k in c)T[k]=(T[k]||0)+c[k];
 $('#lignes').replaceChildren(...L.map(([k,t])=>{const r=document.createElement('tr'),a=document.createElement('th'),b=document.createElement('td');a.scope='row';a.textContent=t;b.textContent=(T[k]||0).toLocaleString('fr-FR');r.append(a,b);return r}));
 dire(Object.keys(T).length?'':'Aucun passage sur cette période.')}
$('#periode').onchange=()=>D&&voir();
const cle=location.hash.slice(1);
if(!cle)dire('Ouvrez cette page avec le lien complet, celui qui contient la clé.');
else fetch('/api/mesure',{headers:{Authorization:'Bearer '+cle}}).then(r=>{if(r.status===401)throw'Ce lien ne donne pas accès aux statistiques.';if(!r.ok)throw'Les chiffres ne répondent pas. Rechargez la page.';return r.json()}).then(d=>{D=d;$('#table').hidden=false;voir()}).catch(e=>dire(typeof e==='string'?e:'Les chiffres ne répondent pas. Rechargez la page.'));
})();
