const express = require("express")
const router = express.Router()
const validator = require("../auth/validator")
const {registerValidator, adminValidator} = require("../input-validators/schema.validator")
const auth = require("../auth/auth.middleware")
const {createSuperAdmin, updateProfile,refreshToken, forgotPassword,resetPassword,logout, profile, loginUser, registerUser,verifyEmail } = require("../controller/user.controller")
const {
    loginlimit,
    forgetPasswordlimit,
    resetPasswordlimit,
    refreshTokenlimit,
    registerlimit
} = require("../utilise/ratelimit");

router.post("/createsuperadmin",validator(adminValidator), createSuperAdmin)
router.post("/register",validator(registerValidator),registerlimit, registerUser)
router.post("/verify-email", verifyEmail)
router.post("/login",loginlimit, loginUser)
router.post("/refresh-token",refreshTokenlimit, refreshToken)


router.post("/logout", auth, logout)

router.get("/read",auth, profile)

router.put("/update", auth, updateProfile)
router.post("/forgot-password",forgetPasswordlimit, forgotPassword)
router.post("/reset-password",resetPasswordlimit, resetPassword)

module.exports = router