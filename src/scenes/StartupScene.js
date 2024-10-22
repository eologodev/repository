/**
 * Cette classe permet de creer la scene de chargement du jeu
 */

export default class StartupScene extends Phaser.Scene{

constructor(){
    super('StartupScene');


}

preload(){
    // permet de charger des images
    this.load.image('imagechargement.webp' ,'/assets/imagechargement.webp');
    
}

create(){
    console.log('StartupScene is running');
    this.add.text(400, 300, 'Hello, Phaser!', { fontSize: '32px' }).setOrigin(0.5);
    this.add.image(1300, 600, 'imagechargement'); // Ajuster la position selon la taille de l'écran
    const loadingText = this.add.text(400, 500, 'Chargement...', { font: '32px Arial', fill: '#ffffff' }).setOrigin(0.5);

    this.time.delayedCall(20000, () => {
        this.scene.start('GameScene');  // // une fois que le scene de demarage du jeu est charger , demarer la scene du jeu
    });

   
}


}

