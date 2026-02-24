import jwt from "jsonwebtoken";
import { User } from "../models/user.model";

const isAuthenticated = (req, res, next) => {
    try {
        const token =req.cookies.token;
        if(!token){
            return res.status(401).json({
                message:"unuthorized",
                success:false,
            });
        }

        const decode = jwt.verify(token,process.env.SECRET_KEY);

        if(!decode){
            return res.status(401).json({
                message:"invalid token",
                success:false
            });
        }

        req.id=decode.userId;
        next();
    }
    catch (error) {
        console.log(error);
    }
};

export default isAuthenticated;

    
