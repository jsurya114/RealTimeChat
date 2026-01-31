import mongoose,{Schema,Document} from "mongoose";

export interface UserDocument extends Document{
    name:string,
    email:string,
    password:string,
    profileImage?:string,
    role:"ADMIN"|"USER"
}


const UserSchema = new Schema<UserDocument>(
    {
        name:{type:String, required:true},
        email:{type:String,required:true,unique:true},
        password:{type:String,required:true},
        role:{
            type:String,
            enum:["ADMIN","USER"],
            required:true

        },
        profileImage:{
            type:String,
            default:null
        }
    },
    {timestamps:true}
)
export const UserModel = mongoose.model<UserDocument>("User",UserSchema)