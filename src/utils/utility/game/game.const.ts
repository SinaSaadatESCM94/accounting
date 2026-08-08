import { createInitialBoardState, BoardDimensions } from "@shared/gameCore";

// The only place the client reads board size from Vite's env - everything
// downstream takes dimensions as a parameter instead of reaching for env
// vars itself, so the same rules engine also runs unmodified on the server.
const HOR_ELE = +import.meta.env.VITE_HOR_ELE;
const VER_ELE = +import.meta.env.VITE_VER_ELE;

export const BOARD_DIMENSIONS: BoardDimensions = { rows: VER_ELE, cols: HOR_ELE };

export const totalRows = VER_ELE;
export const totalCols = HOR_ELE;

const initialBoardState = createInitialBoardState(BOARD_DIMENSIONS);

export const HOR_LINES_MATRIX = initialBoardState.horLinesMatrix;
export const VER_LINES_MATRIX = initialBoardState.verLinesMatrix;
export const SCORE_MATRIX = initialBoardState.scoreMatrix;
