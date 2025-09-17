import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import {BrowserRouter} from "react-router-dom"
import App from './App.jsx'
import { GameProvider } from "./Contexts/GameContext";

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
    <GameProvider> {/* ✅ wrap your app in the provider */}
        <App />
      </GameProvider>
    </BrowserRouter>
  </StrictMode>
)
