import { twClassNames } from "@utils/utility";

function SkeletonAtom({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={twClassNames("animate-pulse bg-neutral-50", className)}
      {...props}
    />
  );
}

export { SkeletonAtom };
