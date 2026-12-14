import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import HomePage from './pages/homePage/HomePage';
import { RouterProvider } from 'react-router';
import Books from './pages/books/Books';
import MainLayout from './Components/layout/MainLayout';
import { router } from './Routes/Routes';



createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router}></RouterProvider>
  </StrictMode>,
)
