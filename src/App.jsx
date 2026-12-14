import { BrowserRouter, Routes, Route } from "react-router-dom";

import Layout from "./assets/components/Layout";
import Home from "./assets/pages/Home";
import Search from "./assets/pages/Search";
import Favorite from "./assets/pages/Favorite";
import List from "./assets/pages/List";
import Details from "./assets/pages/Details";

export default function App() {
  return (
    <BrowserRouter>

      <Routes>

        <Route path="/" element={<Layout />}>

          <Route index element={<Home />} />

          <Route path="search" element={<Search/>} />

          <Route path="details" element={<Details />} />

          <Route path="favorites" element={<Favorite/>} />

          <Route path="lists" element={<List />} />

        </Route>

      </Routes>

    </BrowserRouter>
  );
}