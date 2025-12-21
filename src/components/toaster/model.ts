export type ToastData = {
  title: string;
  message: string;
};

export type ToastId = number;

export type IToast = ToastData & {
  id: ToastId;
  time: Date;
};

export type ToasterMethods = {
  showToast(toast: ToastData): ToastId;
  getToast(id: ToastId): IToast | undefined;
  closeToast(id: ToastId): void;
};

type ToastsSetter = (toasts: IToast[]) => void;

export type ToasterControl = Pick<ToasterMethods, "closeToast"> & {
  _setToastsSetter(setter: ToastsSetter): void;
};

export class ToasterController implements ToasterMethods {
  private _nextToastId: ToastId = 1;

  private readonly _toasts: Map<ToastId, IToast> = new Map();

  readonly control: ToasterControl = {
    closeToast: (id) => this.closeToast(id),
    _setToastsSetter: (setter) => {
      this._setToasts = setter;
    },
  };

  _setToasts!: ToastsSetter;

  private _setCurrentToasts() {
    this._setToasts([...this._toasts.values()]);
  }

  showToast = (toast: ToastData): ToastId => {
    this._toasts.set(this._nextToastId, {
      ...toast,
      id: this._nextToastId,
      time: new Date(),
    });
    this._setCurrentToasts();

    return this._nextToastId++;
  };

  getToast = (id: ToastId): IToast | undefined => {
    return this._toasts.get(id);
  };

  closeToast = (id: ToastId): void => {
    this._toasts.delete(id);
    this._setCurrentToasts();
  };
}
