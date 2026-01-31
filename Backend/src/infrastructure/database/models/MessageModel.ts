    import mongoose,{Schema,Document,Types} from "mongoose";
import { MessageStatus } from "../../../domain/entities/Message.js";
    export interface MessageDocument extends Document{
        conversationId:Types.ObjectId
        senderId:Types.ObjectId
        content:string
        status:MessageStatus
        createdAt:Date
       

    }

    const MessageSchema = new Schema<MessageDocument>(
        {
            conversationId:{
                type:Schema.Types.ObjectId,
                ref:"Conversation",
                required:true,
            },
           senderId:{
            type:Schema.Types.ObjectId,
            ref:"User",
            required:true,
           },
            content:{type:String,required:true},
            status:{type:String,enum:["SENT","DELIVERED","SEEN"],default:"SENT"}

        },
        {timestamps:true}
    )

    export const MessageModel = mongoose.model<MessageDocument>("Message",MessageSchema)