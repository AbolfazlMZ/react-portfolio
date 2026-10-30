import { createBrowserRouter, Navigate } from "react-router";
import MainLayout from "../layouts/MainLayout";

import Home from "../pages/Home/Home";

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,

    children: [
      {
        index: true,
        element: <Navigate to="home" />,
      },

      {
        path: "home",
        element: <Home />,
      },
    ],
  },
]);

export default router;
