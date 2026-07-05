const http = require('http');
const fs = require('fs');
const path = require('path');

const server = http.createServer((req, res) => {

    // Serve static files
    if (req.url === '/') {
        fs.readFile(path.join(__dirname, '../app/index.html'), (err, data) => {
            res.writeHead(200, { 'Content-Type': 'text/html' });
            res.end(data);
        });

    
    // Serve app.js
    } else if (req.url === '/app.js') {
        fs.readFile(path.join(__dirname, '../app/app.js'), (err, data) => {
            res.writeHead(200, { 'Content-Type': 'application/javascript' });
            res.end(data);
        });

    
    // Serve global.css
    } else if (req.url === '/global.css') {
        fs.readFile(path.join(__dirname, '../app/global.css'), (err, data) => {
            res.writeHead(200, { 'Content-Type': 'text/css' });
            res.end(data);
        });
    }

    
});

// Socket.IO setup
const io = require('socket.io')(server, {
    cors: { origin: '*' }
});

// Voting state
let votes = {
    JavaScript: 0,
    Python: 0,
    'C#': 0
};

// Handle socket connections
io.on('connection', (socket) => {
    console.log('User connected');

    // Send current results immediately
    socket.emit('updateResults', votes);

    // Handle vote
    socket.on('vote', (option) => {
        if (votes[option] !== undefined) {
            votes[option]++;
            io.emit('updateResults', votes);
        }
    });

    // Reset poll
    socket.on('reset', () => {
        for (let key in votes) {
            votes[key] = 0;
        }
        io.emit('updateResults', votes);
    });
});

server.listen(8080, () => {
    console.log('Server running at http://localhost:8080');
});