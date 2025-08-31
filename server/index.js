import express from 'express'
import http from 'http'
const app = express()
const server = http.createServer(app)
import { Server } from 'socket.io'
const io = new Server(server, {
    cors: {
        origin: '*'
    }
})


app.get('/', (req,res)=>{
    res.send('server connected')
})

io.on('connection', (socket)=>{
    console.log('A new user connected')

    socket.on('send_message', (message) => {
        console.log(message)
        io.emit('receive_message',message)
    })
})



server.listen(3001,()=>{
    console.log(`Server running at port 3001`)
})
