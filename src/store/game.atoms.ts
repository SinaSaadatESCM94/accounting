import { atom } from "recoil";
import { recoilPersist } from "recoil-persist";
import { PlayersList } from "@types";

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

// Change these to store player names instead of booleans
export const horLinesMatrixAtom = atom<boolean[][]>({
  key: "horLinesMatrix",
  default: [],
  effects_UNSTABLE: [persistAtom],
});

export const verLinesMatrixAtom = atom<boolean[][]>({
  key: "verLinesMatrix",
  default: [],
  effects_UNSTABLE: [persistAtom],
});

export const scoreMatrixAtom = atom<string[][]>({
  key: "scoreMatrix",
  default: [],
  effects_UNSTABLE: [persistAtom],
});

export const gameOverAtom = atom<boolean>({
  key: "gameOver",
  default: false,
  effects_UNSTABLE: [persistAtom],
});
