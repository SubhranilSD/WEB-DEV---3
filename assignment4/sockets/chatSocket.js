const appEvents = require("../events/appEvents");

const initChatSocket = (io) => {
  io.on("connection", (socket) => {
    console.log(`User connected: ${socket.id}`);

    socket.on("joinRoom", (payload) => {
      const room = typeof payload === "string" ? payload : payload?.room;
      const username = typeof payload === "object" && payload?.username ? payload.username.trim() : socket.id;
      const roomName = (room || "general").trim();
      socket.join(roomName);
      console.log(`${socket.id} (${username}) joined room ${roomName}`);

      socket.to(roomName).emit("systemMessage", {
        room: roomName,
        message: `${username} joined room "${roomName}"`,
        timestamp: new Date().toISOString(),
      });
    });

    socket.on("chatMessage", ({ room = "general", username = "Anonymous", message }) => {
      if (!message || !message.trim()) return;

      const roomName = room.trim();
      const payload = {
        room: roomName,
        username,
        message: message.trim(),
        senderId: socket.id,
        timestamp: new Date().toISOString(),
      };

      console.log(`[${roomName}] ${username}: ${payload.message}`);
      appEvents.emit("chat:message", { room: roomName, username });

      io.to(roomName).emit("message", payload);
    });

    socket.on("disconnect", () => {
      console.log(`User disconnected: ${socket.id}`);
    });
  });
};

module.exports = initChatSocket;
