export default class PoubelleScene extends Phaser.Scene {
    constructor() {
        super('poubelleScene');
    }

    create() {
        // Fonction pour créer une poubelle
        const creerPoubelle = (x, y, couleurCorps, couleurCouvercle) => {
            let container = this.add.container(x, y);

            // Corps de la poubelle
            let corps = this.add.graphics();
            corps.fillStyle(couleurCorps, 1);
            corps.fillRect(-50, -100, 100, 150);
            corps.fillStyle(0x000000, 0.1);
            corps.fillRect(-50, -100, 100, 20);
            corps.lineStyle(2, 0x000000, 1);
            corps.strokeRect(-50, -100, 100, 150);

            // Couvercle
            let couvercle = this.add.graphics();
            couvercle.fillStyle(couleurCouvercle, 1);
            couvercle.fillRect(-55, -120, 110, 25);
            couvercle.lineStyle(2, 0x000000, 1);
            couvercle.strokeRect(-55, -120, 110, 25);

            // Poignée du couvercle
            couvercle.fillStyle(0x000000, 1);
            couvercle.fillRect(-10, -110, 20, 5);

            // Roues
            let roueGauche = this.add.circle(-35, 45, 10, 0x333333);
            let roueDroite = this.add.circle(35, 45, 10, 0x333333);

            container.add([corps, couvercle, roueGauche, roueDroite]);

            return container;
        };

        // Création de 6 poubelles alignées
        const couleurs = [
            { corps: 0x00ff00, couvercle: 0x008000 },
            { corps: 0x0000ff, couvercle: 0x000080 },
            { corps: 0xffff00, couvercle: 0x808000 },
            { corps: 0xff0000, couvercle: 0x800000 },
            { corps: 0xff00ff, couvercle: 0x800080 },
            { corps: 0x00ffff, couvercle: 0x008080 }
        ];

        couleurs.forEach((couleur, index) => {
            creerPoubelle(150 + index * 180, 350, couleur.corps, couleur.couvercle);
        });

        // Ajouter un texte explicatif
        this.add.text(600, 50, 'Poubelles Réalistes', {
            fontSize: '40px',
            fill: '#333333',
            fontStyle: 'bold'
        }).setOrigin(0.5);
    }
}