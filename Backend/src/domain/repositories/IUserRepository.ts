import { User } from "../entities/User.js";

export interface IUserRepository{
    findById(id:string):Promise<User|null>
    findByEmail(email:string):Promise<User|null>
    findAdmin():Promise<User|null>
    save(user:User):Promise<void>
    comparePassword(
        userId:string,plainPassword:string
    ):Promise<boolean>
}