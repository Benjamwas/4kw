import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Home } from './pages/Home';
import { ListenPage } from './pages/ListenPage';
import { ShopPage } from './pages/ShopPage';
import { TicketsPage } from './pages/TicketsPage';
import { SupportPage } from './pages/SupportPage';
import { AdminDashboard } from './pages/AdminDashboard';
import { CheckoutPage } from './pages/CheckoutPage';
import { CartProvider } from './context/CartContext';
export function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/listen" element={<ListenPage />} />
          <Route path="/shop" element={<ShopPage />} />
          <Route path="/tickets" element={<TicketsPage />} />
          <Route path="/support" element={<SupportPage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="/admin/*" element={<AdminDashboard />} />
        </Routes>
      </BrowserRouter>
    </CartProvider>);

}