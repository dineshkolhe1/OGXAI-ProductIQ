import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import { api } from "../services/api";

const ProductContext = createContext(null);

export function ProductProvider({ children }) {
  const [products, setProducts] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [uploadedFile, setUploadedFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [stats, setStats] = useState(null);
  const [error, setError] = useState(null);
  const [toasts, setToasts] = useState([]);

  // Toast Notification Helper
  const showToast = useCallback((message, type = "info") => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 4000);
  }, []);

  const removeToast = useCallback((id) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  }, []);

  // Fetch all products
  const fetchProducts = useCallback(async (filters = {}) => {
    try {
      setLoading(true);
      setError(null);
      const res = await api.getProducts(filters);
      setProducts(res.data);
      return res.data;
    } catch (err) {
      setError(err.message || "Failed to load products");
      showToast(err.message || "Failed to load products", "error");
    } finally {
      setLoading(false);
    }
  }, [showToast]);

  // Fetch single product
  const fetchProductById = useCallback(async (id) => {
    try {
      setLoading(true);
      setError(null);
      const res = await api.getProduct(id);
      setSelectedProduct(res.data);
      return res.data;
    } catch (err) {
      setError(err.message || `Product ${id} not found`);
      showToast(err.message || `Product ${id} not found`, "error");
      throw err;
    } finally {
      setLoading(false);
    }
  }, [showToast]);

  // Fetch dashboard stats
  const fetchStats = useCallback(async () => {
    try {
      const res = await api.getDashboardStats();
      setStats(res.data);
      return res.data;
    } catch (err) {
      console.error("Failed to load stats", err);
    }
  }, []);

  // Handle Enrichment Accept / Reject
  const handleEnrichmentAction = useCallback(async (productId, enrichmentId, action) => {
    try {
      const res = await api.updateEnrichmentStatus(productId, enrichmentId, action);
      setSelectedProduct(res.data);
      
      // Update catalog list as well
      setProducts(prev => prev.map(p => p.id === productId ? res.data : p));

      const actionWord = action === "accepted" ? "Accepted & Verified" : "Rejected";
      showToast(`AI specification enrichment was ${actionWord}.`, action === "accepted" ? "success" : "info");
      return res.data;
    } catch (err) {
      showToast(err.message || "Action failed", "error");
    }
  }, [showToast]);

  // Initial load
  useEffect(() => {
    fetchProducts();
    fetchStats();
  }, [fetchProducts, fetchStats]);

  const value = {
    products,
    selectedProduct,
    setSelectedProduct,
    uploadedFile,
    setUploadedFile,
    loading,
    setLoading,
    stats,
    error,
    setError,
    toasts,
    showToast,
    removeToast,
    fetchProducts,
    fetchProductById,
    fetchStats,
    handleEnrichmentAction
  };

  return (
    <ProductContext.Provider value={value}>
      {children}
    </ProductContext.Provider>
  );
}

export function useProductContext() {
  const context = useContext(ProductContext);
  if (!context) {
    throw new Error("useProductContext must be used within a ProductProvider");
  }
  return context;
}
