import { Couleurs, Niveaux, Poubelles, Tabdechets } from '../data.js';
export default class UserInterfaceScene extends Phaser.Scene {
    constructor() {
        super('UserInterfaceScene');
        this.score = 80;
        this.lives = 2;
        this.scoreText = null;
        this.livesText = null;
        this.niveau = 0;
        this.nextNiveau = false;
        this.poubelles = [];
        this.timerLimite = 0;
    
    }

    preload() {
        Tabdechets.forEach(({ image }) => this.load.image(image.split('/').pop(), image));
    }

    create() {
        // UI initialisation
        this.scoreText = this.add.text(16, 16, `Score: ${this.score}`, { fontSize: '32px', fill: '#000' });
        this.livesText = this.add.text(16, 56, `Vies: ${this.lives}`, { fontSize: '32px', fill: '#000' });
        this.niveau = this.scene.get('GameScene').ActuelNiveau || 1;
        this.tempsLimite = Niveaux.find(n => n.id === this.niveau).tempsLimite;

        this.timerText = this.add.text(16, 96, `Temps: ${this.tempsLimite} s`, { fontSize: '32px', fill: '#000' });

        this.time.addEvent({
            delay: 1000,
            callback: () => {
                this.timerLimite += 1;
                const tempsRestant = this.tempsLimite - this.timerLimite;
                this.timerText.setText(`Temps: ${tempsRestant}`);
    
                if (tempsRestant <= 0) {
                    this.scene.start('GameOverScene', { score: this.score });
                }
            },
            loop: true
        });
    


  

        const { width, height } = this.scale;
        const gameScene = this.scene.get('GameScene');
        this.niveau = gameScene.ActuelNiveau || 1;

        if (this.textures.exists('background')) {
            this.add.image(0, 0, 'background').setOrigin(0, 0).setDisplaySize(width, height);
        } else {
            this.cameras.main.setBackgroundColor('#ffffff');
        }

        // Ajout des poubelles en fonction des données
        Couleurs.forEach((couleur, index) => {
            const poubelle = Poubelles[index];
            this.creerPoubelle(150 + index * 200, height - 100, couleur.corps, couleur.couvercle, poubelle.typeDechet);
            this.add.text(150 + index * 200, height - 100, poubelle.typeDechet, { fontSize: '8px', fill: '#000', fontStyle: 'bold' }).setOrigin(0.5);           
        });

        // Niveau et instructions
        this.add.text(600, 100, `Niveau: ${this.niveau}`, { fontSize: '24px', fill: '#000', fontStyle: 'bold' });

        // Boutons interactifs
        this.setupUIButtons(width);

        // Événements
        this.scene.get('GameScene').events.on('updateUI', this.updateUI, this);
        this.input.on('drag', (pointer, gameObject, dragX, dragY) => gameObject.setPosition(dragX, dragY));
        this.input.on('dragend', (pointer, gameObject) => this.verifierPlacement(gameObject));
        this.input.on('drop', (pointer, gameObject) => this.verifierPlacement(gameObject));


        this.genererDechet();

        // //echap pour mettre en pause 
        this.input.keyboard.on('keydown_ESC', () => {
            this.togglePause();
        });

    }


   
    creerPoubelle(x, y, couleurCorps, couleurCouvercle, typeDechet) {
        const container = this.add.container(x, y);

        const corps = this.add.graphics();
        corps.fillStyle(couleurCorps, 1);
        corps.fillRect(-60, -120, 120, 180); 
        corps.lineStyle(2, 0x000000, 1);
        corps.strokeRect(-60, -120, 120, 180); 

        const couvercle = this.add.graphics();

        couvercle.fillStyle(couleurCouvercle, 1);
        couvercle.fillRect(-65, -140, 130, 30); 
        couvercle.lineStyle(2, 0x000000, 1);
        couvercle.strokeRect(-65, -140, 130, 30); 
        
        const couverclePoignee = this.add.circle(0, -135, 6, 0x000000); 
        couverclePoignee.setInteractive();

        couverclePoignee.on('pointerdown', () => {
            this.tweens.add({
                targets: couvercle,
                y: couvercle.y + 20,
                duration: 50,
                yoyo: true
            });

            this.afficherPopup(typeDechet);
        });

        container.add([corps, couvercle, couverclePoignee]);

        const roueGauche = this.add.circle(-40, 55, 12, 0x333333); 
        const roueDroite = this.add.circle(40, 55, 12, 0x333333); 

        container.add([corps, couvercle, roueGauche, roueDroite]);
        this.poubelles.push({ container, corps, typeDechet });

        // Ajout des événements de survol
        container.setInteractive(new Phaser.Geom.Rectangle(-60, -140, 130, 200), Phaser.Geom.Rectangle.Contains);
        container.on('pointerover', () => {
            this.tweens.add({
                targets: container,
                scaleX: 1.1,
                scaleY: 1.1,
                duration: 100
            });
            this.tweens.add({
                targets: couvercle,
                y: couvercle.y + 20,
                duration: 100
            });
        });

        container.on('pointerout', () => {
            this.tweens.add({
                targets: container,
                scaleX: 1,
                scaleY: 1,
                duration: 100
            });
            this.tweens.add({
                targets: couvercle,
                y: couvercle.y - 20,
                duration: 100
            });
        });
        return container;
    }

