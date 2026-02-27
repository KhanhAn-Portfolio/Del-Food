import userModel from "../models/userModel.js";
import jwt from "jsonwebtoken"
import bcrypt from "bcrypt"
import validator from "validator"

// Login User
const loginUser = async (req, res) => {
    const { username, password } = req.body;
    try {
        const user = await userModel.findOne({ username });
        if (!user) {
            return res.json({ success: false, message: "User doesn't exist" })
        }
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.json({ success: false, message: "Invalid credentials" })
        }
        const token = createToken(user._id);
        res.json({ success: true, token, role: user.role })
    }
    catch (error) {
        console.log(error);
        res.json({ success: false, message: "Error" })
    }
}

//create token
const createToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET)
}

//register user
const registerUser = async (req, res) => {
    const { name, username, password, email } = req.body;
    try {
        //checking if user is already exists
        const exists = await userModel.findOne({ $or: [{ email }, { username }] });
        if (exists) {
            return res.json({ success: false, message: "User or Email already exists" })
        }

        //validating email & strong password
        if (!validator.isEmail(email)) {
            return res.json({ success: false, message: "Please enter a valid email" })
        }

        if (password.length < 8) {
            return res.json({ success: false, message: "Please enter strong password" })
        }

        //hashing user password
        const salt = await bcrypt.genSalt(10)
        const hashedPassword = await bcrypt.hash(password, salt);

        const newUser = new userModel({
            name: name,
            username: username,
            email: email,
            password: hashedPassword,
            role: "user" // Default role
        })

        const user = await newUser.save()
        const token = createToken(user._id)
        res.json({ success: true, token, role: user.role });
    } catch (error) {
        console.log(error)
        res.json({ success: false, message: "error" })
    }
}

// Admin: Get all users
const getAllUsers = async (req, res) => {
    try {
        const users = await userModel.find({}).select("-password");
        res.json({ success: true, data: users });
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: "Error" });
    }
}

// Admin: Update user
const updateUser = async (req, res) => {
    const { id } = req.params;
    const { name, username, email, phone } = req.body;
    try {
        await userModel.findByIdAndUpdate(id, { name, username, email, phone });
        res.json({ success: true, message: "User updated successfully" });
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: "Error updating user" });
    }
}

// Admin: Delete user
const deleteUser = async (req, res) => {
    const { id } = req.params;
    try {
        await userModel.findByIdAndDelete(id);
        res.json({ success: true, message: "User deleted successfully" });
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: "Error deleting user" });
    }
}

// User Profile Update
const updateProfile = async (req, res) => {
    const userId = req.user._id;
    const { name, username, phone, address } = req.body;
    try {
        const updateData = { name, username, phone, address };
        const updatedUser = await userModel.findByIdAndUpdate(userId, updateData, { new: true }).select("-password");
        res.json({ success: true, data: updatedUser, message: "Profile updated successfully" });
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: "Error updating profile" });
    }
}

// Get User Profile
const getProfile = async (req, res) => {
    try {
        const user = await userModel.findById(req.user._id).select("-password");
        if (!user) {
            return res.json({ success: false, message: "User not found" });
        }
        res.json({ success: true, data: user });
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: "Error fetching profile" });
    }
}

// Change Password
const changePassword = async (req, res) => {
    const { currentPassword, newPassword } = req.body;
    try {
        const user = await userModel.findById(req.user._id);
        const isMatch = await bcrypt.compare(currentPassword, user.password);
        if (!isMatch) {
            return res.json({ success: false, message: "Current password is incorrect" });
        }

        if (newPassword.length < 8) {
            return res.json({ success: false, message: "Please enter a strong password (min 8 characters)" });
        }

        const salt = await bcrypt.genSalt(10);
        user.password = await bcrypt.hash(newPassword, salt);
        await user.save();

        res.json({ success: true, message: "Password changed successfully" });
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: "Error changing password" });
    }
}

export { loginUser, registerUser, getAllUsers, updateUser, deleteUser, updateProfile, getProfile, changePassword }