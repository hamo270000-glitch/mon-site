# Site 11 — « Panier Chien », façon Barney Bed

Boutique d'un seul produit, le **lit orthopédique Teddy blanc**, demandée le 24 décembre 2026 sur le modèle de barneybed.com : même organisation des pages et même style, avec la marque, les images et les textes de l'utilisateur (rien n'est repris de Barney : ni logo, ni photo, ni texte, ni avis).

- `index.html` : accueil (héros avec carte, « Découvrir le lit », 4 paniers préférés, « À vérifier chez vous », guide des tailles, questions).
- `lit.html` : fiche produit (galerie, bloc d'achat fixe, description, détails, tableau des tailles). `lit.html?taille=L` ouvre une taille.
- **`produit.js` : tout ce qui se change (nom, prix, tailles, races, photos).** Mettre `provisoire: false` quand les vraies valeurs sont là : le bandeau « Maquette » disparaît.
- `site.js`, `style.css` : fonctionnement et style. Pas de construction. Polices Instrument Serif, Hanken Grotesk et logo « Panier Chien » (`img/logo.svg`, originaux dans `panier-chien/logo/`).
- Images tirées de la vidéo `banniere-telephone-samoyede-zoom.mp4` de l'utilisateur (Shopify, 23/12/2026), plans du lit blanc.

## Provisoire, à remplacer par la vraie fiche
Tailles et prix (repris du « Canapé à rebords »), housse lavable à 30 °C, livraison offerte en 8 à 12 jours. Le dossier « lit orthopédique Teddy Blanc » n'était pas accessible depuis la session.

## Différences voulues avec Barney
Pas d'avis clients (il n'y en a pas encore) : la place est prise par « À vérifier chez vous ». Pas de carrousel de housses. Le 24/12/2026, l'utilisateur a fait retirer le choix de la taille et « Le lit en vidéo », et ajouter des fiches produits sous « Découvrir le lit ». Les 4 paniers sont un choix (aucune vente enregistrée) ; ils ne sont pas encore cliquables, la fiche produit se fera ensuite. Pas de paiement : maquette, la vente se fera sur Shopify.
