# Consignes pour Claude

## L'utilisateur
- Il débute en code et parle français : réponds toujours en français, simplement, avec des étapes numérotées et sans jargon.
- Il utilise un iPhone (app Claude et Safari).

## Façon de travailler
1. Après chaque modification : commit, puis push sur une branche `claude/...` (jamais directement sur `main`).
2. Ouvre une pull request.
3. **Fusionne toi-même la pull request** une fois les tests réussis (autorisation permanente donnée par l'utilisateur le 4 novembre 2026). Il n'a plus besoin d'appuyer sur « Merge ».
4. Vérifie ensuite que le site en ligne (GitHub Pages, branche `main`) a bien la nouvelle version, et dis-lui de fermer puis rouvrir Safari.
5. **Tout ce qu'il demande doit rester en place dans toutes les sessions, actuelles et futures** (demande de l'utilisateur du 13 novembre 2026). Ne laisse jamais une installation ou un réglage seulement dans la session en cours :
   - skills, agents, consignes et réglages → dans le dépôt (`.claude/`, `CLAUDE.md`), puis commit, pull request et fusion ;
   - programmes à installer (ex. graphify) → dans le script de démarrage de l'environnement cloud, en proposant le changement avec l'outil d'environnement (il valide sur son téléphone) ;
   - s'il faut aussi faire quelque chose sur son ordinateur, donne-lui les étapes.

## Outils installés partout
- **graphify** : commande `/graphify` (skill dans `.claude/skills/graphify/`). Le programme s'installe tout seul au démarrage des sessions cloud (script de l'environnement « Default »). Sur l'ordinateur : `uv tool install graphifyy` une seule fois.
- La carte (`graphify-out/`) n'est pas enregistrée dans le dépôt : elle est reconstruite au démarrage de chaque session cloud et après chaque commit (hooks git installés par `graphify hook install`). Si `graphify-out/graph.json` manque, lance `graphify hook install` puis `graphify update .` (3 secondes, gratuit).

- **Firecrawl** (25 novembre 2026) : lit et récupère le contenu des sites web (boutiques concurrentes, prix fournisseurs Alibaba, pages produits…). Branché comme **connecteur** sur le compte Claude de l'utilisateur : disponible dans toutes les sessions, sans clé ni installation dans le dépôt.
- **Crawl4AI** (25 novembre 2026), skill `lire-le-web` : alternative **gratuite** à Firecrawl pour lire des pages web (concurrents, boutiques Shopify, fournisseurs). Installé au démarrage des sessions cloud. À utiliser en premier ; Firecrawl seulement si le site bloque (Alibaba, Amazon…).

