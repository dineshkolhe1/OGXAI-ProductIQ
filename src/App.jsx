import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { ProductProvider } from "./context/ProductContext";
import { DashboardLayout } from "./layouts/DashboardLayout";
import { Dashboard } from "./pages/Dashboard";
import { UploadProduct } from "./pages/UploadProduct";
import { Processing } from "./pages/Processing";
import { Products } from "./pages/Products";
import { ProductDetails } from "./pages/ProductDetails";
import { Analytics } from "./pages/Analytics";

export default function App() {
  return (
    <ProductProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<DashboardLayout />}>
            <Route index element={<Dashboard />} />
            <Route path="upload" element={<UploadProduct />} />
            <Route path="processing" element={<Processing />} />
            <Route path="products" element={<Products />} />
            <Route path="products/:id" element={<ProductDetails />} />
            <Route path="analytics" element={<Analytics />} />
            {/* Catch-all redirect */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ProductProvider>
  );
}
