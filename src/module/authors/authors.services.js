import { databaseConnection } from "../../database/connection.js"



//question2
export const addauthors=async(name,nationality)=>{
    try {
      const {db}=await databaseConnection()
      const isExist=await db.collection("authors").findOne({name:name})
   if(isExist){
     const error=new Error ("author already exists")
     error.status=409
     throw error

   }
    let addauthors=await db.collection("authors").insertOne({name,nationality})
    return addauthors
} catch (error) {
         console.error("error in addauthors services:",error);
            throw error
    }
}