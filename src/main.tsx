// import { StrictMode } from 'react'
// import { createRoot } from 'react-dom/client'
// import './index.css'
// import App from './App.tsx'

// createRoot(document.getElementById('root')!).render(
//   <StrictMode>
//     <App />
//   </StrictMode>,
// )
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import App from "./App.tsx";
import "./index.css";

function injectReactApp() {

  // Prevent duplicate injection
  if (document.getElementById("aadi-root")) {
    return;
  }

  // Ensure body exists
  if (!document.body) {
    return;
  }

  // Create root element
  const rootElement = document.createElement("div");

  rootElement.id = "aadi-root";

  document.body.appendChild(rootElement);

  createRoot(rootElement).render(
    <StrictMode>
      <App />
    </StrictMode>
  );
}

// Wait for DOM
if (document.readyState === "loading") {

  document.addEventListener("DOMContentLoaded", injectReactApp);

} else {

  injectReactApp();
}