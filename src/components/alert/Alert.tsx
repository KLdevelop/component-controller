import { Component, createRef } from "react";
import type { AlertControl, AlertData } from "./model";

type AlertProps = {
  control: AlertControl;
};

type AlertState = {
  alertData: AlertData | null;
};

export class Alert extends Component<AlertProps, AlertState> {
  constructor(props: AlertProps) {
    super(props);

    this.state = {
      alertData: null,
    };

    props.control._setAlertStateSetter((alertData) =>
      this.setState({ alertData })
    );
  }

  readonly dialogRef = createRef<HTMLDialogElement>();

  componentDidUpdate() {
    if (this.state.alertData) {
      this.dialogRef.current?.showModal();
    }
  }

  render() {
    return (
      this.state.alertData && (
        <dialog ref={this.dialogRef}>
          <strong>{this.state.alertData.title}</strong>
          <p>{this.state.alertData.message}</p>
          <button type="button" onClick={this.props.control.closeAlert}>
            Close
          </button>
        </dialog>
      )
    );
  }
}
