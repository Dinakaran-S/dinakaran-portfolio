import React from "react";
import ReactDOM from "react-dom/client";
import ResumePage from "./ResumePage";
import { startTracking } from "./track";
import "./App.css";
import "./brutalism.css";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <ResumePage />
  </React.StrictMode>
);

startTracking();
