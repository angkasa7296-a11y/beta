/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter, Routes, Route } from "react-router-dom";
import { MainLayout } from "./components/layout/MainLayout";
import { Home } from "./pages/Home";
import { Products } from "./pages/Products";
import { About } from "./pages/About";
import { Sustainability } from "./pages/Sustainability";
import { Logistics } from "./pages/Logistics";
import { Quality } from "./pages/Quality";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path="/about" element={<About />} />
          <Route path="/sustainability" element={<Sustainability />} />
          <Route path="/logistics" element={<Logistics />} />
          <Route path="/quality" element={<Quality />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
