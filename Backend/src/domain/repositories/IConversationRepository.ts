import { Conversation } from "../entities/Conversation.js";

export interface IConversationRepository{
    findById(id:string):Promise<Conversation|null>
    findByParticipants(participantIds:string[]):Promise<Conversation|null>
    save(conversation:Conversation):Promise<void>
    findAll():Promise<Conversation[]>
}