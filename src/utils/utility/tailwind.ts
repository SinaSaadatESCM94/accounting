import { clsx } from "clsx";
import type { ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export const twClassNames = (...inputs: ClassValue[]) => twMerge(clsx(inputs));
