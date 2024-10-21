import GameScene from "./Scenes/GameScene";
import StartupScene from "./Scenes/StartupScene";
import UserInterface from "./Scenes/UserInterface";

const config ={
   
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    Scene :[StartupScene ,GameScene ,UserInterface],
    Physics :{

        default :'arcade',
        arcade :{
            gravity :{y :0},
            debug : false
        }
    }
};

const game =new Phaser.Game(config);

