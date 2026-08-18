const jwt = require("jsonwebtoken")
const bcrypt = require("bcrypt")
const userModel = require("../models/user.module")
const ApiError = require("../utilise/ApiError")
const transport = require("../config/nodemailer")
const registerConfirmationEmail = require("../templates/registerConfirmationEmail")
const generateVerificationLink = require("../utilise/gererateVerificationLink")
const forgotPasswordEmail = require("../templates/forgotPasswordEmail")
const generateResetToken = require("../utilise/generateResetToken")
const verifyemail = require("../templates/verifyEmail")
const generateAccessToken = require("../utilise/generateAcessToken")
const generateRefreshToken = require("../utilise/generateRefreshToken")

const createSuperAdmin = async (req, res, next) => {
    try {

        const registerSecret = req.headers["register_secret"]


        if (!registerSecret) {
            throw new ApiError("Register secret is required.", 401)
        }


        if (registerSecret !== process.env.REGISTER_SECRET) {
            throw new ApiError("Invalid register secret.", 401)
        }

        // Allow only one admin
        const adminExists = await userModel.exists({
            role: "admin"
        })

        if (adminExists) {
            throw new ApiError("Admin already exists.", 400)
        }

        const data = req.body

        const existingAdmin = await userModel.findOne({
            email: data.email
        })

        if (existingAdmin) {
            throw new ApiError("Email already exists.", 400)
        }

        data.password = await bcrypt.hash(data.password, 10)

        data.role = "admin"

        const admin = await userModel.create(data)

        res.status(201).json({
            status: true,
            message: "Admin created successfully.",
            data: admin
        })

    } catch (err) {
        next(err)
    }
}

const registerUser = async (req, res, next) => {
    try {
        const data = req.body

        const existingUser = await userModel.findOne({ email: data.email })

        if (existingUser) {
            throw new ApiError("Email already exists", 400)
        }
        const encryptpassword = await bcrypt.hash(data.password, 10)
        data.password = encryptpassword
        data.isVerified = false

        const user = await userModel.create(data)
        const verificationLink = generateVerificationLink(user)
        console.log(verificationLink)
        const info = await transport.sendMail({
            from: `"Anshu kumar 🎉"<${process.env.GMAIL_USER_MAIL}>`,
            to: data.email,
            subject: "Verify Your Email",
            html: registerConfirmationEmail(user.name, verificationLink)
        })
        console.log(info)
        res.status(201).json({
            message: "Registration successful. Please verify your email.",
            user
        })

    } catch (err) {
        next(err)
    }
}
const loginUser = async (req, res, next) => {
    try {
        const data = req.body
        if (!data.email || !data.password) {
            throw new ApiError("please enter email and password", 400)
        }
        const user = await userModel.findOne({
            email: data.email
        })
        if (!user) {
            throw new ApiError("User not found", 404)
        }
        const samePassword = await bcrypt.compare(data.password,
            user.password
        )
        if (!samePassword) {
            throw new ApiError("Password does not match", 401)
        }
        if (!user.isVerified)
            throw new ApiError("Please verify your email first.", 403)
        const accessToken = generateAccessToken(user)
        const refreshToken = generateRefreshToken(user)
        user.refreshToken = refreshToken
        await user.save()

        const userResponse = {
            id: user.id,
            name: user.name,
            email: user.email,
            phone: user.phone
        }

        res.status(200).json({
            message: "Login succesfully",
            accessToken,
            refreshToken,
            userResponse
        })

    } catch (err) {
        next(err)
    }
}
const profile = async (req, res, next) => {
    try {
        console.log("hello")
        const user = await userModel.findById(req.user.id).select("-password")
        console.log(user)
        if (!user) {
            throw new ApiError("User not found", 404)
        }
        res.status(200).json({
            message: "Reading user",
            user
        })

    } catch (err) {
        next(err)
    }
}
const updateProfile = async (req, res, next) => {
    try {
        const data = req.body
        delete data.role
        const user = await userModel.findByIdAndUpdate(req.user.id, data, {
            new: true
        }).select("-password")
        res.status(200).json({
            message: "Update succesfully",
            user
        })

    } catch (err) {
        next(err)
    }
}
// const changepassword = async (req, res, next) => {
//     try {

//         const { oldPassword, newPassword } = req.body


//         if (!oldPassword || !newPassword) {
//             throw new ApiError(400, "Both passwords are required")
//         }
//         const user = await userModel.findById(req.user.id)

//         const isMatch = await bcrypt.compare(
//             oldPassword,
//             user.password
//         )
//         if (!isMatch) {
//             throw new ApiError(400, "Old password is incorrect")
//         }
//         hashedPassword = await bcrypt.hash(newPassword, 10)

//         const updatedPassword = await userModel.findByIdAndUpdate(
//             req.user.id,
//             {
//                 password: hashedPassword
//             }
//         ).select("-password")
//         res.status(200).json({
//             message: "Password changed successfully",
//             updatedPassword
//         })

