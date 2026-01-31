A scalable real-time chat backend built with Node.js, TypeScript, MongoDB, Socket.io, and Clean Architecture principles.

This project supports authentication, real-time messaging, presence, typing indicators, read receipts, and last-seen tracking.

🚀 Features
🔐 Authentication

User Registration

User Login

JWT Access Token & Refresh Token

Secure protected routes

💬 Chat

One-to-one conversations

Real-time messaging using Socket.io

Conversation-based rooms

🟢 Presence

Online / Offline status

Real-time presence updates

✍️ Typing Indicator

Shows when a user is typing

Conversation-scoped

👁️ Read Receipts

Message status lifecycle:

SENT

DELIVERED

SEEN

Real-time updates

🕒 Last Seen

Stores last active timestamp

Updates on socket disconnect

🧱 Architecture

Clean Architecture

Domain-driven design

Separation of concerns

Scalable & maintainable structure

🏗️ Tech Stack

Node.js

TypeScript

Express

MongoDB Atlas

Mongoose

Socket.io

JWT

bcrypt

Clean Architecture

📂 Project Structure
backend/
├── src/
│   ├── domain/
│   │   ├── entities/
│   │   ├── repositories/
│   │   └── usecases/
│   │
│   ├── application/
│   │   └── services/
│   │
│   ├── infrastructure/
│   │   ├── database/
│   │   ├── repositories/
│   │   └── socket/
│   │
│   ├── presentation/
│   │   └── http/
│   │       ├── controllers/
│   │       ├── routes/
│   │       └── middlewares/
│   │
│   ├── config/
│   ├── app.ts
│   └── server.ts
│
├── .env
├── tsconfig.json
├── package.json
└── README.md

⚙️ Environment Variables

Create a .env file in the backend root:

PORT=3000

MONGO_URI=mongodb+srv://<username>:<password>@cluster0.mongodb.net/realtimechat

JWT_ACCESS_SECRET=your_access_secret
JWT_REFRESH_SECRET=your_refresh_secret

🧪 Installation & Setup
1️⃣ Clone the repository
git clone https://github.com/your-username/realtime-chat-backend.git
cd realtime-chat-backend/backend

2️⃣ Install dependencies
npm install

3️⃣ Run development server
npm run dev


Server will start at:

http://localhost:3000

🔌 Socket.io Authentication

Socket connection requires a valid access token:

const socket = io("http://localhost:3000", {
  auth: {
    token: ACCESS_TOKEN,
  },
});

📡 Socket Events
Client → Server
Event	Payload
join_conversation	{ conversationId }
send_message	{ conversationId, content }
typing_start	{ conversationId }
typing_stop	{ conversationId }
message_seen	{ messageId, conversationId }
Server → Client
Event	Payload
new_message	Message
user_online	{ userId }
user_offline	{ userId, lastSeenAt }
user_typing	{ userId }
user_stop_typing	{ userId }
message_seen_update	{ messageId }
🧠 Design Principles

Domain Layer has no framework dependencies

Infrastructure Layer handles DB & sockets

Use Cases contain business logic

Controllers handle HTTP only

Socket layer handles real-time orchestration

Password hashing & comparison handled in repositories

JWT logic isolated in services

📈 Future Enhancements

Group chats

Media messages

Message pagination

Redis for socket scaling

Admin monitoring dashboard

Push notifications

👨‍💻 Author

Jayasurya
Backend Developer | MERN Stack
Clean Architecture • Real-time Systems

⭐ Final Note

This project is built with production-grade architecture and is suitable for:

Portfolio

Interviews

Real-world scaling
