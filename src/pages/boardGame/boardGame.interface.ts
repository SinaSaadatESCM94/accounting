import { PlayersList } from "@types";
import { Dispatch, SetStateAction } from "react";

export interface BoardGameProps {
  player: PlayersList;
  setPlayer: Dispatch<SetStateAction<PlayersList>>;
}
