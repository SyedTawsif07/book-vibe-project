import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import HomePage from './pages/homePage/HomePage';
import { RouterProvider } from 'react-router';
import Books from './pages/books/Books';
import MainLayout from './Components/layout/MainLayout';
import { router } from './Routes/Routes';
import BookProvier from './context/BookProvier';
import { ToastContainer } from 'react-toastify';



createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BookProvier>
      <RouterProvider router={router}></RouterProvider>
      <ToastContainer></ToastContainer>
    </BookProvier>
  </StrictMode>,
)