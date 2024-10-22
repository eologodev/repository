/**
 * Permet de charger la scene principale du jeu
 */


export default class GameScene extends Phaser.Scene{

    constructor(){
      
        super('GameScene');
        this.vies;
        this.score;
    }


    //permet d'initialiser les elements du jeu un fois que toutes les actifs(images , son ) sont precharger
    create(){
        this.vies=2;
        this.score=0;

        //implementer le reste;
        this.add.text(100, 100, 'Le jeu fonctionne !', { fontSize: '32px', fill: '#fff' });

    }


    //Associer chaque déchet à sa poubelle correspondante. (Fatou)
    TrierDechets(){

    }

    // créer un système de détection des erreurs de tri.
    VerifierTri(){

    }

    /*Implémenter la perte de vie en cas de tri incorrect
     et ajouter une vie supplémentaire en cas de victoire. (Fatou et Melisa)
    */
    mettreAjourVie(){




       if(this.vies<=0) {
        this.scene.restart();
       }

    }




}
