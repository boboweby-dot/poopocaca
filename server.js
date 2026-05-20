const express = require('express');
const app = express();
const http = require('http').createServer(app);
const io = require('socket.io')(http);

app.use(express.static(__dirname));

let players = {};

io.on('connection', (socket) => {
    console.log(`User connected: ${socket.id}`);

    players[socket.id] = {
        id: socket.id,
        y: 285,
        skinColor: '#00f0ff'
    };

    io.emit('updatePlayers', players);

    socket.on('playerMove', (playerData) => {
        if (players[socket.id]) {
            players[socket.id].y = playerData.y;
            players[socket.id].skinColor = playerData.skinColor;
            socket.broadcast.emit('updatePlayers', players);
        }
    });

    socket.on('disconnect', () => {
        console.log(`User disconnected: ${socket.id}`);
        delete players[socket.id];
        io.emit('updatePlayers', players);
    });
});

http.listen(3000, () => {
    console.log('🚀 Server is running! Go to http://localhost:3000 in your browser');
});
