import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import UserContext from './Context/UserContext.jsx'
import { Provider } from 'react-redux'
import store from "./Components/Redux/Store.js";
import { ToastContainer } from "react-toastify";
createRoot(document.getElementById('root')).render(
  <Provider store={store}>
  <UserContext>
    <App />
      <ToastContainer
        position="top-right"
        autoClose={1000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
        //transition={Bounce}
      />
  </UserContext>
  </Provider>
)
