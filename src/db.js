/**
 * Ici on a creer une fonction permettant de charger les dechets dans la base de donnee
 * 
 */

import sqllite3 from 'sqlite3';
const db =new sqllite3.Database('base_de_donnee.sql');

 export function getDechet(callback){

    db.get("SELECT * FROM dechets ORDER BY RANDOM() Limit 1" , (err , row) =>{
   
        if(err){

            console.error("erreur de lors du chargement de la base de donnee" , err.message);
        } 
        else if(!row){
    
         console.warn("Aucune donnée correspondante");
         callback(null);
        } else{
            callback(row);
            console.log(row);
        }

    }
    
       )


}


export function getDechetParNiveaux(nombreDechet ,callback){
    const dechetsParNiveaux= 'SELECT * FROM dechets ORDER BY RANDOM() Limit ?';

    db.all(dechetsParNiveaux ,[nombreDechet] ,(err , rows)=>{

       if(err){
        return console.error(err.message);
       } else if(!row){
        callback(null);

       }else{
        callback(row);
       }

    } );

}

