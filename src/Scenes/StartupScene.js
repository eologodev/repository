/**
 * Cette classe permet de faire demarrer le jeu avec une
 * scene de demarage (Chargement de l'interface des assets)
 *  
 */


export default class StartupScene extends Phaser.Scene{

 constructor(){
    super('StartupScene');

 }

 preload(){

   this.load.image('dechet' ,"chemin de l'image du dechet")  // permet charger les image de scene de demarrage
   this.load.image('poubelle ' , "chemin de l'image de la poubelle")

 }

 //methode permettant de changer de scene

 create(){
    this.scene.start('GameScene'); //Permet de changer (de transitionner) et de charger GameScene
 }



}