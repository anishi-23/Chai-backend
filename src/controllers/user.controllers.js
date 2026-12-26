import {asyncHandler} from "../utils/asyncHandler.js"
// jo humne utils me asyncHanlder method bnaya tha usme input denge jisse humesha 
// hume try catch aur promises ka use na krna pade
import {ApiError} from "../utils/ApiError.js"
import {User} from "../models/user.models.js"
import {uploadOnCloudinary} from "../utils/cloudinary.js"
import { ApiResponse } from "../utils/ApiResponse.js"
//{} laga ke call krte hai jub humne export default na kiya ho tab
const registerUser = asyncHandler( async(req,res)=>{
   // steps to create user
    // get user details from frontend
   // validation- not empty
   // check if user already exist or not
   // check for images , check for avatar 
   //upload to cloudinary
   // create user object-mongodb me bhejne ke liye
   // remove password and refresh token feild from response
   //check for user creation
   // return response

   const {fullname,email,username,password}= req.body
   //yaha pe humne user s ye sara detail le liya
   console.log("email:",email);

   //validation
  /* if(fullname===""){
    throw new apiError(400, "Fullname is required")
    // apiError ka method sirf ek status code leta aur ek message
   }
    */
   if(
    [fullname,email,username,password].some((field)=>
    field?.trim==="")
    //.some method true ya false return krta hai agae field hai aur trim krne ke baad empty h mtlb error return krna h
   ){
    throw new ApiError(400,"all fields are required")
   }


   // check user already exists or not
   const existedUser= User.findOne({
    $or:[{username},{email}]
   })
   // we have 2 unique identifiers here
   if(existedUser){
    throw new ApiError(409,"User with email or username already exists")
   }


   // check for images
    const avatarLocalPath = req.files?.avatar[0]?.path;
   //avtar file ke pehle object ke andr file ka sara path pta krne ke liye
   // req.file multer ka method h
  const coverImageLocalPath = req.files?.coverImage[0]?.path;
   if(!avatarLocalPath){
    throw new ApiError(400,"Avatar file is required")
   }

   // upload them to cloudinary
  const avatar = await uploadOnCloudinary(avatarLocalPath)
  const  coverImage = await uploadOnCloudinary(coverImageLocalPath)

  if(!avatar){
      throw new ApiError(400,"Avatar file is required")
  }

  // object create krna h 
 const user =  await  User.create({
    fullname,
    avatar: avatar.url ,// hume sirf image ka url store krenge
    coverImage: coverImage?.url || " ",
    email,
    password,
    username: username.toLowerCase()
  })

  // check for user creation
   const createdUser = await User.findById(user._id).select(
    "-password -refreshToken"
    //.select method is cheez ke liye hota hai ki hume ky ky nahi chhaiye 
   )
  //jub bhi humlog mongodb me object daal ke user create krte hai to vo bydefault ek id de deta hai

   if(!createdUser){
    throw new ApiError(500 , "Something went wrong while creating the user")
   }

 // return response
   return res.status(201).json(
    new ApiResponse(200,createdUser,"User registered successfully")
   )

})


export {
    registerUser,
}