import Books from "../pages/books/Books";
import HomePage from "../pages/homePage/HomePage";
import MainLayout from "../Components/layout/MainLayout";
import { createBrowserRouter } from "react-router";
import ErrorPage from "../pages/ErrorPage/ErrorPage";
import BookDetails from "../pages/bookDetails/BookDetails";


export const router = createBrowserRouter([{
    path: "/",
    Component: MainLayout,
    children: [
        {
            index: true,
            element: <HomePage></HomePage>
        },
        {
            path: "/books",
            element: <Books></Books>
        },
        {
            path: "/bookDetails/:id",
            element: <BookDetails></BookDetails>,
            loader: () => fetch("/booksData.json")
        }
    ],
    errorElement: <ErrorPage></ErrorPage>
}
])

