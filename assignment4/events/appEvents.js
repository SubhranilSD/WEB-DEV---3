const EventEmitter = require("events");

class AppEventEmitter extends EventEmitter {}

const appEvents = new AppEventEmitter();

appEvents.on("user:registered", ({ id, username, email }) => {
  console.log(`[event] User registered -> ${username} (${email}) [${id}]`);
});

appEvents.on("user:loggedIn", ({ id, username, email }) => {
  console.log(`[event] User logged in -> ${username} (${email}) [${id}]`);
});

appEvents.on("note:created", ({ noteId, title, owner }) => {
  console.log(`[event] Note created -> "${title}" (${noteId}) by ${owner}`);
});

appEvents.on("note:updated", ({ noteId, title, updatedBy }) => {
  console.log(`[event] Note updated -> "${title}" (${noteId}) by ${updatedBy}`);
});

appEvents.on("note:deleted", ({ noteId, deletedBy }) => {
  console.log(`[event] Note deleted -> (${noteId}) by ${deletedBy}`);
});

appEvents.on("chat:message", ({ room, username }) => {
  console.log(`[event] Chat activity in room "${room}" from ${username}`);
});

module.exports = appEvents;
