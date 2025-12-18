import { useRef } from "react"
import { ToastContainerController } from "./model"

export const useToastController = () => {
    const controllerRef = useRef(new ToastContainerController());

    // eslint-disable-next-line react-hooks/refs
    return controllerRef.current;
}