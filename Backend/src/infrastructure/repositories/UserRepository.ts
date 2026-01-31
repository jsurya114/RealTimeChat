import { IUserRepository } from "../../domain/repositories/IUserRepository.js";
import { User } from "../../domain/entities/User.js";
import { UserModel } from "../database/models/UserModel.js";
import bcrypt from "bcryptjs";

export class UserRepository implements IUserRepository{
    async findById(id: string): Promise<User | null> {
        const user = await UserModel.findById(id)
        if(!user) return null

        return new User(
            user._id.toString(),
            user.name,
            user.email,
            user.role,
            user.profileImage

        )
    }
    async findByEmail(email: string): Promise<User | null> {
        const user = await UserModel.findOne({email})
        if(!user) return null
        
        return new User(
            user._id.toString(),
            user.name,
            user.email,
            user.role,
            user.profileImage
        )
    }

    async findAdmin(): Promise<User | null> {
        const admin = await UserModel.findOne({role:"ADMIN"})
        if(!admin) return null
        return new User(
            admin._id.toString(),
            admin.name,
            admin.email,
            admin.role,
            admin.profileImage
        )
    }

    async save(user: User): Promise<void> {
        await UserModel.findByIdAndUpdate(
            user.id,{
                name:user.name,
                email:user.email,
                role:user.role,
                profileImage:user.profileImage
            },
            {upsert:true}
            
        )
    }
    async comparePassword(userId: string, plainPassword: string): Promise<boolean> {
        const user = await UserModel.findById(userId).select("password")
        if(!user) return false
        return bcrypt.compare(plainPassword,user.password)
    }
}