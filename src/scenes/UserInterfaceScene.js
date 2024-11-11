
/**
 * Permet de séparer l'interface de l'utilisateur de la gestion du jeu
 */
export default class UserInterfaceScene extends Phaser.Scene {
    constructor() {
      super('UserInterfaceScene');
  
     
     
    }
    create ()
    {
        this.registry.set('highscore', 0);

        this.scene.start('Preloader');

        
       
    }
  



 
}


  
  