import { atom } from "recoil";
import { recoilPersist } from "recoil-persist";
import { PlayersList } from "@types";
import {
  HOR_LINES_MATRIX,
  VER_LINES_MATRIX,
  SCORE_MATRIX,
} from "@utils/utility";

const { persistAtom } = recoilPersist();

export const currentPlayerAtom = atom<PlayersList>({
  key: "currentPlayer",
  default: "movahed",
  effects_UNSTABLE: [persistAtom],
});

export const movahedScoreAtom = atom<number>({
  key: "movahedScore",
  default: 0,
  effects_UNSTABLE: [persistAtom],
});

export const saadatScoreAtom = atom<number>({
  key: "saadatScore",
  default: 0,
  effects_UNSTABLE: [persistAtom],
});

export const horLinesMatrixAtom = atom<string[][]>({
  key: "horLinesMatrix",
  default: HOR_LINES_MATRIX.map((row) => [...row]),
  effects_UNSTABLE: [persistAtom],
});

export const verLinesMatrixAtom = atom<string[][]>({
  key: "verLinesMatrix",
  default: VER_LINES_MATRIX.map((row) => [...row]),
  effects_UNSTABLE: [persistAtom],
});

export const scoreMatrixAtom = atom<string[][]>({
  key: "scoreMatrix",
  default: SCORE_MATRIX.map((row) => [...row]),
  effects_UNSTABLE: [persistAtom],
});

export const gameOverAtom = atom<boolean>({
  key: "gameOver",
  default: false,
  effects_UNSTABLE: [persistAtom],
});
