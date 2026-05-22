import { PlayersList } from "@types";

export interface LineProps {
  pickedBy: PlayersList;
  rotation: "rotate-90" | "";
  onClick: (selected: true) => void;
}
