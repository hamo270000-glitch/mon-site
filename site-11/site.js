const P = window.PRODUIT, T = P.tailles, $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const euros = n => n.toLocaleString('fr-FR', { style: 'currency', currency: 'EUR' });
const lire = () => { try { return (JSON.parse(localStorage.getItem('nidou-11')) || []).filter(x => T[x.t] && x.q > 0); } catch { return []; } };
const ecrire = p => { try { localStorage.setItem('nidou-11', JSON.stringify(p)); } catch {} memoire = p; };
let memoire = lire();
const FL = { av: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>', ap: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>' };

/* Dessin du lit à l'échelle : un XXL est vraiment plus grand qu'un S */
function dessin(t) {
  const { L, l } = T[t], ep = 13, r = 13, x = (190 - L - l * .35) / 2 + l * .35, y = 92 - l * .5;
  const rect = (d, m, a) => `<rect width="${L - 2 * m}" height="${l - 2 * m}" rx="${r - m / 3}" transform="matrix(1 0 -.35 .5 ${x + m - .35 * m} ${y + d - ep + .5 * m})" vector-effect="non-scaling-stroke" ${a}/>`;
  let s = ''; for (let d = 0; d <= ep; d++) s += rect(d, 0, 'fill="none" stroke="#212121" stroke-width="1.8"');
  for (let d = 0; d <= ep; d++) s += rect(d, 0, 'fill="#fff"');
  s += rect(6, 0, 'fill="none" stroke="#212121" stroke-width=".7"') + rect(0, 0, 'fill="#fff" stroke="#212121" stroke-width=".9"') + rect(3, 13, 'fill="#f1efec" stroke="#212121" stroke-width=".8"');
  const g = x - l * .35;
  return `<svg class="dessin" viewBox="0 0 190 122" role="img" aria-label="Lit taille ${t} : ${L} sur ${l} centimètres">${s}<path d="M${g + 2} 105H${g + L - 2}M${g + 6} 102l-4 3 4 3M${g + L - 6} 102l4 3-4 3" fill="none" stroke="#212121" stroke-width=".7"/><text x="${g + L / 2}" y="117">${L} × ${l} cm</text></svg>`;
}
const boutons = c => Object.keys(T).map(t => `<button type="button" data-t="${t}" aria-label="Taille ${t}, ${T[t].nom.toLowerCase()}" aria-pressed="${t === c}">${t}</button>`).join('');

/* En-tête, pied de page, panier */
const ici = document.body.dataset.page, A = ici === 'accueil' ? '' : 'index.html';
const nav = [['index.html', 'Accueil', 'accueil'], ['lit.html', 'Le lit', 'lit'], [A + '#tailles', 'Tailles'], [A + '#livraison', 'Livraison'], [A + '#questions', 'Questions']];
$('#entete').outerHTML = `${P.provisoire ? '<p class="maq">Maquette : tailles et prix provisoires</p>' : ''}<div class="barre">Livraison offerte en France</div>
<header class="tete"><div class="env">
  <button class="ico menu-b" aria-label="Menu" aria-expanded="false"><svg viewBox="0 0 24 24"><path d="M3 7h18M3 12h18M3 17h18"/></svg></button>
  <a class="logo" href="index.html" aria-label="Nidou, accueil">NIDOU<small>Couchage pour chiens</small></a>
  <button class="ico" data-panier aria-label="Ouvrir le panier"><svg viewBox="0 0 24 24"><path d="M5 8h14l1 12.5H4zM8.500 8V7a3.500 3.500 0 0 1 7 0v1"/></svg><span class="nb"></span></button>
  <nav class="nav" aria-label="Menu principal">${nav.map(n => `<a href="${n[0]}"${n[2] === ici ? ' aria-current="page"' : ''}>${n[1]}</a>`).join('')}</nav>
</div></header>`;
$('#pied').outerHTML = `<footer><div class="env"><a class="logo" href="index.html">NIDOU</a><div class="pied">
  <div><p class="cap">Aide</p><ul><li><a href="${A}#livraison">Livraison</a></li><li><a href="${A}#retours">Retours</a></li><li><a href="${A}#questions">Questions fréquentes</a></li></ul></div>
  <div><p class="cap">Le lit</p><ul><li><a href="lit.html">Lit orthopédique Teddy</a></li><li><a href="${A}#tailles">Guide des tailles</a></li><li><a href="${A}#entretien">Entretien</a></li></ul></div>
  <div></div>
  <div><p class="cap">Restons en contact</p><label for="mel">Un e-mail de temps en temps, avec nos conseils et nos offres.</label>
  <form class="lettre"><input id="mel" type="email" required autocomplete="email" placeholder="Votre e-mail"><button class="btn">S’inscrire</button></form><p class="mini" role="status"></p></div>
</div></div></footer>
<dialog class="panier" aria-label="Panier"></dialog>`;
const mb = $('.menu-b'); mb.onclick = () => mb.setAttribute('aria-expanded', $('.nav').classList.toggle('ouvert'));
$('.nav').onclick = () => { $('.nav').classList.remove('ouvert'); mb.setAttribute('aria-expanded', false); };
$('.lettre').onsubmit = e => { e.preventDefault(); $('[role=status]', e.target.parentNode).textContent = 'Maquette : l’inscription sera activée avec la vraie boutique.'; };

