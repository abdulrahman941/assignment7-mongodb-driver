import { Router } from "express";
import { databaseConnection } from "../../database/connection.js";
import { addedmanybooks, books, createindex, deletebook, findbookbetweentwoyears, findexcludeinggeners, findgenre, findstoreaninteger, getaggregatebook1, getaggregatebook2, getaggregatebook3, getaggregatebook4, getfindtitle, skiplimitsort, updatebookstitle } from "./books.services.js";

const router=Router()

//question1
router.post("/collection/books",(req,res)=>{
    res.json({"ok":1})
})
//question4
router.post("/collection/books/index",async(req,res)=>{
  try {
   const result=await createindex()
  return res.status(200).json({message:"Index created successfully on 'title' field"})
  } catch (error) {
const statuscode=error.status
    return res.status(statuscode).json({message:"Validation4 error",error:error.message})
  }

})
//question5
router.post("/books",async(req,res)=>{
   try {
    let{title,author,year,genres}=req.body
      const result=await books({title,author,year,genres})
      if(result.error){
        return res.status(result.status).json({message:result.message})
      }
    return res.status(201).json(result)
   } catch (error) {
const statuscode=error.status
    return res.status(statuscode).json({message:"Validation5 error",error:error.message})
   }
})
//question6
router.post("/books/batch",async(req,res)=>{
    try {
       let {db} = await databaseConnection()  
       const booksArray=req.body
       const result=await addedmanybooks(booksArray)
       res.status(201).json({
        message:`${result.insertedCount} books inserted successfully`,
        insertedCount:result.insertedCount,
        acknoledged:true,
        acknoledged:result.acknoledged,
        insertedIds:result.insertedIds
       })
    } catch (error) {
        const statuscode=error.status
    return res.status(statuscode).json({message:"Validation6 error",error:error.message})
    }
})
//question8
router.patch("/books/future",async(req,res)=>{
    try {
       const {title,year}=req.body
       const result=await updatebookstitle({title,year})
        res.status(200).json({
            acknoledged:true,
            matchedCount:result.matchedCount,
            modifiedCount:result.modifiedCount
        })
    } catch (error) {
       const statuscode=error.status
    return res.status(statuscode).json({message:"Validation8 error",error:error.message})
        
    }

})
//question9
router.get("/books/title",async(req,res)=>{
    try {
    let {title}=req.query
    const result=await getfindtitle(title)
    
    res.status(200).json(result)
    } catch (error) {
       const statuscode=error.status
    return res.status(statuscode).json({message:"Validation9 error",error:error.message})
        
    }


})
//question10
router.get("/books/year",async(req,res)=>{
    try {
     const{from,to}=req.query
     const result=await findbookbetweentwoyears(req.query)
     res.status(200).json(result)
    } catch (error) {
       const statuscode=error.status
    return res.status(statuscode).json({message:"Validation10 error",error:error.message})
    }
})
//question11
router.get("/books/genre",async(req,res)=>{
    try {
    let{genres}=req.query
    const result=await findgenre(req.query)
    res.status(200).json(result)

    } catch (error) {
        const statuscode=error.status
    return res.status(statuscode).json({message:"Validation11 error",error:error.message})
    }
})
//question12
router.get("/books/skip-limit",async(req,res)=>{
    try {
    const result=await skiplimitsort()
     res.status(200).json(result)
    } catch (error) {
          const statuscode=error.status
    return res.status(statuscode).json({message:"Validation12 error",error:error.message})
    }
})
//question13
router.get("/books/year-integer",async(req,res)=>{
    try {
    const result=await findstoreaninteger()
      res.status(200).json(result)
    } catch (error) {
       const statuscode=error.status
    return res.status(statuscode).json({message:"Validation13 error",error:error.message})
    }
})
//question14
router.get("/books/exclude-genres",async(req,res)=>{
    try {
        const result=await findexcludeinggeners()
    res.status(200).json(result)
    } catch (error) {
       const statuscode=error.status
    return res.status(statuscode).json({message:"Validation14 error",error:error.message})
    }
})
//question15
router.delete("/books/before-year",async(req,res)=>{
   try {
     const {year}=req.query
     const result=await deletebook(req.query)
    res.status(200).json({message:"operation successfull",
        acknoledged:true,
        deletedCount:result.deleteResult.deletedCount,
        remainingbooks:result.booksAfter2000
    })
   } catch (error) {
       const statuscode=error.status
    return res.status(statuscode).json({message:"Validation15 error",error:error.message})
   }

})
//question16
router.get("/books/aggregate1",async(req,res)=>{
    try {
        const result=await getaggregatebook1()
        res.status(200).json(result)
    } catch (error) {
         const statuscode=error.status
    return res.status(statuscode).json({message:"Validation16 error",error:error.message})
    }
})
//question17
router.get("/books/aggregate2",async(req,res)=>{
    try {
        const result=await getaggregatebook2()
        res.status(200).json(result)
    } catch (error) {
        const statuscode=error.status
    return res.status(statuscode).json({message:"Validation17 error",error:error.message})
    }
})

//question18
router.get("/books/aggregate3",async(req,res)=>{
    try {
        const result=await getaggregatebook3()
        res.status(200).json(result)
    } catch (error) {
         const statuscode=error.status
    return res.status(statuscode).json({message:"Validation18 error",error:error.message})
    }
})


//question19
router.get("/books/aggregate4",async(req,res)=>{
    try {
        const result=await getaggregatebook4()
        res.status(200).json(result)
    } catch (error) {
         const statuscode=error.status
    return res.status(statuscode).json({message:"Validation19 error",error:error.message})
    }
})

export default router