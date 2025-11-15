import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import Register from './Register.jsx'
import Login from './Login.jsx'
import Home from './Home.jsx'
import AddProduct from './AddProduct.jsx'
import BuyNow from './BuyNow.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BuyNow />
  </StrictMode>,
)
