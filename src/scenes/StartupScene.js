/**
 * Cette classe permet de creer la scene de chargement du jeu
 */

export default class StartupScene extends Phaser.Scene{

constructor(){
    super('StartupScene');


}

preload(){
    // permet de charger des images
    
    this.load.image('buttonBG', 'assets/image.jpg');
  
    
}

create(){



    const bg = this.add.image(600, 300,'buttonBG').setInteractive();
    //const text = this.add.image(0, 0, 'buttonText');
    //const container = this.add.container(400, 300, [ bg, text ]);
    bg.on('pointerup', () => {
        this.loadImage();
    });
  

   
}
loadImage ()
{
    this.scene.start('GameScene');
}


}

