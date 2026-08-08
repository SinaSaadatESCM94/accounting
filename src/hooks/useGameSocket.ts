import { useCallback, useEffect, useRef, useState } from "react";
import { useSetRecoilState } from "recoil";
import {
  currentPlayerAtom,
  movahedScoreAtom,
  saadatScoreAtom,
  horLinesMatrixAtom,
  verLinesMatrixAtom,
  scoreMatrixAtom,
  gameOverAtom,
} from "@store";
import { LineAxisList, PlayersList } from "@types";

interface RemoteState {
  currentPlayer: PlayersList;
  movahedScore: number;
  saadatScore: number;
  horLinesMatrix: string[][];
  verLinesMatrix: string[][];
  scoreMatrix: string[][];
  gameOver: boolean;
}

const SOCKET_PORT = import.meta.env.VITE_SOCKET_PORT || "3001";

/**
 * Connects to the LAN game server (see server/index.js) when it's
 * reachable, so two PCs on the same network can play against each other.
 * If no server is running, `connected` stays false and the caller should
 * fall back to local hot-seat play - nothing here throws or blocks that.
 */
export const useGameSocket = () => {
  const [connected, setConnected] = useState(false);
  const [myRole, setMyRole] = useState<PlayersList | null>(null);
  const [isFull, setIsFull] = useState(false);
  const socketRef = useRef<WebSocket | null>(null);

  const setCurrentPlayer = useSetRecoilState(currentPlayerAtom);
  const setMovahedScore = useSetRecoilState(movahedScoreAtom);
  const setSaadatScore = useSetRecoilState(saadatScoreAtom);
  const setHorLinesMatrix = useSetRecoilState(horLinesMatrixAtom);
  const setVerLinesMatrix = useSetRecoilState(verLinesMatrixAtom);
  const setScoreMatrix = useSetRecoilState(scoreMatrixAtom);
  const setGameOver = useSetRecoilState(gameOverAtom);

  const applyRemoteState = useCallback(
    (state: RemoteState) => {
      setCurrentPlayer(state.currentPlayer);
      setMovahedScore(state.movahedScore);
      setSaadatScore(state.saadatScore);
      setHorLinesMatrix(state.horLinesMatrix);
      setVerLinesMatrix(state.verLinesMatrix);
      setScoreMatrix(state.scoreMatrix);
      setGameOver(state.gameOver);
    },
    [
      setCurrentPlayer,
      setMovahedScore,
      setSaadatScore,
      setHorLinesMatrix,
      setVerLinesMatrix,
      setScoreMatrix,
      setGameOver,
    ],
  );

  useEffect(() => {
    const socket = new WebSocket(
      `ws://${window.location.hostname}:${SOCKET_PORT}`,
    );
    socketRef.current = socket;

    socket.onopen = () => setConnected(true);
    socket.onclose = () => setConnected(false);
    socket.onerror = () => setConnected(false);

    socket.onmessage = (event) => {
      try {
        const msg = JSON.parse(event.data);
        if (msg.type === "HELLO") {
          setMyRole(msg.role);
          applyRemoteState(msg.state);
        } else if (msg.type === "STATE") {
          applyRemoteState(msg.state);
        } else if (msg.type === "FULL") {
          setIsFull(true);
        }
      } catch {
        // ignore malformed messages
      }
    };

    return () => socket.close();
    // Only ever want to open one connection for this component's lifetime.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const sendSelectLine = useCallback(
    (axis: LineAxisList, row: number, col: number) => {
      const socket = socketRef.current;
      if (socket?.readyState === WebSocket.OPEN) {
        socket.send(JSON.stringify({ type: "SELECT_LINE", axis, row, col }));
      }
    },
    [],
  );

  const sendReset = useCallback(() => {
    const socket = socketRef.current;
    if (socket?.readyState === WebSocket.OPEN) {
      socket.send(JSON.stringify({ type: "RESET" }));
    }
  }, []);

  return { connected, myRole, isFull, sendSelectLine, sendReset };
};
