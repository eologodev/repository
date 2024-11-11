const data = [
   

    {id:1, couleur_poubelle : 'Verte', typeDechet : 'Verre (bouteilles, bocaux)'},
    {id:2, couleur_poubelle : 'Jaune', typeDechet : 'Plastiques, cartons, emballages'},
    {id:3, couleur_poubelle : 'Bleue', typeDechet :'Papier, journaux, prospectus'},
    {id:4, couleur_poubelle : 'Grise', typeDechet : 'Ordures ménagères résiduelles'},
    {id:5, couleur_poubelle : 'Marron', typeDechet : 'Biodéchets(déchets non dangereux biodégradables de jardin ou de parc)'},
    {id:6, couleur_poubelle : 'Violet', typeDechet : 'Piles et batteries'},
    ]
    
    
    const dechet = [
        {id:1, dechet:'Bouteille en verre'},
        {id:2, dechet:'Bouteille en plastique'},
        {id:3, dechet:'Journal'},
        {id:2, dechet:'Gobelet en plastique'},
        {id:2, dechet:'Boîte de conserve'},
        {id:4, dechet:'Reste de repas'},
        {id:2, dechet:'Couche'},
        {id:6, dechet:'Pile'},
        {id:2, dechet:'Canette en aluminium'},
        {id:5, dechet:'feuille de plante'},
        {id:4, dechet:'Pot de yaourt'},
    
    ]
    
    const couleurspoubelle = [
        { corps: 0x00ff00, couvercle: 0x008000 }, // Vert
        { corps: 0x0000ff, couvercle: 0x000080 }, // Bleu
        { corps: 0xffff00, couvercle: 0x808000 }, // Jaune
        { corps: 0xff0000, couvercle: 0x800000 }, // Rouge
        { corps: 0xff00ff, couvercle: 0x800080 }, // Magenta
        { corps: 0x00ffff, couvercle: 0x008080 }  // Cyan
    ];
    export default base ;