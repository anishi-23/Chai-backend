import {Router} from "express";
import {registerUser} from "../controllers/user.controllers.js"
import { upload } from "../middlewares/multer.middleware.js";

const router=Router()

router.route("/register").post(
    upload.fields([
        {
            name:"avatar",
            maxCount:1
        },
        {
            name:"coverImage",
            maxCount:1
        }
    ]),
    //ye humne middleware lagaya hai upload jisme hum check kr rhe h
    // humari 2 files ayengi unka naam aur maxCount check kr rhe
    //uske paas registerUser ka task complete hoga
    registerUser)
 
 //http://localhost:8000/users/register
 //iske baad /register lagate hi register method call ho jayega

export default router