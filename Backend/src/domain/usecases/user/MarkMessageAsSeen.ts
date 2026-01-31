import { IMessageRepository } from "../../repositories/IMessageRepository.js"

export class MarkMessageAsSeen{
    constructor(private messageRepository:IMessageRepository){}
    async execute(messageId:string):Promise<void>{
        await this.messageRepository.updateStatus(messageId,"SEEN")
    }
}