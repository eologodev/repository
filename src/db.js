/**
 * Ici on a creer une fonction permettant de charger les dechets dans la base de donnee
 * 
 */

const sqllite3 =require('sqlite3').verbose();
const db =new sqllite3.Database('base_de_donnee.sql');

function getDechet(callback){

    db.get("SELECT * FROM dechets Limit 1" , (err , row) =>{
   
        if(err){

            console.error("erreur de lors du chargement de la base de donnee" , err.message);
        } 
        else if(!row){
    
         console.warn("Aucun donnée correspondante");
         callback(null);
        } else{
       
            console.log(row);
        }

    }
    
       )


}
module.exports ={getDechet}