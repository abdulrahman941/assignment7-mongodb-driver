import { Router } from "express";
import { databaseConnection } from "../../database/connection.js";
import { addlogs } from "./logs.services.js";

const router=Router()
//question3
router.post("/collection/logs/capped",(req,res)=>{
        res.json({"ok":1})
})
//question7
router.post("/logs",async(req,res)=>{
    try {
    const{book_id,action}=req.body
    const result=await addlogs(book_id,action)
    res.status(201).json({
        message:"logs added successfully",
        acknowledged:true,
        insertedId:result.insertedId
    })
    } catch (error) {
        const statuscode=error.status
    return res.status(statuscode).json({message:"Validation7 error",error:error.message})
    }
})





export default router