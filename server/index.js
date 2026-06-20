const express= require('express');
const app= express();
const cors= require('cors');
const port= 5000;
const http= require('http');
const server= http.createServer(app); // http tum ek server create karo 
const {Server}=require("socket.io")

const io = new Server(server,{
    cors:{
        origin: "*",
    }
});

io.on("connection", (socket) => {
    console.log(socket.id , "connected");
    socket.emit("message", `welcome to the chat server ${socket.id}`);
});


app.get('/', (req, res) => {
    res.send("<center><h1>Hell yeah bitch!</h1></center>");
});

server.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});