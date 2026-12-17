import jwt from 'jsonwebtoken';
import config from '../config/config.js';
import UserModel from '../models/user.js';

const AuthMiddleware = async (req,res,next)=>{
   try{
       const authHeader = req.headers.authorization;

       if (!authHeader || !authHeader.startsWith("Bearer ")) {
           return res.status(401).json({
               success: false,
               message: "Token not found"
           });
       }

       const token = authHeader.split(" ")[1];

       const decode = jwt.verify(token, config.SECRET);

       const user = await UserModel.findById(decode.id);

       if (!user) {
           return res.status(404).json({
               success: false,
               message: "User not found"
           });
       }

       req.user = user;
       next();
   }
    catch (error) {
        return res.status(401).json({
            success: false,
            message: "Invalid token"
        });
    }
}

export default AuthMiddleware;

