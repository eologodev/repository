const data = [
   

    {id:1, couleur_poubelle : 'Verte', typeDechet : 'Verre (bouteilles, bocaux)'},
    {id:2, couleur_poubelle : 'Jaune', typeDechet : 'Plastiques, cartons, emballages'},
    {id:3, couleur_poubelle : 'Bleue', typeDechet :'Papier, journaux, prospectus'},
    {id:4, couleur_poubelle : 'Grise', typeDechet : 'Ordures ménagères résiduelles'},
    {id:5, couleur_poubelle : 'Marron', typeDechet : 'Biodéchets(déchets non dangereux biodégradables de jardin ou de parc)'},
    {id:6, couleur_poubelle : 'Violet', typeDechet : 'Piles et batteries'},
    ]
    
    
    const dechet = [
        {id:1, dechet:'Bouteille en verre', image: './asset/bouteille-en-verre.png'},
        {id:2, dechet:'Bouteille en plastique', image: './asset/bouteille-en-plastique.png'},
        {id:3, dechet:'Journal', image: './asset/journal.png'},
        {id:2, dechet:'Gobelet en plastique', image: './asset/goblet-en-plastique.png'},
        {id:2, dechet:'Boîte de conserve', image: './asset/boite-de-consereve.png'},
        {id:4, dechet:'Reste de repas', image: './asset/reste-de-repas.png'},
        {id:2, dechet:'Couche', image: './asset/couche.png'},
        {id:6, dechet:'Pile', image: './asset/pile.png'},
        {id:2, dechet:'Canette en aluminium', image: './assetcanette-en-aluminium.png'},
        {id:5, dechet:'feuille de plante', image: './asset/feuille-de-plante.png'},
        {id:4, dechet:'Pot de yaourt', image: './asset/pot-de-yaourt.png'},
        
    
    ]
    
    const couleurspoubelle = [
        { corps: 0x00ff00, couvercle: 0x008000 }, // Vert
        { corps: 0x0000ff, couvercle: 0x000080 }, // Bleu
        { corps: 0xffff00, couvercle: 0x808000 }, // Jaune
        { corps: 0xff0000, couvercle: 0x800000 }, // Rouge
        { corps: 0xff00ff, couvercle: 0x800080 }, // Magenta
        { corps: 0x00ffff, couvercle: 0x008080 }  // Cyan
    ];
    export default tableau ;