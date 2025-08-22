import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.tsx";
import { useAuthStore } from "./stores/authStore.ts";

const authStore = useAuthStore.getState();
authStore.initFromCookies();

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