//     } catch (err) {
//         next(err)
//     }
// }
const getAllUsers = async (req, res, next) => {
    try {

        const users = await userModel
            .find({ role: "customer" })
            .select("-password")

        res.status(200).json({
            message: "Users fetched successfully",
            users
        })

    } catch (err) {
        next(err)
    }
}
const getUserById = async (req, res, next) => {
    try {

        const user = await userModel
            .findById(req.params.id)
            .select("-password")

        if (!user) {
            throw new ApiError("User not found", 404)
        }

        res.status(200).json({
            message: "User fetched successfully",
            user
        })

    } catch (err) {
        next(err)
    }
}
const updateUser = async (req, res, next) => {
    try {

        const data = req.body

        const user = await userModel.findByIdAndUpdate(
            req.params.id,
            {
                name: data.name,
                phone: data.phone,
                email: data.email
            },
            {
                new: true
            }
        ).select("-password")

        if (!user) {
            throw new ApiError("User not found", 404)
        }

        res.status(200).json({
            message: "User updated successfully",
            user
        })

    } catch (err) {
        next(err)
    }
}
const deleteUser = async (req, res, next) => {
    try {

        const user = await userModel.findById(req.params.id)

        if (!user) {
            throw new ApiError("User not found", 404)
        }

        if (user.role === "admin") {
            throw new ApiError("Admin account cannot be deleted", 403)
        }

        await userModel.findByIdAndDelete(req.params.id)

        res.status(200).json({
            message: "User deleted successfully"
        })

    } catch (err) {
        next(err)
    }
}
const verifyEmail = async (req, res, next) => {
    try {
        console.log("Verify email route called")
        console.log(req.query)

        const { token } = req.query
        if (!token) {
            throw new ApiError("Token is required", 400)
        }
        const decoded = jwt.verify(token, process.env.JWT_SECRET_ACCESS_TOKEN)
        const user = await userModel.findById(decoded.id)
        console.log(process.env.JWT_SECRET_ACCESS_TOKEN)
        if (!user) {
            throw new ApiError("User not found", 404)
        }

        if (user.isVerified) {
            throw new ApiError("Email is already verified", 200)
        }


        user.isVerified = true
        await user.save()

        await transport.sendMail({
            from: `"Anshu kumar" <${process.env.GMAIL_USER_MAIL}>`,
            to: user.email,
            subject: "Welcome to Our Platform",
            html: verifyemail(user.name)
        })

        res.status(200).json({
            success: true,
            message: "Email verified successfully."
        })

    } catch (err) {
        return res.status(400).send("Invalid or expired link.")
    }
}
const logout = async (req, res, next) => {

    try {

        req.user.refreshToken = null
        req.user.isVerified = false

        await req.user.save()

        res.status(200).json({
            success: true,
            message: "Logout successful"
        })

    } catch (err) {
        next(err)
    }

}
const forgotPassword = async (req, res, next) => {
    try {
        const { email } = req.body

        if (!email) {
            throw new ApiError("Email is required", 400)
        }

        // Check if user exists
        const user = await userModel.findOne({ email })

        if (!user) {
            throw new ApiError("User not found", 404)
        }

        // Optional: only verified users should be able to reset passwords
        if (!user.isVerified) {
            throw new ApiError("Please verify your email first.", 403)
        }

        // Generate reset token
        const resetToken = generateResetToken(user)

        // Create reset link
        const resetPasswordLink =
            `${process.env.BASE_URL}/users/reset-password?token=${resetToken}`

        // Send email
        await transport.sendMail({
            from: `"Anshu kumar 🎉"<${process.env.GMAIL_USER_MAIL}>`,
            to: user.email,
            subject: "Reset Your Password",
            html: forgotPasswordEmail(user.name, resetPasswordLink)
        })

        return res.status(200).json({
            success: true,
            message: "Password reset link sent successfully.",
            resetToken,
        })

    } catch (err) {
        next(err)
    }
}
const resetPassword = async (req, res, next) => {
    try {
        const token = req.headers.authorization
        const { password, confirmPassword } = req.body

        if (!token) {
            throw new ApiError("Reset token is required", 400)
        }

        if (!password || !confirmPassword) {
            throw new ApiError(
                "Password and confirm password are required",
                400
            )
        }

        if (password !== confirmPassword) {
            throw new ApiError(
                "Password and confirm password do not match",
                400
            )
        }

        // Verify reset token
        const decoded = jwt.verify(
            token,
            process.env.JWT_RESET_PASSWORD_SECRET
        )

        // Find user
        const user = await userModel.findById(decoded.id)

        if (!user) {
            throw new ApiError("User not found", 404)
        }

        // Prevent using the same password again (optional but recommended)
        const isSamePassword = await bcrypt.compare(
            password,
            user.password
        )

        if (isSamePassword) {
            throw new ApiError(
                "New password cannot be the same as the current password",
                400
            )
        }

        // Hash new password
        user.password = await bcrypt.hash(password, 10)

        // Invalidate existing refresh token
        user.refreshToken = null

        await user.save()

        return res.status(200).json({
            success: true,
            message: "Password reset successfully. Please login again."
        })

    } catch (err) {
        next(err)
    }
}
const refreshToken = async (req, res, next) => {
    try {
        const { refreshToken } = req.body

        if (!refreshToken) {
            throw new ApiError("Refresh token is required", 401)
        }

        const decoded = jwt.verify(
            refreshToken,
            process.env.JWT_REFRESH_SECRET
        )

        const user = await userModel.findById(decoded.id)

        if (!user) {
            throw new ApiError("User not found", 404)
        }

        if (user.refreshToken !== refreshToken) {
            throw new ApiError("Invalid refresh token", 401)
        }

        const newAccessToken = generateAccessToken(user)
        const newRefreshToken = generateRefreshToken(user)
        user.refreshToken = newRefreshToken
        await user.save()

        res.status(200).json({
            success: true,
            accessToken: newAccessToken,
            refreshToken: newRefreshToken
        })

    } catch (err) {
        next(err)
    }
}
module.exports = {
    verifyEmail, createSuperAdmin, updateProfile, resetPassword, profile, loginUser, registerUser, getAllUsers,
    getUserById,
    updateUser,
    deleteUser, logout, refreshToken, forgotPassword
}