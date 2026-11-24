import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import 'react-quill/dist/quill.snow.css';
import "./index.css";
import App from "./App";
import { EmpresaProvider } from "./context/EmpresaContext";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
    <EmpresaProvider>
        <App />
    </EmpresaProvider>
    </BrowserRouter>
  </React.StrictMode>
);
