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
import { Dispatch, SetStateAction, useEffect } from "react";
import { useGameSocket } from "@hooks";

interface BoardGameProps {
  player: PlayersList;
  setPlayer: Dispatch<SetStateAction<PlayersList>>;
}

//#region variables
// dimensions
const HOR_ELE = +import.meta.env.VITE_HOR_ELE;
const VER_ELE = +import.meta.env.VITE_VER_ELE;

// geometry
// The board is one CSS grid so dots, lines and squares share the exact same
// coordinate system instead of three independently-positioned layers that
// can drift out of alignment.
const DOT_TRACK = "18px";
const LINE_TRACK = "84px";

const buildTemplate = (count: number) =>
  Array.from({ length: 2 * count + 1 }, (_, i) =>
    i % 2 === 0 ? DOT_TRACK : LINE_TRACK,
  ).join(" ");

const GRID_TEMPLATE_COLUMNS = buildTemplate(HOR_ELE);
const GRID_TEMPLATE_ROWS = buildTemplate(VER_ELE);

type GridCell =
  | { type: "dot" }
  | { type: "hLine"; row: number; col: number }
  | { type: "vLine"; row: number; col: number }
  | { type: "square"; row: number; col: number };

// r/c walk the grid's dot+line tracks: even indices are dot tracks, odd
// indices are line tracks. (even, even) -> dot, (even, odd) -> horizontal
// line, (odd, even) -> vertical line, (odd, odd) -> square.
const GRID_CELLS: GridCell[] = [];
for (let r = 0; r <= 2 * VER_ELE; r++) {
  for (let c = 0; c <= 2 * HOR_ELE; c++) {
    if (r % 2 === 0 && c % 2 === 0) {
      GRID_CELLS.push({ type: "dot" });
    } else if (r % 2 === 0) {
      GRID_CELLS.push({ type: "hLine", row: r / 2, col: (c - 1) / 2 });
    } else if (c % 2 === 0) {
      GRID_CELLS.push({ type: "vLine", row: (r - 1) / 2, col: c / 2 });
    } else {
      GRID_CELLS.push({ type: "square", row: (r - 1) / 2, col: (c - 1) / 2 });
    }
  }
}
//#endregion

const BoardGame = ({ setPlayer }: BoardGameProps) => {
  const [currentPlayer, setCurrentPlayer] = useRecoilState(currentPlayerAtom);
  const [movahedScore, setMovahedScore] = useRecoilState(movahedScoreAtom);
  const [saadatScore, setSaadatScore] = useRecoilState(saadatScoreAtom);
  const [horLinesMatrix, setHorLinesMatrix] =
    useRecoilState(horLinesMatrixAtom);
  const [verLinesMatrix, setVerLinesMatrix] =
    useRecoilState(verLinesMatrixAtom);
  const [scoreMatrix, setScoreMatrix] = useRecoilState(scoreMatrixAtom);
  const [gameOver, setGameOver] = useRecoilState(gameOverAtom);

  // When a LAN game server (see server/index.js) is reachable, moves are
  // sent to it and board state is driven by its broadcasts instead of
  // being mutated locally - that's what keeps two PCs in sync. If no
  // server is running, `connected` stays false and play falls back to
  // local hot-seat mode exactly as before.
  const { connected, myRole, isFull, sendSelectLine, sendReset } =
    useGameSocket();

  useEffect(() => {
    if (myRole) setPlayer(myRole);
  }, [myRole, setPlayer]);

  //#region actions
  const onLineSelect = (args: LineCharactersiticDto & { Axis: "H" | "V" }) => {
    if (gameOver) return;

    if (connected) {
      if (myRole !== currentPlayer) return; // not this PC's turn
      sendSelectLine(args.Axis, args.row, args.col);
      return;
    }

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
    if (connected) {
      sendReset();
      return;
    }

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
        {connected ? (
          <div className="text-sm text-neutral-70 mb-2">
            Connected as:{" "}
            <span className="font-bold">
              {myRole === "movahed" ? "Movahed" : "Saadat"}
            </span>
          </div>
        ) : isFull ? (
          <div className="text-sm text-red-600 mb-2">Game is full</div>
        ) : (
          <div className="text-sm text-neutral-70 mb-2">
            Local mode (not connected to server)
          </div>
        )}
        {gameOver ? (
          <div className="text-2xl font-bold text-green-600">
            Game over!{" "}
            {movahedScore > saadatScore
              ? "Winner: Movahed"
              : saadatScore > movahedScore
                ? "Winner: Saadat"
                : "Draw"}
          </div>
        ) : (
          <div className="text-xl text-neutral-70">
            Turn:{" "}
            <span className="font-bold">
              {currentPlayer === "movahed" ? "Movahed" : "Saadat"}
            </span>
          </div>
        )}
      </div>

      {/* Scores */}
      <div className="absolute top-32 flex gap-8 z-20">
        <div className="text-center">
          <div className="text-lg font-semibold text-movahed">Movahed</div>
          <div className="text-3xl font-bold text-movahed">{movahedScore}</div>
        </div>
        <div className="text-center">
          <div className="text-lg font-semibold text-saadat">Saadat</div>
          <div className="text-3xl font-bold text-saadat">{saadatScore}</div>
        </div>
      </div>

      {/* Game Board: dots, lines and squares share one grid so their
          intersections always line up exactly. */}
      <div
        className="grid z-10"
        style={{
          gridTemplateColumns: GRID_TEMPLATE_COLUMNS,
          gridTemplateRows: GRID_TEMPLATE_ROWS,
        }}
      >
        {GRID_CELLS.map((cell, index) => {
          switch (cell.type) {
            case "dot":
              return <Dot key={`dot-${index}`} />;

            case "hLine":
              return (
                <Line
                  key={`hline-${cell.row}-${cell.col}`}
                  axis="H"
                  pickedBy={
                    (horLinesMatrix[cell.row][cell.col] as PlayersList) ||
                    currentPlayer
                  }
                  isDrawn={!!horLinesMatrix[cell.row][cell.col]}
                  onClick={(selected) =>
                    onLineSelect({
                      selected,
                      col: cell.col,
                      row: cell.row,
                      Axis: "H",
                    })
                  }
                />
              );

            case "vLine":
              return (
                <Line
                  key={`vline-${cell.row}-${cell.col}`}
                  axis="V"
                  pickedBy={
                    (verLinesMatrix[cell.row][cell.col] as PlayersList) ||
                    currentPlayer
                  }
                  isDrawn={!!verLinesMatrix[cell.row][cell.col]}
                  onClick={(selected) =>
                    onLineSelect({
                      selected,
                      col: cell.col,
                      row: cell.row,
                      Axis: "V",
                    })
                  }
                />
              );

            case "square":
              return (
                <Score
                  key={`square-${cell.row}-${cell.col}`}
                  col={cell.col}
                  row={cell.row}
                  wonBy={scoreMatrix[cell.row][cell.col] as PlayersList | ""}
                />
              );
          }
        })}
      </div>

      {/* Reset Button */}
      <button
        onClick={resetGame}
        className="absolute bottom-8 px-6 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition z-20"
      >
        New Game
      </button>
    </div>
  );
};

export default BoardGame;
