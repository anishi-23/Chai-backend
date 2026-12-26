
//require(dotenv).config({path:'./env'})
// this is the method to import dotenv in the main file
import dotenv from "dotenv";
import {app} from "./app.js"

import connectDB from "./db/index.js";

dotenv.config({
    path:'./.env'
})

connectDB()
.then(()=>{
    app.listen(process.env.PORT || 8000,()=>{
        console.log(`Server is running at port: ${process.env.PORT}`)
    })
})
.catch((error)=>{
    console.log("MONGODB connection failed:",error)
})





/*
import express from "express"
const app= express()

(async ()=>{
    try{
        await mongoose.connect(`${process.env.MONGO_URI}/${DB_NAME}`)
        app.on("error",(error)=>{
            console.log("ERROR:", error);
            throw error
        })
        app.listen(process.env.PORT,()=>{
            console.log(`App is listening at port ${process.env.PORT}`);
        })
    } catch(err){
        console.log(error);
    }
})()// efi function it is
*/