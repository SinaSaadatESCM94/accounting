// src/components/Line.tsx
import { useState } from "react";
import { twClassNames } from "@utils/utility";
import { LineProps } from "./line.interface";

export const Line = ({
  pickedBy,
  rotation,
  onClick,
  isDrawn,
}: LineProps & { isDrawn: boolean }) => {
  const [selected, setSelected] = useState<boolean>(false);

  const handleClick = () => {
    if (selected || isDrawn) return;
    onClick(true);
    setSelected(true);
  };

  return (
    <button
      onClick={handleClick}
      className="w-24 h-10 border-0 flex items-center cursor-pointer opacity-70 hover:opacity-100 transition-all duration-100"
      disabled={selected || isDrawn}
    >
      <span
        className={twClassNames(
          "w-full border border-2 transition-all cursor-pointer",
          rotation,
          selected || isDrawn
            ? `border-${pickedBy}`
            : "border-neutral-70 border-dashed",
        )}
      />
    </button>
  );
};