    setupUIButtons(width) {
        // Acheter une vie
        this.buyLifeButton = this.add.text(width - 200, 30, 'Acheter une vie (40 pts)', {
            fontSize: '20px', fontWeight: 'bold', fill: '#fff', backgroundColor: '#3f3', padding: { x: 10, y: 5 }
        }).setInteractive();
        this.buyLifeButton.on('pointerup', this.acheterVie, this);

        // Abandonner
        this.abandonButton = this.add.text(width - 200, 70, 'Abandonner', {
            fontSize: '20px', fontWeight: 'bold', fill: '#fff', backgroundColor: '#f00', padding: { x: 10, y: 5 }
        }).setInteractive();
        this.abandonButton.on('pointerup', this.confirmerAbandon, this);
        
        // Pause
        this.pauseButton = this.add.text(width - 200, 110, 'Pause', {
            fontSize: '20px', fontWeight: 'bold', fill: '#fff', backgroundColor: '#333', padding: { x: 10, y: 5 }
        }).setInteractive();

        // Événement pause
        this.pauseButton.on('pointerup', () => {
            this.togglePause();
        });

        // Hover
        this.buyLifeButton.on('pointerover', () => this.buyLifeButton.setStyle({ fill: '#0f0' }));
        this.buyLifeButton.on('pointerout', () => this.buyLifeButton.setStyle({ fill: '#fff' }));

        this.abandonButton.on('pointerover', () => this.abandonButton.setStyle({ fill: '#f88' }));
        this.abandonButton.on('pointerout', () => this.abandonButton.setStyle({ fill: '#fff' }));
        
        this.pauseButton.on('pointerover', () => this.pauseButton.setStyle({ fill: '#ff0' }));
        this.pauseButton.on('pointerout', () => this.pauseButton.setStyle({ fill: '#fff' }));
    }

    // Mise à jour de l'interface utilisateur
    updateUI(score, vies) {
        this.score = score;
        this.lives = vies;
        this.scoreText.setText(`Score: ${this.score}`);
        this.livesText.setText(`Vies: ${this.lives}`);
    }

    acheterVie() {
        if (this.score >= 40) {
            this.score -= 40;
            this.lives += 1;
            this.scene.get('GameScene').vies += 1;
            this.scene.get('GameScene').score = this.score;
            this.updateUI(this.score, this.lives);
        } else {
           //le button devient rouge si le joueur n'a pas assez de points et change le texte
            this.buyLifeButton.setStyle({ backgroundColor: '#f00' });
            this.buyLifeButton.setText('Pas assez de points!');
        }
    }

    afficherPopup(message) {
        const popupBg = this.add.rectangle(this.scale.width / 2, this.scale.height / 2, this.scale.width, this.scale.height, 0x000000, 0.75);
        const text = this.add.text(this.scale.width / 2, this.scale.height / 2, message, {
            fontSize: '20px', fill: '#fff', align: 'center'
        }).setOrigin(0.5);


        closeButton.on('pointerup', () => {
            popupBg.destroy();
            text.destroy();
            closeButton.destroy();
        });
    }

    // Mettre en pause le jeu
    togglePause() {
        if (this.scene.isPaused('GameScene')) {
            this.scene.resume('GameScene');
            this.pauseButton.setText('Pause');
    
            // Supprimer les éléments de l'interface pause
            if (this.pauseOverlay) this.pauseOverlay.destroy();
            if (this.pauseText) this.pauseText.destroy();
    
            // Redémarrer les tweens et timers
            this.scene.get('GameScene').tweens.resumeAll();
            this.scene.get('GameScene').time.resume();

        } else {
            
            this.scene.pause('GameScene');
            this.pauseButton.setText('Reprendre');
    
            // Ajout d'un fond semi-transparent
            this.pauseOverlay = this.add.rectangle(
                this.scale.width / 2,
                this.scale.height / 2,
                this.scale.width,
                this.scale.height,
                0x000000,
                0.5
            );
    
            // Texte indiquant que le jeu est en pause
            this.pauseText = this.add.text(this.scale.width / 2, this.scale.height / 2, 'Pause', {
                fontSize: '48px',
                fill: '#ffffff',
                fontStyle: 'bold'
            }).setOrigin(0.5);
    
            // Mettre en pause tous les tweens et timers
            this.scene.get('GameScene').tweens.pauseAll();
            this.scene.get('GameScene').time.pause();
        }
    }
    
