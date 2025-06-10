export type AlertTypes = "success" | "error" | "warning" | "info";

export interface AlertProps {
  isShow: boolean;
  message: string;
  type: AlertTypes;
  onClose: () => void;
}
