import { IUserRepository } from "../../repositories/IUserRepository.js";
import { AuthService } from "../../../application/services/AuthService.js";


export class LoginUser{
    constructor(private userRepository:IUserRepository,private authService:AuthService){}


   async execute(email:string,password:string){
    const user = await this.userRepository.findByEmail(email)
    if(!user){
        throw new Error("Invalid credentials")
    }
    const isPasswordValid=await this.userRepository.comparePassword(user.id,password)
    if(!isPasswordValid){
        throw new Error("Invalid credentials")
    }

    const accessToken = this.authService.generateAccessToken(user.id)
    const refreshToken = this.authService.generateRefreshToken(user.id)
    return {
        accessToken,
        refreshToken,
        user:{
            id:user.id,
            email:user.email
        }
    }
   }


}