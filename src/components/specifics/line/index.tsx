// src/components/Line.tsx
import { twClassNames } from "@utils/utility";
import { LineProps } from "./line.interface";

export const Line = ({
  pickedBy,
  axis,
  onClick,
  isDrawn,
}: LineProps & { isDrawn: boolean }) => {
  const handleClick = () => {
    if (isDrawn) return;
    onClick(true);
  };

  return (
    <button
      onClick={handleClick}
      className="w-full h-full border-0 flex items-center justify-center cursor-pointer opacity-70 hover:opacity-100 transition-all duration-100"
      disabled={isDrawn}
    >
      <span
        className={twClassNames(
          "transition-all",
          axis === "H" ? "w-full h-0 border-t-2" : "h-full w-0 border-l-2",
          isDrawn
            ? twClassNames(
                `border-${pickedBy}`,
                "animate-[line-draw_0.35s_ease-out]",
              )
            : "border-neutral-70 border-dashed",
        )}
      />
    </button>
  );
};
