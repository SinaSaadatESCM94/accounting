import { useEffect, useState } from "react";
import { AlertProvider } from "@context";
import BoardGame from "@pages/boardGame";
import "./App.scss";
import { PlayersList } from "@types";
import { insertPlayer } from "@utils/utility";

function App() {
  const [player, setPlayer] = useState<PlayersList>("movahed");

  useEffect(() => {
    insertPlayer(player);
  }, [player]);

  //#region actions
  const switchPalyer = () => {
    const nextPalyer: PlayersList = player === "saadat" ? "movahed" : "saadat";
    setPlayer(nextPalyer);
  };
  //#endregion

  return (
    <AlertProvider>
      <BoardGame player={player} setPlayer={setPlayer} />
    </AlertProvider>
  );
}

export default App;
