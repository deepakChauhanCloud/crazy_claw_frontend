import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "./index.css";
import App from "./App.tsx";
import { HomeProvider } from "./Context/HomeContext.tsx";
import { SocketProvider } from "./Context/SocketContext.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <SocketProvider>
        <HomeProvider>
          <App />
        </HomeProvider>
      </SocketProvider>
    </BrowserRouter>
  </StrictMode>
);
