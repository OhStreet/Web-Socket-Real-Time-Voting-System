# Real-Time Voting System (Socket.io)

## How It Works
This project is a real-time voting application using Node.js and Socket.io.

- Users click a button to vote
- The vote is sent to the server using Socket.io
- The server updates vote counts
- The server broadcasts updated results to all connected users
- All clients update instantly without refreshing

## Features
- Live voting
- Real-time updates
- Reset poll
- Live result bars
- Multiple users supported

## How to Run

1. Install dependencies:
   npm install

2. Start server:
   node server/index.js

3. Open browser:
   http://localhost:8080

4. Open multiple tabs to simulate multiple users

## Team Roles
Jared: Scrum Master, Backend Developer
Ben: Frontend Developer