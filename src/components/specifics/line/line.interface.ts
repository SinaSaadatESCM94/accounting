import { PlayersList } from "@types";

export interface LineProps {
  pickedBy: PlayersList;
  axis: "H" | "V";
  onClick: (selected: true) => void;
}
