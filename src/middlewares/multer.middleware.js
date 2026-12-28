import multer from "multer"



const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "./public/temp")
  },
  // beech me file ka option mile iske liye hi multer use hota hai
  // cb callback hai
  // cb me null likha h kyuki abhi error handling s koi mtlb nahi hai
  //public folder ke andr hi saari files ko rakhna hai 
  filename: function (req, file, cb) {
      cb(null, file.originalname)
      // ye btata hai ki file name kaise rakhna hai
    }
})

 export const upload = multer({
     storage, 
    })
    // method hume file name return krega jo ki localFilePath bnega cloudinary.js me jaake
    