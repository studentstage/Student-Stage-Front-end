import React from "react";
import { BrowserRouter } from "react-router-dom";
import AppRoutes from "./routes"; // Imports index.js by default

function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}

export default App;
