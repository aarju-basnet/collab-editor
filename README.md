# Collab Editor

A real-time collaborative editor where multiple users can edit documents simultaneously with live synchronization.

## Features
- Real-time multi-user collaborative editing
- CRDT-based conflict resolution powered by Yjs
- WebSocket communication via Socket.io
- Dockerized with multi-stage build
- Frontend served directly from backend server

##  Tech Stack
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express.js](https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white)
![Socket.io](https://img.shields.io/badge/Socket.io-010101?style=for-the-badge&logo=socketdotio&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Docker](https://img.shields.io/badge/Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)


## 📸 Screenshots

![screenshot](./ss/docker1.png)

![screenshot](./ss/docker2.png)

![screenshot](./ss/docker3.png)


##  Run with Docker
```bash
docker build -f client/Dockerfile . -t collab-editor
docker run -p 3001:4000 collab-editor
```
Then open http://localhost:3001

##  Run Locally

**Backend:**
```bash
cd server
npm install
npm start
```

**Frontend:**
```bash
cd client
npm install
npm run dev
```

##  Project Structure

collab-editor/
├── client/          # React frontend
│   └── Dockerfile   # Multi-stage Docker build
├── server/          # Node.js backend
│   ├── server.js
│   └── public/      # Built frontend served here


## 👨 Author
Aarju Basnet — [GitHub](https://github.com/aarju-basnet) |
 [LinkedIn](https://linkedin.com/in/aarju-basnet-56b6983b5)