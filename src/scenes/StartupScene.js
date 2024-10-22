/**
 * Cette classe permet de creer la scne de chargement du jeu
 */

export default class StartupScene extends Phaser.Scene{

constructor(){
    super('StartupScene');


}

preload(){
    // permet de charger des images

}

create(){
    console.log('StartupScene is running');
    this.add.text(400, 300, 'Hello, Phaser!', { fontSize: '32px' }).setOrigin(0.5);

    this.scene.start('GameScene'); // une fois que le scene de demarage du jeu est charger , demarer la scene du jeu
}


}

