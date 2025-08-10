import { SVGProps } from "@assets/svgs";
import { colors } from "@utils/utility";

export const FilterIcon = ({
  color = colors.black,
  size = 24,
  variant,
}: SVGProps) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill={color}
      width={`${size}px`}
      height={`${size}px`}
      viewBox="0 0 24 24"
      className={variant}
    >
      <path d="M7 11h10v2H7zM4 7h16v2H4zm6 8h4v2h-4z" />
    </svg>
  );
};
