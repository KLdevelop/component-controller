import { useRef } from "react";
import { AlertController } from "./model";

export const useAlert = () => {
  const alertControllerRef = useRef(new AlertController());

  // eslint-disable-next-line react-hooks/refs
  return alertControllerRef.current;
};
