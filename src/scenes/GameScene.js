import { creerPoubelles, dechets, niveaux } from '../data.js';

export default class GameScene extends Phaser.Scene {
    constructor() {
        super('GameScene');
    }

    init(data) {
        this.level = data.level || 1; // Niveau récupéré depuis le menu
        this.vies = niveaux[this.level - 1].vies;
        this.vitesse = niveaux[this.level - 1].vitesse;
        this.typesDechets = niveaux[this.level - 1].typesDechets;
        this.score = 0;
    }

    preload() {
        // Chargement des images et sons
        dechets.forEach((dechet) => {
            this.load.image(dechet.nom, 'images/' + dechet.image);
        });

        this.load.audio('success', 'son/success.mp3');
        this.load.audio('error', 'son/error.mp3');
        this.load.audio('energy', 'son/energetic.mp3');
        this.load.image('bg', 'images/bg.png');
    }

    create() {
        this.createBackground();
        this.createMusique();
        this.createPoubelles();
        this.createTextElements();
        this.createDechetsGroup();
        this.createUIButtons();
        this.createDialogBox();

        this.input.keyboard.on('keydown-ESC', this.togglePause, this);
    }

    update() {
        // Vérifier si le joueur a perdu toutes ses vies
        if (this.vies <= 0) {
            this.scene.start('EndScene', { score: this.score });
        }
    }

    createBackground() {
        this.add.image(this.cameras.main.centerX, this.cameras.main.centerY, 'bg')
            .setDisplaySize(this.cameras.main.width, this.cameras.main.height);
    }

    createMusique() {
        this.sound.add('energy', { volume: 0.5, loop: true }).play();
    }

    createPoubelles() {
        this.poubelles = creerPoubelles(this);

        // Ajouter des animations d'interaction
        this.poubelles.forEach((poubelle) => {
            poubelle.list.forEach((child) => {
                if (child.name === 'couvercle') {
                    poubelle.couvercle = child;
                }
            });

            poubelle.setInteractive();
            poubelle.on('pointerover', () => this.openPoubelle(poubelle.couvercle));
            poubelle.on('pointerout', () => this.closePoubelle(poubelle.couvercle));
        });
    }

    openPoubelle(couvercle) {
        this.tweens.add({
            targets: couvercle,
            rotation: -0.2, // Incliner légèrement le couvercle
            duration: 200,
            ease: 'Power2',
        });
    }

    closePoubelle(couvercle) {
        this.tweens.add({
            targets: couvercle,
            rotation: 0, // Remettre le couvercle droit
            duration: 200,
            ease: 'Power2',
        });
    }

    createTextElements() {
        this.scoreText = this.add.text(10, 10, `Score: ${this.score}`, {
            fontSize: '24px',
            fill: '#00ff00',
        });

        this.viesText = this.add.text(10, 40, `Vies: ${this.vies}`, {
            fontSize: '24px',
            fill: '#ff0000',
        });

        this.add.text(this.cameras.main.centerX, 10, `Niveau ${this.level}`, {
            fontSize: '32px',
            fill: '#0000ff',
        }).setOrigin(0.5);

    }

    createDechetsGroup() {
        // Créer un groupe pour les déchets
        this.dechetsGroup = this.physics.add.group();

        // Lancer la génération des déchets
        this.time.addEvent({
            delay: 1000 / this.vitesse,
            callback: this.spawnDechet,
            callbackScope: this,
            loop: true
        });
    }


    spawnDechet() {
        // Créer un déchet au hasard
        const typeDechet = Phaser.Math.RND.pick(this.typesDechets);
        const dechetData = dechets.find(d => d.categorie === typeDechet);

        const dechet = this.dechetsGroup.create(
            Phaser.Math.Between(100, this.sys.game.config.width - 100), 
            -50, 
            dechetData.nom
        );

        dechet.setDisplaySize(100, 100);
        dechet.setVelocityY(this.vitesse * 100);

        dechet.setInteractive()
              .on('pointerdown', (pointer) => this.onDechetDragStart(dechet, pointer))
              .on('pointerup', () => this.onDechetDrop(dechet));

        // Vérifier si un déchet sort de l'écran sans être attrapé
        dechet.setData('checked', false);
        dechet.on('update', () => {
            if (dechet.y > this.sys.game.config.height && !dechet.getData('checked')) {
                this.loseLife(dechet);
            }
        });
    }

    loseLife(dechet) {
        dechet.setData('checked', true);
        this.vies -= 1;
        this.viesText.setText(`Vies: ${this.vies}`);
        this.sound.play('error');
        dechet.destroy();
    }

    onDechetDragStart(dechet, pointer) {
        dechet.setAlpha(0.7); // Rendre transparent
        this.input.on('pointermove', (pointer) => this.onDechetDragMove(dechet, pointer));
    }

    onDechetDragMove(dechet, pointer) {
        dechet.x = pointer.x;
        dechet.y = pointer.y;
    }

