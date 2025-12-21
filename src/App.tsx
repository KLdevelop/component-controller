import { Toaster, useToaster } from "./components/toaster";
import type { ToastData } from "./components/toaster/model";
import "./App.css";

const ToasterForm = () => {
  const controller = useToaster();

  return (
    <>
      <form
        className="toaster-form"
        onSubmit={(e) => {
          e.preventDefault();
          const form = e.target as HTMLFormElement;
          const formData = new FormData(form);
          controller.showToast(
            Object.fromEntries(formData.entries()) as ToastData
          );
          form.reset();
        }}
      >
        <input placeholder="title" name="title" />
        <input placeholder="message" name="message" />
        <button>Show Toast</button>
      </form>
      <div className="toaster-container">
        <Toaster controller={controller} />
      </div>
    </>
  );
};

function App() {
  return (
    <>
      <ToasterForm />
    </>
  );
}

export default App;
