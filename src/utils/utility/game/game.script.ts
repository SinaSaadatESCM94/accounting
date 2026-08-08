import {
  LineCharactersiticDto,
  LineAxisList,
  PlayersList,
  CoordinateDto,
} from "@types";
import { totalCols, totalRows } from "./game.const";
import {
  MatricesDto,
  CreateSquerDto,
  SquareResDto,
  DEFAULT_RES,
  OnLineClickResDto,
} from "./game.interface";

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

export const onLineClick = (
  props: LineCharactersiticDto & {
    Axis: LineAxisList;
    playerTurn: PlayersList;
  },
  gameState: GameState,
  gameSetters: GameSetters,
): OnLineClickResDto => {
  const { Axis, col, row, playerTurn } = props;
  const { horLinesMatrix, verLinesMatrix, scoreMatrix } = gameState;

  // Check if line is already drawn
  const matrix = Axis === "H" ? horLinesMatrix : verLinesMatrix;
  if (matrix[row][col]) {
    return {
      success: false,
      squaresCompleted: 0,
      extraTurn: false,
    };
  }

  // Update matrices
  const matrices = handleUpdateMatrices(
    { Axis, col, row },
    horLinesMatrix,
    verLinesMatrix,
    playerTurn,
  );

  gameSetters.setHorLinesMatrix(matrices.H_MATRIX);
  gameSetters.setVerLinesMatrix(matrices.V_MATRIX);

  // Check for completed squares
  const squareResults = createSquare({
    Axis,
    col,
    row,
    ...matrices,
    S_MATRIX: scoreMatrix,
  });

  // Update score matrix and count completed squares
  let newScoreMatrix = scoreMatrix.map((row) => [...row]);
  let squaresCount = 0;

  Object.values(squareResults).forEach((result) => {
    if (result.isSquareFull) {
      newScoreMatrix[result.sqRow][result.sqCol] = playerTurn;
      squaresCount++;
    }
  });

  if (squaresCount > 0) {
    gameSetters.setScoreMatrix(newScoreMatrix);

    // Update player score
    if (playerTurn === "movahed") {
      gameSetters.setMovahedScore(gameState.movahedScore + squaresCount);
    } else {
      gameSetters.setSaadatScore(gameState.saadatScore + squaresCount);
    }

    // Check if game is over
    const totalSquares = newScoreMatrix
      .flat()
      .filter((cell) => cell !== "").length;
    const maxSquares = totalRows * totalCols;

    if (totalSquares === maxSquares) {
      gameSetters.setGameOver(true);
    }

    // Player gets another turn
    return {
      success: true,
      squaresCompleted: squaresCount,
      extraTurn: true,
    };
  } else {
    // Switch player
    const nextPlayer: PlayersList =
      playerTurn === "movahed" ? "saadat" : "movahed";
    gameSetters.setCurrentPlayer(nextPlayer);

    return {
      success: true,
      squaresCompleted: 0,
      extraTurn: false,
    };
  }
};

const handleUpdateMatrices = (
  { Axis, col, row }: CoordinateDto & { Axis: LineAxisList },
  horLinesMatrix: string[][],
  verLinesMatrix: string[][],
  playerTurn: PlayersList,
): MatricesDto => {
  const H_MATRIX = horLinesMatrix.map((r) => [...r]);
  const V_MATRIX = verLinesMatrix.map((r) => [...r]);

  switch (Axis) {
    case "H":
      H_MATRIX[row][col] = playerTurn;
      break;

    case "V":
      V_MATRIX[row][col] = playerTurn;
      break;

    default:
      break;
  }
  return { H_MATRIX, V_MATRIX, S_MATRIX: [] };
};

const createSquare = ({
  Axis,
  ...args
}: CreateSquerDto & { Axis: "V" | "H" }): {
  top?: SquareResDto;
  bottom?: SquareResDto;
  left?: SquareResDto;
  right?: SquareResDto;
} => {
  switch (Axis) {
    case "H":
      return createSquare_HLine(args);

    case "V":
      return createSquare_VLine(args);

    default:
      return {};
  }
};

