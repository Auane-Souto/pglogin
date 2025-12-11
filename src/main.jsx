import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx"; // importa o componente principal
import { ThemeProvider } from "styled-components";
import { GlobalStyle } from "./styles/GlobalStyle.js";
import { theme } from "./styles/theme.js";

// Cria a raiz React e renderiza a aplicação
ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <ThemeProvider theme={theme}>
      <GlobalStyle />
      <App />
    </ThemeProvider>
  </React.StrictMode>
);
