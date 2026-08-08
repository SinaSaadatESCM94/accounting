import { twClassNames } from "@utils/utility";
import { ScoreProps } from "./score.interface";

export const Score = ({ wonBy }: ScoreProps) => (
  <span
    className={twClassNames(
      "w-full h-full flex items-center justify-center text-2xl font-bold",
      wonBy ? `text-${wonBy}` : "",
    )}
  >
    {wonBy ? wonBy[0].toUpperCase() : ""}
  </span>
);
