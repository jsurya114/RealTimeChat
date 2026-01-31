import { IUserRepository } from "../../repositories/IUserRepository.js";
import { User } from "../../entities/User.js";
import crypto from "crypto"


export class RegisterUser{
    constructor(private userRepository:IUserRepository){}

    async execute(name:string,email:string,password:string):Promise<User>{
        const existingUser = await this.userRepository.findByEmail(email)
        if(existingUser){
            throw new Error("User already exists")
        }
        const user = new User(
            crypto.randomUUID(),
            name,
            email,
            "USER",
            password
        )
        await this.userRepository.save(user)
        return user
    }
}