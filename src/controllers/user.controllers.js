import {asyncHandler} from "../utils/asyncHandler.js"
// jo humne utils me asyncHanlder method bnaya tha usme input denge jisse humesha 
// hume try catch aur promises ka use na krna pade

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

})


export {registerUser}