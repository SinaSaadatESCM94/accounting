import { BoardDimensions } from "@shared/gameCore";

export type GridCell =
  | { type: "dot" }
  | { type: "hLine"; row: number; col: number }
  | { type: "vLine"; row: number; col: number }
  | { type: "square"; row: number; col: number };

export interface BoardGrid {
  templateColumns: string;
  templateRows: string;
  cells: GridCell[];
}

const buildTemplate = (count: number, dotTrack: string, lineTrack: string) =>
  Array.from({ length: 2 * count + 1 }, (_, i) =>
    i % 2 === 0 ? dotTrack : lineTrack,
  ).join(" ");

/**
 * Lays dots, lines and squares out on one CSS grid so they share the exact
 * same coordinate system - no risk of independently-positioned layers
 * drifting out of alignment. Pure and framework-agnostic so it's easy to
 * test on its own.
 */
export const buildBoardGrid = (
  { rows, cols }: BoardDimensions,
  dotTrack: string,
  lineTrack: string,
): BoardGrid => {
  const cells: GridCell[] = [];

  // r/c walk the grid's dot+line tracks: even indices are dot tracks, odd
  // indices are line tracks. (even, even) -> dot, (even, odd) -> horizontal
  // line, (odd, even) -> vertical line, (odd, odd) -> square.
  for (let r = 0; r <= 2 * rows; r++) {
    for (let c = 0; c <= 2 * cols; c++) {
      if (r % 2 === 0 && c % 2 === 0) {
        cells.push({ type: "dot" });
      } else if (r % 2 === 0) {
        cells.push({ type: "hLine", row: r / 2, col: (c - 1) / 2 });
      } else if (c % 2 === 0) {
        cells.push({ type: "vLine", row: (r - 1) / 2, col: c / 2 });
      } else {
        cells.push({ type: "square", row: (r - 1) / 2, col: (c - 1) / 2 });
      }
    }
  }

  return {
    templateColumns: buildTemplate(cols, dotTrack, lineTrack),
    templateRows: buildTemplate(rows, dotTrack, lineTrack),
    cells,
  };
};
