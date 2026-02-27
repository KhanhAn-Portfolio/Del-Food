import express from "express"
import { loginUser, registerUser, getAllUsers, updateUser, deleteUser, updateProfile, getProfile, changePassword } from "../controllers/userController.js"
import authMiddleware from "../middleware/auth.js"
import adminMiddleware from "../middleware/admin.js"

const userRouter = express.Router()

userRouter.post("/register", registerUser)
userRouter.post("/login", loginUser)

// User routes
userRouter.get("/profile", authMiddleware, getProfile)
userRouter.put("/profile", authMiddleware, updateProfile)
userRouter.put("/change-password", authMiddleware, changePassword)

// Admin routes
userRouter.get("/all", authMiddleware, adminMiddleware, getAllUsers)
userRouter.put("/:id", authMiddleware, adminMiddleware, updateUser)
userRouter.delete("/:id", authMiddleware, adminMiddleware, deleteUser)

export default userRouter