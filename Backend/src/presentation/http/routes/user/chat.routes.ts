import { Router } from "express";
import { ChatController } from "../../controllers/user/ChatController.js";

import { UserRepository } from "../../../../infrastructure/repositories/UserRepository.js";
import { MessageRepository } from "../../../../infrastructure/repositories/MessageRepository.js";
import { ConversationRepository } from "../../../../infrastructure/repositories/ConversationRepository.js";

import { SendMessage } from "../../../../domain/usecases/user/SendMessage.js";
import { CreateConversation } from "../../../../domain/usecases/user/CreateConversation.js";

const router = Router()

//repos
const userRepository = new UserRepository()
const messageRepository=new MessageRepository()
const conversationRepository=new ConversationRepository()

//use cases
const sendMessage=new SendMessage(
    messageRepository,
    conversationRepository
)

const createConversation=new CreateConversation(
    conversationRepository
)

//controller
const chatController = new ChatController(
    sendMessage,
    createConversation
)

router.post("/conversation",chatController.createConversationHandler)
router.post("/message",chatController.sendMessageHandler)

export default router