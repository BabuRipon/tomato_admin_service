import { Document } from 'mongodb';
import jwt,{JwtPayload} from 'jsonwebtoken';
import { NextFunction, Request, Response } from 'express';

import TryCatch from "./TryCatch.js"

export interface Iuser extends Document{
    _id: string,
    name: string,
    email:string,
    image?:string,
    role?:string
}

export interface AuthenticateRequest extends Request {
    user?: Iuser
}

export const isAuth = async (req: AuthenticateRequest, res: Response, next: NextFunction): Promise<void> =>{
    try{
        const authHeader = req.headers.authorization;
        if(!authHeader || !authHeader.startsWith('Bearer ')){
            res.status(401).json({
                message: 'please login - no auth header'
            })
            return;
        }

        const token = authHeader.split(' ')[1];
        if(!token){
            res.status(401).json({
                message: 'please login - token missing.'
            })
            return;
        }

        const decodedValue = jwt.verify(token, process.env.JWT_SECRET as string) as JwtPayload;
        if(!decodedValue || !decodedValue?.user){
            res.status(401).json({
                message: 'invalid token.'
            })
            return;
        }

        req.user = decodedValue.user;
        next();
    }
    catch(error){
        res.status(500).json({
            message: 'please login - jwt error'
        })
    }
}

export const isAdmin = async (req: AuthenticateRequest, res: Response, next: NextFunction) => {
    try{
        const user = req.user;
        if(!user){
            return res.status(401).json({
                message: 'Please login'
            })
        }
        
        if(user?.role !== 'Admin'){
            return res.status(403).json({
                message: 'access denied'
            })
        }

        next();
    }
    catch(error:any){
        res.status(401).json({
            message: 'Please login'
        })
    }
}
