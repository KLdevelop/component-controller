export type AlertData = {
  title: string;
  message: string;
};

type AlertMethods = {
  alert(data: AlertData): Promise<void>;
  closeAlert(): void;
};

type AlertStateSetter = (state: AlertData | null) => void;

export interface AlertControl extends Pick<AlertMethods, "closeAlert"> {
  _setAlertStateSetter(setter: AlertStateSetter): void;
}

export class AlertController implements AlertMethods {
  private _alertResolvers: PromiseWithResolvers<void> | null = null;

  private _setAlertState!: AlertStateSetter;

  readonly control: AlertControl = {
    _setAlertStateSetter: (setter) => {
      this._setAlertState = setter;
    },
    closeAlert: () => this.closeAlert(),
  };

  alert = (data: AlertData): Promise<void> => {
    this._setAlertState(data);
    this._alertResolvers = Promise.withResolvers();

    return this._alertResolvers.promise;
  };

  closeAlert = (): void => {
    this._setAlertState(null);
    this._alertResolvers?.resolve();
  };
}
