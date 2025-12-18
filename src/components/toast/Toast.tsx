import s from "./Toast.module.css";

type ToastProps = {
  title: string;
  message: string;
  onClick(): void;
  timestamp: string;
};

export const Toast = (props: ToastProps) => (
  <section className={s.toast}>
    <time dateTime={props.timestamp}>{props.timestamp}</time>
    <strong>{props.title}</strong>
    <p>{props.message}</p>
    <button type="button" onClick={props.onClick}>
      X
    </button>
  </section>
);
