// Minimal LAN multiplayer relay for Dots and Boxes.
//
// Holds the authoritative game state in memory. The host PC (this
// process) connects first and is seated as "saadat"; the joining PC is
// seated as "movahed" - though the game's first turn always belongs to
// movahed regardless of connection order (see gameCore's
// createInitialBoardState). A third connection is rejected.
//
// Move validation and square-completion rules live entirely in
// ../shared/gameCore.ts - the exact same module the client uses - so
// there's a single source of truth for the rules instead of two copies
// that can drift out of sync.
import { WebSocketServer, type WebSocket } from "ws";
import dotenv from "dotenv";
import {
  applyMove,
  createInitialBoardState,
  type BoardDimensions,
  type BoardState,
  type LineAxis,
  type PlayerId,
} from "../shared/gameCore";

dotenv.config();

const PORT = Number(process.env.VITE_SOCKET_PORT) || 3001;
const DIMENSIONS: BoardDimensions = {
  rows: Number(process.env.VITE_VER_ELE) || 3,
  cols: Number(process.env.VITE_HOR_ELE) || 8,
};

let state: BoardState = createInitialBoardState(DIMENSIONS);

type Seats = Record<PlayerId, WebSocket | null>;
const seats: Seats = { movahed: null, saadat: null };

const broadcastState = () => {
  const payload = JSON.stringify({ type: "STATE", state });
  for (const socket of Object.values(seats)) {
    if (socket && socket.readyState === socket.OPEN) socket.send(payload);
  }
};

interface SelectLineMessage {
  type: "SELECT_LINE";
  axis: LineAxis;
  row: number;
  col: number;
}
interface ResetMessage {
  type: "RESET";
}
type ClientMessage = SelectLineMessage | ResetMessage;

const isClientMessage = (value: unknown): value is ClientMessage =>
  typeof value === "object" &&
  value !== null &&
  "type" in value &&
  (value.type === "SELECT_LINE" || value.type === "RESET");

const wss = new WebSocketServer({ port: PORT });

wss.on("connection", (socket) => {
  const role: PlayerId | null = !seats.saadat
    ? "saadat"
    : !seats.movahed
      ? "movahed"
      : null;

  if (!role) {
    socket.send(JSON.stringify({ type: "FULL" }));
    socket.close();
    return;
  }

  seats[role] = socket;
  socket.send(JSON.stringify({ type: "HELLO", role, state }));
  console.log(`[socket] ${role} connected`);

  socket.on("message", (raw) => {
    let msg: unknown;
    try {
      msg = JSON.parse(raw.toString());
    } catch {
      return;
    }
    if (!isClientMessage(msg)) return;

    if (msg.type === "SELECT_LINE") {
      const { changed, state: nextState } = applyMove(
        state,
        { axis: msg.axis, row: msg.row, col: msg.col, player: role },
        DIMENSIONS,
      );
      if (changed) {
        state = nextState;
        broadcastState();
      }
    }

    if (msg.type === "RESET") {
      state = createInitialBoardState(DIMENSIONS);
      broadcastState();
    }
  });

  socket.on("close", () => {
    if (seats[role] === socket) seats[role] = null;
    console.log(`[socket] ${role} disconnected`);
  });
});

console.log(`Dots and Boxes socket server listening on ws://0.0.0.0:${PORT}`);
