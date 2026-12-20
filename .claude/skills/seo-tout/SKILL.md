---
name: seo-tout
description: Analyse SEO complète en une seule commande - lance en parallèle audit, page, e-commerce, technique, schema/sitemap/plan et GEO sur une boutique. À utiliser dès que l'utilisateur demande « le SEO » d'un site, sans préciser quelle analyse.
---

# SEO tout-en-un

Commande : `/seo-tout <url>` (ex. `/seo-tout https://ta-boutique.com`).
Réponds en français, simplement, avec la prochaine action à faire.

## Prérequis
Le skill Claude SEO (AgriciDaniel/claude-seo, v3.0.0) doit être installé dans `~/.claude/skills/seo/`.
Si `~/.claude/skills/seo/SKILL.md` manque : clone `https://github.com/AgriciDaniel/claude-seo.git` (--depth 1, tag v3.0.0), lis `install.sh`, lance-le. Dis à l'utilisateur que l'installation ne reste pas d'une session à l'autre tant qu'elle n'est pas dans le script de démarrage.

## Ce que tu fais (les 7 en même temps)
Lance **en parallèle, dans le même message**, ces 7 analyses (agents/skills SEO), en passant `output_dir={domaine}-seo` :
1. **Audit** du site entier (`/seo audit`)
2. **Page** : la page d'accueil et 2 fiches produits (`/seo page`)
3. **E-commerce** : fiches produits, schema Product, Shopping (`/seo ecommerce`)
4. **Technique** : crawl, indexation, mobile, vitesse (`/seo technical`)
5. **Données** : schema + sitemap + plan SEO (`/seo schema`, `/seo sitemap`, `/seo plan ecommerce`)
6. **GEO** : visibilité dans ChatGPT, Perplexity, résumés Google (`/seo geo`)

7. **Copywriting et angle marketing** (skill `copywriting-angle`, partie « lecture ») : lis les vrais textes de l'accueil, d'une catégorie et de 2 fiches produits, puis note : promesse principale, cible visée, ton, bénéfices vs caractéristiques, preuves (avis, garanties, chiffres), réponses aux objections (prix, livraison, retours), accroche des titres/H1, appel à l'action. Dis quel est leur angle, ce que tous les concurrents répètent, et l'espace libre. Note /10 pour le copywriting et /10 pour l'angle. Cite des extraits exacts, n'invente rien.

Si Chromium n'est pas dispo (hôte `cdn.playwright.dev` bloqué), continue sans rendu JavaScript et dis-le.

## Résultat
Un seul rapport `{domaine}-seo/RAPPORT-SEO.md` :
- Note globale /100 et note par catégorie
- Les **5 actions les plus rentables** d'abord (critique > élevé > moyen), chacune avec : quoi faire, effort, comment vérifier
- Le détail des 7 analyses en dessous
Termine par la prochaine action à faire. Range le rapport dans `Site N/` correspondant s'il s'agit d'une boutique du dossier e-commerce.

## Après le rapport : angle marketing et textes
Utilise le skill `copywriting-angle` : propose 3 angles marketing à partir du plus gros écart trouvé (ex. absence de guides de conseil, fiches produits génériques), recommande-en un, puis propose d'écrire les textes (fiches, catégories, guides) avec le brief SEO correspondant.
