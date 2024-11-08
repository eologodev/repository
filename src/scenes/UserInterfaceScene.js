
/**
 * Permet de séparer l'interface de l'utilisateur de la gestion du jeu
 */
export default class UserInterfaceScene extends Phaser.Scene {
    constructor() {
      super('UserInterfaceScene');
    }
    preload ()
    {
        this.load.setBaseURL('https://cdn.phaserfiles.com/v385');
        this.load.image('eye', 'assets/pics/lance-overdose-loader-eye.png');
    }

    create() {

      //developpeur Mame Faty Seck
      const sprite = this.add.sprite(100, 300, 'eye').setInteractive();

      //  Activer l'interrogation du pointeur uniquement lorsque vous déplacez la souris
       
      //  Cela vérifiera le pointeur par rapport aux objets interactifs uniquement lorsque vous déplacerez la souris.
      //  Si vous laissez la souris sur le chemin du sprite et ne le touchez pas,
      //  le sprite ne déclenchera pas les événements de sur/sortie lors de son interpolation sur l'écran.
       
      this.input.setPollOnMove();
       
      //  Evenements
       
      this.input.on('gameobjectover', (pointer, gameObject) =>
      {
       
          gameObject.setTint(0xff0000);
       
      });
       
      this.input.on('gameobjectout', (pointer, gameObject) =>
      {
       
          gameObject.clearTint();
       
      });
       
      this.tweens.add({
       
          targets: sprite,
          y: 500,
          duration: 5000
       
      });
    }
  }
  