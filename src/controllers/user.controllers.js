import {asyncHandler} from "../utils/asyncHandler.js"
// jo humne utils me asyncHanlder method bnaya tha usme input denge jisse humesha 
// hume try catch aur promises ka use na krna pade
import {ApiError} from "../utils/ApiError.js"
import {User} from "../models/user.models.js"
import {uploadOnCloudinary} from "../utils/cloudinary.js"
import { ApiResponse } from "../utils/ApiResponse.js"
//{} laga ke call krte hai jub humne export default na kiya ho tab
import jwt from "jsonwebtoken"
import { Aggregate } from "mongoose"

const generateAccessAndRefreshToken = async(userId)=>{
  try{
    const user = await  User.findById(userId)
    const accessToken = user.generateAccessToken()
    const refreshToken= user.generateRefreshToken()
    // methods already present in user.model.js

    user.refreshToken = refreshToken
    //user ke andr refresh token add kr diya database me save kra liya
  await user.save({validateBeforeSave:false})
    // user save kra diya ,validateBeforeSave:false ye isilye use krte h jisse password aur encrypted data na chala jaye

    return {accessToken, refreshToken}
  } catch(error){
    throw new ApiError(500,"Something went wrong while generating access and refresh tokens")
  }
}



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
    typeof field !== "string" || field.trim() === "")
    //.some method true ya false return krta hai agae field hai aur trim krne ke baad empty h mtlb error return krna h
   ){
    throw new ApiError(400,"all fields are required")
   }


   // check user already exists or not
   const existedUser=  await User.findOne({
    $or:[{username},{email}]
   })
   // we have 2 unique identifiers here
   if(existedUser){
    throw new ApiError(409,"User with email or username already exists")
   }


   // check for images
    const avatarLocalPath = req.files?.avatar?.[0]?.path;
   //avtar file ke pehle object ke andr file ka sara path pta krne ke liye
   // req.file multer ka method h
  const coverImageLocalPath = req.files?.coverImage?.[0]?.path;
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





const loginUser= asyncHandler( async(req,res)=>{
  // req body->data req.body s data le aao
  // username or email based access 
  // find the user 
  //password check krayenge
  //access token and refresh token generate krke user ko bhejna padega
  // send the tokens in cookies
  //response bhej do ki succeffully login hogya

  //1
  const {username,email,password} = req.body

  //2
  if(!username && !email){
    throw new ApiError(400, " username or password is required")
  }

    //3
   const user=  await User.findOne({
      $or :[{username},{email}]
    })
    if(!user){
      throw new ApiError(400,"user not found")
    }
    // hum mongoose ke methods jaise ki findone aur ye sub humesha User s access kr lenge lekin
    //jo humne khud methods bnaye h jaise ki generateToken or isPassword correct vo
    //humne khud bnaye h isilye vo humare user instance s acces honge naa ki User s

  const isPasswordValid=  await user.isPasswordCorrect(password)

  if(!isPasswordValid){
    throw new ApiError(401,"invalid user credentials")
    //ye isPasswordCorrect method already humne user.model.js me bnaya hua h jo yaha use kr rhe h

  }
   const {accessToken , refreshToken} = await generateAccessAndRefreshToken(user._id)

const loggedInUser = await User.findById(user._id).select(
    "-password -refreshToken"
   )
   // hum user ko password aur refreshToken n bhejna chahte hai

   // we will send cookies
   const options ={
    httpOnly:true,
    secure:true
    // ye dono true krne s ye cookies frontend s modify n hoskti h sirf server s hoskti h
    
   }
  // cookies (or HTTP cookies) are small text files that a website stores on your device through your browser to remember information about you across page loads and visits.
   //Because HTTP is stateless—meaning each request a browser sends to a server is treated as completely independent—cookies give websites a way to maintain continuity.
   return res
   .status(200)
   .cookie("accessToken" , accessToken,options)
     .cookie("refreshToken", refreshToken,options)
     .json(
      new ApiResponse(
        200,
        {
          user:loggedInUser,refreshToken,accessToken
        },
        "User logged in successfully"
      )
     )

})





const logoutUser = asyncHandler(async(req,res)=>{
  // humne app.js me app.use(cookie-parser()) lgaya tha jisse hum yaha pe .cookies krke access kr paye
 await User.findByIdAndUpdate(
    req.user._id,
    {
      $set: {
        refreshToken: undefined
        // jo humare pass refresh token aaya usko dobara s undefined kr do
      }
    },
    {
      new: true
    }
  )

  const options ={
    httpOnly:true,
    secure:true
    // ye dono true krne s ye cookies frontend s modify n hoskti h sirf server s hoskti h
  }

  return res
    .status(200)
    .clearCookie("accessToken", options)
    .clearCookie("refreshToken", options)
    .json(new ApiResponse(200, {}, "User logged out successfully"))
    // ab sara cookie vookie sub delete kr do
})



