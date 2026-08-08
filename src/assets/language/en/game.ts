export const gameText = {
  title: "Dots and Boxes",
  connectedAs: "Connected as:",
  gameFull: "Game is full",
  localMode: "Local mode (not connected to server)",
  gameOver: "Game over!",
  turn: "Turn:",
  draw: "Draw",
  newGame: "New Game",
  winner: (playerName: string) => `Winner: ${playerName}`,
  playerNames: {
    movahed: "Movahed",
    saadat: "Saadat",
  },
} as const;
