import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Dashboard from './Dashboard/Dash.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Dashboard Text="Welcome" />
    <Dashboard Text="To my home" color="bg-blue-500" />
    <Dashboard Text="Reusable components in React" color="bg-green-500" buttonLabel="Learn more" />
  </StrictMode>,
)