    onDechetDrop(dechet) {
        dechet.setAlpha(1);

        let correctPlacement = false;
        this.poubelles.forEach((poubelle) => {
            if (this.physics.overlap(dechet, poubelle)) {
                this.handleCollision(dechet, poubelle);
                correctPlacement = true;
            }
        });

        if (!correctPlacement) {
            this.loseLife(dechet);
        }
    }

   
    handleCollision(dechet, poubelle) {
    
        if (dechet.categorie === poubelle.categorie) {
            this.score += 10;
            this.scoreText.setText(`Score: ${this.score}`);
            this.sound.play('success');
            dechet.destroy();
        } else {
            this.loseLife(dechet);
        }
    }
    


    createUIButtons() {
        // Bouton Pause
        const pauseButton = this.add.text(this.cameras.main.width - 100, 20, 'Pause', {
            fontSize: '24px',
            fill: '#ffffff',
            backgroundColor: '#333333',
        }).setInteractive();
    
        // Bouton Menu
        const menuButton = this.add.text(this.cameras.main.width - 100, 60, 'Menu', {
            fontSize: '24px',
            fill: '#ffffff',
            backgroundColor: '#1a1a1a',
        }).setInteractive();
    
        // Bouton Acheter une vie
        const buyLifeButton = this.add.text(this.cameras.main.width - 200, 100, 'Vie (40 pts)', {
            fontSize: '20px',
            fill: '#ffffff',
            backgroundColor: '#ff6347',
        }).setInteractive();
    
        // Interaction pour le bouton pause
        pauseButton.on('pointerdown', () => this.pauseGame());
        // Interaction pour le bouton menu
        menuButton.on('pointerdown', () => this.showDialogBox());
        // Interaction pour le bouton acheter une vie
        buyLifeButton.on('pointerdown', () => this.buyLife());
    
        // Ajouter des effets au survol des boutons
        pauseButton.on('pointerover', () => this.buttonHoverEffect(pauseButton));
        pauseButton.on('pointerout', () => this.buttonOutEffect(pauseButton));
        menuButton.on('pointerover', () => this.buttonHoverEffect(menuButton));
        menuButton.on('pointerout', () => this.buttonOutEffect(menuButton));
        buyLifeButton.on('pointerover', () => this.buttonHoverEffect(buyLifeButton));
        buyLifeButton.on('pointerout', () => this.buttonOutEffect(buyLifeButton));
    }
    
    buyLife() {
        // Vérifier si le joueur a suffisamment de points
        if (this.score >= 40) {
            // Acheter une vie, réduire les points de 40 et ajouter une vie
            this.score -= 40;
            this.vies += 1;
            this.scoreText.setText(`Score: ${this.score}`);
            this.viesText.setText(`Vies: ${this.vies}`);
            this.sound.play('success');
        } else {
            // Si le joueur n'a pas assez de points
            this.sound.play('error');
            this.add.text(this.cameras.main.centerX, this.cameras.main.centerY, "Pas assez de points !", {
                fontSize: '20px',
                fill: '#ff0000',
            }).setOrigin(0.5).setAlpha(1);
        }
    }

    
    createDialogBox() {
        this.dialogContainer = this.add.container(this.cameras.main.centerX, this.cameras.main.centerY);
        this.dialogContainer.setAlpha(0);

        const graphics = this.add.graphics();
        graphics.fillStyle(0x000000, 0.5);
        graphics.fillRect(-200, -100, 400, 200);

        this.dialogContainer.add(graphics);

        const textStyle = { fontSize: '24px', fill: '#ffffff' };
        this.dialogContainer.add(this.add.text(0, -50, 'Menu', textStyle).setOrigin(0.5));

        const resumeButton = this.add.text(0, 0, 'Reprendre', {
            ...textStyle,
            backgroundColor: '#333333',
        }).setOrigin(0.5).setInteractive();

        resumeButton.on('pointerdown', () => this.hideDialogBox());
        this.dialogContainer.add(resumeButton);

        const quitButton = this.add.text(0, 50, 'Quitter', {
            ...textStyle,
            backgroundColor: '#1a1a1a',
        }).setOrigin(0.5).setInteractive();

        quitButton.on('pointerdown', () => this.scene.start('MenuScene'));
        this.dialogContainer.add(quitButton);

    }


    showDialogBox() {
        // Afficher la boîte de dialogue
        this.dialogContainer.setAlpha(1);
        this.scene.pause(); // Pauser la scène pendant que la boîte de dialogue est ouverte
    }
    
    hideDialogBox() {
        // Cacher la boîte de dialogue et reprendre le jeu
        this.dialogContainer.setAlpha(0);
        this.scene.resume(); // Reprendre la scène après la fermeture de la boîte de dialogue
    }

    pauseGame() {
        this.scene.pause();
    }

    togglePause() {
        if (this.scene.isPaused()) {
            this.hideDialogBox(); // Si déjà en pause, on cache le menu et reprend le jeu
        } else {
            this.showDialogBox(); // Sinon, on affiche le menu de pause
        }
    }
}
