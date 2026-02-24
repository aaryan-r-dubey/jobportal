import { User } from "../models/user.model.js";

import bcrypt from "bcryptjs";

import jwt from "jsonwebtoken";

export const register = async (req, res) => {
    try {
        const { fullname, email, phone, password, role } = req.body;
        if (!fullname || !email || !phone || !password || !role) {
            return res.status(400).json({ message: "All fields are required", success: false });
        };
        const user = await User.findOne({ email });
        if (user) {
            return res.status(400).json({ message: "User already exists", success: false });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        await User.create({ fullname, email, phone, password: hashedPassword, role });

        return res.status(201).json({ message: "account created successfully", success: true });


    }
    catch (error) {
        console.error(error);
    }

};

export const login = async (req, res) => {
    try {
        const { email, password, role } = req.body;

        if (!email || !password || !role) {
            return res.status(400).json({
                message: "All fields are required",
                success: false
            });
        };

        let user = await User.findOne({ email });

        if (!user) {
            return res.status(400).json({
                message: "incorrect email or password",
                success: false
            });
        }

        const isPasswordMatch = await bcrypt.compare(password, user.password);

        if (!isPasswordMatch) {
            return res.status(400).json({
                message: "incorrect email or password",
                success: false
            });
        };

        // check role correct or not 

        if (role != user.role) {
            return Response.status(400).json({
                message: "account does not exist with current role",
                success: false
            });
        }

        const tokenData = { userId: user._id, }

        const token = await jwt.sign(tokenData, process.env.SECRET_KEY, { expiresIn: "1d" });

        user = {
            fullname: user.fullname,
            email: user.email,
            phone: user.phoneNumber,
            role: user.role,
            profile: user.profile,
        }

        return res.status(200).cookie("token", token, { maxAge: 1 * 40 * 60 * 1000, httpOnly: true, sameSite: "strict" }).json({
            message: `welcome back ${user.fullname}`,
            success: true,
            user,
        })

    }


    catch (error) {
        return res.status(500).json({
            message: "something went wrong",
            success: false,
        });
    }
};


export const logout = async (req, res) => {
    try {
        return res.status(200).cookie("token", "", { maxAge: 0 }).json({
            message: "logged out successfully",
            success: true,
        });

    }
    catch (error) {
    }
}

export const update = async (req, res) => {
    try {
        const { fullname, email, phoneNumber, bio, skills } = req.body;
        const file = req.file;

        if (!fullname || !email || !phoneNumber || !bio || !skills) {
            return res.status(400).json({ message: "All fields are required", success: false });
        };

        //clooudinary will come here later

        const skillsArray = skills.split(",");

        const userId = req.id;

        let user = await User.findById(userId);

        if (!user) {
            return res.status(404).json({ message: "user not found", success: false });
            success: false;
        }

        //update data

        user.fullname = fullname;
        user.email = email;
        user.phoneNumber = phoneNumber;
        user.profile.bio = bio;
        user.profile.skills = skillsArray;

        //resume will come here later

        await user.save();


        user = {
            fullname: user.fullname,
            email: user.email,
            phone: user.phoneNumber,
            role: user.role,
            profile: user.profile,
        }

        return res.status(200).json({
            message: "profile updated successfully",
            success: true,
            user,
        }); 
        


    }
    catch (error) {
        console.error(error);
    }
}

