import { createRoot } from "react-dom/client";
import "./index.css";
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import Home from "./pages/Home";
import AllCars from "./pages/AllCars";
import CarDetails from "./pages/CarDetails";

const router = createBrowserRouter([
  {
    path: "/",
    Component: Home,
  },
  {
    path: "/cars",
    Component: AllCars,
  },
  {
    path: "/cars/:id",
    Component: CarDetails,
  },
]);

createRoot(document.getElementById("root")!).render(
  <RouterProvider router={router} />,
);
