/*
Gere la logique du jeu comme l'affichage des dechets 
et tout ce qui est liée à la gestion  du tri 


*/ 


export default class GameScene extends Phaser.Scene{

    
 constructor(){
    this.vies;
    this.score;
    super('GameScene') ;
 }


 // fonction permettant de configurer tout ce qui est neccesaire pour demarrer une partie du jeu
 create(){
    this.vies=2;  //initialisation des variables score et vie;
    this.score =0

    
 }

 //Associer chaque dechet à sa poubelle(Fatou)
 trierdechet(){

 }

 //detection des erreur de tri(Faty)
 verifiertri(){

 }

 /*Implémenter la perte de vie en cas de tri incorrect 
 et ajouter une vie supplémentaire en cas de victoire(Melissa et fatou)

 fatou- Implémenter la perte de vie en cas de tri incorrect 
 Melissa - ajouter une vie supplémentaire en cas de victoire
 */
 mettreAjourvie(){





    if (this.vies <= 0) {
        this.scene.restart(); // Recommencer la partie en cas de défaite
      }
 }

findePartie(){
    console.log("Partie terminer ! Score final : " , score);
}



}