import type { LabelProps } from "./label.interface";

export const Label = ({ htmlFor, label }: LabelProps) => {
  return (
    <label
      htmlFor={htmlFor}
      className="w-full items-center text-neutral-500 pb-2 text-xl ml:text-2xl font-500 leading-28"
    >
      {label}
    </label>
  );
};
