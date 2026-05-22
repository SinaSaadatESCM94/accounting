import { useState } from "react";
import { twClassNames } from "@utils/utility";
import { LineProps } from "./line.interface";

export const Line = ({ pickedBy, rotation, onClick }: LineProps) => {
  const [selected, setSelected] = useState<boolean>(false);
  return (
    <button
      onClick={() => {
        if (selected) return;
        onClick(true);
        setSelected(true);
      }}
      className="w-24 h-10 border-0 flex items-center cursor-pointer opacity-70 hover:opacity-100 transition-all duration-100"
    >
      <span
        className={twClassNames(
          "w-full border border-2 transition-all cursor-pointer",
          rotation,
          selected ? `border-${pickedBy}` : "border-neutral-70 border-dashed",
        )}
      />
    </button>
  );
};
