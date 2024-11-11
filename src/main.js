/**
 * Configuration de jeu
 */

import GameScene from "./scenes/GameScene.js";
import StartupScene from "./scenes/StartupScene.js";
import UserInterfaceScene from "./scenes/UserInterfaceScene.js";
import poubelleScene from "./scenes/poubelleScene.js";


const config= {

    type :Phaser.AUTO,
    width :1300,
    height :600,
   
    scene :[StartupScene ,GameScene, UserInterfaceScene, poubelle],   
    physics: {
        default: 'arcade',
        arcade :{
            gravity :{y :300},
            debug :false

        },
    },    
};

 export const game = new Phaser.Game(config)

 

