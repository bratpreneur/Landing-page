// Dans une démonstration, les boutons d'action expliquent ce qu'ils feraient sur le vrai site.
const boite = document.createElement('dialog');
boite.innerHTML = '<b>C’est une démonstration</b><p></p><div><a href="../index.html#maquette">Voir mon futur site</a><button type="button">Fermer</button></div>';
document.body.append(boite);
boite.querySelector('button').onclick = () => boite.close();
document.querySelectorAll('[data-demo]').forEach(b => b.addEventListener('click', () => {
  boite.querySelector('p').textContent = b.dataset.demo;
  boite.showModal();
}));
