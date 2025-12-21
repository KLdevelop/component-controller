import { useRef } from "react"
import { ToasterController } from "./model"

export const useToaster = () => {
    const controllerRef = useRef(new ToasterController());

    // eslint-disable-next-line react-hooks/refs
    return controllerRef.current;
}