
export type MessageStatus = "SENT"|"DELIVERED"|"SEEN"
export class Message{
    constructor(
        public readonly id:string,
        public readonly conversationId:string,
        public readonly senderId:string,
        public readonly content:string,
        public readonly createdAt:Date =new Date(),
        public status:MessageStatus="SENT"
    ){
        if(!content||!content.trim()){
            throw new Error("Message content cannot be empty")
        }
    }
}