import { Component } from "react";
import type { ToasterController, IToast } from "./model";
import { Toast } from "./Toast";
import s from "./Toaster.module.css";

type ToasterProps = {
  controller: ToasterController;
};

type ToaserState = {
  toasts: IToast[];
};

export class Toaster extends Component<ToasterProps, ToaserState> {
  constructor(props: ToasterProps) {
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
      <ul className={s.toaster}>
        {this.state.toasts.map((toast) => (
          <li key={toast.id}>
            <Toast
              title={toast.title}
              message={toast.message}
              onClick={() => this.props.controller.closeToast(toast.id)}
              timestamp={`${toast.time.getHours()}:${toast.time.getMinutes()}`}
            />
          </li>
        ))}
      </ul>
    );
  }
}
