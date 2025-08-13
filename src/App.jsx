import React from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Home from "./components/Home";
import About from "./components/About";
import Dashboard from "./components/Dashboard";
import Navbar from "./components/Navbar";
import Params from "./components/Params";
import Course from "./components/Course";
import Tests from "./components/Tests";
import Reports from "./components/Reports";
import NotFound from "./components/NotFound";

const router = createBrowserRouter([
  {
    path: "/",
    element: (
      <div>
        <Navbar />
        <Home />,
      </div>
    ),
  },
  {
    path: "/about",
    element: (
      <div>
        <Navbar />
        <About />,
      </div>
    ),
  },
  {
    path: "/dashboard",
    element: (
      <div>
        <Navbar />
        <Dashboard />,
      </div>
    ),
    children: [
      {
        path: "course",
        element: (
          <div>
            <Course />
          </div>
        ),
      },
      {
        path: "tests",
        element: (
          <div>
            <Tests />
          </div>
        ),
      },
      {
        path: "reports",
        element: (
          <div>
            <Reports />
          </div>
        ),
      },
      {
        path: "*",
        element: (
          <div>
            <NotFound />
          </div>
        ),
      },
    ],
  },
  {
    path: "/student/:id",
    element: (
      <div>
        <Navbar />
        <Params />,
      </div>
    ),
  },
  {
    path: "*",
    element: (
      <div>
        <NotFound />
      </div>
    ),
  },
]);
const App = () => {
  return (
    <div>
      <RouterProvider router={router} />
    </div>
  );
};

export default App;
