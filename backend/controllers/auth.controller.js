import genToken from "../config/token.js"
import User from "../models/user.model.js"
import jwt from "jsonwebtoken"
import bcrypt from "bcryptjs";
export const signUp = async (req, res) => {
    try {
        const { name, email, password } = req.body
        //  this is just basic validation if all the fields are properly filled by the user or not
        if (!name || !email || !password) {
            return res.status(400).json({
                message:
                    "All fields are required"
            })
        }
        // to check if an user already exists or not
        const existingUser = await User.findOne({ $or: [{ email }, { name }] });
        if (existingUser) {
            return res.status(400).json({ message: "Username or email already exists" })
        }
        // we have to hash the password now if the user doesnt exist
        let hashedPassword = await bcrypt.hash(password, 10)
        //  if user does not exist,we have to create the new user
        const newUser = await User.create({
            name,
            email,
            password: hashedPassword
        })

        //  now we have to generate the token
        const token = await genToken(newUser._id)
        // now we have to parse the token in cookie
        res.cookie("token", token, {
            httpOnly: true,
            secure: true,
            sameSite: "none",
            maxAge: 7 * 24 * 60 * 60 * 1000
        })
        return res.status(201).json(newUser)
    } catch (error) {
        return res.status(500).json({ message: `signup error ${error}` })
    }
}

// login controller
export const login = async (req, res) => {
    try {
        const { email, password } = req.body
        // simple validation to check the fields are present
        if (!email || !password) {
            return res.status(400).json({ message: "Please fill in all fields" })
        }

        // trying to find out the user through his/her mail
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(400).json({ message: "User does not exist" })
        }
        // then we will check if the password matches or not
        const isMatch = await bcrypt.compare(password, user.password)
        if (!isMatch) {
            return res.status(400).json({ message: "Invalid password" })
        }
        // next we have to generate the token
        const token = await genToken(user._id)
        // now we have to parse the token in cookie
        res.cookie("token", token, {
            httpOnly: true,
            secure: true,
            sameSite: "none",
            maxAge: 7 * 24 * 60 * 60 * 1000
        })

        return res.status(200).json({
            message: `Welcome Back,${user.name}!`,
            user
        })


    } catch (error) {
        return res.status(500).json({ message: `login error ${error}` })
    }
}

export const logout = async (req, res) => {
    try {
        res.clearCookie("token")
        return res.status(200).json({ message: "Logged out successfully" })
    } catch (error) {
        return res.status(500).json({
            message: `logout error :${error.message || error}`
        })
    }
}