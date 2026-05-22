import {Router} from "express"
import { databaseConnection } from "../../database/connection.js"
import { Collection } from "mongodb"
import { addauthors } from "./authors.services.js"


const router=Router()

//question2
router.post("/collection/authors",async(req,res)=>{
   try {
     let {name,nationality}=req.body
     const result=await addauthors(name,nationality)
    return res.status(201).json({
      acknoledged:true,
      insertedId:result.insertedId
   })
   } catch (error) {
    const statuscode=error.status
    return res.status(statuscode).json({message:"Validation2 error",error:error.message})
   }
})









export default router