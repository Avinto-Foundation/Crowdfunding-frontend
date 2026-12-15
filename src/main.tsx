import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from "react-router-dom";
import { GoogleOAuthProvider } from "@react-oauth/google";
import { AuthProvider } from "./AuthContext";


import './index.css'
import App from './App.js'

// The `!` tells TypeScript "root" is not null
const root = document.getElementById("root")!;

createRoot(root).render(
  <StrictMode>
      <GoogleOAuthProvider clientId={import.meta.env.VITE_GOOGLE_CLIENT_ID}>
      <BrowserRouter>
        <AuthProvider>
            <App />
        </AuthProvider>
      
      </BrowserRouter>
    </GoogleOAuthProvider>
  </StrictMode>,
);
