import { ApiError } from "../utils/ApiError.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import jwt from "jsonwebtoken";
import { User } from "../models/user.models.js";



export const verifyJWT = asyncHandler( async(req, res,next)=>{
try {
     const token = req.cookies?.accessToken || req.header("Authorization")?.replace(/^Bearer\s+/i, "")
     
     if(!token){
        throw new ApiError(401,"Unauthorized request")
     }
    // agr humare pass access token hoga to vo mil jayega otherwise humare pass header hoga jisme Authorization: Bearer <value of token>
    //likha hoga to hum bearer ko remove kr denge
    
     const decodedToken=  jwt.verify(token,process.env.ACCESS_TOKEN_SECRET)
    
    const user = await User.findById(decodedToken?._id)
    .select("-password -refreshToken")
    // yaha pe ._id isilye likha h kyuki hume user.models.js me humne access token and refresh token ke andr this._id hi likha hai 
     if(!user){
        throw new ApiError(401,"Invalid Access Token")
     }
    
             req.user = user;
             next()
} catch (error) {
    throw new ApiError(401, error?.message || "Invalid access token")
}
}   
)