import { databaseConnection } from "../../database/connection.js";



//question3
//not found services code because the api return the response without logic



//question7
export const addlogs=async(book_id,action)=>{
    try {
    let {db} = await databaseConnection()  
    const addlogs=await db.collection("logs").insertOne({book_id,action})
    return addlogs
    } catch (error) {
        console.error("error in addlogs services:",error);
            throw error
    }
}