const createSquare_HLine = (args: CreateSquerDto) => {
  const { row } = args;
  let top: SquareResDto = DEFAULT_RES;
  let bottom: SquareResDto = DEFAULT_RES;

  switch (row) {
    case 0:
      bottom = checkLowerSquare(args);
      break;

    case totalRows:
      top = checkUpperSquare(args);
      break;

    default:
      bottom = checkLowerSquare(args);
      top = checkUpperSquare(args);
      break;
  }
  return { top, bottom };
};

const createSquare_VLine = (args: CreateSquerDto) => {
  const { col } = args;
  let right: SquareResDto = DEFAULT_RES;
  let left: SquareResDto = DEFAULT_RES;

  switch (col) {
    case 0:
      right = checkRightSquare(args);
      break;

    case totalCols:
      left = checkLeftSquare(args);
      break;

    default:
      right = checkRightSquare(args);
      left = checkLeftSquare(args);
      break;
  }
  return { left, right };
};

const checkLowerSquare = ({
  col,
  row,
  V_MATRIX,
  H_MATRIX,
  S_MATRIX,
}: CreateSquerDto): SquareResDto => {
  // Check if square already has a winner
  if (S_MATRIX[row]?.[col] !== "") {
    return { isSquareFull: false, sqRow: row, sqCol: col };
  }

  const low_top = true; //current selected line
  const low_left = V_MATRIX[row]?.[col] || false; //vertical line on left
  const low_right = V_MATRIX[row]?.[col + 1] || false; //vertical line on right
  const low_bottom = H_MATRIX[row + 1]?.[col] || false; // horizontal line on bottom
  const squar = [low_top, low_left, low_right, low_bottom];
  const isSquareFull = squar.every((i) => i);
  return { isSquareFull, sqRow: row, sqCol: col };
};

const checkUpperSquare = ({
  col,
  row,
  V_MATRIX,
  H_MATRIX,
  S_MATRIX,
}: CreateSquerDto): SquareResDto => {
  // Check if square already has a winner
  if (S_MATRIX[row - 1]?.[col] !== "") {
    return { isSquareFull: false, sqRow: row - 1, sqCol: col };
  }

  const up_bottom = true; //current selected line
  const up_left = V_MATRIX[row - 1]?.[col] || false; //vertical line on left
  const up_right = V_MATRIX[row - 1]?.[col + 1] || false; //vertical line on right
  const up_top = H_MATRIX[row - 1]?.[col] || false; // horizontal line on top
  const squar = [up_bottom, up_left, up_right, up_top];
  const isSquareFull = squar.every((i) => i);
  return { isSquareFull, sqRow: row - 1, sqCol: col };
};

const checkRightSquare = ({
  col,
  row,
  V_MATRIX,
  H_MATRIX,
  S_MATRIX,
}: CreateSquerDto): SquareResDto => {
  // Check if square already has a winner
  if (S_MATRIX[row]?.[col] !== "") {
    return { isSquareFull: false, sqRow: row, sqCol: col };
  }

  const right_left = true; //current selected line
  const right_right = V_MATRIX[row]?.[col + 1] || false; //vertical line on right
  const right_top = H_MATRIX[row]?.[col] || false; // horizontal line on top
  const right_bottom = H_MATRIX[row + 1]?.[col] || false; // horizontal line on bottom
  const squar = [right_left, right_right, right_top, right_bottom];
  const isSquareFull = squar.every((i) => i);
  return { isSquareFull, sqRow: row, sqCol: col };
};

const checkLeftSquare = ({
  col,
  row,
  V_MATRIX,
  H_MATRIX,
  S_MATRIX,
}: CreateSquerDto): SquareResDto => {
  // Check if square already has a winner
  if (S_MATRIX[row]?.[col - 1] !== "") {
    return { isSquareFull: false, sqRow: row, sqCol: col - 1 };
  }

  const left_right = true; //current selected line
  const left_left = V_MATRIX[row]?.[col - 1] || false; //vertical line on left
  const left_top = H_MATRIX[row]?.[col - 1] || false; // horizontal line on top
  const left_bottom = H_MATRIX[row + 1]?.[col - 1] || false; // horizontal line on bottom
  const squar = [left_bottom, left_right, left_left, left_top];
  const isSquareFull = squar.every((i) => i);
  return { isSquareFull, sqRow: row, sqCol: col - 1 };
};
