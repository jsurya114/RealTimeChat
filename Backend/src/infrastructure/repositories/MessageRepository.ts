import { IMessageRepository } from "../../domain/repositories/IMessageRepository.js";
import { Message } from "../../domain/entities/Message.js";
import { MessageModel } from "../database/models/MessageModel.js";

export class MessageRepository implements IMessageRepository{
    async save(message: Message): Promise<void> {
        await MessageModel.create({
            conversationId:message.conversationId,
            senderId:message.senderId,
            content:message.content,
            status:message.status
        })
    }

    async findByConversationId(conversationId: string): Promise<Message[]> {
        const messages = await MessageModel.find({conversationId}).sort({createdAt:-1}).lean()

       return messages.map(
        (msg)=>
            new Message(
                msg._id.toString(),
                msg.conversationId.toString(),
                msg.senderId.toString(),
                msg.content,
                msg.createdAt,
                msg.status
            )
       )
    }

    async deleteById(messageId: string): Promise<void> {
        await MessageModel.findByIdAndDelete(messageId)
    }
    async updateStatus(
        messageId:string,
        status:"DELIVERED"|"SEEN"
    ):Promise<void>{
        await MessageModel.findByIdAndUpdate(messageId,{status})
    }
    
}