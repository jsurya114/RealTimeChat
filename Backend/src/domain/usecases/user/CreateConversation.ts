import { IConversationRepository } from "../../repositories/IConversationRepository.js";
import { Conversation } from "../../entities/Conversation.js";
import crypto from "crypto";


export class CreateConversation{
    constructor(private conversationRepository:IConversationRepository){}

    async execute(participantIds:string[]):Promise<Conversation>{
        if(participantIds.length<2){
            throw new Error("Conversation requires at least two users")
        }
        const existing = await this.conversationRepository.findByParticipants(participantIds)
        if(existing){
            return existing
        }
        const conversation = new Conversation(
            crypto.randomUUID(),
            participantIds
        )
        await this.conversationRepository.save(conversation)

        return conversation
        
    }
}
