import { IConversationRepository } from "../../domain/repositories/IConversationRepository.js";
import { Conversation } from "../../domain/entities/Conversation.js";
import { ConversationModel } from "../database/models/ConversationModel.js";

export class ConversationRepository implements IConversationRepository{
    async findById(id: string): Promise<Conversation | null> {
        const conversation = await ConversationModel.findById(id).lean()
        if(!conversation) return null

        return new Conversation(
            conversation._id.toString(),
            conversation.participantIds.map((id)=>id.toString()),
            conversation.createdAt
        )
    }
    async findByParticipants(participantIds: string[]): Promise<Conversation | null> {
         const conversation = await ConversationModel.findOne({
            participantIds:{$all:participantIds,$size:participantIds.length},
         }).lean()
         if(!conversation) return null

         return new Conversation(
            conversation._id.toString(),
            conversation.participantIds.map((id)=>id.toString()),
            conversation.createdAt
         )
    }
    async save(conversation: Conversation): Promise<void> {
        await ConversationModel.findByIdAndUpdate(
            conversation.id,
            {
                participantIds:conversation.participantIds,
            },
            {upsert:true}
        )
    }
    async findAll(): Promise<Conversation[]> {
        const conversations=await ConversationModel.find().lean()

        return conversations.map(
            (conv)=>
                new Conversation(
                    conv._id.toString(),
                    conv.participantIds.map((id)=>id.toString()),
                    conv.createdAt
                )
            
        )
    }
}