import {Router} from "express";
import {
    changeCurrentPassword,
    getCurrentUser,
    getUserChannelProfile,
    getWatchHistory,
    loginUser,
    logoutUser,
    refreshAccessToken,
    registerUser,
    updateAccountDetails,
    updateUserAvatar,
    updateUserCoverImage
} from "../controllers/user.controllers.js"
import { upload } from "../middlewares/multer.middleware.js";
import { verifyJWT } from "../middlewares/auth.middleware.js";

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
    registerUser
)

//http://localhost:8000/users/register
//iske baad /register lagate hi register method call ho jayega
router.route("/login").post(loginUser)

// secured Routes
router.route("/logout").post(verifyJWT, logoutUser)
// login aur logout dono controller me likhe h user.controller.js me
// verifyJWT ye humne middleware attach kr diya logout hone s pehle hi
router.route("/refresh-token").post(refreshAccessToken)
router.route("/change-password").post(verifyJWT, changeCurrentPassword)
router.route("/current-user").get(verifyJWT, getCurrentUser)
router.route("/update-account").patch(verifyJWT, updateAccountDetails)
router.route("/avatar").patch(verifyJWT, upload.single("avatar"), updateUserAvatar)
//patch likha h kyuki agr user logged in h tabhi hume avatar chahiye aur .single
// likha h isilye kyuki hume ek baar me ek hi image chahiye 
router.route("/cover-image").patch(verifyJWT, upload.single("coverImage"), updateUserCoverImage)
router.route("/c/:username").get(verifyJWT, getUserChannelProfile)
router.route("/history").get(verifyJWT, getWatchHistory)

export default router