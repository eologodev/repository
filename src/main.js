/**
 * Configuration de jeu
 */

import GameOverScene from "./scenes/GameOverScene.js";
import GameScene from "./scenes/GameScene.js";
import StartupScene from "./scenes/StartupScene.js";
import UserInterfaceScene from "./scenes/UserInterfaceScene.js";



const config= {

    type :Phaser.AUTO,
    width :window.innerWidth-20,
    height :window.innerHeight-20,
   
    scene :[StartupScene ,GameScene, UserInterfaceScene, GameOverScene],
    physics: {
        default: 'arcade', 
        arcade :{
            gravity :{y :600},
            debug :false,


        },
    },    
};
 const game = new Phaser.Game(config);


 

