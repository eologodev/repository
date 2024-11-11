/**
 * Permet de charger la scene principale du jeu
 */
import Niveaux from "../Niveaux.js";

export default class GameScene extends Phaser.Scene{

    constructor(){
      
        super('GameScene');
        this.vies;
        this.score;
        this.ActuelNiveau =0;
    }


    //permet d'initialiser les elements du jeu un fois que toutes les actifs(images , son ) sont precharger
    create(){
        this.chargerNiveaux(this.ActuelNiveau);
        this.vies=2;
        this.score=0;

       let nombreDechets= Niveaux[this.ActuelNiveau].nombreDechet;
       this.scene.start('UserInterfaceScene')

      /*getDechetParNiveaux(nombreDechets ,(dechets) =>{
        this.chargerDechets(dechets);
      })*/

        this.add.text(100, 100, 'Le jeu fonctionne !', { fontSize: '32px', fill: '#fff' });
             //implementer le reste;

             this.time.delayedCall(2000, () => {
              this.scene.start('UserInterfaceScene');  // // une fois que le scene de demarage du jeu est charger , demarer la scene du jeu
          });
      
    }


    // methode pour charger le niveau;
    chargerNiveaux(IndiceNiv){

       const niveau =Niveaux[IndiceNiv];

       if(niveau){
        this.add.text(100,200 , 'niveau :' ,IndiceNiv ,{fontSize: '32px', fill: '#fff'})
       }
     //reste à implementer

    }


   //methode permetant de changer de niveaux;
    passerAuNiveauSuivant(){
   
       if(this.ActuelNiveau < Niveaux.length -1){
       this.ActuelNiveau++;
       this.chargerNiveaux(this.ActuelNiveau);

       } else{
        this.add.text(100,200 , 'niveau :' ,IndiceNiv ,{fontSize: '32px', fill: '#fff'})
       }


    }


    RecommerNiveau(){
        this.scene.restart();
    }



    



    //Associer chaque déchet à sa poubelle correspondante. (Fatou)
    TrierDechets(dechet, typeDechet){
      // je verifie d'abord si le dechet exite 
      
    }
     


    // créer un système de détection des erreurs de tri(Mame Faty).
    VerifierTri(){

    }

    /*Implémenter la perte de vie en cas de tri incorrect
     et ajouter une vie supplémentaire en cas de victoire. (Fatou et Melisa)
    */
    mettreAjourVie(){




       if(this.vies<=0) {
        this.RecommcererNiveau();
       }

    }




}
