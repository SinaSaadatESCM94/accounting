import { AlertProps } from "@components";

export interface ShowAlertProps extends Pick<AlertProps, "message" | "type"> {}

export interface AlertStatesInterface
  extends Pick<AlertProps, "message" | "type" | "isShow"> {}

export interface AlertContextProps {
  showAlert: ({ message, type }: ShowAlertProps) => void;
}