const D = $('.panier');
function panier() {
  const p = memoire, n = p.reduce((a, x) => a + x.q, 0); $('.nb').textContent = n || '';
  D.innerHTML = `<div class="ph"><h2>Votre panier</h2><button class="ico" data-ferme aria-label="Fermer le panier"><svg viewBox="0 0 24 24"><path d="M5 5l14 14M19 5L5 19"/></svg></button></div>
  ${n ? `<ul class="lignes">${p.map(x => `<li><img src="${P.photos[0][0]}" alt=""><div><b>${P.nom}</b><br>${P.couleur}, taille ${x.t}<br>Quantité : ${x.q}<br><button data-ote="${x.t}">Retirer</button></div><span>${euros(T[x.t].prix * x.q)}</span></li>`).join('')}</ul>
  <div class="total"><span>Total</span><span>${euros(p.reduce((a, x) => a + T[x.t].prix * x.q, 0))}</span></div><button class="btn" data-paye>Passer commande</button><p class="avis" role="status"></p>`
  : `<p style="margin:24px 0">Votre panier est vide.</p><a class="btn" href="lit.html">Voir le lit</a>`}`;
}
D.onclick = e => {
  if (e.target === D || e.target.closest('[data-ferme]')) D.close();
  const o = e.target.closest('[data-ote]'); if (o) { ecrire(memoire.filter(x => x.t !== o.dataset.ote)); panier(); }
  if (e.target.closest('[data-paye]')) $('.avis', D).textContent = 'Maquette : le paiement se fera sur Shopify.';
};
$('[data-panier]').onclick = () => { panier(); D.showModal(); };
panier();

/* Carrousels */
function carrousel(z) {
  const p = $('.piste', z), a = $('.av', z), b = $('.ap', z); if (!p || !a) return;
  a.innerHTML = FL.av; b.innerHTML = FL.ap;
  const pas = () => p.children[1].offsetLeft - p.children[0].offsetLeft;
  const maj = () => { a.disabled = p.scrollLeft < 8; b.disabled = p.scrollLeft + p.clientWidth > p.scrollWidth - 8; };
  a.onclick = () => p.scrollBy({ left: -pas(), behavior: 'smooth' }); b.onclick = () => p.scrollBy({ left: pas(), behavior: 'smooth' });
  p.addEventListener('scroll', maj, { passive: true }); addEventListener('resize', maj); maj();
}

