import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import './index.css'; // Tailwind
import { BrowserRouter } from "react-router-dom";
import { GoogleOAuthProvider } from "@react-oauth/google";
import { AuthProvider } from "./context/AuthContext.jsx";
import { NotificationProvider } from "./context/NotificationContext.jsx";
import { JobsProvider } from "./context/JobsContext.jsx";

// ✅ Correct env variable
const clientId = import.meta.env.VITE_GOOGLE_CLIENT_ID;
console.log("Google Client ID:", clientId);

ReactDOM.createRoot(document.getElementById("root")).render(

  <GoogleOAuthProvider clientId={clientId}>
    <BrowserRouter>
      <AuthProvider>
        <NotificationProvider>
          <JobsProvider>
            <App />
          </JobsProvider>
        </NotificationProvider>
      </AuthProvider>
    </BrowserRouter>
  </GoogleOAuthProvider>

);