import { CoordinateDto } from "@types";

export interface MatricesDto {
  H_MATRIX: string[][];
  V_MATRIX: string[][];
  S_MATRIX: string[][];
}

export interface CreateSquerDto extends CoordinateDto, MatricesDto {}

export interface SquareResDto {
  isSquareFull: boolean;
  sqRow: number;
  sqCol: number;
}

export const DEFAULT_RES: SquareResDto = {
  isSquareFull: false,
  sqCol: 0,
  sqRow: 0,
};

export interface OnLineClickResDto {
  success: boolean;
  squaresCompleted: number;
  extraTurn: boolean;
}
