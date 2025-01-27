import WebSocket, { WebSocketServer } from "ws";

// Server configuration
const PORT = 8081;

// Create a WebSocket server
const wss = new WebSocketServer({ port: PORT });

console.log(`WebSocket server is running on ws://localhost:${PORT}`);

// Handle incoming connections
wss.on("connection", (ws) => {
    console.log("Client connected");

    // Handle messages from the client
    ws.on("message", (message) => {
        console.log("Received data:", message.toString());
    });

    // Handle connection close
    ws.on("close", () => {
        console.log("Client disconnected");
    });

    // Send a welcome message to the client
    ws.send("Connection established with WebSocket server!");
});
