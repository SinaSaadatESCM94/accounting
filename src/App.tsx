// src/App.tsx
import { useEffect, useState } from "react";
import { AlertProvider } from "@context";
import BoardGame from "@pages/boardGame";
import "./App.scss";
import { PlayersList } from "@types";
import { insertPlayer } from "@utils/utility";
import { RecoilRoot } from "recoil";

function App() {
  const [player, setPlayer] = useState<PlayersList>("movahed");

  useEffect(() => {
    insertPlayer(player);
  }, [player]);

  return (
    <RecoilRoot>
      <AlertProvider>
        <BoardGame player={player} setPlayer={setPlayer} />
      </AlertProvider>
    </RecoilRoot>
  );
}

export default App;
