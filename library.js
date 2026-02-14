const express = require("express");

const app = express();
require("dotenv").config();

const mongoose = require("mongoose")
const port = process.env.PORT;

 app.use(express.json());


    async function conctedDb() {
    try {
        await mongoose.connect(process.env.DBIP)
        console.log("Data Base conected");
    } catch (error) {
        console.log("erro with conected DB");
          }
    }

    conctedDb();
   const Author = require("./models/author");
const Book = require("./models/book")

// rowet post new authors
    app.post("/api/authors",async(req,res)=>{
    try{
      const newAuthor = await Author.create(req.body);
      res.status(201).json({
        sucess: true, 
        msg: "Author created successfully",
        data: newAuthor
           })
    }catch(error){
        console.log("error in creating new Athor");
    }  
})



// rowet post new books
 app.post("/api/books",async(req,res)=>{
    try{
      const newBook = await Book.create(req.body);
     
    await newBook.populate("author", "name");
     
      res.status(201).json({
        sucess: true,
        msg: "Book created successfully",
        data: newBook,
        authorName : newBook.populate
           })
    }catch(error){
        console.log("error in creating new Book");
    }  
})
// get books with author details
app.get("/api/books", async(req,res)=>{
    try{
        const Books = await Book.find().populate("author");
    res.status(201).json({
        success: true,
        data:Books
    })
    }catch(error){
        console.log("Error fetching Books");
        
    } 
})   
app.listen(port,()=>{
    console.log(`server is listen on port ${port} `);
    })
