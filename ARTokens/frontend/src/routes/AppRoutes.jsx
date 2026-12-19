import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  RouterProvider,
  createBrowserRouter,
} from "react-router-dom";
import AuthLayout from "./AuthLayout.jsx";
import HomeLayout from "./HomeLayout.jsx";
import Login from "../pages/login.jsx";
import Register from "../pages/register.jsx";
import Home from "../pages/home.jsx";
import Public from "./Public.jsx";
import Protected from "./Protected.jsx";
import { useEffect } from "react";
import { axiosInstance } from "../config/axiosInstance.jsx";
import { useDispatch } from "react-redux";
import { addUser, removeUser } from "../state/authReducer.jsx";

const AppRoutes = () => {

  const dispatch = useDispatch()

  useEffect(()=>{
    (async ()=>{
      try {
        // // Check if tokens exist before making request to prevent unnecessary loop
        // const hasTokens = document.cookie.includes('accessToken');
        
        // if (!hasTokens) {
        //   dispatch(removeUser());
        //   return;
        // }

        const res = await axiosInstance.get('/api/auth/getme')
        dispatch(addUser(res?.data?.user))
      } catch (error) {
        dispatch(removeUser())
        console.log(error);
      }
    })()
  }, [])

  const router = createBrowserRouter([
    {
      path: "/",
      element: <Public />,
      children: [
        {
          path: "",
          element: <AuthLayout />,
          children: [
            {
              path: "",
              element: <Login />,
            },
            {
              path: "/register",
              element: <Register />,
            },
          ],
        },
      ],
    },
    {
      path: "/home",
      element: <Protected />,
      children: [
        {
          path: "",
          element: <HomeLayout />,
          children: [
            {
              path: "",
              element: <Home />,
            },
          ],
        },
      ],
    },
  ]);

  return <RouterProvider router={router} />;
};

export default AppRoutes;

// <BrowserRouter>
//       <Routes>
//         <Route path="/home" element={<HomeLayout />}>
//           <Route index element={<Home />} />
//         </Route>

//         <Route path="/" element={<AuthLayout />}>
//           <Route path="" element={<Login />} />
//           <Route path="register" element={<Register />} />
//         </Route>

//         <Route path="*" element={<Navigate to="/" replace />} />
//       </Routes>
//     </BrowserRouter>