// yaha pe user ka end point hoga jaha pe vo token refresh karayega
const refreshAccessToken = asyncHandler(async(req,res)=>{
  const incomingRefreshToken = req.cookies.refreshToken || req.body.refreshToken
  if(!incomingRefreshToken){
    throw new ApiError(401,"unauthorized request")
  }
  // agr hume token mil gya h user s to jwt ki help s usko decode kr lenge
 try {
   const decodedToken= jwt.verify(
     incomingRefreshToken,
     process.env.REFRESH_TOKEN_SECRET
   )
   // refresh token jo ki user.models.js me bna h usme sirf humare paas id ayegi
   //isilye id ko retrieve krenge
   const user= await User.findById(decodedToken?._id)
 
   if(!user){
     throw new ApiError(401, "unauthorized refresh token")
   }
   if(incomingRefreshToken!=user?.refreshToken){
     throw new ApiError(401,"Refresh token is expired or used")
   }
 
   const options={
     httpOnly:true,
     secure:true
   }
   // naya refresh token generate krke de denge firse user ko
  const {accessToken,newRefreshToken}= await generateAccessAndRefreshToken(user._id)
 
   return res
   .status(200)
   .cookie("accessToken", accessToken,options)
   .cookie("refreshToken", newRefreshToken,options)
   .json(
     new ApiResponse(
       200,
       {accessToken,refreshToken:newRefreshToken},
       "access token refreshed successfully"
     )
   )
 } catch (error) {
  throw new ApiError(401,error?.message||
    "Invalid refresh token")
 }
})



// updating password
const changeCurrentPassword = asyncHandler(async(req,res) =>{
  // purana pasword aur naya password req.body s le lenge jo b user ne dala hai
const {oldPassword, newPassword} = req.body

// agr auth.middleware file me jaake dekhe to vaha pe req.user=user h mtlb ki req.user ke andr 
// user h to vaha s id nikal skte hai

 const user= await User.findOne(req.user?._id)
 const isPasswordCorrect= await user.isPasswordCorrect(oldPassword)
 // ye method humne already bnaya hai user.models.js ke andr
 // ye method true ya false return krega 
 if(!isPasswordCorrect){
  throw new ApiError(400,"Invalid old password")
 }
//user.password me jaake naya password set kr denge 
user.password = newPassword
await user.save({validateBeforeSave: false})
// jub save method chalega to jo humne middleware bnaya tha save ka vo chalega jo ki user.models.js me likha h preHook


return res
.status (200)
.json(new ApiResponse(200, {}, "Password changed successfully"))

})


// get current user 
const getCurrentUser = asyncHandler(async(req, res) => {
return res
.status (200)
.json(200, req.user, "current user fetched successfully")

})

// updating user details
const updateAccountDetails = asyncHandler(async(req,
res) =>{
const {fullName, email} = req.body

if (! fullName || !email) {
throw new ApiError(400, "All fields are required")
}
// mongodb me bhot saare operators hote h jaise ki set aggregate etc.
const user = User.findByIdAndUpdate(
  // subse pehle user ki id nikalenge fir usko update kr denge ste method se
req.user?._id,
{
$set:{
    fullName,
    email: email
}
},
{new: true}
).select("-password")
 // password feild n chahiye hume
  return res
  .status(200)
  .json(new ApiResponse(200,user,
    "Account details updated successfully"
  ))
})




// we want to update avatar
const updateUserAvatar= asyncHandler(async(req,res)=>{
  const avatarLocalPath= req.file?.path
  // ye file ka paath hume multer middleware me jo likha h usse mil rha h
  // hum ye maan rhe h ki multer ne locally file upload kr diya hoga
  if(!avatarLocalPath){
    throw new ApiError(400,"Avatar file is missing")
  }
  const avatar = await uploadOnCloudinary(avatarLocalPath)
  if(!avatar?.url){
    throw new ApiError(400,"Error while uploading on avatar")
  }
  const user = await User.findByIdAndUpdate(
    req.user?._id,
    {
       $set:{
        avatar:avatar.url
        // avatar ko update krna h avatar ke url se
    }
    },
    {new:true}, 
  ).select("-password -refreshToken")
  // final value me s password ko hta dena h
  if(!user){
    throw new ApiError(404,"User not found")
  }

  return res
    .status(200)
    .json(new ApiResponse(200,user,"Avatar updated successfully"))
})



