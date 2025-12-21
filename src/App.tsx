import { useState } from "react";
import { Toaster, useToaster } from "./components/toaster";
import "./App.css";

function App() {
  const toastController = useToaster();
  const [title, setTitle] = useState("");
  const [message, setMessage] = useState("");

  return (
    <>
      <input
        placeholder="title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <input
        placeholder="message"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
      />
      <button
        type="button"
        onClick={() => toastController.showToast({ title, message })}
      >
        Show Toast
      </button>
      <footer>
        <Toaster controller={toastController} />
      </footer>
    </>
  );
}

export default App;
