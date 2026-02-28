# Discord Clone Architecture Overview

![Architectural design](./architecture_diagram.png)

## Component Breakdown

### 1. **Frontend (Next.js + React + Tailwind CSS)**

**Role**:  
- The **frontend** is what the user interacts with. It handles all the visuals: showing channels, messages, and user profiles. It's built using **Next.js** for page routing and **React** for creating interactive UI components, like chat boxes and buttons. **Tailwind CSS** is used to style everything with utility-first classes for a fast and responsive design.
- It also handles **real-time updates** via **Socket.io**, keeping everything live. For example, when someone sends a new message in a chat, it appears immediately on everyone else’s screen without needing to reload.

---

### 2. **API Server (Next.js API Routes)**

**Role**:  
- The **API Server** takes care of all the requests from the frontend, including handling user logins, fetching chat messages, saving new messages, and managing user profiles. It’s built using **Next.js API routes**
- It also manages **authentication** via **NextAuth.js**, making sure only logged-in users can access certain features.
- It communicates with the **MySQL database** (via **Prisma ORM**) to store and retrieve data, like user info and messages.

**Example**:  
When you send a message, the API server first saves it to the database and then tells the **Socket.io server** to broadcast the message to all users in that channel in real-time.

---

### 3. **Socket.io Server (Real-Time Messaging)**

**Role**:  
- The **Socket.io server** is in charge of real-time communication. When you send a message, the Socket.io server makes sure all users connected to that chat room see it immediately.
- It handles events like joining a channel, sending/receiving messages, typing indicators, and presence updates (showing who’s online).

**How It Connects**:
- It gets messages from the **API Server** and then broadcasts them to all connected clients.
- The **Frontend** connects to the Socket.io server to receive updates in real-time. When a new message is sent in a channel, the frontend is notified, and it updates the chat UI instantly.

**Example**:  
If someone sends a message in a channel, the Socket.io server immediately pushes that message to everyone else in the channel, so they see it without having to refresh.

---

### 4. **Authentication Service**

**Role**:  
- **Authentication** takes care of all the login and user session management. It supports multiple authentication methods like email/password, OAuth (Google, GitHub), and even custom providers if needed. It ensures that only authenticated users can perform certain actions, like posting messages or joining private channels.
- It also helps manage the user’s session, so they don’t have to log in again every time they reload the app.

---

### 5. **MySQL Database**

**Role**:  
- The **MySQL database** is where all the data gets stored. It holds things like user accounts, messages, channels, and which users belong to which channels. Since this is a relational database, it has tables for users, channels, messages, and the relationships between them.

**Example**:  
When a user joins a new channel, the API server will update the database to reflect this new relationship, saving it in the **user_channels** table.

---

### 6. **Prisma ORM (Database Management)**

**Role**:  
- **Prisma ORM** is acting as a bridge between the **API Server** and the **MySQL database**. It simplifies database operations by providing a type-safe query builder. Instead of writing raw SQL, the API server uses Prisma to interact with the database in a safer, easier way.


**Example**:  
When you send a message, the API server calls Prisma to save the message to the **Messages** table in the database, and then it tells the **Socket.io server** to broadcast that message to everyone in the channel.

---