/* Accueil */
if (ici === 'accueil') {
  const C = $('#choix');
  const voir = t => {
    const x = T[t];
    $$('[data-t]', C).forEach(b => b.setAttribute('aria-pressed', b.dataset.t === t));
    $('.infos', C).innerHTML = `<h2>Le lit Teddy en ${t}</h2><div class="mesure"><p class="cap">Longueur du chien</p><span>du nez à la base de la queue</span>jusqu’à <b>${x.chien} cm</b></div>${dessin(t)}<div><p class="cap">Races courantes</p><p>${x.races.join(', ')}</p></div><p>Entre deux tailles, prenez la plus grande.</p>`;
    const l = $('.selec .btn', C); l.href = 'lit.html?taille=' + t; l.textContent = `Voir la taille ${t}`;
  };
  $('.tailles', C).innerHTML = boutons(P.tailleParDefaut);
  $('.tailles', C).onclick = e => e.target.dataset.t && voir(e.target.dataset.t);
  voir(P.tailleParDefaut);
  $('.guide').innerHTML = Object.entries(T).map(([t, x]) => `<li>${dessin(t)}<h3 class="cap">Taille ${t}</h3><p class="m">chien jusqu’à<br><b>${x.chien} cm</b></p>${x.races.map(r => `<p class="r">${r}</p>`).join('')}<a class="btn" href="lit.html?taille=${t}">Voir ce lit</a></li>`).join('');
  $('#dessin-tailles').innerHTML = dessin('XXL');
  const calme = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const io = new IntersectionObserver(es => es.forEach(({ target: v, isIntersecting: i }) => { if (!i) v.pause(); else if (!v.dataset.stop) v.play().catch(() => {}); }), { threshold: .3 });
  $$('.videos figure').forEach(f => {
    const v = $('video', f), b = document.createElement('button'); b.className = 'lect'; f.append(b);
    const maj = () => { b.innerHTML = v.paused ? '<svg viewBox="0 0 16 16"><path d="M4 2l10 6-10 6z"/></svg>' : '<svg viewBox="0 0 16 16"><path d="M3 2h4v12H3zM9 2h4v12H9z"/></svg>'; b.ariaLabel = v.paused ? 'Lire la vidéo' : 'Mettre la vidéo en pause'; };
    v.onplay = v.onpause = maj; b.onclick = () => { if (v.paused) { delete v.dataset.stop; v.play(); } else { v.dataset.stop = 1; v.pause(); } }; maj();
    if (calme) v.dataset.stop = 1; io.observe(v);
  });
  const ouvre = () => { const d = location.hash && document.getElementById(location.hash.slice(1)); if (d?.tagName === 'DETAILS') { d.open = true; d.scrollIntoView(); } };
  addEventListener('hashchange', ouvre); ouvre();
}

/* Fiche produit */
if (ici === 'lit') {
  const veut = new URLSearchParams(location.search).get('taille'); let t = T[veut] ? veut : P.tailleParDefaut, q = 1;
  $('.gal .piste').innerHTML = P.photos.map((p, i) => `<img src="${p[0]}" alt="${p[1]}"${i > 1 ? ' loading="lazy"' : ''}>`).join('');
  $('.minis').innerHTML = P.photos.map((p, i) => `<button type="button" aria-label="Voir la photo ${i + 1}"><img src="${p[0]}" alt=""></button>`).join('');
  $$('.minis button').forEach((b, i) => b.onclick = () => { const p = $('.gal .piste'); p.scrollTo({ left: p.children[i].offsetLeft - p.children[0].offsetLeft, behavior: 'smooth' }); });
  $('.achat h1').textContent = P.nom; $('.accr').textContent = P.accroche;
  $('.achat .tailles').innerHTML = boutons(t);
  const maj = () => {
    const x = T[t];
    $$('.achat [data-t]').forEach(b => b.setAttribute('aria-pressed', b.dataset.t === t));
    $('.choisie').textContent = `${P.couleur}, taille ${t} (${x.L} × ${x.l} cm)`; $('.nomt').textContent = `${P.nom} ${P.couleur.toLowerCase()}, taille ${t}`;
    $('.prix').textContent = euros(x.prix); $('.qte output').textContent = q;
    $('#convient').innerHTML = `<h3 class="cap">La taille ${t} convient à</h3><p class="mesure" style="margin:14px 0">un chien jusqu’à <b>${x.chien} cm</b><br><span class="mini">du nez à la base de la queue</span></p>${x.races.map(r => `<p class="r">${r}</p>`).join('')}`;
    $('#mesures').innerHTML = `<h3 class="cap">Le lit en taille ${t}</h3>${dessin(t)}<dl><div><dt>Longueur</dt><dd>${x.L} cm</dd></div><div><dt>Largeur</dt><dd>${x.l} cm</dd></div><div><dt>Couleur</dt><dd>${P.couleur}</dd></div><div><dt>Tissu</dt><dd>Teddy, bouclette douce</dd></div></dl>`;
  };
  $('.achat .tailles').onclick = e => { if (e.target.dataset.t) { t = e.target.dataset.t; history.replaceState(null, '', '?taille=' + t); maj(); } };
  $('.moins').onclick = () => { q = Math.max(1, q - 1); maj(); }; $('.plus').onclick = () => { q = Math.min(9, q + 1); maj(); };
  $('.ajoute').onclick = () => { const p = lire(), x = p.find(y => y.t === t); x ? x.q += q : p.push({ t, q }); ecrire(p); panier(); D.showModal(); };
  $('tbody').innerHTML = Object.entries(T).map(([k, x]) => `<tr><th scope="row">${k}</th><td>${x.nom}</td><td>jusqu’à ${x.chien} cm</td><td>${x.L} × ${x.l} cm</td><td>${euros(x.prix)}</td></tr>`).join('');
  maj();
}
$$('.vue,.car').forEach(carrousel);
