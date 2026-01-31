import mongoose,{Schema,Document,Types} from "mongoose";
export interface ConversationDocument extends Document{
    participantIds:Types.ObjectId[],
    createdAt:Date
}

const ConversationSchema = new Schema<ConversationDocument>(
    {
        participantIds:[
          { 
             type:Schema.Types.ObjectId,
            ref:"User",
            required:true
        }

        ]
    },
    {timestamps:true}
)
export const ConversationModel = mongoose.model<ConversationDocument>("Conversation",ConversationSchema)