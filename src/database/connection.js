import { MongoClient } from "mongodb";
import {env} from "../../config/env.service.js"


const url = env.databaseurl;

export const databaseConnection=async()=>{
try {
  const client = new MongoClient(url);
 await client.connect();
  console.log('Connected successfully to server');
  const db = client.db(env.databasename)
return {client,db}
} catch (error) {
  console.error(error);
  
}

}