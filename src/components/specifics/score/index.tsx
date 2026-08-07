import { twClassNames } from "@utils/utility";
import { ScoreProps } from "./score.interface";

export const Score = ({ col, row, wonBy }: ScoreProps) => (
  <span
    className={twClassNames(
      "size-24 flex items-center justify-center text-2xl font-bold leading-16",
      wonBy ? `text-${wonBy}` : "",
    )}
  >
    {!!wonBy ? wonBy[0].toUpperCase() : ""}
  </span>
);
