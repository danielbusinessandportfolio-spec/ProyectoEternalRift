import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'

import App from './tsx/App'
import InitialImageLoader from './components/InitialImageLoader'

createRoot(document.getElementById('root')!).render(
  <BrowserRouter>
    <App />
    <InitialImageLoader />
  </BrowserRouter>
)
