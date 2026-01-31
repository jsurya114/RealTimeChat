import { Request,Response } from "express";
import { SendMessage } from "../../../../domain/usecases/user/SendMessage.js";
import { CreateConversation } from "../../../../domain/usecases/user/CreateConversation.js";
import { HttpStatus } from "../../../../config/httpStatus.js";

export class ChatController{
    constructor(private sendMessage:SendMessage,private createConversation:CreateConversation){}

    sendMessageHandler=async(req:Request,res:Response)=>{
        try {
            const {conversationId,content}=req.body
            const senderId=(req as any).user.id
            const message = await this.sendMessage.execute(
                conversationId,senderId,content
            )
            res.status(HttpStatus.CREATED).json(message)
        } catch (error:any) {
            res.status(HttpStatus.UNAUTHORIZED).json({message:error.message})
        }
    }

    createConversationHandler=async(req:Request,res:Response)=>{
        try {
           const {participantIds}=req.body
           const conversation =await this.createConversation.execute(participantIds)

           res.status(HttpStatus.CREATED).json(conversation)
        } catch (error:any) {
           res.status(HttpStatus.UNAUTHORIZED).json({message:error.message}) 
        }
    }
}