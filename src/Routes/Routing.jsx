import { Navigate, createBrowserRouter } from "react-router-dom";
import ProductList from "../Pages/Admin/ProductList";
import Login from "../Pages/Login";
import Signup from "../Pages/Signup";
import Wrapper from "../Components/Wrapper";
import ProductAdd from "../Pages/Admin/ProductAdd";
import Privaroute from "../Components/Privaroute";

const Routing = createBrowserRouter([
  //   {
  //   path: "/",
  //   element: <Navigate to="/login" replace />,
  // },
  {
    path: "/",
    element: <Login />,
  },

  {
    path: "/signup",
    element: <Signup />,
  },

  {
    path: "/admin/",
    element: <Privaroute />,
    children: [
      {
        path: "",
        element: <Wrapper />,

        children: [
          {
            path: "productadd",
            element: <ProductAdd />,
          },
          {
            path: "productedit/:id",
            element: <ProductAdd />,
          },
          {
            path: "productlist",
            element: <ProductList />,
          },
        ],
      },
    ],
  },

  // {
  //         path: "/admin/",
  //         element: <Wrapper/>,
  //         children: [

  //       {
  //         path : "productadd",
  //         element:<ProductAdd/>,
  //       },

  //       {
  //         path : "productlist",
  //         element:<ProductList/>,
  //       },
  // ]}
]);

export default Routing;
