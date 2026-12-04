import { StrictMode } from 'react' // tool for highlighting potential errors while writing the script
import { createRoot } from 'react-dom/client' // control the DOM and rendering
import './index.css' // loads tailwindcss
import App from './App.jsx' // main component of the calculator app

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
