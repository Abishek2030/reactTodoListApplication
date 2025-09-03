import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Dashboard from "./Components/Layout/Pages/Dashboard/Dashboard.tsx";
import LayOut from "./Components/Layout/LayOut.tsx";
import Contact from "./Components/Layout/Pages/Contact/Contact.tsx";
import Gallery from "./Components/Layout/Pages/Images/Gallery.tsx";
import ToDoList from "./Components/Layout/Pages/ToDo/ToDoList.tsx";
import Calendar from "./Components/Layout/Pages/Calendar/Calendar.tsx";
import Special from "./Components/Layout/Pages/Features/Special.tsx";
// import "./components/Layout/Pages/Contact/Contact.css";
// import "bootstrap/dist/css/bootstrap.min.css";

const router = createBrowserRouter([
  {
    path: "/",
    element: <LayOut />,
    children: [
      {
        path: "/dashboard",
        element: <Dashboard />,
      },
      {
        path: "/Special Features",
        element: <Special />,
      },
      {
        path: "/contacts",
        element: <Contact />,
      },

      {
        path: "/Gallery",
        element: <Gallery />,
      },
      {
        path: "/ToDoList",
        element: <ToDoList />,
      },
      {
        path: "/Calendar",
        element: <Calendar />,
      },
    ],
  },
]);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);
