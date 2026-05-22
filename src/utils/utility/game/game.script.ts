import { LineCharactersiticDto, LineAxisList, PlayersList } from "@types";
import {
  HOR_LINES_MATRIX,
  VER_LINES_MATRIX,
  SCORE_MATRIX,
  totalCols,
  totalRows,
} from "./game.const";
import {
  MatricesDto,
  CreateSquerDto,
  SquareResDto,
  DEFAULT_RES,
} from "./game.interface";

export const onLineClick = (
  props: LineCharactersiticDto & {
    Axis: LineAxisList;
    playerTurn: PlayersList;
  },
) => {
  const { selected, ...args } = props;
  const matrices = handleUpdateMatrices(props);
  createSquare({ ...args, ...matrices });
};

const handleUpdateMatrices = ({
  Axis,
  col,
  row,
  selected,
}: LineCharactersiticDto & { Axis: LineAxisList }): MatricesDto => {
  let H_MATRIX = HOR_LINES_MATRIX;
  let V_MATRIX = VER_LINES_MATRIX;
  switch (Axis) {
    case "H":
      H_MATRIX[row][col] = selected;
      break;

    case "V":
      V_MATRIX[row][col] = selected;
      break;

    default:
      break;
  }
  return { H_MATRIX, V_MATRIX };
};

const createSquare = ({
  Axis,
  ...args
}: CreateSquerDto & { Axis: "V" | "H" }) => {
  switch (Axis) {
    case "H":
      createSquare_HLine(args);
      break;

    case "V":
      createSquare_VLine(args);
      break;

    default:
      break;
  }
};

const createSquare_HLine = (args: CreateSquerDto) => {
  const { row } = args;
  let top: SquareResDto = DEFAULT_RES;
  let bottom: SquareResDto = DEFAULT_RES;

  switch (row) {
    case 0:
      bottom = checkLowerSquare(args);
      break;

    case totalRows:
      top = checkUpperSquare(args);
      break;

    default:
      bottom = checkLowerSquare(args);
      top = checkUpperSquare(args);
      break;
  }
  return { top, bottom };
};

const createSquare_VLine = (args: CreateSquerDto) => {
  const { col } = args;
  let right: SquareResDto = DEFAULT_RES;
  let left: SquareResDto = DEFAULT_RES;

  switch (col) {
    case 0:
      right = checkRightSquare(args);
      break;

    case totalCols:
      left = checkLeftSquare(args);
      break;

    default:
      right = checkRightSquare(args);
      left = checkLeftSquare(args);
      break;
  }
  return { left, right };
};

const checkLowerSquare = ({
  col,
  row,
  V_MATRIX,
  H_MATRIX,
}: CreateSquerDto): SquareResDto => {
  const low_top = true; //current selected line
  const low_left = V_MATRIX[row][col]; //vertical line on left
  const low_right = V_MATRIX[row][col + 1]; //vertical line on right
  const low_bootom = H_MATRIX[row + 1][col]; // horizontal line on bottom
  const squar = [low_top, low_left, low_right, low_bootom];
  const isSquareFull = squar.every((i) => i);
  return { isSquareFull, sqRow: row, sqCol: col };
};

const checkUpperSquare = ({
  col,
  row,
  V_MATRIX,
  H_MATRIX,
}: CreateSquerDto): SquareResDto => {
  const up_bottom = true; //current selected line
  const up_left = V_MATRIX[row - 1][col]; //vertical line on left
  const up_right = V_MATRIX[row - 1][col + 1]; //vertical line on right
  const up_top = H_MATRIX[row - 1][col]; // horizontal line on top
  const squar = [up_bottom, up_left, up_right, up_top];
  const isSquareFull = squar.every((i) => i);
  return { isSquareFull, sqRow: row - 1, sqCol: col };
};

const checkRightSquare = ({
  col,
  row,
  V_MATRIX,
  H_MATRIX,
}: CreateSquerDto): SquareResDto => {
  const right_left = true; //current selected line
  const right_right = V_MATRIX[row][col + 1]; //vertical line on right
  const right_top = H_MATRIX[row][col]; // horizontal line on top
  const right_bottom = H_MATRIX[row + 1][col]; // horizontal line on bottom
  const squar = [right_left, right_right, right_top, right_bottom];
  const isSquareFull = squar.every((i) => i);
  return { isSquareFull, sqRow: row, sqCol: col };
};

const checkLeftSquare = ({
  col,
  row,
  V_MATRIX,
  H_MATRIX,
}: CreateSquerDto): SquareResDto => {
  const left_left = true; //current selected line
  const left_right = V_MATRIX[row][col - 1]; //vertical line on right
  const left_top = H_MATRIX[row][col - 1]; // horizontal line on top
  const left_bottom = H_MATRIX[row + 1][col - 1]; // horizontal line on bottom
  const squar = [left_bottom, left_left, left_right, left_top];
  const isSquareFull = squar.every((i) => i);
  return { isSquareFull, sqRow: row, sqCol: col - 1 };
};
