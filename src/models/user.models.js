import mongoose, { Schema } from "mongoose";
import jwt from "jsonwebtoken"
import bcrypt from "bcrypt"
const userSchema = new Schema(
    {
        username:{
            type:String,
            required:true,
            unique:true,
            lowercase:true,
            trim: true,
            index:true
        },
        email:{
            type:String,
            required:true,
            unique:true,
            lowercase:true,
            trim: true  
        },
        fullname:{
            type:String,
            required:true,
            trim: true,
            index:true
        },
        avatar:{
            type:String,
            required:true
        },
        coverImage:{
            type: String,
        },
        watchHistory:[
            {
                type: Schema.Types.ObjectId,
                ref:"Video"
            }
        ],
        password:{
            type:String,
            required:[true,'password is required']
        },
        refreshToken:{
            type:String,
        }
    },
    { timestamps: true }
);
 
 userSchema.pre("save", async function() {
    if(!this.isModified("password")) return

    this.password = await bcrypt.hash(this.password, 10)
 })
 // jub bhi data save hone wala ho to ye hook chala do 
 // ye middleware h to next ka flag to paas hoga hi
// No next() is needed because Mongoose automatically waits for the returned promise.
//Use next() only with callback middleware:
 userSchema.methods.isPasswordCorrect= async function(password){
    return await bcrypt.compare(password,this.password)
    // yaha pe bcrypt apne pass present aur mile input ke password ki string ko compare krte hai ki correct hai ki n 

 }
 userSchema.methods.generateAccessToken= function(){
     return jwt.sign(
        {
            // payload likhna h mtlb token generate krne ke liye ky ky cheez lagegi
            _id: this._id,
            email:this.email,
            username: this.username,
            fullName: this.fullName
        },
        process.env.ACCESS_TOKEN_SECRET,
        {
            expiresIn:process.env.ACCESS_TOKEN_EXPIRY
        }
    )
    // jo bhi cheeze this. krke likh rhe h vo sub database s aarhi hai
    // is method ko process hone me time nhi lgta isilye hi async n use krte hai
 }
  userSchema.methods.generateRefreshToken= function(){
     return jwt.sign(
        {
            // payload likhna h mtlb token generate krne ke liye ky ky cheez lagegi
            _id: this._id
        },
        process.env.ACCESS_REFRESH_SECRET,
        {
            expiresIn:process.env.ACCESS_REFRESH_EXPIRY
        }
    )
  }

export const User = mongoose.model("User",userSchema);
// mongoose ek model bna ke dega user naam ka aur userSchema ko refer krke bnayega
