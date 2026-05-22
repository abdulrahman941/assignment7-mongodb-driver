import { databaseConnection } from "../../database/connection.js";



//question1
//not found services code because the api return the response without logic
//question4
export const createindex=async()=>{
    try {
      let {db} = await databaseConnection()  
  await db.collection("books").createIndex({title:1})
    } catch (error) {
         console.error("error in createindex services:",error);
            throw error
    }
}

//question5
export const books=async(Data)=>{
    try {
      let{title,author,year,genres}=Data
      let {db} = await databaseConnection()  
      const isExist=await db.collection("books").findOne({title:title})
   if(isExist){
    return {message:"books already exists"}
   }
    const addbooks=await db.collection("books").insertOne({title,author,year,genres})
    return addbooks
    } catch (error) {
         console.error("error in books services:",error);
            throw error
    }
}

//question6
export const addedmanybooks=async(booksArray)=>{
     try {
        let {db} = await databaseConnection()  
       //check the data is array
       if(!Array.isArray(booksArray)){
        return {isError:true,status:400,message:"Request body must be an array of books"}
        }
       //check in exist 3 books at least
       if(booksArray.length<3){
        return {isError:true,status:400,message:"at least 3 books are required for batch insert"}

       }
       //check in valid for each books
       for(let i=0;i<booksArray.length;i++){
        const book=booksArray[i]
        if(!book.title||!book.author||!book.year||!book.genres){
        return {isError:true,status:400,message:`books at index ${i} is missing required fields`}

        }
       }
       //insert book in database
       const result=await db.collection("books").insertMany(booksArray)
       return result
     } catch (error) {
         console.error("error in batch insert services:",error);
            throw error
     }
}

//question8
export const updatebookstitle=async(Data)=>{
  try {
     let {db} = await databaseConnection()  
        let {title,year}=Data
        const updatabooktitle=await db.collection("books").updateOne({title:title},{$set:{year:2022}})
        return updatabooktitle
  } catch (error) {
     console.error("error in update post title services:",error);
            throw error
  }
}

//question9
export const getfindtitle=async(title)=>{
  try {
        let {db} = await databaseConnection() 
         const book=await db.collection("books").findOne({title:title})

         if(!book){
        return {isError:true,status:400,message:"book not found"}

    }
        return book


  } catch (error) {
    console.error("error in find get title services:",error);
            throw error
  }
}

//question10
export const findbookbetweentwoyears=async({from,to})=>{
  try {
     let {db} = await databaseConnection() 
      const book1=await db.collection("books").find({year:{$gte:parseInt(from),$lte:parseInt(to)}}).toArray()
      return book1

  } catch (error) {
    console.error("error in find book between two years services:",error);
            throw error
  }
}

//question11
export const findgenre=async({genres})=>{
  try {
    let {db} = await databaseConnection() 
    const findgenre=await db.collection("books").findOne({genres:genres})
    return findgenre

  } catch (error) {
    console.error("error in find genure services:",error);
            throw error
  }
}

//question12
export const skiplimitsort=async()=>{
  try {
    let {db} = await databaseConnection()
    const books=await db.collection("books").find({}).sort({year:-1}).skip(2).limit(3).toArray()
    return books

  } catch (error) {
    console.error("error in skip limit sort services:",error);
            throw error
  }
}

//question13
export const findstoreaninteger=async()=>{
  try {
    let {db} = await databaseConnection() 
    const books=await db.collection("books").find({year:{$type:"number"}}).toArray()
    return books

  } catch (error) {
    console.error("error in finf store an integer services:",error);
            throw error
  }
}

//question14
export const findexcludeinggeners=async()=>{
  try {
    let {db} = await databaseConnection() 
    const books=await db.collection("books").find({genres:{$nin:["horror","science friction"]}}).toArray()
    return books

  } catch (error) {
    console.error("error in find excludeing geners services:",error);
            throw error
  }
}

//question15
export const deletebook=async()=>{
  try {
    let {db} = await databaseConnection() 
    const booksAfter2000=await db.collection("books").aggregate([{$match:{year:{$gt:2000}}},{$sort:{year:-1}}]).toArray()
    const deleteResult=await db.collection("books").deleteMany({year:{$lt:parseInt(2000)}})
    return {booksAfter2000,deleteResult}
  } catch (error) {
     console.error("error in delete book services:",error);
            throw error
  }
}

//get aggregate 
//question16
export const getaggregatebook1=async()=>{
  try {
    let {db} = await databaseConnection() 
    const result=await db.collection("books").aggregate([
        {$match:{year:{$gt:2000}}},{$sort:{year:-1}}]).toArray()
        if (result.length === 0) {
          return {isError:true,status:400,message:"no books found after years 2000"}

        }
        return result
  } catch (error) {
    console.error("error in get aggregate book1 services:",error);
            throw error
  }
}

//question17
export const getaggregatebook2=async()=>{
  try {
     let {db} = await databaseConnection() 
    const result=await db.collection("books").aggregate([
        {$match:{year:{$gt:2000}}},{$project:{_id:0,title:1,author:1,year:1}}]).toArray()
        if (result.length === 0) {
           return {isError:true,status:400,message:"no books found after years 2000"}
        }
        return result
  } catch (error) {
    console.error("error in get aggregate book2 services:",error);
            throw error
  }
}

//question18
export const getaggregatebook3=async()=>{
  try {
    let {db} = await databaseConnection() 
    const result=await db.collection("books").aggregate([
        { $unwind: "$genres" },{$project:{_id:0,title:1,author:1,year:1}}]).toArray()
        if (result.length === 0) {
           return {isError:true,status:400,message:"no books found after years 2000"}
        }
        return result
  } catch (error) {
    console.error("error in get aggregate book3 services:",error);
            throw error
  }
}

//question19
export const getaggregatebook4=async()=>{
  try {
    let {db} = await databaseConnection() 
    const result=await db.collection("books").aggregate([
        {$lookup: {from: "books",localField: "book_id",foreignField: "_id",as: "book_details"}}]).toArray()
        if (result.length === 0) {
           return {isError:true,status:400,message:"no books found after years 2000"}
        }
        return result
  } catch (error) {
    console.error("error in get aggregate book4 services:",error);
            throw error
  }
}