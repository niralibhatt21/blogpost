import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import { ToastContainer } from 'react-toastify'
import { ModeContextProvider } from "./context/modeContext";

  

ReactDOM.createRoot(document.getElementById('root')).render(
  <ModeContextProvider>
<App />
  {/* <React.StrictMode>
    <App />
    <ToastContainer
      position="top-right"
      autoClose={5000}
      hideProgressBar={false}
      newestOnTop={false}
      closeOnClick={false}
      rtl={false}
      pauseOnFocusLoss
      draggable
      pauseOnHover
      theme="light"
    />
  </React.StrictMode> */}
  </ModeContextProvider>

)
