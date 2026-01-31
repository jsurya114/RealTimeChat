import { Message } from "../entities/Message.js";

export interface IMessageRepository{
    save(message:Message):Promise<void>
    findByConversationId(conversationId:string):Promise<Message[]>
    deleteById(messageId:string):Promise<void>
    updateStatus(messageId:string,status:"DELIVERED"|"SEEN"):Promise<void>
}