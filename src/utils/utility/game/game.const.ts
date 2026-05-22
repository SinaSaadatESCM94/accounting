const HOR_ELE = +import.meta.env.VITE_HOR_ELE;
const VER_ELE = +import.meta.env.VITE_VER_ELE;

export const totalRows = VER_ELE;
export const totalCols = HOR_ELE;

export const HOR_LINES_MATRIX = Array.from({ length: VER_ELE + 1 }, (_) =>
  Array.from({ length: HOR_ELE }, (_) => false),
);

export const VER_LINES_MATRIX = Array.from({ length: VER_ELE }, (_) =>
  Array.from({ length: HOR_ELE + 1 }, (_) => false),
);

export const SCORE_MATRIX = Array.from({ length: VER_ELE }, (_) =>
  Array.from({ length: HOR_ELE }, (_) => ""),
);
