import { Line, Dot, Score } from "@components";
import { onLineClick } from "@utils/utility";
import { LineCharactersiticDto } from "@types";
import { BoardGameProps } from "./boardGame.interface";

//#region variables
// dimentions
const HOR_ELE = +import.meta.env.VITE_HOR_ELE;
const VER_ELE = +import.meta.env.VITE_VER_ELE;
// geometry
const HOR_LINES_ARRAY = Array.from({ length: HOR_ELE }, (_, i) => i);
const VER_LINES_ARRAY = Array.from({ length: HOR_ELE + 1 }, (_, i) => i);
const LINES_ROWS = Array.from({ length: VER_ELE }, (_, i) => i);
const DOTS_COLS_ARRAY = Array.from(
  { length: HOR_ELE + 1 },
  (_, i) => `dot-${i}`,
);
const DOTS_ROWS = Array.from({ length: VER_ELE + 1 }, (_, i) => `rows${i}`);
const SQUARE_ROWS = Array.from({ length: VER_ELE }, (_, i) => i);
const SQUARE_COLS = Array.from({ length: HOR_ELE }, (_, i) => i);
//#endregion

const BoardGame = ({ player, setPlayer }: BoardGameProps) => {
  //#region actions
  const onLineSelect = (args: LineCharactersiticDto & { Axis: "H" | "V" }) => {
    onLineClick({ ...args, playerTurn: player });
  };
  //#endregion
  return (
    <div className="w-screen h-screen bg-link-1 flex flex-col items-center justify-center relative">
      <div className="flex flex-col items-center justify-center gap-2 z-10">
        {LINES_ROWS.map((rowId) => (
          <>
            <ul className="flex items-center justify-center">
              {HOR_LINES_ARRAY.map((colId) => (
                <li
                  key={`board-game-grid-row-${rowId}-col-hor-${colId}`}
                  className="flex"
                >
                  <Line
                    pickedBy="movahed"
                    rotation=""
                    onClick={(selected) =>
                      onLineSelect({
                        selected,
                        col: colId,
                        row: rowId,
                        Axis: "H",
                      })
                    }
                  />
                </li>
              ))}
            </ul>
            <ul className="flex items-center justify-center">
              {VER_LINES_ARRAY.map((colId) => (
                <li
                  key={`board-game-grid-row-${rowId}-col-ver-${colId}`}
                  className="flex"
                >
                  <Line
                    pickedBy="saadat"
                    rotation="rotate-90"
                    onClick={(selected) =>
                      onLineSelect({
                        col: colId,
                        row: rowId,
                        selected,
                        Axis: "V",
                      })
                    }
                  />
                </li>
              ))}
            </ul>
          </>
        ))}
        <ul className="flex items-center justify-center">
          {HOR_LINES_ARRAY.map((colId) => (
            <li key={`board-game-grid-row-last-col-${colId}`} className="flex">
              <Line
                pickedBy="movahed"
                rotation=""
                onClick={(selected) =>
                  onLineSelect({
                    col: colId,
                    row: VER_ELE,
                    selected,
                    Axis: "H",
                  })
                }
              />
            </li>
          ))}
        </ul>
      </div>
      <div className="flex flex-col gap-21 absolute">
        {DOTS_ROWS.map((rowId) => (
          <div className="flex gap-21">
            {DOTS_COLS_ARRAY.map((colId) => (
              <Dot key={`dots-grid-row-${rowId}-${colId}`} />
            ))}
          </div>
        ))}
      </div>
      <div className="flex flex-col absolute">
        {SQUARE_ROWS.map((rowId) => (
          <div className="flex">
            {SQUARE_COLS.map((colId) => (
              <Score
                key={`score-square-row-$${rowId}-col-${colId}`}
                col={colId}
                row={rowId}
                wonBy=""
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

export default BoardGame;
