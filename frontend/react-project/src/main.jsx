import { StrictMode } from 'react'
import {createBrowserRouter, RouterProvider} from "react-router-dom";
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Characters from './pages/Characters.jsx';
import Home from './pages/Home.jsx';
import Villains from './pages/Villains.jsx';

const router = createBrowserRouter ([
  {
    path: "/",
    element: <App />,
    children: [
      {path: "/", element: <Home />},
      {path: "/heroes", element: <Characters />},
      {path: "/villains", element: <Villains />},
    ]
  }
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
