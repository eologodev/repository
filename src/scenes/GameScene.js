import { Niveaux } from '../data.js';

export default class GameScene extends Phaser.Scene {
    constructor() {
        super('GameScene');
        this.vies = 3;
        this.score = 0;
        this.ActuelNiveau = 0;
    }

    preload() {
        this.load.image('arrier_plan', 'assets/arrier_plan.png'); 
        this.load.image('infoIcon', 'assets/information.png'); 
        this.load.image('closeIcon', 'assets/fermer.png');
    }

    create() {
        // Affichage du fond d'écran
        this.add
            .image(this.scale.width / 2, this.scale.height / 2, 'arrier_plan')
            .setDisplaySize(this.scale.width, this.scale.height);

        // Afficher les niveaux dynamiquement
        this.afficherNiveaux();

        // Ajout de l'icône d'information
        const infoIcon = this.add.image(this.scale.width - 50, this.scale.height - 50, 'infoIcon').setInteractive();
        infoIcon.on('pointerup', this.showRulesPopup, this);
    }

    afficherNiveaux() {
        const spacing = 80;
        const startY = 200;
        const centerX = this.scale.width / 2;

        // Affichage des boutons des niveaux
        Niveaux.forEach((niveau, index) => {
            const text = this.add.text(centerX, startY + index * spacing, `Niveau ${index + 1}`, {
                fontSize: '40px',
                fill: '#fff',
                backgroundColor: '#000',
                padding: { x: 20, y: 10 },
            }).setOrigin(0.5).setInteractive();

            text.on('pointerup', () => this.ouvrirNiveau(index));
            text.on('pointerover', () => text.setStyle({ fill: '#000', backgroundColor: '#fff' }));
            text.on('pointerout', () => text.setStyle({ fill: '#fff', backgroundColor: '#000' }));
        });
    }

    ouvrirNiveau(indiceNiv) {
        const niveauData = Niveaux[indiceNiv];
        this.ActuelNiveau = niveauData.id;
        this.dechetsRestants = niveauData.nombreDechet;
        this.tempsLimite = niveauData.tempsLimite;
        this.vies = 3;
        this.score = 0;

        // Passer à la scène UserInterfaceScene avec les données du niveau
        this.scene.start('UserInterfaceScene', {
            niveau: this.ActuelNiveau,
            vies: this.vies,
            score: this.score,
            dechetsRestants: this.dechetsRestants,
            tempsLimite: this.tempsLimite,
        });
    }

    showRulesPopup() {
        const popupWidth = 800;
        const popupHeight = 400;

        const popupBg = this.add.rectangle(this.scale.width / 2, this.scale.height / 2, popupWidth, popupHeight, 0x000000, 0.8);
        const closeIcon = this.add.image(popupBg.x + popupWidth / 2 - 20, popupBg.y - popupHeight / 2 + 20, 'closeIcon').setInteractive();

        const rulesText = this.add.text(
            popupBg.x, popupBg.y,
            'Règles du jeu:\nChaque type de déchet doit être placé dans la poubelle qui lui est destinée.\n' +
            'Soyez attentif aux couleurs et aux symboles pour ne pas commettre d’erreurs !\n' +
            'Cliquez sur les déchets pour les déplacer et les placer dans la bonne poubelle.\n\nBonne chance !\n\nAppuyez sur Échap pour fermer.',
            { fontSize: '20px', fill: '#fff', align: 'center', wordWrap: { width: popupWidth - 40 } }
        ).setOrigin(0.5);

        closeIcon.on('pointerup', () => {
            popupBg.destroy();
            closeIcon.destroy();
            rulesText.destroy();
        });
    }

    update() {
        // Gestion de la touche Échap pour fermer la scène
        if (Phaser.Input.Keyboard.JustDown(this.input.keyboard.addKey('ESC'))) {
            this.scene.stop();
        }
    }
}
