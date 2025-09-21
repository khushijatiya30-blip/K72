import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Stair from './component/common/Stair.jsx'
import NavContext from './context/NavContext.jsx'

 

createRoot(document.getElementById('root')).render(
  <StrictMode>
 <Stair>
  
      <NavContext>
        <App />
      </NavContext>
    
    </Stair>
  </StrictMode>,
)
