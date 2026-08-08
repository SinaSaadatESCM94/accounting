// Minimal LAN multiplayer relay for Dots and Boxes.
//
// Holds the authoritative game state in memory. The first browser to
// connect is seated as "movahed", the second as "saadat"; a third
// connection is rejected. Every valid move is broadcast to both seats.
//
// The move-validation logic here mirrors
// src/utils/utility/game/game.script.ts. It's duplicated (rather than
// imported) because that module relies on Vite-only features
// (import.meta.env, path aliases) that don't resolve under plain Node.
// If you change the game rules there, mirror the change here too.
import { WebSocketServer } from "ws";
import dotenv from "dotenv";

dotenv.config();

const PORT = Number(process.env.VITE_SOCKET_PORT) || 3001;
const HOR_ELE = Number(process.env.VITE_HOR_ELE) || 8;
const VER_ELE = Number(process.env.VITE_VER_ELE) || 3;

const createMatrix = (rows, cols) =>
  Array.from({ length: rows }, () => Array.from({ length: cols }, () => ""));

const createInitialState = () => ({
  currentPlayer: "movahed",
  movahedScore: 0,
  saadatScore: 0,
  horLinesMatrix: createMatrix(VER_ELE + 1, HOR_ELE),
  verLinesMatrix: createMatrix(VER_ELE, HOR_ELE + 1),
  scoreMatrix: createMatrix(VER_ELE, HOR_ELE),
  gameOver: false,
});

let state = createInitialState();

const checkLowerSquare = (row, col, V, H, S) => {
  if (S[row]?.[col] !== "") return { full: false, row, col };
  const sides = [true, V[row]?.[col], V[row]?.[col + 1], H[row + 1]?.[col]];
  return { full: sides.every(Boolean), row, col };
};
const checkUpperSquare = (row, col, V, H, S) => {
  if (S[row - 1]?.[col] !== "") return { full: false, row: row - 1, col };
  const sides = [
    true,
    V[row - 1]?.[col],
    V[row - 1]?.[col + 1],
    H[row - 1]?.[col],
  ];
  return { full: sides.every(Boolean), row: row - 1, col };
};
const checkRightSquare = (row, col, V, H, S) => {
  if (S[row]?.[col] !== "") return { full: false, row, col };
  const sides = [true, V[row]?.[col + 1], H[row]?.[col], H[row + 1]?.[col]];
  return { full: sides.every(Boolean), row, col };
};
const checkLeftSquare = (row, col, V, H, S) => {
  if (S[row]?.[col - 1] !== "") return { full: false, row, col: col - 1 };
  const sides = [
    true,
    V[row]?.[col - 1],
    H[row]?.[col - 1],
    H[row + 1]?.[col - 1],
  ];
  return { full: sides.every(Boolean), row, col: col - 1 };
};

const findCompletedSquares = (axis, row, col, H, V, S) => {
  if (axis === "H") {
    if (row === 0) return [checkLowerSquare(row, col, V, H, S)];
    if (row === VER_ELE) return [checkUpperSquare(row, col, V, H, S)];
    return [
      checkLowerSquare(row, col, V, H, S),
      checkUpperSquare(row, col, V, H, S),
    ];
  }
  if (col === 0) return [checkRightSquare(row, col, V, H, S)];
  if (col === HOR_ELE) return [checkLeftSquare(row, col, V, H, S)];
  return [
    checkRightSquare(row, col, V, H, S),
    checkLeftSquare(row, col, V, H, S),
  ];
};

/** Applies a move if legal. Returns true if the state actually changed. */
const applySelectLine = ({ axis, row, col }, player) => {
  if (state.gameOver) return false;
  if (player !== state.currentPlayer) return false;

  const matrix = axis === "H" ? state.horLinesMatrix : state.verLinesMatrix;
  if (matrix[row]?.[col]) return false;

  const H = state.horLinesMatrix.map((r) => [...r]);
  const V = state.verLinesMatrix.map((r) => [...r]);
  if (axis === "H") H[row][col] = player;
  else V[row][col] = player;

  const S = state.scoreMatrix.map((r) => [...r]);
  let completed = 0;
  findCompletedSquares(axis, row, col, H, V, state.scoreMatrix).forEach(
    ({ full, row: sr, col: sc }) => {
      if (full) {
        S[sr][sc] = player;
        completed++;
      }
    },
  );

  const gameOver =
    S.flat().filter((cell) => cell !== "").length === VER_ELE * HOR_ELE;

  state = {
    horLinesMatrix: H,
    verLinesMatrix: V,
    scoreMatrix: S,
    movahedScore:
      state.movahedScore + (player === "movahed" ? completed : 0),
    saadatScore: state.saadatScore + (player === "saadat" ? completed : 0),
    gameOver,
    currentPlayer:
      completed > 0 ? player : player === "movahed" ? "saadat" : "movahed",
  };
  return true;
};

const wss = new WebSocketServer({ port: PORT });
const seats = { movahed: null, saadat: null };

const broadcastState = () => {
  const payload = JSON.stringify({ type: "STATE", state });
  for (const socket of Object.values(seats)) {
    if (socket && socket.readyState === socket.OPEN) socket.send(payload);
  }
};

wss.on("connection", (socket) => {
  // The host PC (the one running this server) connects first and is
  // seated as saadat; the joining PC is movahed. The game's first turn
  // still belongs to movahed regardless of connection order (see
  // createInitialState above).
  const role = !seats.saadat ? "saadat" : !seats.movahed ? "movahed" : null;

  if (!role) {
    socket.send(JSON.stringify({ type: "FULL" }));
    socket.close();
    return;
  }

  seats[role] = socket;
  socket.send(JSON.stringify({ type: "HELLO", role, state }));
  console.log(`[socket] ${role} connected`);

  socket.on("message", (raw) => {
    let msg;
    try {
      msg = JSON.parse(raw.toString());
    } catch {
      return;
    }

    if (msg.type === "SELECT_LINE") {
      const changed = applySelectLine(
        { axis: msg.axis, row: msg.row, col: msg.col },
        role,
      );
      if (changed) broadcastState();
    }

    if (msg.type === "RESET") {
      state = createInitialState();
      broadcastState();
    }
  });

  socket.on("close", () => {
    if (seats[role] === socket) seats[role] = null;
    console.log(`[socket] ${role} disconnected`);
  });
});

console.log(`Dots and Boxes socket server listening on ws://0.0.0.0:${PORT}`);
