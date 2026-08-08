export const gameText = {
  title: "نقطه و جعبه",
  connectedAs: "متصل به عنوان:",
  gameFull: "بازی پر است",
  localMode: "حالت محلی (بدون اتصال به سرور)",
  gameOver: "بازی تمام شد!",
  turn: "نوبت:",
  draw: "مساوی",
  newGame: "بازی جدید",
  winner: (playerName: string) => `برنده: ${playerName}`,
  playerNames: {
    movahed: "موحد",
    saadat: "سعادت",
  },
} as const;
