import { Server } from "socket.io";
import { createServer } from "http";
import { AuthService } from "../../application/services/AuthService.js";
import { SendMessage } from "../../domain/usecases/user/SendMessage.js";
import { MessageRepository } from "../repositories/MessageRepository.js";
import { ConversationRepository } from "../repositories/ConversationRepository.js";
import { MarkMessageAsSeen } from "../../domain/usecases/user/MarkMessageAsSeen.js";

const onlineUsers = new Map<string,string>()
export const initSocket=(httpServer:ReturnType<typeof createServer>)=>{
    const io=new Server(httpServer,{
        cors:{
            origin:"*",
            methods:["GET","POST"]
        }
    })

    const authService=new AuthService()

    const messageRepository=new MessageRepository()
    const conversationRepository = new ConversationRepository()
    const sendMessageUseCase=new SendMessage(messageRepository,conversationRepository)
    const markMessageAsSeen=new MarkMessageAsSeen(messageRepository)
    io.use((socket,next)=>{
        try {
            const token = socket.handshake.auth?.token
            if(!token){
                return next(new Error("Authentication token missing"))
            }
        const payload = authService.verifyAccessToken(token);

      // attach user to socket
      (socket as any).user = { id: payload.id };
                next()
        } catch (error:any) {
            next(new Error("Invalid or expired token"))
        }
    })

    io.on("connection",(socket)=>{
        const userId = (socket as any).user.id

        onlineUsers.set(userId,socket.id)
        console.log("User connected:",userId)

        socket.broadcast.emit("user_online",{userId})

       socket.join(userId)

       socket.on("join_conversation",({conversationId})=>{
        socket.join(conversationId)
        console.log(`User ${userId} joined room ${conversationId}`)
       })

       socket.on("send_message",async({conversationId,content})=>{
        try {
            const message=await sendMessageUseCase.execute(conversationId,userId,content)
            io.to(conversationId).emit("new_message",message)
        } catch (error:any) {
            socket.emit("error_message",{message:error.message})
        }
       })
       socket.on("message_seen",async({messageId,conversationId})=>{
        try {
            await markMessageAsSeen.execute(messageId)
            socket.to(conversationId).emit("message_seen_update",{
                messageId
            })
        } catch (error:any) {
            socket.emit("error_message", { message: error.message })
        }
       })
       
        socket.on("typing_start",({conversationId})=>{
            socket.to(conversationId).emit("user_typing",{
                conversationId,
                userId
            })
        })
        socket.on("typing_stop",({conversationId})=>{
            socket.to(conversationId).emit("user_stop_typing",{
                conversationId,
                userId
            })
        })


        socket.on("disconnect",()=>{
            onlineUsers.delete(userId)
            console.log("User Disconnected",userId)
            socket.broadcast.emit("user_offline",{userId})
        })

    })
    return io
}