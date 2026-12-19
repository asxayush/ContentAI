import { prisma } from "../lib/db.js"
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'


const generatedToken = (userId, res) => {
    const token = jwt.sign({ userId }, process.env.JWT_SECRET, { expiresIn: "7d" })
    console.log(token);

    res.cookie("token", token, {
        httpOnly: true,
        secure: false,
        sameSite: "strict",
        maxAge: 7 * 24 * 60 * 60 * 1000
    })
}

export const createUser = async (req, res) => {
    try {
        const { name, email, password } = req.body ?? {}

        if (
            typeof name !== "string" ||
            typeof email !== "string" ||
            typeof password !== "string" ||
            !name.trim() ||
            !email.trim() ||
            !password
        ) {
            return res.status(400).json({ message: "all fields are required" })
        }

        if (password.length < 8) {
            return res.status(400).json({ message: "password must be at least of 8 char" })
        }

        const normalizedEmail = email.trim().toLowerCase()

        const existingUser = await prisma.user.findUnique({
            where: {
                email: normalizedEmail
            }
        })

        if (existingUser) {
            return res.status(409).json({ success: false, message: "email already exist" })
        }

        const hashedPassword = await bcrypt.hash(password, 10)

        const user = await prisma.user.create({
            data: {
                name: name,
                email: normalizedEmail,
                password: hashedPassword,
            },
            select: {
                id: true,
                name: true,
                email: true,
                createdAt: true
            }
        })

        generatedToken(user.id, res)

        return res.status(201).json({
            success: true,
            message: "registeration successfull",
            user
        })
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "failed to create user" })

    }
}

export const login = async (req, res) => {
    try {
        const { email, password } = req.body ?? {}

        if (typeof email !== "string" || typeof password !== "string" || !email.trim() || !password) {
            return res.status(400).json({
                success:false,
                message:"email and password are required"
            })
        }

        const user = await prisma.user.findUnique({
            where: {
                 email: email.trim().toLowerCase()
            }
        })
        
        if(!user){
            return res.status(404).json({
                success: false,
                message: "invalid email"
            })
        }

        const checkPassword = await bcrypt.compare(password, user.password)

        if(!checkPassword){
                return res.status(404).json({
                success: false,
                message: "invalid password"
            })
        }

        generatedToken(user.id, res)

        return res.status(200).json({
            success: true, message: "login successfully",
            user:{
                id: user.id,
                name: user.name,
                email: user.email,
                createdAt: user.createdAt
            }
        })

    } catch (error) {
        console.log(error);
        return res.status(500).json({success: false, message: "failed to login user"})
    }
}

export const logout = async (req, res ) => {
    res.clearCookie("token", {
        httpOnly: true,
        secure: false,
        sameSite: "strict",        
    })

    return res.status(200).json({success: true, message: "logout successfully"})
}

export const getCurrentUser = async (req, res ) => {
    try {
        const user = await prisma.user.findUnique({
            where: {
                id: req.userId
            },
            select: {
                name:  true,
                email: true,
                id: true,
                createdAt: true
            }
        })

        if(!user){
            return res.status(404).json({success: "false", message: "user not found"})
        }

        return res.status(401).json({success: "true",user})
    } catch (error) {
        console.log(error);
        return res.status(500).json({success:false, message: "Failed to get current user"})
    }
}