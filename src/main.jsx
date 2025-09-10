import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";

import { createBrowserRouter, RouterProvider } from "react-router-dom";
import BirthdayWish from "./BirthdayWish";

const router = createBrowserRouter([
  {
    path: "/",
    element: <BirthdayWish></BirthdayWish>,
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);
