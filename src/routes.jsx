import SignIn from "./Pages/Auth/SignIn";
import SignUp from "./Pages/Auth/SignUp";

import { createBrowserRouter } from "react-router-dom";

export const router = createBrowserRouter([
    {
        path:"/signin",
        element:<SignIn />
    },
    {
        path:"/signup",
        element:<SignUp />
    }
])