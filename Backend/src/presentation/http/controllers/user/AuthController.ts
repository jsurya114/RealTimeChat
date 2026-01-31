import { Request,Response } from "express";
import { LoginUser } from "../../../../domain/usecases/user/LoginUser.js";
import { HttpStatus } from "../../../../config/httpStatus.js";
import { RegisterUser } from "../../../../domain/usecases/user/RegisterUser.js";
import { RefreshToken } from "../../../../domain/usecases/user/RefreshToken.js";


export class AuthController{
    constructor(private loginUser:LoginUser,private registerUser:RegisterUser,private refreshToken:RefreshToken){}
    loginHandler=async(req:Request,res:Response)=>{
        try {
           const {email,password}=req.body
           if(!email||!password){
            return res.status(HttpStatus.BAD_REQUEST).json({message:"Email and password are required"})
           } 
           const result = await this.loginUser.execute(email,password)
           return res.status(HttpStatus.OK).json(result)
        } catch (error:any) {
            res.status(HttpStatus.UNAUTHORIZED).json({message:error.message})
        }
    }
    registerHandler=async(req:Request,res:Response)=>{
        try {
            const {name,email,password}=req.body
            if(!name||!email||!password){
                return res.status(HttpStatus.BAD_REQUEST).json({message:"All fields are required"})
            }
            const user = await this.registerUser.execute(name,email,password)
            return res.status(HttpStatus.CREATED).json({id:user.id,email:user.email})
        } catch (error:any) {
             res.status(HttpStatus.BAD_REQUEST).json({message:error.message})
        }
    }
    refreshTokenHandler=async(req:Request,res:Response)=>{
        try {
            const {refreshToken}=req.body
            const result = await this.refreshToken.execute(refreshToken)
            return res.status(HttpStatus.OK).json(result)
        } catch (error:any) {
            res.status(HttpStatus.UNAUTHORIZED).json({message:error.message})
        }
    }

}