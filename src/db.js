const sqlite3 =require('sqlite3').verbose();
const db = new sqlite3.Database(/DB/base_de_donnee.sql); 



// fonction pour retourner un dechet dans la base de donnee

function getDechet(callback){      

    db.get("SELECT * FROM dechets LIMIT 1"  , (err , row) =>{

      if(err){
        console.error("erreur lors de l'acces à la base de donnée"); // afficher une erreur d'acces dans la base de donnée
      } else if(!row){

       console.log("Aucun dechet trouver")

      } else{
        callback(row);
      }

    })

    module.exports={getDechet};
}