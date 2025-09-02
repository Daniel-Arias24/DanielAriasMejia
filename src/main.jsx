import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import ComponenteUno from './Principal.jsx'
import { ComponenteDos } from "./Principal.jsx";
import { ComponenteTres } from "./Principal.jsx";
import './index.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <div className='layout'>
    <ComponenteDos />
    <ComponenteUno />
      
    </div>
    
    
  </StrictMode>,
)
