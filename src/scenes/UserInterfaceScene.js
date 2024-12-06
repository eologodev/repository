/**
 * Permet de séparer l'interface de l'utilisateur de la gestion du jeu
 */
export default class UserInterfaceScene extends Phaser.Scene {
  constructor() {
      super('UserInterfaceScene');
      this.score = 80;
      this.vie = 2;
      this.scoreText;
      this.livesText;
  }

  preload() {
      this.load.image('Bouteille en verre', 'assets/bouteille-en-verre.png');
      this.load.image('Bouteille en plastique', 'assets/bouteille-en-plastique.png');
      this.load.image('Journal', 'assets/journal.png');
      this.load.image('Gobelet en plastique', 'assets/goblet-en-plastique.png');
      this.load.image('Boîte de conserve', 'assets/boite-de-consereve.png');
      this.load.image('Reste de repas', 'assets/reste-de-repas.png');
      this.load.image('Couche', 'assets/couche.png');
      this.load.image('Pile', 'assets/pile.png');
      this.load.image('Canette en aluminium', 'assets/canette-en-aluminium.png');
      this.load.image('feuille de plante', 'assets/feuille-de-plante.png');
      this.load.image('Pot de yaourt', 'assets/pot-de-yaourt.png');
      this.load.image('carton', 'assets/carton-de-lait.png');
}

  create() {
   // afficher le score et les vie actuel 
  
        this.scoreText = this.add.text(16, 16, 'Score: ' + this.score, {
            fontSize: '32px',
            fill: '#000'
        });
        this.livesText = this.add.text(16, 56, 'Vies: ' + this.vie, {
            fontSize: '32px',
            fill: '#000'
        });
    
      const { width, height } = this.scale;

      console.log('Création de la scène UserInterfaceScene');

      // Vérifier si l'image 'background' est chargée
      if (this.textures.exists('background')) {
          console.log("L'image 'background' est chargée");
          this.add.image(0, 0, 'background').setOrigin(0, 0).setDisplaySize(width, height);
      } else {
          console.error("Erreur: L'image 'background' n'a pas été trouvée");
          this.cameras.main.setBackgroundColor('#ffffff'); // Mettre un fond bleu pour diagnostic
      }

      // Développeur: Mame Faty Seck
      const sprite = this.add.sprite(100, 300, 'carton').setInteractive();

      // Activer l'interrogation du pointeur uniquement lorsque vous déplacez la souris
      this.input.setPollOnMove();

      // Événements
      this.input.on('gameobjectover', (pointer, gameObject) => {
          gameObject.setTint(0xff0000);
      });

      this.input.on('gameobjectout', (pointer, gameObject) => {
          gameObject.clearTint();
      });

      this.tweens.add({
          targets: sprite,
          x: 1000,
          duration: 5000
      });
      // Création de 6 poubelles alignées
      const couleurs = [
        { corps: 0x00ff00, couvercle: 0x008000 },  // Vert
        { corps: 0x0000ff, couvercle: 0x000080 },  // Bleu
        { corps: 0xffff00, couvercle: 0x808000 },  // Jaune
        { corps: 0x8B4513, couvercle: 0x5D3A1A },  // Marron
        { corps: 0x800080, couvercle: 0x4B0082 },  // Violet
        { corps: 0x808080, couvercle: 0x404040 }   // Gris
    ];

      couleurs.forEach((couleur, index) => {
          this.creerPoubelle(150 + index * 180, 500, couleur.corps, couleur.couvercle);
      });

      // Ajouter un texte explicatif
      this.add.text(600, 50, 'Niveau 1', {
          fontSize: '40px',
          fill: '#333333',
          fontStyle: 'bold'
      }).setOrigin(0.5);

      this.scene.get('GameScene').events.on('updateUI', this.updateUI, this);

    // bouton pour acheter les vie
    this.buyLifeButton = this.add.text(width - 500, 30, 'Achat des vies', {
        fontSize: '18px',
        fill: '#000',
        backgroundColor: '#f0f0f0',
        padding: { x: 10, y: 5 }
    }).setInteractive();

    this.buyLifeButton.on('pointerup', this.acheterVie, this);
}


  creerPoubelle(x, y, couleurCorps, couleurCouvercle) {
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
  }
  updateUI(score, vies) {
    this.score = score;
    this.vie = vies;
    this.scoreText.setText('Score: ' + this.score);
    this.livesText.setText('Vies: ' + this.vie);
}

acheterVie() {
    if (this.score >= 40) {
        this.score -= 40;
        this.vie += 1;
        this.scene.get('GameScene').vies += 1;
        this.scene.get('GameScene').score = this.score;
        this.updateUI(this.score, this.vie);
    } else {
        this.afficherPopupScoreInsuffisant();
    }
}

afficherPopupScoreInsuffisant() {
    const popupBg = this.add.rectangle(this.scale.width / 2, this.scale.height / 2, 300, 200, 0x000000).setAlpha(0.8);
    const message = this.add.text(this.scale.width / 2, this.scale.height / 2 - 20, 'Score insuffisant pour\nacheter une vie!', {
        fontSize: '20px',
        fill: '#fff',
        align: 'center'
    }).setOrigin(0.5);
    const closeButton = this.add.text(this.scale.width / 2, this.scale.height / 2 + 40, 'Fermer', {
        fontSize: '18px',
        fill: '#fff',
        backgroundColor: '#333',
        padding: { x: 10, y: 5 }
    }).setInteractive().setOrigin(0.5);

    closeButton.on('pointerup', () => {
        popupBg.destroy();
        message.destroy();
        closeButton.destroy();
    });
}
}