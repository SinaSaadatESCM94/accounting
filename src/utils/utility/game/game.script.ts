import { LineCharactersiticDto, LineAxisList, PlayersList } from "@types";
import { applyMove, BoardState } from "@shared/gameCore";
import { BOARD_DIMENSIONS } from "./game.const";
import { OnLineClickResDto } from "./game.interface";

interface GameState {
  horLinesMatrix: string[][];
  verLinesMatrix: string[][];
  scoreMatrix: string[][];
  currentPlayer: PlayersList;
  movahedScore: number;
  saadatScore: number;
}

interface GameSetters {
  setHorLinesMatrix: (matrix: string[][]) => void;
  setVerLinesMatrix: (matrix: string[][]) => void;
  setScoreMatrix: (matrix: string[][]) => void;
  setCurrentPlayer: (player: PlayersList) => void;
  setMovahedScore: (score: number) => void;
  setSaadatScore: (score: number) => void;
  setGameOver: (gameOver: boolean) => void;
}

/**
 * Adapter between the pure rules engine (shared/gameCore.ts) and this
 * client's Recoil state. All the actual move validation and square
 * detection lives in gameCore - this just translates Recoil state in,
 * and Recoil setter calls out.
 */
export const onLineClick = (
  props: LineCharactersiticDto & {
    Axis: LineAxisList;
    playerTurn: PlayersList;
  },
  gameState: GameState,
  gameSetters: GameSetters,
): OnLineClickResDto => {
  const { Axis, col, row, playerTurn } = props;

  const boardState: BoardState = {
    currentPlayer: gameState.currentPlayer,
    movahedScore: gameState.movahedScore,
    saadatScore: gameState.saadatScore,
    horLinesMatrix: gameState.horLinesMatrix,
    verLinesMatrix: gameState.verLinesMatrix,
    scoreMatrix: gameState.scoreMatrix,
    gameOver: false,
  };

  const { state, changed, squaresCompleted } = applyMove(
    boardState,
    { axis: Axis, row, col, player: playerTurn },
    BOARD_DIMENSIONS,
  );

  if (!changed) {
    return { success: false, squaresCompleted: 0, extraTurn: false };
  }

  gameSetters.setHorLinesMatrix(state.horLinesMatrix);
  gameSetters.setVerLinesMatrix(state.verLinesMatrix);
  gameSetters.setScoreMatrix(state.scoreMatrix);
  gameSetters.setMovahedScore(state.movahedScore);
  gameSetters.setSaadatScore(state.saadatScore);
  gameSetters.setCurrentPlayer(state.currentPlayer);
  gameSetters.setGameOver(state.gameOver);

  return {
    success: true,
    squaresCompleted,
    extraTurn: squaresCompleted > 0,
  };
};
