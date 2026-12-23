import {createBrowserRouter} from "react-router-dom"
import Login from "../Features/auth/pages/Login"
import Register from "../Features/auth/pages/Register"
import Dashboard from "../Features/chat/pages/Dashboard"
import Protected from "../Features/auth/components/Protected"

export const router = createBrowserRouter([
    {
        path: "/",
        element:<Protected>
            <Dashboard/>
        </Protected>
    },
    {
        path: "/login",
        element: <Login/>
    },
    {
        path: "/register",
        element: <Register/>
    }
])