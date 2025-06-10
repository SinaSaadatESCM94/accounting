import { useContext } from "react";
import { AlertContext } from "@context";

/**
 * useAlert is defined as a hook which makes alert accessible through whole project.
 * it only needs type and message props to be invoked using useAlert hook.
 * other alert required props including isShow and onClose are handled in context
 * Usage:
 * 1. import { useAlert } from "@context";
 * 2. const { showAlert } = useAlert();
 * 3. showAlert({type :"error" ,message:"custome message"})
 */
export const useAlert = () => {
  const context = useContext(AlertContext);
  return context;
};
