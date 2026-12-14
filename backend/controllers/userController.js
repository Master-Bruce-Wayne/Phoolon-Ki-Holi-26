import { User } from "../models/userModel.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

// completed logic (working)
export const register = async(req,res)=> {
    try {
        const {name, email, phone, password, confirmPassword} = req.body;
        // console.log("req body: ",req.body);
        if(!name || !phone || !password || !confirmPassword) {
            return res.status(400).json({success:false, message:"All fields are required"});
        }

        if(password !== confirmPassword){
            return res.status(400).json({success:false, message:"Password do not match"});
        }

        const user = await User.findOne({phone});
        if(user) {
            return res.status(400).json({success:false, message:"Phone number is already registered! Please try logging in"});
        }

        const hashedPassword = await bcrypt.hash(password,10);
        await User.create({
            name,email,phone,password:hashedPassword
        });
        return res.status(201).json({
            message:"Account created successfully.",
            success:true
        })
    } catch(err) {
        if (err.code === 11000) {
            return res.status(409).json({success:false, message:"An account with these details already exists."});
        }
        return res.status(500).json({success:false, message:"Account creation is unavailable. Please try again."});
    }
};

// completed logic (working)
export const login = async(req,res) => {
    try{
        const {phone,password} = req.body;
        // console.log("req body: ",req.body);
        if(!phone || !password) {
            return res.status(400).json({success:false, message:"All fields are required"});
        };

        const user = await User.findOne({phone});
        if(!user) {
            return res.status(400).json({
                message:"Incorrect phone number or password",
                success:false
            })
        };

        const isPasswordMatch = await bcrypt.compare(password,user.password);
        if(!isPasswordMatch) {
            return res.status(400).json({
                message:"Incorrect phone number or password",
                success:false
            })
        };
        const tokenData={
            userId:user._id
        };
        const token = await jwt.sign(tokenData, process.env.JWT_SECRET_KEY, {expiresIn:'1d'});

        return res.status(200).cookie("token", token, {
            maxAge:1*24*60*60*1000, httpOnly:true, sameSite:'strict'
        }).json({
            success:true,
            _id:user._id,
            name: user.name,
            phone:user.phone,
            email:user.email,
        });

    } catch(err) {
        return res.status(500).json({success:false, message:"Sign-in is unavailable. Please try again."});
    }
}

// completed logic (working)
export const logout = async(req,res) => {
    try {
        return res.status(200).cookie("token","", {maxAge:0}).json({
            success:true,
            message:"Logged out successfully!"
        })
    } catch(err) {
        return res.status(500).json({success:false, message:"Sign-out is unavailable. Please try again."});
    }
}