const $ = id => document.getElementById(id);
function tick(){ $('clock').textContent=new Date().toLocaleTimeString('fr-FR'); }
setInterval(tick,1000); tick();
function update(){
 const type=$('patientType').selectedOptions[0].text;
 const age=$('age').value||'—', weight=$('weight').value||'—', height=$('height').value||'—';
 const sex=$('sex').selectedOptions[0].text;
 const conditions=[...$('conditions').selectedOptions].map(o=>o.text);
 let bmi='—';
 if(Number(weight)>0 && Number(height)>0){const h=Number(height)/100;bmi=(Number(weight)/(h*h)).toFixed(1);}
 $('summary').innerHTML=`<b>Type :</b> ${type}<br><b>Âge :</b> ${age} ans<br><b>Poids :</b> ${weight} kg<br><b>Taille :</b> ${height} cm<br><b>Sexe :</b> ${sex}<br><b>IMC calculé :</b> ${bmi}<br><b>Situations sélectionnées :</b> ${conditions.length?conditions.join(', '):'Aucune'}`;
 $('alertsText').textContent='Données saisies à titre de démonstration. Vérifier les informations et faire valider toute décision par un médecin anesthésiste.';
}
$('updateBtn').addEventListener('click',update);
$('resetBtn').addEventListener('click',()=>{['age','weight','height'].forEach(id=>$(id).value='');$('patientType').value='adult';$('sex').value='male';[...$('conditions').options].forEach(o=>o.selected=false);$('summary').textContent='Saisissez les données du patient puis cliquez sur « Mettre à jour l’écran ». ';});
if('serviceWorker' in navigator){window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));}
