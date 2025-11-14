import React from 'react'
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Banner from './Layout/Banner.jsx'
import Hero from './Layout/Hero.jsx'
import Fashion from "./Layout/Fashion.jsx"
import Footer from "./Layout/Footer.jsx"
import Rootlayout from './Mizu/Rootlayout.jsx';
import Login from './Mizu/Login.jsx';

function App() {
   const router = createBrowserRouter([
    {
    path: "/",
    Component: Rootlayout,
    children: [
      { index: true, Component: Banner },
      { path: "Hero", Component: Hero },
      { path: "Fashion", Component: Fashion },
       { path: "Footer", Component: Footer },
      
    ],
  },
  {
      path: "/login",  
      Component: Login,
    },
]);
  return (
 
  <RouterProvider router={router}/>
  )
}

export default App
