import { Line, Dot, Score } from "@components";
import {
  onLineClick,
  buildBoardGrid,
  BOARD_DIMENSIONS,
  HOR_LINES_MATRIX,
  VER_LINES_MATRIX,
  SCORE_MATRIX,
} from "@utils/utility";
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
import { Dispatch, SetStateAction, useEffect } from "react";
import { useGameSocket } from "@hooks";
import { gameText } from "@lang";

interface BoardGameProps {
  player: PlayersList;
  setPlayer: Dispatch<SetStateAction<PlayersList>>;
}

// Visual size of each grid track; see buildBoardGrid for how they combine
// into the board's dot/line/square layout.
const DOT_TRACK = "18px";
const LINE_TRACK = "84px";
const BOARD_GRID = buildBoardGrid(BOARD_DIMENSIONS, DOT_TRACK, LINE_TRACK);

const playerName = (player: PlayersList) => gameText.playerNames[player];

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

  // When a LAN game server (see server/index.ts) is reachable, moves are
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

    if (result.success && !result.extraTurn) {
      const nextPlayer: PlayersList =
        currentPlayer === "movahed" ? "saadat" : "movahed";
      setPlayer(nextPlayer);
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
          {gameText.title}
        </h1>
        {connected ? (
          <div className="text-sm text-neutral-70 mb-2">
            {gameText.connectedAs}{" "}
            <span className="font-bold">
              {myRole && playerName(myRole)}
            </span>
          </div>
        ) : isFull ? (
          <div className="text-sm text-red-600 mb-2">{gameText.gameFull}</div>
        ) : (
          <div className="text-sm text-neutral-70 mb-2">
            {gameText.localMode}
          </div>
        )}
        {gameOver ? (
          <div className="text-2xl font-bold text-green-600">
            {gameText.gameOver}{" "}
            {movahedScore > saadatScore
              ? gameText.winner(playerName("movahed"))
              : saadatScore > movahedScore
                ? gameText.winner(playerName("saadat"))
                : gameText.draw}
          </div>
        ) : (
          <div className="text-xl text-neutral-70">
            {gameText.turn}{" "}
            <span className="font-bold">{playerName(currentPlayer)}</span>
          </div>
        )}
      </div>

      {/* Scores */}
      <div className="absolute top-32 flex gap-8 z-20">
        <div className="text-center">
          <div className="text-lg font-semibold text-movahed">
            {playerName("movahed")}
          </div>
          <div className="text-3xl font-bold text-movahed">{movahedScore}</div>
        </div>
        <div className="text-center">
          <div className="text-lg font-semibold text-saadat">
            {playerName("saadat")}
          </div>
          <div className="text-3xl font-bold text-saadat">{saadatScore}</div>
        </div>
      </div>

      {/* Game Board: dots, lines and squares share one grid so their
          intersections always line up exactly. */}
      <div
        className="grid z-10"
        style={{
          gridTemplateColumns: BOARD_GRID.templateColumns,
          gridTemplateRows: BOARD_GRID.templateRows,
        }}
      >
        {BOARD_GRID.cells.map((cell, index) => {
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
        {gameText.newGame}
      </button>
    </div>
  );
};

export default BoardGame;
