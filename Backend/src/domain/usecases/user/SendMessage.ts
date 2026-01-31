import crypto from "crypto"
import { IMessageRepository } from "../../repositories/IMessageRepository.js"
import { IConversationRepository } from "../../repositories/IConversationRepository.js"
import { Message } from "../../entities/Message.js"

export class SendMessage{
    constructor(
        private messageRepository:IMessageRepository,
        private conversationRepository:IConversationRepository
    ){}

    async execute(
        conversationId:string,
        senderId:string,
        content:string
    ):Promise<Message>{
        if(!content ||!content.trim()){
            throw new Error("Message content cannot be empty")
        }
        const conversation = await this.conversationRepository.findById(conversationId)
        if(!conversation){
            throw new Error("Conversation not found")
        }
        const message = new Message(
            crypto.randomUUID(),
            conversationId,
            senderId,
            content
        )
        await this.messageRepository.save(message)
        return message
    }
}