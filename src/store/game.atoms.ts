import { atom } from "recoil";
import { recoilPersist } from "recoil-persist";
import {
  HOR_LINES_MATRIX,
  SCORE_MATRIX,
  VER_LINES_MATRIX,
} from "@utils/utility";
import { PlayersList } from "@types";

const { persistAtom } = recoilPersist();

export const currentPlayerAtom = atom<PlayersList>({
  key: "currentPlayer",
  effects_UNSTABLE: [persistAtom],
  default: "movahed",
});

export const player1ScoreAtom = atom<number>({
  key: "player1Score",
  default: 0,
});

export const player2ScoreAtom = atom<number>({
  key: "player2Score",
  default: 0,
});

export const horLinesMatrixAtom = atom<boolean[][]>({
  key: "horLinesMatrix",
  default: HOR_LINES_MATRIX, // your initial matrix
});

export const verLinesMatrixAtom = atom<boolean[][]>({
  key: "verLinesMatrix",
  default: VER_LINES_MATRIX,
});

export const scoreMatrixAtom = atom<string[][]>({
  key: "scoreMatrix",
  default: SCORE_MATRIX,
});
