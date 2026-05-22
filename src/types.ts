export type PlayersList = "movahed" | "saadat";

export enum PlayersEnum {
  movahed = "movahed",
  saadat = "saadat",
}

export interface CoordinateDto {
  col: number;
  row: number;
}
export interface LineCharactersiticDto extends CoordinateDto {
  selected: true;
}

export type LineAxisList = "V" | "H";

export * from "./components/components.interface";
