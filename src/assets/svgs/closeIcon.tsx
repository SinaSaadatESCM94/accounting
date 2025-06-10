import { SVGProps } from "../svgs";
import { colors } from "@utils/utility";

export const CloseIcon = ({
  color = colors.black,
  size = 24,
  variant,
}: SVGProps) => {
  return (
    <svg
      width={`${size}px`}
      height={`${size}px`}
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={variant}
    >
      <path
        d="M3.33325 12.6663L12.6666 3.33301"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M12.6666 12.6663L3.33325 3.33301"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};
