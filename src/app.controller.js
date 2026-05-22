import express from "express"
import { MongoClient, ObjectId } from "mongodb";
import { databaseConnection } from "./database/connection.js";
import booksrouter from "./module/books/books.controller.js";
import authorsrouter from "./module/authors/authors.controller.js";
import logsrouter from "./module/logs/logs.controller.js";
import {env} from "../config/env.service.js"

export const bootstrap=async()=>{
    console.log("app is bootstrapping...");
    const app=express()
    app.use(express.json())
    let {client,db} = await databaseConnection()

    app.use("/books",booksrouter)
    app.use("/authors",authorsrouter)
    app.use("/logs",logsrouter)
app.get("/check-health",(req,res)=>{
res.json({status:"ok",message:"server is running"})
})





    app.listen(env.port,()=>{
        console.log(`server is running on port ${env.port}`);
        
    })
}
