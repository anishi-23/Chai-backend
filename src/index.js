import mongoose from "mongoose";
import DB_NAME from "./constants"
import connectDB from "./db";



connectDB()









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