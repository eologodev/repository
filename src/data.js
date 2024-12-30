const Niveaux =[
   {id: 1 , nombreDechet :5 ,tempsLimite :30},
   {id: 2 , nombreDechet :8 ,tempsLimite :45},
   {id: 3 , nombreDechet :13 ,tempsLimite :40},
   {id: 4 , nombreDechet :17 ,tempsLimite :35},
   {id: 5 , nombreDechet :20 ,tempsLimite :60},
   
]


const Poubelles = [

   {id:1, couleur_poubelle : 'Verte', typeDechet : 'Verre (bouteilles, bocaux)'},
   {id:2, couleur_poubelle : 'Jaune', typeDechet : 'Plastiques, cartons, emballages'},
   {id:3, couleur_poubelle : 'Bleue', typeDechet :'Papier, journaux, prospectus'},
   {id:4, couleur_poubelle : 'Grise', typeDechet : 'Ordures ménagères résiduelles'},
   {id:5, couleur_poubelle : 'Marron', typeDechet : 'Biodéchets(déchets non dangereux biodégradables de jardin ou de parc)'},
   {id:6, couleur_poubelle : 'Violet', typeDechet : 'Piles et batteries'}

   ]
   
   
const Tabdechets = [
       {id:1, dechet:'Bouteille en verre', image: './assets/bouteille-en-verre.png', poubelle: 'Verte'},
       {id:2, dechet:'Bouteille en plastique', image: 'assets/bouteille-en-verre.png', poubelle: 'Jaune'},
       {id:3, dechet:'Journal', image: './assets/journal.png' , poubelle: 'Bleue'},
       {id:2, dechet:'Gobelet en plastique', image: './assets/goblet-en-plastique.png', poubelle: 'Jaune'},
       {id:2, dechet:'Boîte de conserve', image: './assets/boite-de-consereve.png', poubelle: 'Jaune'},
       {id:4, dechet:'Reste de repas', image: './assets/reste-de-repas.png', poubelle: 'Grise'},
       {id:2, dechet:'Couche', image: './assets/couche.png', poubelle: 'Jaune'},
       {id:6, dechet:'Pile', image: './assets/pile.png', poubelle: 'Violet'},
       {id:2, dechet:'Canette en aluminium', image: './assets/canette-en-aluminium.png', poubelle: 'Jaune'},
       {id:5, dechet:'feuille de plante', image: './assets/feuille-de-plante.png', poubelle: 'Marron'},
       {id:4, dechet:'Pot de yaourt', image: './assets/pot-de-yaourt.png' , poubelle: 'Grise'}
      
   
   ]
   
   
const Couleurs = [
      { corps: 0x00ff00, couvercle: 0x008000 },  // Vert
      { corps: 0x0000ff, couvercle: 0x000080 },  // Bleu
      { corps: 0xffff00, couvercle: 0x808000 },  // Jaune
      { corps: 0x8B4513, couvercle: 0x5D3A1A },  // Marron
      { corps: 0x800080, couvercle: 0x4B0082 },  // Violet
      { corps: 0x808080, couvercle: 0x404040 }   // Gris
  ];

export { Couleurs, Niveaux, Poubelles, Tabdechets };

//pour importer les données dans les fichiers de scènes, on utilise l'instruction suivante:
//import Niveaux from '../data.js';

