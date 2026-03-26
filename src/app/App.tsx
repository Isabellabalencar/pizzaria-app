import React from "react";
import { RouterProvider } from "react-router";
import { router } from "./routes";
import { OrderProvider } from "./context/OrderContext";
import { InstallPWA } from "./components/InstallPWA";

export default function App() {
  return (
    <OrderProvider>
      <RouterProvider router={router} />
      <InstallPWA />
    </OrderProvider>
  );
}