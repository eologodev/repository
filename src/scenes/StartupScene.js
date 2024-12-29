/**
 * Cette classe permet de creer la scene de chargement du jeu
 */

export default class StartupScene extends Phaser.Scene{

constructor(){
    super('StartupScene');


}

preload(){
    // permet de charger des images
    this.load.image('arrier_plan', 'assets/arrier_plan.png');
    this.load.image('buttonBG', 'assets/commencez.png');
  
    
}


create(){
    this.add.image(this.scale.width / 2, this.scale.height / 2, 'arrier_plan').setDisplaySize(this.scale.width, this.scale.height);


    const bg = this.add.image(this.scale.width / 2, 520,'buttonBG').setInteractive();

    // style du bouton
    bg.setOrigin(0.5, 0.5);
    bg.setScale(0.5);

    //hover du bouton   
    bg.on('pointerover', () => {
        bg.setScale(0.6);
        bg.setTint(0x808080);
        bg.setInteractive();
        
    });

    //hover out du bouton
    bg.on('pointerout', () => {
        bg.setScale(0.5);
        bg.clearTint();
    }
    
    );


    // evenement du bouton
    bg.on('pointerup', () => {
        this.scene.start('GameScene');
    });
  

   
}



}

