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
    //const text = this.add.image(0, 0, 'buttonText');
    //const container = this.add.container(400, 300, [ bg, text ]);
    bg.on('pointerup', () => {
        this.scene.start('GameScene');
    });
  

   
}



}

