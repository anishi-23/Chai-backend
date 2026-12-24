import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser"


const app= express()

app.use(cors({
    origin:process.env.CORS_ORIGIN,
    credentials:true
}))

app.use(express.json({limit:"16kb"}))
// agr json me data aarha h to ye limit h itna hi data aaskta hai
app.use(express.urlencoded({extended:true,limit:"16kb"}))
// agr humare paas url s data aayega to ye krna hoga
app.use(express.static("public"))
//images ya video vagairh kuch store krna h static cheez to public folder me rakhna h
app.use(cookieParser())
// dusre ke system s aayi hui cookies ko store kr paye uske liye


export {app}