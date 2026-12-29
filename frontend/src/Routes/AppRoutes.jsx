import { createBrowserRouter } from "react-router-dom";
import Login from '../pages/Login'
import Home from '../pages/Home'
import Create from "../pages/Create";
import Profile from '../pages/Profile'
import ForgotPassword from "../pages/forgotPassword";

const AppRoutes = createBrowserRouter ([
    {
        path:'/',
        element:<Login/>
    },
    {
        path:'/forgot-password',
        element:<ForgotPassword/>
    },
    {
        path:'/create',
        element:<Create/>
    },
    {
        path:'/home',
        element:<Home/>
    },
    {
        path:'/profile',
        element:<Profile/>
    }
])

export default AppRoutes