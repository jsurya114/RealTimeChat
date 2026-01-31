export class Conversation{
    constructor(
        public readonly id:string,
        public readonly participantIds:string[],
        public readonly createdAt:Date= new Date()
    ){
     if(participantIds.length<2){
         throw new Error("Conversation must have at least two participants")
     }
    }
}