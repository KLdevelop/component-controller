import { useState } from "react";
import { ToastContainer, useToastController } from "./components/toast";
import "./App.css";

function App() {
  const toastController = useToastController();
  const [title, setTitle] = useState("");
  const [message, setMessage] = useState("");

  return (
    <>
      <input placeholder="title" value={title} onChange={(e) => setTitle(e.target.value)} />
      <input value={message} onChange={(e) => setMessage(e.target.value)} />
      <button
        type="button"
        onClick={() => toastController.showToast({ title, message })}
      >
        Show Toast
      </button>
      <footer>
        <ToastContainer controller={toastController} />
      </footer>
    </>
  );
}

export default App;
