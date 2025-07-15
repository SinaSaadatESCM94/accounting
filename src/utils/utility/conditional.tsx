import { ReactElement, Children, ReactNode, isValidElement } from "react";

interface IConditional {
  children: ReactElement;
  render: boolean;
}
export const Conditional = ({ render, children }: IConditional) => {
  if (!render) return;
  return <>{children}</>;
};

interface SwitchProps {
  children: React.ReactNode;
}
export const Switch = ({ children }: SwitchProps) => {
  let match: React.ReactNode = null;
  let defaultCase: React.ReactNode = null;

  Children.forEach(children, (child) => {
    if (isValidElement(child)) {
      if (child.type === DefaultCase) {
        defaultCase = child;
      } else if (
        !match &&
        (child as React.ReactElement<CaseProps>).props.condition
      ) {
        match = child;
      }
    }
  });

  return <>{match || defaultCase}</>;
};

interface CaseProps {
  condition: boolean;
  children: ReactNode;
}
export const Case = ({ condition, children }: CaseProps) => {
  return condition ? <>{children}</> : null;
};

interface DefaultCaseProps {
  children: ReactNode;
}
export const DefaultCase: React.FC<DefaultCaseProps> = ({ children }) => {
  return <>{children}</>;
};
