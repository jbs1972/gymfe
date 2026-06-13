import React, { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { createBrowserRouter, RouterProvider, Outlet } from "react-router-dom";

import Header from "./Header";
import Sidebar from "./Sidebar";

import Dashboard from "./components/Dashboard.jsx";
import About from "./components/About.jsx";
import Error from "./Error";
import MemberProfile from "./components/memberProfile.jsx";

const AppLayout = () => {
  return (
    <div>
      <Header />

      {/* Main Layout */}
      <div className="flex">
        <Sidebar />

        {/* Page Content */}
        <div className="flex-1 p-4">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

const appRouter = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout />,
    children: [
      {
        path: "/",
        element: <Dashboard />,
      },
      {
        path: "/members/profile",
        element: <MemberProfile />,
      },
      {
        path: "/about",
        element: <About />,
      },
    ],
    errorElement: <Error />,
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={appRouter} />
  </StrictMode>,
);
