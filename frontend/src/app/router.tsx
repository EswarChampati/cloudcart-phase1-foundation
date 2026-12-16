import {
  createBrowserRouter
} from "react-router";

import App from "../App";

function Placeholder({
  title
}: {
  title: string;
}) {
  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold">
        {title}
      </h1>
    </div>
  );
}

export const router = createBrowserRouter([
  {
    path: "/",
    Component: App,
    children: [
      {
        index: true,
        element: <Placeholder title="CloudCart Home" />
      },
      {
        path: "products",
        element: <Placeholder title="Products" />
      },
      {
        path: "products/:id",
        element: <Placeholder title="Product Details" />
      },
      {
        path: "cart",
        element: <Placeholder title="Shopping Cart" />
      },
      {
        path: "checkout",
        element: <Placeholder title="Checkout" />
      },
      {
        path: "orders",
        element: <Placeholder title="My Orders" />
      },
      {
        path: "profile",
        element: <Placeholder title="My Profile" />
      },
      {
        path: "login",
        element: <Placeholder title="Login" />
      },
      {
        path: "register",
        element: <Placeholder title="Register" />
      }
    ]
  },
  {
    path: "/admin",
    element: <Placeholder title="Admin Dashboard" />
  }
]);