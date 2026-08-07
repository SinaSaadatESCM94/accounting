import { PlayersList } from "@types";

const LOCALHOST_PLAYER_LABEL = "player_name";

export const insertPlayer = (player: PlayersList) =>
  localStorage.setItem(LOCALHOST_PLAYER_LABEL, player);

export const getPlayer = (): PlayersList | null => {
  const player = localStorage.getItem(LOCALHOST_PLAYER_LABEL);
  return player as PlayersList | null;
};
