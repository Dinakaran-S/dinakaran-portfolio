import React from "react";
import ReactDOM from "react-dom/client";
import NotFoundPage from "./NotFoundPage";
import { startTracking } from "./track";
import "./App.css";
import "./brutalism.css";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <NotFoundPage />
  </React.StrictMode>
);

startTracking();
