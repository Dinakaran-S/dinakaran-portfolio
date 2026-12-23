
import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { startTracking } from "./track";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

startTracking();