    confirmerAbandon() {
        // Fond semi-transparent
        const popupBg = this.add.rectangle(this.scale.width / 2, this.scale.height / 2, 400, 200, 0x000000, 0.8);
    
        // Texte de confirmation
        const text = this.add.text(this.scale.width / 2, this.scale.height / 2 - 40, 'Voulez-vous vraiment abandonner ?', {
            fontSize: '18px',
            fill: '#fff',
            align: 'center',
            wordWrap: { width: 380 }
        }).setOrigin(0.5);
    
        // Boutons Oui et Non
        const confirmButton = this.add.text(this.scale.width / 2 - 80, this.scale.height / 2 + 40, 'Oui', {
            fontSize: '18px',
            fill: '#fff',
            backgroundColor: '#333',
            padding: { x: 10, y: 5 }
        }).setInteractive();
    
        const cancelButton = this.add.text(this.scale.width / 2 + 80, this.scale.height / 2 + 40, 'Non', {
            fontSize: '18px',
            fill: '#fff',
            backgroundColor: '#333',
            padding: { x: 10, y: 5 }
        }).setInteractive();
    
        // Événements hover
        confirmButton.on('pointerover', () => confirmButton.setStyle({ fill: '#0f0' }));
        confirmButton.on('pointerout', () => confirmButton.setStyle({ fill: '#fff' }));
    
        cancelButton.on('pointerover', () => cancelButton.setStyle({ fill: '#f00' }));
        cancelButton.on('pointerout', () => cancelButton.setStyle({ fill: '#fff' }));
    
        // Actions des boutons
        confirmButton.on('pointerup', () => {
            this.scene.start('StartupScene');
            popupBg.destroy();
            text.destroy();
            confirmButton.destroy();
            cancelButton.destroy();
        });
    
        cancelButton.on('pointerup', () => {
            popupBg.destroy();
            text.destroy();
            confirmButton.destroy();
            cancelButton.destroy();
        });
    }
    
    genererDechet() {
        const dechets = Tabdechets;
        const dechet = Phaser.Math.RND.pick(dechets);

        const x = Phaser.Math.Between(50, 750);
        const y = 50;

        const dechetSprite = this.add.sprite(x, y, dechet.image.split('/').pop()).setInteractive({ draggable: true });
        //resize the image
        dechetSprite.displayHeight = 100;
        dechetSprite.displayWidth = 100;

        dechetSprite.dechet = dechet;

        this.input.setDraggable(dechetSprite);

        this.tweens.add({
            targets: dechetSprite,
            y: 500,
            duration: 3000,
            onComplete: () => {
                dechetSprite.destroy();
                this.diminuerVie(1);
                this.genererDechet();
            }
        });

        return dechetSprite;
    }

    verifierPlacement(dechet) {
        let placementCorrect = false;
        this.augmenterScore(20);

        this.poubelles.forEach(({ container, corps, typeDechet }) => {
            if (Phaser.Geom.Rectangle.Contains(container.getBounds(), dechet.x, dechet.y)) {
                if (dechet.poubelle === typeDechet) {
                    placementCorrect = true;
                    this.augmenterScore(50);
                }

            }
        });
    
        if (!placementCorrect) {
            this.diminuerVie(1);
        }
    
        dechet.destroy();
    
        if (this.score >= 100) {
            this.nextNiveau = true;
        }
    }
    


    augmenterScore(points) {
        this.score += points;
        this.updateUI(this.score, this.lives);
    }

    diminuerVie(montant) {
        this.lives -= montant;
        this.updateUI(this.score, this.lives);

        if (this.lives <= 0) {
            this.scene.start('GameOverScene', { score: this.score });
        }
    }


    update() {
        if (this.nextNiveau) {
            this.nextLevelButton.on('pointerup', () => {
                this.scene.start('GameScene', { niveau: this.niveau + 1 });
            });
        }
    } 
}
