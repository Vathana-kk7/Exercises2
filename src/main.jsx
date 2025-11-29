import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { Dataprovider } from './Context/Datacontext'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Dataprovider>
      <App />
    </Dataprovider>
  </StrictMode>,
)
