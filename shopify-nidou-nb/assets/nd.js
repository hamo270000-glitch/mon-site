/* NIDOU — animations et interactions */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const calme = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const souris = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const euros = (c) => (c / 100).toLocaleString('fr-FR', { style: 'currency', currency: (window.Shopify && Shopify.currency && Shopify.currency.active) || 'EUR' });

  /* Apparitions au défilement */
  let io;
  const apparitions = (racine) => {
    const els = $$('[data-nd-reveal]', racine);
    if (calme || !('IntersectionObserver' in window)) { els.forEach((e) => e.classList.add('is-in')); return; }
    io = io || new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); comptes(e.target); }
    }), { threshold: 0.15, rootMargin: '0px 0px -6% 0px' });
    els.forEach((e) => io.observe(e));
  };

  /* Compteurs */
  const comptes = (racine) => {
    $$('[data-nd-compte]', racine).forEach((el) => {
      if (el.dataset.fait) return; el.dataset.fait = 1;
      const fin = parseFloat(el.dataset.ndCompte) || 0;
      if (calme) { el.textContent = fin; return; }
      const t0 = performance.now(), duree = 1600;
      const pas = (t) => {
        const k = Math.min(1, (t - t0) / duree), e = 1 - Math.pow(1 - k, 4);
        el.textContent = Math.round(fin * e).toLocaleString('fr-FR');
        if (k < 1) requestAnimationFrame(pas);
      };
      requestAnimationFrame(pas);
    });
  };

  /* Parallaxe, couches 3D, en-tête : une seule boucle de défilement */
  let tic = false, dernierY = scrollY;
  const surDefilement = () => {
    const h = innerHeight;
    if (!calme) {
      $$('[data-nd-parallax]').forEach((el) => {
        const r = el.parentElement.getBoundingClientRect();
        if (r.bottom < -100 || r.top > h + 100) return;
        const k = parseFloat(el.dataset.ndParallax) || 0.1;
        el.style.transform = `translate3d(0, ${((r.top + r.height / 2 - h / 2) * -k).toFixed(1)}px, 0)`;
      });
    }
    $$('[data-nd-couches]').forEach((sec) => {
      const r = sec.getBoundingClientRect();
      const course = r.height - h;
      const p = Math.min(1, Math.max(0, -r.top / (course || 1)));
      const ouvert = Math.min(1, Math.max(0, (p - 0.05) / 0.6));
      sec.style.setProperty('--p', calme ? 0.6 : ouvert.toFixed(3));
      const items = $$('[data-nd-couche-item]', sec);
      const actif = Math.min(items.length - 1, Math.floor(p * items.length * 1.05));
      items.forEach((it, i) => it.classList.toggle('is-actif', i === actif));
    });
    const tete = $('[data-nd-header]');
    if (tete && !document.body.classList.contains('nd-menu-ouvert')) {
      const y = scrollY;
      tete.classList.toggle('is-cache', y > 160 && y > dernierY + 2);
      if (y < dernierY - 2 || y < 160) tete.classList.remove('is-cache');
      dernierY = y;
    }
    const barre = $('[data-nd-barre]'), form = $('.nd-produit__form');
    if (barre && form) barre.classList.toggle('is-visible', form.getBoundingClientRect().bottom < 0);
    tic = false;
  };
  addEventListener('scroll', () => { if (!tic) { tic = true; requestAnimationFrame(surDefilement); } }, { passive: true });
  addEventListener('resize', surDefilement);

  /* Relief au survol (cartes, avantages) */
  const reliefs = (racine) => {
    if (!souris || calme) return;
    $$('[data-nd-tilt]', racine).forEach((el) => {
      if (el.dataset.ndOk) return; el.dataset.ndOk = 1;
      el.addEventListener('pointermove', (e) => {
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
        el.style.setProperty('--ry', `${(x * 8).toFixed(2)}deg`);
        el.style.setProperty('--rx', `${(-y * 8).toFixed(2)}deg`);
      });
      el.addEventListener('pointerleave', () => { el.style.setProperty('--rx', '0deg'); el.style.setProperty('--ry', '0deg'); });
    });
    $$('[data-nd-aimant]', racine).forEach((el) => {
      if (el.dataset.ndOk) return; el.dataset.ndOk = 1;
      el.addEventListener('pointermove', (e) => {
        const r = el.getBoundingClientRect();
        el.style.setProperty('--tx', `${((e.clientX - r.left - r.width / 2) * 0.18).toFixed(1)}px`);
        el.style.setProperty('--ty', `${((e.clientY - r.top - r.height / 2) * 0.3).toFixed(1)}px`);
      });
      el.addEventListener('pointerleave', () => { el.style.setProperty('--tx', '0px'); el.style.setProperty('--ty', '0px'); });
    });
    $$('[data-nd-lumiere]', racine).forEach((el) => {
      if (el.dataset.ndOk) return; el.dataset.ndOk = 1;
      el.addEventListener('pointermove', (e) => {
        const r = el.getBoundingClientRect();
        el.style.setProperty('--x', `${e.clientX - r.left}px`);
        el.style.setProperty('--y', `${e.clientY - r.top}px`);
      });
    });
  };

  /* Menu téléphone */
  const menu = () => {
    const tiroir = $('[data-nd-tiroir]'), burger = $('[data-nd-burger]');
    if (!tiroir || !burger || burger.dataset.ndOk) return; burger.dataset.ndOk = 1;
    const ouvrir = () => {
      tiroir.hidden = false; document.body.classList.add('nd-menu-ouvert'); document.body.style.overflow = 'hidden';
      requestAnimationFrame(() => requestAnimationFrame(() => tiroir.classList.add('is-ouvert')));
      burger.setAttribute('aria-expanded', 'true'); setTimeout(() => $('.nd-tiroir__x', tiroir)?.focus(), 50);
    };
    const fermer = () => {
      tiroir.classList.remove('is-ouvert'); document.body.classList.remove('nd-menu-ouvert'); document.body.style.overflow = '';
      burger.setAttribute('aria-expanded', 'false'); setTimeout(() => { tiroir.hidden = true; }, 600); burger.focus();
    };
    burger.addEventListener('click', ouvrir);
    $$('[data-nd-fermer]', tiroir).forEach((b) => b.addEventListener('click', fermer));
    addEventListener('keydown', (e) => { if (e.key === 'Escape' && tiroir.classList.contains('is-ouvert')) fermer(); });
  };

  /* Guide des tailles */
  const tailles = (racine) => {
    $$('[data-nd-tailles]', racine).forEach((bloc) => {
      const input = $('[data-nd-poids]', bloc), sortie = $('[data-nd-poids-val]', bloc);
      if (!input || input.dataset.ndOk) return; input.dataset.ndOk = 1;
      const cartes = $$('[data-nd-taille]', bloc);
      const maj = () => {
        const kg = +input.value;
        sortie.textContent = `${kg} kg`;
        input.style.setProperty('--pc', `${((kg - input.min) / (input.max - input.min)) * 100}%`);
        let choisie = cartes.find((c) => kg >= +c.dataset.min && kg <= +c.dataset.max) || (kg > Math.max(...cartes.map((c) => +c.dataset.max)) ? cartes[cartes.length - 1] : cartes[0]);
        cartes.forEach((c) => c.classList.toggle('is-choisie', c === choisie));
        if (choisie && innerWidth < 750) choisie.parentElement.scrollTo({ left: choisie.offsetLeft - 40, behavior: calme ? 'auto' : 'smooth' });
      };
      input.addEventListener('input', maj); maj();
    });
  };

  /* Fiche produit */
  const produit = (racine) => {
    const sec = $('[data-nd-produit]', racine);
    if (!sec || sec.dataset.ndOk) return; sec.dataset.ndOk = 1;
    const variantes = JSON.parse($('[data-nd-variantes]', sec).textContent);
    const champs = $$('[data-nd-option]', sec), id = $('[data-nd-variante]', sec);
    const btn = $('[data-nd-ajouter]', sec), txt = $('[data-nd-ajouter-txt]', sec), libelle = txt ? txt.textContent : '';
    const maj = () => {
      const choix = champs.map((f) => $('input:checked', f)?.value);
      champs.forEach((f, i) => { const v = $('[data-nd-option-val]', f); if (v) v.textContent = choix[i]; });
      const v = variantes.find((x) => x.options.every((o, i) => o === choix[i]));
      if (!v) return;
      id.value = v.id;
      $$('[data-nd-prix]', sec).forEach((p) => { p.textContent = euros(v.price); });
      btn.disabled = !v.available; txt.textContent = v.available ? libelle : 'Bientôt de retour';
      history.replaceState(null, '', `${sec.dataset.url}?variant=${v.id}`);
    };
    champs.forEach((f) => f.addEventListener('change', maj));
    $$('[data-nd-qte]', sec).forEach((b) => b.addEventListener('click', () => {
      const q = $('input[name=quantity]', sec); q.value = Math.max(1, (+q.value || 1) + +b.dataset.ndQte);
    }));
    $('[data-nd-barre-btn]', sec)?.addEventListener('click', () => $('.nd-produit__form', sec).scrollIntoView({ behavior: calme ? 'auto' : 'smooth', block: 'center' }));
    const gal = $('[data-nd-galerie]', sec), cpt = $('[data-nd-galerie-compte]', sec);
    if (gal && cpt) gal.addEventListener('scroll', () => {
      const i = Math.round(gal.scrollLeft / gal.clientWidth) + 1;
      cpt.textContent = `${i} / ${gal.children.length}`;
    }, { passive: true });
  };

  const init = (racine = document) => { apparitions(racine); reliefs(racine); menu(); tailles(racine); produit(racine); surDefilement(); };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => init()); else init();
  document.addEventListener('shopify:section:load', (e) => init(e.target));
})();
