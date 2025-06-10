import { useEffect, useRef, useState } from "react";
import type { ComponentType } from "react";
import { createPortal } from "react-dom";
import { colors, twClassNames } from "@utils/utility";
import {
  CheckCircleIcon,
  InfoTriangleIcon,
  CloseIcon,
  SVGProps,
} from "@assets/svgs";
import { AlertProps } from "./alert.interface";

const ALERT_ICONS = {
  warning: InfoTriangleIcon,
  info: InfoTriangleIcon,
  success: CheckCircleIcon,
  error: InfoTriangleIcon,
};

export const Alert = ({
  isShow = false,
  message = "",
  type = "warning",
  onClose = () => {},
}: AlertProps) => {
  //#region states and ref
  const [isAlertShown, setIsAlertShown] = useState<boolean>(false);
  const nodeElement = useRef<HTMLDivElement>(
    document.createElement("div")
  ).current;
  //#endregion

  //#region lifeCycle
  useEffect(() => {
    if (isShow) {
      document
        ?.getElementById("alert")
        ?.appendChild(nodeElement)
        .classList.add("main-alert-container");
      setTimeout(() => setIsAlertShown(true), 10);
    } else {
      removeAlertNode();
    }
    return () => removeAlertNode();
  }, [nodeElement, isShow]);

  useEffect(() => {
    if (isShow) {
      setTimeout(() => setIsAlertShown(false), 5000);
      setTimeout(() => {
        onClose();
        removeAlertNode();
      }, 5500);
    }
  }, [isShow]);
  //#endregion

  //#region functions
  const removeAlertNode = () => {
    if (document?.getElementById("alert")?.children.length) {
      document?.getElementById("alert")?.childNodes[0].remove();
    }
  };
  const handleOnCloseClick = () => {
    setIsAlertShown(false);
    onClose();
  };
  //#endregion

  //#region DOM
  const iconComponents = (ComponentName: ComponentType<SVGProps>) => (
    <ComponentName color={colors.neutral700} size={16} />
  );

  return createPortal(
    isShow && (
      <div
        className={twClassNames(
          "xs:w-full sm:w-80 h-16 flex items-center bg-white border-b-4 rounded-2xl py-2 px-4 shadow-lg gap-2 fixed bottom-[10rem] xs:right-[-100%] sm:right-[-20rem] ml:right[-24rem] transition-all duration-500 delay-100 z-alert",
          isAlertShown
            ? "xs:translate-x-[-100%] sm:translate-x-[-22rem]"
            : "translate-x-[100%]",
          type === "error" && "border-error",
          type === "success" && "border-success",
          type === "warning" && "border-warning",
          type === "info" && "border-link"
        )}
      >
        <span className="w-4 h-full">{iconComponents(ALERT_ICONS[type])}</span>
        <span className="flex-grow h-full text-wrap overflow-hidden text-lg font-500 leading-20">
          {message}
        </span>
        <span className="w-4 h-full flex" onClick={handleOnCloseClick}>
          {iconComponents(CloseIcon)}
        </span>
      </div>
    ),
    nodeElement
  );
};
//#endregion
