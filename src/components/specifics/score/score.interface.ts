import { CoordinateDto, PlayersList } from "@types";

export interface ScoreProps extends CoordinateDto {
  wonBy: PlayersList | "";
}
