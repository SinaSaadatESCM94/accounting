import { Line, Dot, Score } from "@components";
import { onLineClick } from "@utils/utility";
import { LineCharactersiticDto, PlayersList } from "@types";
import { useRecoilState } from "recoil";
import {
  currentPlayerAtom,
  movahedScoreAtom,
  saadatScoreAtom,
  horLinesMatrixAtom,
  verLinesMatrixAtom,
  scoreMatrixAtom,
  gameOverAtom,
} from "@store";
import {
  HOR_LINES_MATRIX,
  VER_LINES_MATRIX,
  SCORE_MATRIX,
} from "@utils/utility";
import { Dispatch, SetStateAction } from "react";

interface BoardGameProps {
  player: PlayersList;
  setPlayer: Dispatch<SetStateAction<PlayersList>>;
}

//#region variables
// dimensions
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
  const [currentPlayer, setCurrentPlayer] = useRecoilState(currentPlayerAtom);
  const [movahedScore, setMovahedScore] = useRecoilState(movahedScoreAtom);
  const [saadatScore, setSaadatScore] = useRecoilState(saadatScoreAtom);
  const [horLinesMatrix, setHorLinesMatrix] =
    useRecoilState(horLinesMatrixAtom);
  const [verLinesMatrix, setVerLinesMatrix] =
    useRecoilState(verLinesMatrixAtom);
  const [scoreMatrix, setScoreMatrix] = useRecoilState(scoreMatrixAtom);
  const [gameOver, setGameOver] = useRecoilState(gameOverAtom);

  //#region actions
  const onLineSelect = (args: LineCharactersiticDto & { Axis: "H" | "V" }) => {
    if (gameOver) return;

    const result = onLineClick(
      { ...args, playerTurn: currentPlayer },
      {
        horLinesMatrix,
        verLinesMatrix,
        scoreMatrix,
        currentPlayer,
        movahedScore,
        saadatScore,
      },
      {
        setHorLinesMatrix,
        setVerLinesMatrix,
        setScoreMatrix,
        setCurrentPlayer,
        setMovahedScore,
        setSaadatScore,
        setGameOver,
      },
    );

    if (result.success) {
      // Update player in parent component if turn changed
      if (!result.extraTurn) {
        const nextPlayer: PlayersList =
          currentPlayer === "movahed" ? "saadat" : "movahed";
        setPlayer(nextPlayer);
      }
    }
  };

  const resetGame = () => {
    setCurrentPlayer("movahed");
    setMovahedScore(0);
    setSaadatScore(0);
    setHorLinesMatrix(HOR_LINES_MATRIX.map((row) => [...row]));
    setVerLinesMatrix(VER_LINES_MATRIX.map((row) => [...row]));
    setScoreMatrix(SCORE_MATRIX.map((row) => [...row]));
    setGameOver(false);
    setPlayer("movahed");
  };
  //#endregion

  return (
    <div className="w-screen h-screen bg-link-1 flex flex-col items-center justify-center relative">
      {/* Game Status */}
      <div className="absolute top-8 text-center z-20">
        <h1 className="text-3xl font-bold mb-4 text-neutral-70">
          Dots and Boxes
        </h1>
        {gameOver ? (
          <div className="text-2xl font-bold text-green-600">
            بازی تمام شد!{" "}
            {movahedScore > saadatScore
              ? "برنده: موحد"
              : saadatScore > movahedScore
                ? "برنده: سعادت"
                : "مساوی"}
          </div>
        ) : (
          <div className="text-xl text-neutral-70">
            نوبت: <span className="font-bold">{currentPlayer}</span>
          </div>
        )}
      </div>

      {/* Scores */}
      <div className="absolute top-32 flex gap-8 z-20">
        <div className="text-center">
          <div className="text-lg font-semibold text-movahed">موحد</div>
          <div className="text-3xl font-bold text-movahed">{movahedScore}</div>
        </div>
        <div className="text-center">
          <div className="text-lg font-semibold text-saadat">سعادت</div>
          <div className="text-3xl font-bold text-saadat">{saadatScore}</div>
        </div>
      </div>

      {/* Game Board */}
      <div className="flex flex-col items-center justify-center gap-2 z-10">
        {LINES_ROWS.map((rowId) => (
          <div key={`row-${rowId}`}>
            <ul className="flex items-center justify-center">
              {HOR_LINES_ARRAY.map((colId) => (
                <li
                  key={`board-game-grid-row-${rowId}-col-hor-${colId}`}
                  className="flex"
                >
                  <Line
                    pickedBy={currentPlayer}
                    rotation=""
                    isDrawn={horLinesMatrix[rowId][colId]}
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
                    pickedBy={currentPlayer}
                    rotation="rotate-90"
                    isDrawn={verLinesMatrix[rowId][colId]}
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
          </div>
        ))}
        <ul className="flex items-center justify-center">
          {HOR_LINES_ARRAY.map((colId) => (
            <li key={`board-game-grid-row-last-col-${colId}`} className="flex">
              <Line
                pickedBy={currentPlayer}
                rotation=""
                isDrawn={horLinesMatrix[VER_ELE][colId]}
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

      {/* Dots Grid */}
      <div className="flex flex-col gap-21 absolute">
        {DOTS_ROWS.map((rowId) => (
          <div key={rowId} className="flex gap-21">
            {DOTS_COLS_ARRAY.map((colId) => (
              <Dot key={`dots-grid-row-${rowId}-${colId}`} />
            ))}
          </div>
        ))}
      </div>

      {/* Score Squares */}
      <div className="flex flex-col absolute">
        {SQUARE_ROWS.map((rowId) => (
          <div key={`square-row-${rowId}`} className="flex">
            {SQUARE_COLS.map((colId) => (
              <Score
                key={`score-square-row-${rowId}-col-${colId}`}
                col={colId}
                row={rowId}
                wonBy={currentPlayer}
              />
            ))}
          </div>
        ))}
      </div>

      {/* Reset Button */}
      <button
        onClick={resetGame}
        className="absolute bottom-8 px-6 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition z-20"
      >
        بازی جدید
      </button>
    </div>
  );
};

export default BoardGame;