- **21st.dev** (26 novembre 2026) : bibliothèque de composants de design (héros, prix, avis, fonds animés…) pour les boutiques. Serveur MCP « 21st » (`https://21st.dev/api/mcp`, en-tête `x-api-key`) ajouté au démarrage des sessions cloud (script de l'environnement « Default ») ; la clé est mise par le proxy (secret réseau pour `21st.dev`). Sur le Mac : `claude mcp add -s user --transport http 21st https://21st.dev/api/mcp -H "x-api-key: SA_CLE"`.

- **KIE** (9 décembre 2026), skill `kie-models` (`.claude/skills/kie-models/`) : génère images et vidéos IA (Seedance, Kling, Veo…) sur api.kie.ai. Hôtes kie.ai et api.kie.ai autorisés dans l'environnement « Default » ; la clé KIE doit être enregistrée comme secret réseau pour `api.kie.ai` (jamais dans le chat ni le dépôt).

- **SEO tout-en-un** (20 décembre 2026), skill `seo-tout` (`.claude/skills/seo-tout/`) : `/seo-tout <url>` lance audit, page, e-commerce, technique, schema/sitemap/plan, GEO et copywriting/angle marketing (7 analyses) en même temps (s'appuie sur Claude SEO, AgriciDaniel/claude-seo v3.0.0, à installer au démarrage des sessions cloud).
  - **Règle permanente (20 décembre 2026)** : dès que l'utilisateur dit « analyse-moi une boutique en SEO » (ou toute demande SEO sur un site), utilise `seo-tout` et lance les 7 analyses d'un coup, sans redemander.
- **Copywriting et angle marketing** (20 décembre 2026), skill `copywriting-angle` (`.claude/skills/copywriting-angle/`) : trouve l'angle marketing (cible, douleur, preuve, 3 angles) puis écrit fiches produits, catégories, guides, pubs et emails optimisés SEO. Appelé à la fin de `seo-tout` ; à utiliser aussi pour toute demande « écris la fiche / le texte / l'angle ».

## Les projets
- `affute/` : Affûté, l'appli de sèche et de prise de masse (voir `affute/README.md`). En ligne sur https://hamo270000-glitch.github.io/mon-site/affute/
- Racine (`index.html`, `js/`, `css/`) : Clair, le scanner alimentaire (voir `README.md`). En ligne sur https://hamo270000-glitch.github.io/mon-site/
- `site-2/` : Site 2, boutique de cosmétiques « Rosée », en React + React Bits + GSAP + Lenis (voir `site-2/README.md`). En ligne sur https://hamo270000-glitch.github.io/mon-site/site-2/
  - On modifie le code dans `site-2/source/`, puis on lance `npm run build` dans ce dossier avant le commit (le site construit est publié tel quel).
- `site-3/` : Site 3, nouveau projet (contenu à choisir), même base que le Site 2 (voir `site-3/README.md`). En ligne sur https://hamo270000-glitch.github.io/mon-site/site-3/
  - Code dans `site-3/source/`, puis `npm run build` dans ce dossier avant le commit.
- `site-5/` : Site 5, boutique animalière « Truffe » (produits pour chien, star : panier orthopédique Nuage), faite avec `ui-ux-pro-max` et des pièces de 21st.dev (voir `site-5/README.md`). En ligne sur https://hamo270000-glitch.github.io/mon-site/site-5/
  - Code dans `site-5/source/`, puis `npm run build` dans ce dossier avant le commit.
- `site-6/` : Site 6, boutique « Veilleuse » (panier orthopédique pour chien âgé), thème « luxe sombre et or » issu de ui-ux-pro-max (Cormorant + Montserrat, #1C1917 / or #A16207). Logo et textes dans `site-6/brand/` (MARQUE.md contient le message pour le fournisseur), photos du fournisseur C (Tongxiang Yangyang, Alibaba) recadrées dans `site-6/source/public/vues/`. Voir `site-6/README.md`. En ligne sur https://hamo270000-glitch.github.io/mon-site/site-6/
  - Code dans `site-6/source/`, puis `npm run build` dans ce dossier avant le commit. Vitrine seulement : pas de paiement (GitHub Pages ne peut pas encaisser) ; pour vendre, passer par Shopify. Leçon retenue : la 3D en direct ramait sur iPhone et faisait « maquette » ; l'utilisateur ne veut pas de vidéos créées par Claude.
- `site-7/` : Site 7, démo « Sieste » (paniers orthopédiques pour chien, marque inventée) qui reproduit le design Dribbble n°10 choisi par l'utilisateur (« Barkzen » de Sohanur Rahman : blanc, orange #f26a21, Poppins, boutons noirs « Acheter ») : une seule page `site-7/index.html`, sans construction (voir `site-7/README.md`). Styles refusés avant : noir et or, vert et terracotta, arches façon tubik. Leçon : montrer des vrais designs numérotés et le laisser choisir plutôt que deviner. En ligne sur https://hamo270000-glitch.github.io/mon-site/site-7/
- `site-8/` : Site 8, 2ᵉ boutique de paniers « Patou » dans le style du concurrent William Walker (vert sapin, Poppins, fiche produit avec galerie et onglets), mêmes 9 produits et prix que le Site 7 (voir `site-8/README.md`). En ligne sur https://hamo270000-glitch.github.io/mon-site/site-8/
- `site-9/` : Site 9, boutique de paniers « Dodo » dans le style Pospane (capture Refero : blanc, taupe #6f625a, crème, vert sauge #a8b58b, titres Marcellus + texte Lato, boutons pilule noirs), mêmes 9 produits et prix que le Site 7 (voir `site-9/README.md`). En ligne sur https://hamo270000-glitch.github.io/mon-site/site-9/
- `site-10/` : Site 10, boutique de paniers « nidou » dans le style du thème Shopify Glozin (vidéo ; couleurs passées en beige et caramel au choix de l'utilisateur, héros plein écran avec sa photo de Samoyède, police Instrument Sans, fiche produit complète), mêmes 9 produits et prix, affiché **sans photos** (emplacements « Photo à venir ») en attendant des photos nettes (voir `site-10/README.md`). En ligne sur https://hamo270000-glitch.github.io/mon-site/site-10/
- `site-11/` : Site 11, boutique « Panier Chien » (ex-Nidou) d'un seul produit (lit orthopédique Teddy blanc), même organisation et même style que barneybed.com avec la marque, les images et les textes de l'utilisateur (24 décembre 2026, voir `site-11/README.md`). Pages `index.html` et `lit.html`, sans construction ; prix, tailles et photos se changent dans `site-11/produit.js` (**provisoires** tant que la vraie fiche du dossier « lit orthopédique Teddy Blanc » n'est pas reçue). En ligne sur https://hamo270000-glitch.github.io/mon-site/site-11/
  - Depuis le 24 décembre 2026, la marque affichée est **Panier Chien** (logo CP choisi par l'utilisateur, fichiers dans `panier-chien/logo/`, images dans `panier-chien/images/`).
  - 26 décembre 2026 : 27 variantes premium du logo à départager dans `panier-chien/logo/variantes-premium/` (planches `00-planche-*.png`, SVG et PNG avec ou sans fond). **Choix de l’utilisateur : le n° 17** (patte sur panier + nom large sur deux lignes), fichiers `panier-chien/logo/panier-chien-logo-patte-*` et `panier-chien-favicon-patte.*`, pour la boutique Shopify (thème « full stack SEO partie 2 »). Puis il a refusé la base sous la patte (« bateau ») : 10 versions avec la patte seule à départager dans `panier-chien/logo/variantes-17-patte/`, plus 15 logos (28 à 42) inspirés des grandes marques américaines (Chewy, BARK, The Farmer’s Dog, FurHaven, Ruffwear, Wild One) dans `variantes-premium/`. Il a ensuite rappelé qu’il veut du **premium** : 15 logos (43 à 57) inspirés des marques premium américaines et australiennes (LAY LO, maxbone, Pagerie, Snooza). Puis encore « plus premium » (27 décembre 2026) : 15 emblèmes de luxe (58 à 72 : or, monogrammes, lévrier, cachet de cire, gaufrage). Il n’a **pas aimé** ces emblèmes de luxe et a demandé de regarder les concurrents : 9 logos simples (73 à 81) dans le style de Barney, Grover’s Lane, Orvis, Wild One, Dazy Dog, Chilli & Nala, Sac Cabine, FurHaven et Ruffwear, montrés à côté du vrai logo du concurrent. 29 décembre 2026, il en a demandé d’« un peu plus beaux » : 12 logos simples et travaillés (82 à 93 : P en forme de chien, chien en boule, écritures douces). Refusés : « trop basique, trop typique de Claude » (à éviter : ronds, terracotta, vert sapin, crème, simple nom écrit). 5 logos à idée forte et couleurs franches (94 à 98 : teckel qui porte le nom, chien affalé sur le nom, lettres en coussin, chien de dos, chien curieux). Refusés aussi (« pas premium du tout, trop de couleurs »). **Règle : premium et presque sans couleur.** 7 logos en noir et blanc (99 à 105), montrés aussi en étiquette cousue. **Le 104 lui plaît** (patte + nom sur deux lignes), mais la patte faisait « ours » : 3 pattes redessinées (106 à 108 ; la 106 « a l’air bien » mais ne fait pas assez chien), puis 5 autres (109 à 113), à départager. Page pour tous les voir : https://hamo270000-glitch.github.io/mon-site/panier-chien/logos/ . Choix final à faire.
- **Boutique Shopify** (« My Store 2 », thème `fullstack-ADS`) : accueil refait le 24 décembre 2026 sur le modèle de sac-cabine.com (même thème FullStack), marque Panier Chien, sans avis ni prix barrés inventés. Se modifie dans l'éditeur Shopify, pas dans ce dépôt.
- `nidou/` : **vrai site Nidou déployé sur Vercel** (issu de la maquette Site 10) : 17 pages générées par `build.mjs` dans `dist/`, commandes directes (produits en stock, paiement par lien envoyé par e-mail) et contact via la fonction `api/commande.js` rangés dans Vercel Blob (`commandes/`, `messages/`), sitemap, robots, données structurées. `npm run build` + `npm test` avant le commit. Vercel est relié au dépôt (dossier racine `nidou`) : chaque fusion sur `main` redéploie. Voir `nidou/README.md`.
- `.claude/agents/` : agents de The Agency.
- `.claude/skills/` : skills installés (GSAP, frontend-design, react-best-practices, web-design-guidelines, composition-patterns, find-skills). Utilise-les pour le Site 2 et le Site 3.
- Skills de designers (ajoutés le 25 novembre 2026, copiés depuis leurs dépôts officiels) :
  - `impeccable` (pbakaus/impeccable) : repère et corrige le style « fait par IA ». Commandes : `/impeccable critique …`, `/impeccable polish …`, `/impeccable init`. Ses agents sont dans `.claude/agents/impeccable-*.md`. Son hook automatique n'est pas installé.
  - `stageshow` (benjitaylor/skills) : démos animées de produit en React.
  - `dimensional-drawing` et `dimensional-drawing-motion` (enesozturk/dimensional-drawing) : planches techniques des composants, façon Apple, et leur animation.

## graphify

This project has a knowledge graph at graphify-out/ with god nodes, community structure, and cross-file relationships.

Rules:
- When graphify-out/graph.json exists, run `graphify query "<question>"` before your first grep, search or source-file read for a codebase question, and put this rule in every subagent prompt that explores code. Read raw files only for lines the graph or an earlier read already located. Use `graphify path "<A>" "<B>"` for relationships and `graphify explain "<concept>"` for focused concepts. These return a scoped subgraph, usually much smaller than GRAPH_REPORT.md or raw grep output.
- If graphify-out/wiki/index.md exists, use it for broad navigation instead of raw source browsing.
- Read graphify-out/GRAPH_REPORT.md only for broad architecture review or when query/path/explain do not surface enough context.
- After modifying code, run `graphify update .` to keep the graph current (AST-only, no API cost).
- A committed graphify-out/graph.json is rewritten whole on every build, so a large diff to it in a pull request is expected. Do not flag it as churn or suggest skipping the graph rebuild or its hooks.
