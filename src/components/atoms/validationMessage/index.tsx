import type { ValidationMessageProps } from "./validationMessage.interface";

export const ValidationMessage = ({ errorMessage }: ValidationMessageProps) => {
  return (
    <div className="w-full h-4 text-error-5 mt-1 truncate text-md font-500 leading-16">
      {errorMessage}
    </div>
  );
};
