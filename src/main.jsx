import "bootstrap/dist/css/bootstrap.min.css";
import React, { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import { QuizProvider } from "./contexts/QuizContext.jsx";

const rootEl = document.getElementById("root");
if (!rootEl) throw new Error("Root container missing in index.html");

createRoot(rootEl).render(
  <StrictMode>
    <QuizProvider>
      <App />
    </QuizProvider>
  </StrictMode>
);
