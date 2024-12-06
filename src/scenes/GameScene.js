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

    preload() { 
        this.load.image('arrier_plan', 'assert/arrier_plan.png'); // image d'arrière-plan }
        this.load.image('infoIcon', 'assets/information.png'); // icône d'information 
        this.load.image('closeIcon', 'assets/fermer.png'); // icône de fermeture 
    }
    //permet d'initialiser les elements du jeu un fois que toutes les actifs(images , son ) sont precharger
    create(){

        this.add.image(this.scale.width / 2, this.scale.height / 2, 'arrier_plan') .setDisplaySize(this.scale.width, this.scale.height);
        
        this.afficherNiveaux(this.ActuelNiveau);
        this.vies=2;
        this.score=0;

       let nombreDechets= Niveaux[this.ActuelNiveau].nombreDechet;

      /*getDechetParNiveaux(nombreDechets ,(dechets) =>{
        this.chargerDechets(dechets);
      })*/

       
             //implementer le reste;


        this.afficherNiveaux(() =>{
          this.scene.start('UserInterfaceScene', { niveau: indiceNiv });
        });

       // Ajouter l'icône d'information 
       const infoIcon = this.add.image(this.scale.width - 50, this.scale.height - 50, 'infoIcon').setInteractive();
        infoIcon.on('pointerup', () => { 
        this.showRulesPopup(); }); 
    }

    showRulesPopup() { // Créer une fenêtre les règles du jeu
         const popupBg = this.add.rectangle(this.scale.width / 2, this.scale.height / 2, 400, 300, 0x000000).setAlpha(0.8); 
         const closeIcon = this.add.image(popupBg.x + popupBg.width / 2 - 20, popupBg.y - popupBg.height / 2 + 20, 'closeIcon').setInteractive();
          const rulesText = this.add.text(popupBg.x, popupBg.y, 'Règles du jeu:\nChaque type de déchet doit être placé\n dans la poubelle qui lui est destinée. \nSoyez attentif aux couleurs et aux\n symboles pour ne pas commettre\n d’erreurs !\n', { fontSize: '16px', fill: '#fff', align: 'center' }).setOrigin(0.5); 
      
          closeIcon.on('pointerup', () => { popupBg.destroy(); closeIcon.destroy(); rulesText.destroy(); }); 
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



    chargerDechets(){

    }



    //Associer chaque déchet à sa poubelle correspondante. (Fatou)
    TrierDechets(){

    }

    // créer un système de détection des erreurs de tri.(Mame Faty)
    VerifierTri(){

    }

    /*Implémenter la perte de vie en cas de tri incorrect
     et ajouter une vie supplémentaire en cas de victoire. (Fatou et Melisa)
    */
     mettreAjourVie(triCorrect) {
        if (triCorrect) {
            // Si le tri est correct, on ajoute 10 points au score
            this.score += 10;
        } else {
            // Si le tri est incorrect, on retire une demi-vie
            this.vies -= 0.5;
        }
    
        // Vérifier si le joueur a assez de points pour acheter une vie
        if (this.score >= 0) {
            // Afficher un bouton ou une option pour acheter une vie
            this.afficherOptionAchatVie();
        }
    
        // Vérifier si le joueur a perdu toutes ses vies
        if (this.vies <= 0) {
            this.RecommcererNiveau();
        }
    
        // Mettre à jour l'affichage du score et des vies
        this.mettreAJourAffichage();
    }
    
    afficherOptionAchatVie() {
        // Créer un bouton pour acheter une vie
        const boutonAchatVie = this.add.text(this.scale.width / 2, this.scale.height - 50, 'Acheter une vie (40 points)', {
            fontSize: '24px',
            fill: '#fff',
            backgroundColor: '#000'
        }).setOrigin(0.5).setInteractive();
    
        boutonAchatVie.on('pointerup', () => {
            if (this.score >= 40) {
                this.score -= 40;
                this.vies += 1;
            }
        });
    }



}

