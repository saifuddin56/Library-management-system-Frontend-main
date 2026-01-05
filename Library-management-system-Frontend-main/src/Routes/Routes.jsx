import React from 'react';
import { createBrowserRouter } from "react-router";
import Root from '../pages/Root/Root';
import Home from '../pages/Home';
import AllBooks from '../pages/AllBooks';
import BookDetails from '../pages/BookDetails';
import MyBorrowed from '../pages/MyBorrowed';
import Login from '../pages/Login';
import Register from '../pages/Register';
import ErrorPage from '../pages/ErrorPage/ErrorPage';
import PrivateRoute from './PrivateRoute'; 
import Dashboard from '../pages/Dashboard';
import ContactUs from '../pages/ContactUs';
import AboutUs from '../pages/AboutUs';
import ProfileSettings from '../pages/ProfileSettings';

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Root />,
    errorElement: <ErrorPage />,
    children: [
      {
        path: "/",
        element: <Home />,
      },
      {
        path: "/all-books",
        element: <AllBooks />,
      },
      {
        path: "/book/:id",
        element: <PrivateRoute><BookDetails /></PrivateRoute>,
      },
      {
        path: "/my-borrowed",
        element: <PrivateRoute><MyBorrowed /></PrivateRoute>,
      },
      {
        path: "/login",
        element: <Login />,
      },
      {
        path: "/register",
        element: <Register />,
        
      },
      { path: "/dashboard", 
        element: <Dashboard /> 
      },
      { path: "/about", 
        element: <AboutUs /> 
      },
      { path: "/contact", 
        element: <ContactUs /> 
      },
      {
    path: "/profile-settings",
    element: <ProfileSettings />
}
    ],
  },
]);