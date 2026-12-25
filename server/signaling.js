// سيرفر WebRTC Signaling بسيط وخفيف لغرف شفايف الصوتية
// التشغيل: npm run signaling  (أو ارفعه على Railway / Render / Fly.io)
const { WebSocketServer } = require("ws");

const PORT = process.env.PORT || 8080;
const wss = new WebSocketServer({ port: PORT });

// roomId -> Map<peerId, WebSocket>
const rooms = new Map();

function broadcastToRoom(roomId, senderId, payload) {
  const room = rooms.get(roomId);
  if (!room) return;
  const raw = JSON.stringify(payload);
  for (const [peerId, client] of room.entries()) {
    if (peerId !== senderId && client.readyState === 1) {
      client.send(raw);
    }
  }
}

wss.on("connection", (ws) => {
  let currentRoom = null;
  let currentPeer = null;

  ws.on("message", (data) => {
    let msg;
    try { msg = JSON.parse(data.toString()); } catch { return; }

    if (msg.type === "join") {
      currentRoom = String(msg.roomId);
      currentPeer = String(msg.peerId);
      if (!rooms.has(currentRoom)) rooms.set(currentRoom, new Map());
      rooms.get(currentRoom).set(currentPeer, ws);
      broadcastToRoom(currentRoom, currentPeer, { type: "peer-joined", peerId: currentPeer, meta: msg.meta || {} });
      return;
    }

    if (["offer", "answer", "ice-candidate", "chat", "speaking"].includes(msg.type) && currentRoom) {
      if (msg.targetPeerId) {
        const target = rooms.get(currentRoom)?.get(String(msg.targetPeerId));
        if (target && target.readyState === 1) {
          target.send(JSON.stringify({ ...msg, fromPeerId: currentPeer }));
        }
      } else {
        broadcastToRoom(currentRoom, currentPeer, { ...msg, fromPeerId: currentPeer });
      }
    }
  });

  ws.on("close", () => {
    if (currentRoom && currentPeer && rooms.has(currentRoom)) {
      const room = rooms.get(currentRoom);
      room.delete(currentPeer);
      broadcastToRoom(currentRoom, currentPeer, { type: "peer-left", peerId: currentPeer });
      if (room.size === 0) rooms.delete(currentRoom);
    }
  });
});

console.log(`Shafayef WebRTC Signaling Server running on ws://localhost:${PORT}`);
