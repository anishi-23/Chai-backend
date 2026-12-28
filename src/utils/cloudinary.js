import {v2 as cloudinary} from "cloudinary"
import fs from "fs"



cloudinary.config({
cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
api_key: process.env.CLOUDINARY_API_KEY,
api_secret: process.env.CLOUDINARY_API_SECRET
});


const uploadOnCloudinary = async(localFilePath)=>{
    try{
        if(!localFilePath) return null 
        // agr local file path mila hi n to null return kr do
      const response= await cloudinary.uploader.upload(localFilePath,{
    resource_type:"auto"
    // jo bhi resource aarha image video khud detect kr lo  
})
// file upload hogyi hai successfully
console.log("File is uploaded on cloudinary", response.url);
fs.unlinkSync(localFilePath)
// isse agr file upload hui h fir bhi remove ho jayegi 
//kyuki otherwise cloudinary clutter ho jayega bina mtlb ke
return response;
    } catch(error){
        fs.unlinkSync(localFilePath)
        // remove the locally saved file as the upload got failed
        return null;
    }
}

// subse pehle file local path me save hui hogi vaha s cloudinary pe dalenge
// Test upload using any public image URL (not account-specific)
export {uploadOnCloudinary}


