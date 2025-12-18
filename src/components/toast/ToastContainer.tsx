import { Component } from "react";
import type { ToastContainerController, IToast } from "./model";
import { Toast } from "./Toast";
import s from "./ToastContainer.module.css";

type ToastContainerProps = {
  controller: ToastContainerController;
};

type ToastContainerState = {
  toasts: IToast[];
};

export class ToastContainer extends Component<
  ToastContainerProps,
  ToastContainerState
> {
  constructor(props: ToastContainerProps) {
    super(props);
    this.state = {
      toasts: [],
    };

    props.controller._setToasts = (toasts) => {
      this.setState({
        toasts,
      });
    };
  }

  render() {
    return (
      <ul className={s.toastContainer}>
        {this.state.toasts.map((toast) => (
          <li key={toast.id}>
            <Toast
              title={toast.title}
              message={toast.message}
              onClick={() => this.props.controller.closeToast(toast.id)}
              timestamp={toast.time.toDateString()}
            />
          </li>
        ))}
      </ul>
    );
  }
}
