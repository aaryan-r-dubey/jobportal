import {User} from "../models/user.model.js";

import bcrypt from "bcryptjs";

export const register = async(req,res)=>{
    try {
         const {fullname,email,phone,password,role}=req.body;
         if(!fullname || !email || !phone || !password || !role){
            return res.status(400).json({message:"All fields are required",success:false});
            };
            const user =await User.findOne({email});
            if(user){
                return res.status(400).json({message:"User already exists",success:false});
            }

            const hashedPassword = await bcrypt.hash(password,10);

            await User.create({fullname,email,phone,password:hashedPassword,role});

            
    }
    catch (error){
        
    }

};

export const login = async(req,res)=>{
    try {
        const {email,password,role}=req.body;

        if(!email || !password || !role){
            return res.status(400).json({
                message:"All fields are required",
                success:false
            });
    };

    const user = await User.findOne({email});

    if(!user){
        return res.status(400).json({
            message:"incorrect email or password",
            success:false
        });
    }

}
    

    catch(error){

    }
};

