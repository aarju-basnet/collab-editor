import express from "express";
import { createServer } from 'http'
import { Server } from 'socket.io'
import { YSocketIO } from 'y-socket.io/dist/server'
import dotenv from 'dotenv'
import path from 'path'
import { fileURLToPath } from 'url'

dotenv.config()

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const app = express()
const httpServer = createServer(app)

const io = new Server(httpServer, {
    cors: {
        origin: '*',
        methods: ['GET', 'POST']
    }
})

const ySocketIO = new YSocketIO(io)
ySocketIO.initialize()

app.get('/health', (req, res) => {
    res.status(200).json({
        message: 'ok',
        success: true
    })
})

// Serve frontend
app.use(express.static(path.join(__dirname, 'public')))

app.get('/{*path}', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'))
})

const port = process.env.PORT || 4000

httpServer.listen(port, () => {
    console.log(`server is running on the port ${port}`)
})