// Similar code for updating the cover image
const updateUserCoverImage= asyncHandler(async(req,res)=>{
  const coverImageLocalPath= req.file?.path
  if(!coverImageLocalPath){
    throw new ApiError(400,"Cover image file is missing")
  }
  const coverImage = await uploadOnCloudinary(coverImageLocalPath)
  if(!coverImage?.url){
    throw new ApiError(400,"Error while uploading cover image")
  }
  const user = await User.findByIdAndUpdate(
    req.user?._id,
    {
      $set:{
        coverImage:coverImage.url
      }
    },
    {new:true},
  ).select("-password -refreshToken")

  if(!user){
    throw new ApiError(404,"User not found")
  }

  return res
    .status(200)
    .json(new ApiResponse(200,user,"Cover image updated successfully"))
})




//get User channel profile
// subscribers ka count kaha s manage krenge
const getUserChannelProfile = asyncHandler(async(req,res)=>{
  const {username} = req.params
  //username le lete h profile me s 
  if(!username?.trim()){
    throw new ApiError(400,"username is missing")
  }
  const channel= await User.aggregate([{
    $match:{
      username:username?.toLowerCase()
      // humare pass jo username h usko username s match kr le subse pehle
      // match b mongodb ka hi method hai
    }
},
{
  // ye lookup lga h ki ek channel ke kitne subscribers hai 
    $lookup:{
      from:"subscription",
      // jo humne subscription.models.js me bnaya h vaha s Subscription pass hoga jo mangodb me jaake subscription  bn jayega
      localFeild:"_id",
      // user ko select kr rhe
      foreignField:"channel",
      // kaha s hume dekhna hai subscription.models.js me channel bnaya h na
      // jis jis documents me channel  h uske channel ko select kr legeye usi s subscribers milenge
      as: "subscribers"
      // ye naam de rhe hum

    }
},
{
  // ye lookup hoga ke ek user ne kitne channels ko subscribe kiya h
  $lookup:{
    from:"subscription",
    localFeild:"_id",
    foreignField:"subscriber",
    as:"SubscribeTo"
  }
},{
  $addFields:{
    subscribersCount:{
      $size:"$subscribers"
      // upar humne yahi naam diya h pehle lookup me
    },
    channelsSubscribedTo:{
      $size:"$SubscribeTo"
    },
    // ye hum likh rhe h jisse hum frontend ko signal bhej ske ki follow button dikhana h ya followed user ki profile pe
    isSubscribed:{
      $cond:{
        // ye cond hume true ya false return krta ha
        if:{$in:[req.user?._id,$subscribers.subscriber]},
        // isme hum indono ko compare kr rhe agr agr subscribers
        //  model ke andr jo subscriber feild h usme user ka id h to vo subscriber hai
        then: true,
        else:false
      }
    }
  }
},
// project btana h ki kya values pass krni h ye b flag ki trah work krta hai
{
  $project:{
    fullname:1,
    // jo b cheez pass krna h uske aage 1 mtlb uska flag on hai
    username:1,
    subscribersCount:1,
     channelsSubscribedTo:1,
     isSubscribed:1,
     avatar:1,
     coverImage:1,
     email:1
}
}
])
  // aggregate mongodb ka method h jo ki aggregation ke kaam aata h
  if(!channel?.length){
    throw new ApiError(404,"Channel does not exist")
  }

  return res
    .status(200)
    .json(new ApiResponse(200,channel[0],"User channel fetched successfully"))
})




// ye ai s likhwaya h kabhi time mile to smjh lenge
const getWatchHistory = asyncHandler(async(req,res)=>{
  const user = await User.aggregate([
    {
      $match: {
        _id: req.user._id
      }
    },
    {
      $lookup: {
        from: "videos",
        localField: "watchHistory",
        foreignField: "_id",
        as: "watchHistory",
        pipeline: [
          {
            $lookup: {
              from: "users",
              localField: "owner",
              foreignField: "_id",
              as: "owner",
              pipeline: [
                {
                  $project: {
                    fullname: 1,
                    username: 1,
                    avatar: 1
                  }
                }
              ]
            }
          },
          {
            $addFields: {
              owner: { $first: "$owner" }
            }
          }
        ]
      }
    }
  ])

  return res
    .status(200)
    .json(new ApiResponse(200,user[0]?.watchHistory ?? [],"Watch history fetched successfully"))
})
export {
    registerUser,
    loginUser,
    logoutUser,
    refreshAccessToken,
    changeCurrentPassword,
    getCurrentUser,
    updateAccountDetails,
    updateUserAvatar,
    updateUserCoverImage,
    getUserChannelProfile,
    getWatchHistory
}
