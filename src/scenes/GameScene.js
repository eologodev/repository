/**
 * Permet de charger la scene principale du jeu
 */
import Niveaux from "../Niveaux.js";
import UserInterfaceScene from "./UserInterfaceScene.js";
//import { getDechetParNiveaux } from "../db.js";
export default class GameScene extends Phaser.Scene{

    constructor(){
      
        super('GameScene');
        this.vies;
        this.score;
        this.ActuelNiveau =0;
    }
   

    //permet d'initialiser les elements du jeu un fois que toutes les actifs(images , son ) sont precharger
    create(){
        this.afficherNiveaux(this.ActuelNiveau);
        this.vies=2;
        this.score=0;

       let nombreDechets= Niveaux[this.ActuelNiveau].nombreDechet;
       this.scene.start('UserInterfaceScene')

      /*getDechetParNiveaux(nombreDechets ,(dechets) =>{
        this.chargerDechets(dechets);
      })*/

       
             //implementer le reste;


        this.afficherNiveaux(() =>{
          this.scene.start('UserInterfaceScene', { niveau: indiceNiv });
        });
    }


    
    //developpeur Mame Faty seck
    // methode pour afficher le niveau;
    afficherNiveaux() {
      const spacing = 50; // Espacement vertical entre les niveaux
      const startY = 100; // Position Y de départ
  
      Niveaux.forEach((niveau, index) => {
          const text = this.add.text(100, startY + index * spacing, `Niveau ${index + 1}`, {
              fontSize: '32px',
              fill: '#fff'
          }).setInteractive();
  
          // Ajouter un événement de clic
          text.on('pointerup', () => {
              this.ouvrirNiveau(index);
          });
  
          // Optionnel : Ajouter des effets de survol
          text.on('pointerover', () => {
              text.setStyle({ fill: '#ff0' });
          });
  
          text.on('pointerout', () => {
              text.setStyle({ fill: '#fff' });
          });
      });
  }
  
  ouvrirNiveau(indiceNiv){
    this.scene.start('UserInterfaceScene', { niveau: indiceNiv });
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

    // créer un système de détection des erreurs de tri.(Mame Faty)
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
