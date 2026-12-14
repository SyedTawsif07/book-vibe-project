import { Component } from "react";
import Books from "../pages/books/Books";
import HomePage from "../pages/homePage/HomePage";
import MainLayout from "../Components/layout/MainLayout";
import { createBrowserRouter } from "react-router";
import ErrorPage from "../pages/ErrorPage/ErrorPage";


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
        }
    ],
    errorElement: <ErrorPage></ErrorPage>
}
])

