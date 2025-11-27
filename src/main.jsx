import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Proyecto1 from './Proyecto1.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Proyecto1 tit="web 2" nom="pepe"></Proyecto1>
    <Proyecto1 tit="web 3" nom="juan"></Proyecto1>
  </StrictMode>,
)
