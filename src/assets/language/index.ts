import * as en from "./en";
import * as fa from "./fa";

export const locales = { en, fa } as const;
export type Locale = keyof typeof locales;

// The app's active language. Swap this import (or wire it to a user
// setting) to change every `@lang`-sourced string across the app at once.
export * from "./en";
