'use strict';
const FICHES_FICTIVES = Object.freeze([
  Object.freeze({numero:'000 000 000',motDePasse:'Exemple-Fictif-A!'}),
  Object.freeze({numero:'000 000 001',motDePasse:'Exemple-Fictif-B!'})
]);
const CLE_FICHE = 'laboratoire-fiche-fictive';
const choixFiche = document.getElementById('choix-fiche');
const fiche = document.getElementById('fiche');
const numero = document.getElementById('numero');
const motDePasse = document.getElementById('mot-de-passe');
const afficher = document.getElementById('afficher');
const statut = document.getElementById('statut');
let indiceFiche = null;
let motDePasseVisible = false;
function actualiserFiche(){
  fiche.hidden = indiceFiche === null;
  if(fiche.hidden){numero.textContent='';motDePasse.textContent='';return;}
  const donnees = FICHES_FICTIVES[indiceFiche];
  numero.textContent = donnees.numero;
  motDePasse.textContent = motDePasseVisible ? donnees.motDePasse : '••••••••••';
  afficher.textContent = motDePasseVisible ? 'Masquer le mot de passe fictif' : 'Afficher le mot de passe fictif';
}
try{const valeur = localStorage.getItem(CLE_FICHE);if(valeur==='0'||valeur==='1'){indiceFiche=Number(valeur);choixFiche.value=valeur;}}catch{statut.textContent='Stockage local indisponible.';}
actualiserFiche();
document.getElementById('enregistrer').addEventListener('click',()=>{
  const valeur=choixFiche.value;if(valeur!=='0'&&valeur!=='1')return;
  indiceFiche=Number(valeur);motDePasseVisible=false;
  try{localStorage.setItem(CLE_FICHE,valeur);statut.textContent='Fiche fictive enregistrée sur cet appareil.';}catch{statut.textContent='Fiche affichée mais non persistante.';}
  actualiserFiche();
});
afficher.addEventListener('click',()=>{motDePasseVisible=!motDePasseVisible;actualiserFiche();});
document.getElementById('supprimer').addEventListener('click',()=>{indiceFiche=null;motDePasseVisible=false;try{localStorage.removeItem(CLE_FICHE);statut.textContent='Fiche supprimée.';}catch{statut.textContent='Suppression du stockage non confirmée.';}actualiserFiche();});
document.addEventListener('visibilitychange',()=>{if(document.hidden){motDePasseVisible=false;actualiserFiche();}});
if('serviceWorker' in navigator){navigator.serviceWorker.register('./serviceWorker.js').catch(()=>{statut.textContent='Mode hors connexion indisponible.';});}
