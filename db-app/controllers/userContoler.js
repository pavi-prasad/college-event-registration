
import UserModel from "../models/userModel.js";
import bcrypt from "bcryptjs";
import dotenv from 'dotenv'
import jwt from 'jsonwebtoken'

dotenv.config()

export const registerUser = async(req,res) => {
    const {username,email,password} = req.body
if(!username || !email  || !password){
    return res.json({error:"Enter all fields"})
}
const userwithusername = await UserModel.findOne({username})
if(userwithusername){
    return res.json({error:"User with this username already exists"})
}
const userwithemail = await UserModel.findOne({email})
if(userwithemail){
    return res.json({error:"User with this email is already registered"})
}

const hashpassword = await bcrypt.hash(password,10)

const newUser = await UserModel.create({
    username,
    email,
    password:hashpassword,
    
})

res.status(201).json({messege:"User registered successfully",newUser})

}

export const loginUser = async (req,res) => {
    const {email,password} =req.body
    if(!password || !email){
        return res.json({error:"Enter all fields"})
    }
    const user = await UserModel.findOne({email})

    if(!user){
        return res.json({error : "This user is already registered"})
    }

    const verified = await bcrypt.compare(password,user.password)

    if(!verified){
        return res.json({error:"Invalid credentials"})
    }

    const token = jwt.sign({userId:user._id},process.env.JWT_SECRET)

    res.json({messege:"Login succesfull",token,user:{username:user.username,email:user.email,role:user.role}})
}
export const getEventDetails = async(req,res) =>{
    res.json({user:req.user})
}


export const getAdminpage = async (req,res) => {
    return res.json({message:"Admin access provided"})
}