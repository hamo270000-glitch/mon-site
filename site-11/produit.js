/* TOUT CE QUI SE CHANGE EST ICI : nom, prix, tailles, photos, textes.
   Les tailles et les prix sont PROVISOIRES (repris du catalogue Nidou) tant que
   la vraie fiche « Lit orthopédique Teddy Blanc » n'est pas arrivée. */
window.PRODUIT = {
  provisoire: true,
  nom: 'Lit orthopédique Teddy',
  couleur: 'Blanc',
  accroche: 'Un couchage en mousse, des rebords tout autour et un teddy blanc tout doux.',
  tailles: {
    S:   { nom: 'Petit',        L: 61,  l: 46,  chien: 46,  prix: 109.9, races: ['Chihuahua', 'Yorkshire', 'Bichon', 'Teckel nain'] },
    M:   { nom: 'Moyen',        L: 76,  l: 56,  chien: 61,  prix: 139.9, races: ['Beagle', 'Carlin', 'Shih Tzu', 'Jack Russell'] },
    L:   { nom: 'Grand',        L: 91,  l: 69,  chien: 76,  prix: 169.9, races: ['Border Collie', 'Cocker', 'Berger australien', 'Bouledogue'] },
    XL:  { nom: 'Très grand',   L: 114, l: 89,  chien: 99,  prix: 199.9, races: ['Labrador', 'Golden Retriever', 'Husky', 'Boxer'] },
    XXL: { nom: 'Géant',        L: 135, l: 107, chien: 120, prix: 239.9, races: ['Berger allemand', 'Bouvier bernois', 'Dogue allemand', 'Terre-Neuve'] },
  },
  tailleParDefaut: 'XL',
  photos: [
    ['img/salon.jpg',   'Samoyède couché sur le lit teddy blanc dans un salon'],
    ['img/tete.jpg',    'Samoyède, la tête posée sur le rebord du lit'],
    ['img/salon-3.jpg', 'Samoyède endormi sur le lit teddy blanc'],
    ['img/rebord.jpg',  'Angle du lit : rebord arrondi en teddy blanc'],
    ['img/couture.jpg', 'Couture entre le rebord et la base du lit'],
    ['img/tissu.jpg',   'Gros plan sur la bouclette du teddy blanc'],
  ],
};
