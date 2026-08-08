// Pure, framework-agnostic Dots and Boxes rules engine.
//
// This is the single source of truth for how a move is validated and
// applied. It has no dependency on React/Recoil (the client) or Node's
// `ws`/`process.env` (the server) - both import this exact module instead
// of keeping their own copy of the rules in sync by hand.
export type PlayerId = "movahed" | "saadat";
export type LineAxis = "H" | "V";

export interface BoardDimensions {
  /** Number of square rows (vertical count of boxes). */
  rows: number;
  /** Number of square columns (horizontal count of boxes). */
  cols: number;
}

export interface BoardState {
  currentPlayer: PlayerId;
  movahedScore: number;
  saadatScore: number;
  /** Cell holds the drawing player's id, or "" if undrawn. */
  horLinesMatrix: string[][];
  verLinesMatrix: string[][];
  /** Cell holds the winning player's id, or "" if unclaimed. */
  scoreMatrix: string[][];
  gameOver: boolean;
}

export interface MoveInput {
  axis: LineAxis;
  row: number;
  col: number;
  player: PlayerId;
}

export interface MoveResult {
  state: BoardState;
  /** False when the move was illegal (wrong turn, already drawn, game over). */
  changed: boolean;
  squaresCompleted: number;
}

const createMatrix = (rows: number, cols: number): string[][] =>
  Array.from({ length: rows }, () => Array.from({ length: cols }, () => ""));

export const createInitialBoardState = ({
  rows,
  cols,
}: BoardDimensions): BoardState => ({
  currentPlayer: "movahed",
  movahedScore: 0,
  saadatScore: 0,
  horLinesMatrix: createMatrix(rows + 1, cols),
  verLinesMatrix: createMatrix(rows, cols + 1),
  scoreMatrix: createMatrix(rows, cols),
  gameOver: false,
});

interface SquareCheck {
  full: boolean;
  row: number;
  col: number;
}

type Matrix = string[][];

const checkLowerSquare = (
  row: number,
  col: number,
  V: Matrix,
  H: Matrix,
  S: Matrix,
): SquareCheck => {
  if (S[row]?.[col] !== "") return { full: false, row, col };
  const sides = [true, V[row]?.[col], V[row]?.[col + 1], H[row + 1]?.[col]];
  return { full: sides.every(Boolean), row, col };
};

const checkUpperSquare = (
  row: number,
  col: number,
  V: Matrix,
  H: Matrix,
  S: Matrix,
): SquareCheck => {
  if (S[row - 1]?.[col] !== "") return { full: false, row: row - 1, col };
  const sides = [
    true,
    V[row - 1]?.[col],
    V[row - 1]?.[col + 1],
    H[row - 1]?.[col],
  ];
  return { full: sides.every(Boolean), row: row - 1, col };
};

const checkRightSquare = (
  row: number,
  col: number,
  V: Matrix,
  H: Matrix,
  S: Matrix,
): SquareCheck => {
  if (S[row]?.[col] !== "") return { full: false, row, col };
  const sides = [true, V[row]?.[col + 1], H[row]?.[col], H[row + 1]?.[col]];
  return { full: sides.every(Boolean), row, col };
};

const checkLeftSquare = (
  row: number,
  col: number,
  V: Matrix,
  H: Matrix,
  S: Matrix,
): SquareCheck => {
  if (S[row]?.[col - 1] !== "") return { full: false, row, col: col - 1 };
  const sides = [
    true,
    V[row]?.[col - 1],
    H[row]?.[col - 1],
    H[row + 1]?.[col - 1],
  ];
  return { full: sides.every(Boolean), row, col: col - 1 };
};

const findCompletedSquares = (
  axis: LineAxis,
  row: number,
  col: number,
  H: Matrix,
  V: Matrix,
  S: Matrix,
  { rows, cols }: BoardDimensions,
): SquareCheck[] => {
  if (axis === "H") {
    if (row === 0) return [checkLowerSquare(row, col, V, H, S)];
    if (row === rows) return [checkUpperSquare(row, col, V, H, S)];
    return [
      checkLowerSquare(row, col, V, H, S),
      checkUpperSquare(row, col, V, H, S),
    ];
  }
  if (col === 0) return [checkRightSquare(row, col, V, H, S)];
  if (col === cols) return [checkLeftSquare(row, col, V, H, S)];
  return [
    checkRightSquare(row, col, V, H, S),
    checkLeftSquare(row, col, V, H, S),
  ];
};

/** Validates and applies a single move. Never mutates `state`. */
export const applyMove = (
  state: BoardState,
  move: MoveInput,
  dimensions: BoardDimensions,
): MoveResult => {
  if (state.gameOver) return { state, changed: false, squaresCompleted: 0 };
  if (move.player !== state.currentPlayer) {
    return { state, changed: false, squaresCompleted: 0 };
  }

  const matrix = move.axis === "H" ? state.horLinesMatrix : state.verLinesMatrix;
  if (matrix[move.row]?.[move.col]) {
    return { state, changed: false, squaresCompleted: 0 };
  }

  const H = state.horLinesMatrix.map((r) => [...r]);
  const V = state.verLinesMatrix.map((r) => [...r]);
  if (move.axis === "H") H[move.row][move.col] = move.player;
  else V[move.row][move.col] = move.player;

  const S = state.scoreMatrix.map((r) => [...r]);
  let squaresCompleted = 0;
  findCompletedSquares(
    move.axis,
    move.row,
    move.col,
    H,
    V,
    state.scoreMatrix,
    dimensions,
  ).forEach(({ full, row, col }) => {
    if (full) {
      S[row][col] = move.player;
      squaresCompleted++;
    }
  });

  const gameOver =
    S.flat().filter((cell) => cell !== "").length ===
    dimensions.rows * dimensions.cols;

  const nextState: BoardState = {
    horLinesMatrix: H,
    verLinesMatrix: V,
    scoreMatrix: S,
    movahedScore:
      state.movahedScore + (move.player === "movahed" ? squaresCompleted : 0),
    saadatScore:
      state.saadatScore + (move.player === "saadat" ? squaresCompleted : 0),
    gameOver,
    currentPlayer:
      squaresCompleted > 0
        ? move.player
        : move.player === "movahed"
          ? "saadat"
          : "movahed",
  };

  return { state: nextState, changed: true, squaresCompleted };
};
