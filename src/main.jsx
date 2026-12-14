import React from "react";
import { createRoot } from 'react-dom/client'


import "./index.css";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Layout from "./assets/components/Layout";
import Home from "./assets/pages/Home";
import Search from "./assets/pages/Search";
import Details from "./assets/pages/Details";
import Favourite from "./assets/pages/Favourite";
import List from "./assets/pages/List";

createRoot(document.getElementById('root')).render(
  <>
  <BrowserRouter>
  <Routes>
    <Route element={<Layout/>}>
        <Route path="/" element={<Home/>} />
        <Route path="search" element={<Search/>} />
        <Route path="details/:id" element={<Details/>} />
        <Route path="favorites" element={<Favourite/>} />
        <Route path="lists" element={<List/>} />
    </Route>
  </Routes>
  
  </BrowserRouter>




     {/* <BrowserRouter>
      <Routes>

        <Route element={<RootLayout/>}>
          <Route path='/' element={<Homepage/>}/>
          <Route path='about-us' element={<AboutUs/>}/>
          <Route path='contact-us' element={<ContactUs/>}/>
          <Route path='products' element={<ProductListing/>}/>
          <Route path='products/:slug' element={<ProductDetails/>}/>
          <Route path='cart' element={<CartListing/>}/>
        </Route>

      </Routes>
    </BrowserRouter> */}
  </>
);