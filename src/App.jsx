import { createBrowserRouter, Navigate, RouterProvider } from "react-router";
// import Footer from "./component/Footer/Footer";
// import Navbar from "./component/Navbar/Navbar";
import About from "./component/About/About";

import Contact from "./component/Contact/Contact";
import Portfolio from "./component/Portfolio/Portfolio";
import NotFound from "./component/NotFound/NotFound";
import Layout from "./component/Layout/Layout";

export default function App() {
  

  const routers=createBrowserRouter([
   {
    path:"", element:<Layout/>,children:[

       {
      path:"/about" ,element:<About/>
    },
    // {
    //   index:true ,element:<About/>
    // },
    {
      index:true ,element:<Navigate to="/about"/>
    },
    {
      path:"/portfoilo" ,element:<Portfolio/>
    },
    {
      path:"/contact" ,element:<Contact/>
    },
    {
      path:"*" ,element:<NotFound/>
    }
    ]
   }
  ])
  return (
    <>
   <RouterProvider  router={routers}/>
    </>
  );
}
