// À remplir avant la mise en ligne.
const REGLAGES = {
  whatsapp: '33783811068',       // numéro professionnel, sans « + » ni espaces. Exemple : 33612345678
  supabaseUrl: 'https://eeuwpswxrrcffbdfjxad.supabase.co',    // adresse du projet Supabase
  supabaseCle: 'sb_publishable_Jg3AhnOvQ8-LCqXNl2e-cA_o0W0tpR1'     // clé publique (« publishable »), jamais la clé secrète
};

const formulaire = document.getElementById('form'), etat = document.getElementById('etat');
if (REGLAGES.whatsapp) etat.textContent = 'Votre demande est enregistrée, puis WhatsApp s’ouvre pour m’envoyer vos photos si vous le souhaitez.';
const dire = (texte, erreur) => { etat.className = erreur ? 'w er' : 'w'; etat.textContent = texte; };

async function enregistrer(demande) {
  if (!REGLAGES.supabaseUrl || !REGLAGES.supabaseCle) return false;
  try {
    const reponse = await fetch(REGLAGES.supabaseUrl + '/rest/v1/demandes', {
      method: 'POST', keepalive: true, signal: AbortSignal.timeout(6000),
      headers: { apikey: REGLAGES.supabaseCle, 'Content-Type': 'application/json', Prefer: 'return=minimal' },
      body: JSON.stringify(demande)
    });
    return reponse.ok;
  } catch (e) { return false; }
}

formulaire.addEventListener('submit', async e => {
  e.preventDefault();
  const vides = [...formulaire.querySelectorAll('[required]')].filter(i => { const v = i.type === 'checkbox' ? !i.checked : !i.value.trim(); i.setAttribute('aria-invalid', v); return v; });
  if (vides.length) { dire(vides[0].type === 'checkbox' ? 'Cochez la case pour que je puisse vous répondre.' : 'Il manque une information. Complétez les champs entourés en rouge.', true); vides[0].focus(); return; }
  const d = Object.fromEntries([...new FormData(formulaire)].map(([k, v]) => [k, String(v).trim()]));
  if (d.site_web) return;
  if (d.telephone.replace(/\D/g, '').length < 9) { formulaire.telephone.setAttribute('aria-invalid', true); dire('Vérifiez votre numéro de téléphone.', true); formulaire.telephone.focus(); return; }
  const bouton = formulaire.querySelector('button'); bouton.disabled = true; dire('Envoi en cours…');
  const garde = await enregistrer({ prenom: d.prenom, telephone: d.telephone, commerce: d.commerce, ville: d.ville, lien: d.lien || null });
  bouton.disabled = false;
  if (!garde && !REGLAGES.whatsapp) { dire('L’envoi ne fonctionne pas pour le moment. Réessayez dans quelques minutes.', true); return; }
  const message = `Bonjour Berat, je suis ${d.prenom}. J’aimerais voir à quoi ressemblerait le site de ${d.commerce}, à ${d.ville}.${d.lien ? ' Mon lien : ' + d.lien : ''}`;
  dire(garde ? 'C’est noté ! Je vous recontacte.' + (REGLAGES.whatsapp ? ' WhatsApp s’ouvre si vous voulez m’envoyer vos photos.' : '') : 'WhatsApp s’ouvre avec votre message. Pensez à l’envoyer pour que je le reçoive.');
  if (garde) formulaire.reset();
  if (REGLAGES.whatsapp) location.href = 'https://wa.me/' + REGLAGES.whatsapp + '?text=' + encodeURIComponent(message);
});
