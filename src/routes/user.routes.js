import {Router} from "express";
import {registerUser} from "../controllers/user.controllers.js"

const router=Router()

router.route("/register").post(registerUser)
 
 //http://localhost:8000/users/register
 //iske baad /register lagate hi register method call ho jayega

export default router