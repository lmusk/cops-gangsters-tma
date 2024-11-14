
import { createRoot } from 'react-dom/client'
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import App from './App'
import './index.css'
import { GameProvider } from './context/gameContext'


createRoot(document.getElementById('root')!).render(
  <>
    <ToastContainer />
    <GameProvider>
      <div className='max-w-[425px] w-full'>
      <App />
      </div>
    </GameProvider>
  </>
)