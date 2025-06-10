import { createContext, useState, ReactNode } from "react";
import { Alert } from "@components";
import {
  AlertContextProps,
  ShowAlertProps,
  AlertStatesInterface,
} from "./alertContext.interface";

export const AlertContext = createContext<AlertContextProps>({
  showAlert: () => {},
});

export const AlertProvider = ({ children }: { children: ReactNode }) => {
  const [alertStates, setAlertStates] = useState<AlertStatesInterface>({
    type: "error",
    message: "",
    isShow: false,
  });

  const showAlert = ({ message, type }: ShowAlertProps) => {
    setAlertStates({ isShow: true, message, type });
  };

  const hideAlert = () => {
    setAlertStates({ ...alertStates, isShow: false });
  };

  return (
    <AlertContext.Provider value={{ showAlert }}>
      <Alert {...alertStates} onClose={hideAlert} />
      {children}
    </AlertContext.Provider>
  );
};
