import React from "react";
import ReactDOM from "react-dom/client";
import StoryPage from "./StoryPage";
import { startTracking } from "./track";
import "./App.css";
import "./brutalism.css";
import "./index.css";

const root = document.getElementById("root");

// Each page in projects/ says which story to show: <div id="root" data-story="fog-mode">
ReactDOM.createRoot(root).render(
  <React.StrictMode>
    <StoryPage name={root.dataset.story} />
  </React.StrictMode>
);

startTracking();
