/* NIDOU STACK — interactions */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const calme = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const racine = (window.Shopify && Shopify.routes && Shopify.routes.root) || '/';
  const monnaie = () => ($('[data-ns-cp]') && $('[data-ns-cp]').dataset.monnaie) || (window.Shopify && Shopify.currency && Shopify.currency.active) || 'EUR';
  const euros = (c) => (c / 100).toLocaleString('fr-FR', { style: 'currency', currency: monnaie() });
  const esc = (t) => String(t ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  /* Apparitions */
  let io;
  const apparitions = (r) => {
    const els = $$('[data-ns-reveal]:not(.is-in)', r);
    if (calme || !('IntersectionObserver' in window)) { els.forEach((e) => e.classList.add('is-in')); return; }
    io = io || new IntersectionObserver((es) => es.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add('is-in'); io.unobserve(e.target); comptes(e.target);
    }), { threshold: 0.12, rootMargin: '0px 0px -5% 0px' });
    els.forEach((e, i) => { if (e.matches('.ns-carte')) e.style.setProperty('--d', `${(i % 4) * 80}ms`); io.observe(e); });
  };

  /* Compteurs */
  const comptes = (r) => {
    $$('[data-ns-compte]', r).forEach((el) => {
      if (el.dataset.fait) return; el.dataset.fait = 1;
      const fin = parseFloat(el.dataset.nsCompte) || 0;
      if (calme || fin === 0) return;
      const t0 = performance.now();
      const pas = (t) => {
        const k = Math.min(1, (t - t0) / 1400);
        el.textContent = Math.round(fin * (1 - Math.pow(1 - k, 4))).toLocaleString('fr-FR');
        if (k < 1) requestAnimationFrame(pas);
      };
      el.textContent = '0'; requestAnimationFrame(pas);
    });
  };

  /* Bandeau annonce */
  const annonce = (r) => {
    $$('[data-ns-annonce]', r).forEach((b) => {
      if (b.dataset.ok) return; b.dataset.ok = 1;
      const msgs = $$('.ns-annonce__msg', b); if (msgs.length < 2) return;
      let i = 0, minuterie;
      const aller = (n) => {
        msgs[i].classList.remove('is-actif'); msgs[i].classList.add('is-sort');
        const ancien = msgs[i]; setTimeout(() => ancien.classList.remove('is-sort'), 600);
        i = (n + msgs.length) % msgs.length; msgs[i].classList.add('is-actif');
      };
      const auto = () => { clearInterval(minuterie); if (!calme) minuterie = setInterval(() => aller(i + 1), (+b.dataset.vitesse || 5) * 1000); };
      $('[data-ns-annonce-prec]', b)?.addEventListener('click', () => { aller(i - 1); auto(); });
      $('[data-ns-annonce-suiv]', b)?.addEventListener('click', () => { aller(i + 1); auto(); });
      auto();
    });
  };

  /* Carrousels */
  const carrousels = (r) => {
    $$('[data-ns-carrousel]', r).forEach((c) => {
      const piste = $('[data-ns-piste]', c); if (!piste || piste.dataset.ok) return; piste.dataset.ok = 1;
      const prec = $('[data-ns-prec]', c), suiv = $('[data-ns-suiv]', c);
      const maj = () => {
        if (prec) prec.disabled = piste.scrollLeft < 8;
        if (suiv) suiv.disabled = piste.scrollLeft + piste.clientWidth >= piste.scrollWidth - 8;
      };
      const pas = () => (piste.firstElementChild ? piste.firstElementChild.getBoundingClientRect().width + 16 : piste.clientWidth);
      prec?.addEventListener('click', () => piste.scrollBy({ left: -pas(), behavior: calme ? 'auto' : 'smooth' }));
      suiv?.addEventListener('click', () => piste.scrollBy({ left: pas(), behavior: calme ? 'auto' : 'smooth' }));
      piste.addEventListener('scroll', maj, { passive: true }); addEventListener('resize', maj); maj();
    });
  };

  /* Verrou de défilement pour les tiroirs */
  const bloquer = (oui) => document.body.classList.toggle('ns-bloque', oui);

  /* Menu téléphone */
  const menu = () => {
    const m = $('[data-ns-menu]'), b = $('[data-ns-burger]');
    if (!m || !b || b.dataset.ok) return; b.dataset.ok = 1;
    const ouvrir = () => { m.hidden = false; bloquer(true); requestAnimationFrame(() => requestAnimationFrame(() => m.classList.add('is-ouvert'))); b.setAttribute('aria-expanded', 'true'); };
    const fermer = () => { m.classList.remove('is-ouvert'); bloquer(false); b.setAttribute('aria-expanded', 'false'); setTimeout(() => { m.hidden = true; }, 450); };
    b.addEventListener('click', ouvrir);
    $$('[data-ns-menu-fermer]', m).forEach((x) => x.addEventListener('click', fermer));
    addEventListener('keydown', (e) => { if (e.key === 'Escape' && m.classList.contains('is-ouvert')) fermer(); });
  };

  /* ===== Panier tiroir ===== */
  const cp = {
    el: null,
    init() {
      this.el = $('[data-ns-cp]'); if (!this.el || this.el.dataset.ok) return; this.el.dataset.ok = 1;
      $$('[data-ns-cp-fermer]', this.el).forEach((x) => x.addEventListener('click', () => this.fermer()));
      addEventListener('keydown', (e) => { if (e.key === 'Escape' && this.el.classList.contains('is-ouvert')) this.fermer(); });
      document.addEventListener('click', (e) => {
        const lien = e.target.closest('[data-ns-ouvrir-panier]');
        if (lien) { e.preventDefault(); this.ouvrir(); }
      });
      $$('[data-ns-cp-s-ajout]', this.el).forEach((btn) => btn.addEventListener('click', async () => {
        const li = btn.closest('.ns-cp__s'), id = $('[data-ns-cp-s-var]', li).value;
        btn.disabled = true; await this.ajouter({ items: [{ id: +id, quantity: 1 }] }); btn.disabled = false;
      }));
      $('[data-ns-cp-code-ok]', this.el)?.addEventListener('click', () => {
        const code = $('[data-ns-cp-code]', this.el).value.trim();
        if (code) location.href = `${racine}discount/${encodeURIComponent(code)}?redirect=${encodeURIComponent(racine + 'checkout')}`;
      });
      this.lignes = $('[data-ns-cp-lignes]', this.el);
      this.lignes.addEventListener('click', (e) => {
        const b = e.target.closest('[data-cle]'); if (!b) return;
        this.changer(b.dataset.cle, +b.dataset.qte);
      });
    },
    async ouvrir() {
      if (!this.el) return;
      this.el.hidden = false; bloquer(true);
      requestAnimationFrame(() => requestAnimationFrame(() => this.el.classList.add('is-ouvert')));
      setTimeout(() => $('.ns-cp__haut .ns-ico-btn', this.el)?.focus(), 60);
      await this.charger();
    },
    fermer() {
      this.el.classList.remove('is-ouvert'); bloquer(false);
      setTimeout(() => { this.el.hidden = true; }, 450);
    },
    erreur(t) { const p = $('[data-ns-cp-erreur]', this.el); if (!p) return; p.textContent = t || ''; p.hidden = !t; },
    async charger() {
      try { const r = await fetch(`${racine}cart.js`, { headers: { Accept: 'application/json' } }); this.afficher(await r.json()); }
      catch (e) { this.erreur('Impossible de charger le panier. Réessaie.'); }
    },
    async ajouter(corps) {
      this.erreur('');
      const r = await fetch(`${racine}cart/add.js`, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(corps) });
      if (!r.ok) { const d = await r.json().catch(() => ({})); this.erreur(d.description || d.message || "Ce produit n'a pas pu être ajouté."); if (this.el.hidden) this.ouvrir(); return false; }
      $$('[data-ns-ouvrir-panier]').forEach((s) => { s.classList.remove('is-bump'); void s.offsetWidth; s.classList.add('is-bump'); });
      if (this.el.hidden) await this.ouvrir(); else await this.charger();
      return true;
    },
    async changer(cle, qte) {
      this.erreur('');
      const r = await fetch(`${racine}cart/change.js`, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify({ id: cle, quantity: Math.max(0, qte) }) });
      if (!r.ok) { const d = await r.json().catch(() => ({})); this.erreur(d.description || 'Quantité impossible.'); return; }
      this.afficher(await r.json());
    },
    afficher(panier) {
      const el = this.el;
      $$('[data-ns-panier-nb]').forEach((n) => { n.textContent = panier.item_count; n.hidden = panier.item_count === 0; });
      $('[data-ns-cp-nb]', el).textContent = `(${panier.item_count})`;
      $('[data-ns-cp-total]', el).textContent = euros(panier.total_price);
      const vide = panier.item_count === 0;
      $('[data-ns-cp-vide]', el).hidden = !vide;
      $('[data-ns-cp-bas]', el).hidden = vide;
      this.lignes.innerHTML = panier.items.map((it) => `
        <li class="ns-cp__ligne">
          <a class="ns-cp__ligne-img" href="${esc(it.url)}">${it.image ? `<img src="${esc(it.image)}${it.image.includes('?') ? '&' : '?'}width=200" alt="" loading="lazy" width="84" height="84">` : ''}</a>
          <div>
            <a class="ns-cp__ligne-nom" href="${esc(it.url)}">${esc(it.product_title)}</a>
            ${it.product_has_only_default_variant ? '' : `<p class="ns-cp__ligne-var">${esc(it.variant_title)}</p>`}
            <div class="ns-cp__ligne-bas">
              <div class="ns-qte">
                <button type="button" aria-label="Moins" data-cle="${esc(it.key)}" data-qte="${it.quantity - 1}">−</button>
                <span aria-live="polite">${it.quantity}</span>
                <button type="button" aria-label="Plus" data-cle="${esc(it.key)}" data-qte="${it.quantity + 1}">+</button>
              </div>
              <button type="button" class="ns-lien ns-cp__suppr" data-cle="${esc(it.key)}" data-qte="0">Retirer</button>
            </div>
          </div>
          <p class="ns-cp__ligne-prix">${euros(it.final_line_price)}</p>
        </li>`).join('');
      /* Barre livraison offerte */
      const seuil = +el.dataset.seuil || 0, txt = $('[data-ns-cp-liv-txt]', el), barre = $('[data-ns-cp-barre]', el);
      if (seuil > 0 && txt && barre) {
        const reste = seuil - panier.total_price;
        txt.textContent = reste > 0 ? txt.dataset.avant.replace('[montant]', euros(reste)) : txt.dataset.apres;
        barre.style.width = `${Math.min(100, (panier.total_price / seuil) * 100)}%`;
      }
      /* Cache les suggestions déjà dans le panier */
      const dans = new Set(panier.items.map((it) => String(it.product_id)));
      $$('.ns-cp__s', el).forEach((s) => { s.hidden = dans.has(s.dataset.produit); });
    }
  };

  /* ===== Fiche produit ===== */
  const joursOuvres = (n) => {
    const d = new Date(); let k = 0;
    while (k < n) { d.setDate(d.getDate() + 1); if (d.getDay() !== 0 && d.getDay() !== 6) k++; }
    return d;
  };
  const produit = (r) => {
    const sec = $('[data-ns-produit]', r); if (!sec || sec.dataset.ok) return; sec.dataset.ok = 1;
    const variantes = JSON.parse($('[data-ns-variantes]', sec).textContent);
    const champs = $$('[data-ns-option]', sec), id = $('[data-ns-variante]', sec);
    const btn = $('[data-ns-ajouter]', sec), txt = $('[data-ns-ajouter-txt]', sec), libelle = txt ? txt.textContent : '';
    const barre = $('[data-ns-prix-barre]', sec);
    const maj = () => {
      const choix = champs.map((f) => $('input:checked', f)?.value);
      champs.forEach((f, i) => { const v = $('[data-ns-option-val]', f); if (v) v.textContent = choix[i]; });
      const v = variantes.find((x) => x.options.every((o, i) => o === choix[i]));
      if (!v) return;
      id.value = v.id;
      $$('[data-ns-prix]', sec).forEach((p) => { p.textContent = euros(v.price); });
      if (barre) { barre.hidden = !(v.compare_at_price > v.price); if (!barre.hidden) barre.textContent = euros(v.compare_at_price); }
      btn.disabled = !v.available; txt.textContent = v.available ? libelle : 'Bientôt de retour';
      history.replaceState(null, '', `${sec.dataset.url}?variant=${v.id}`);
    };
    champs.forEach((f) => f.addEventListener('change', maj));
    $$('[data-ns-qte]', sec).forEach((b) => b.addEventListener('click', () => {
      const q = $('input[name=quantity]', sec); q.value = Math.max(1, (+q.value || 1) + +b.dataset.nsQte);
    }));
    /* Ajout au panier sans quitter la page */
    const form = $('.ns-produit__form', sec);
    form?.addEventListener('submit', async (e) => {
      if (!$('[data-ns-cp]')) return;
      e.preventDefault(); btn.classList.add('is-charge');
      await cp.ajouter({ items: [{ id: +id.value, quantity: +($('input[name=quantity]', sec).value) || 1 }] });
      btn.classList.remove('is-charge');
    });
    /* Description « voir plus » */
    const desc = $('[data-ns-desc]', sec), dbtn = $('[data-ns-desc-btn]', sec);
    if (desc && dbtn) {
      const inner = $('.ns-produit__desc-in', desc);
      requestAnimationFrame(() => { if (inner.scrollHeight <= inner.clientHeight + 4) { dbtn.hidden = true; inner.style.maxHeight = 'none'; desc.classList.add('is-ouvert'); } });
      dbtn.addEventListener('click', () => { const o = desc.classList.toggle('is-ouvert'); dbtn.textContent = o ? 'Voir moins' : 'Voir plus'; });
    }
    /* Galerie */
    const piste = $('[data-ns-galerie-piste]', sec), vign = $$('[data-ns-vignettes] button', sec);
    if (piste) {
      const aller = (i) => piste.scrollTo({ left: i * piste.clientWidth, behavior: calme ? 'auto' : 'smooth' });
      const actuel = () => Math.round(piste.scrollLeft / piste.clientWidth);
      vign.forEach((b, i) => b.addEventListener('click', () => aller(i)));
      $('[data-ns-galerie-prec]', sec)?.addEventListener('click', () => aller(Math.max(0, actuel() - 1)));
      $('[data-ns-galerie-suiv]', sec)?.addEventListener('click', () => aller(Math.min(piste.children.length - 1, actuel() + 1)));
      piste.addEventListener('scroll', () => { const i = actuel(); vign.forEach((b, k) => b.toggleAttribute('aria-current', k === i)); }, { passive: true });
    }
    /* Date de livraison */
    const liv = $('[data-ns-livraison]', sec);
    if (liv) {
      const f = (d) => d.toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' });
      $('[data-ns-livraison-dates]', liv).textContent = `${f(joursOuvres(+liv.dataset.min))} et le ${f(joursOuvres(+liv.dataset.max))}`;
    }
    /* Barre collante + boutons « choisir » */
    const versAchat = () => form?.scrollIntoView({ behavior: calme ? 'auto' : 'smooth', block: 'center' });
    $('[data-ns-barre-btn]', sec)?.addEventListener('click', versAchat);
    $$('[data-ns-vers-achat]').forEach((a) => a.addEventListener('click', (e) => { e.preventDefault(); versAchat(); }));
    const b = $('[data-ns-barre]', sec);
    if (b && form && 'IntersectionObserver' in window) {
      new IntersectionObserver(([e]) => b.classList.toggle('is-visible', !e.isIntersecting && e.boundingClientRect.top < 0)).observe(form);
    }
  };

  /* En-tête : ombre au défilement */
  const entete = () => {
    const h = $('[data-ns-header]'); if (!h || h.dataset.ok) return; h.dataset.ok = 1;
    const maj = () => h.classList.toggle('is-ombre', scrollY > 10);
    addEventListener('scroll', maj, { passive: true }); maj();
  };

  const init = (r = document) => { apparitions(r); annonce(r); carrousels(r); menu(); cp.init(); produit(r); entete(); };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => init()); else init();
  document.addEventListener('shopify:section:load', (e) => { if (e.target.querySelector('[data-ns-cp]')) cp.el = null; init(e.target); });
})();
