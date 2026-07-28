import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import "./index.css";
import { AuthProvider } from "./context/AuthContext";
import { Toaster } from "react-hot-toast";
import { HelmetProvider } from "react-helmet-async";
ReactDOM.createRoot(
  document.getElementById("root")
).render(
  <HelmetProvider>
  <React.StrictMode>
    <AuthProvider>
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 3000,
          style: {
            borderRadius: "16px",
            background: "#ffffff",
            color: "#1E293B",
            fontWeight: "500"
          },
          success: {
            iconTheme: {
              primary: "#22C55E",
              secondary: "#ffffff"
            }
          },
          error: {
            iconTheme: {
              primary: "#EF4444",
              secondary: "#ffffff"
            }
          }
        }}
      />
      <App />
    </AuthProvider>
  </React.StrictMode>
  </HelmetProvider>
);