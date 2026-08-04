import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import { AuthProvider } from './context/AuthContext';
import { ToastProvider } from './context/ToastContext';

import Navbar from './components/Navbar';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';

import Home from './pages/Home';
import EstudioDeArtes from './pages/EstudioDeArtes';
import Catalog from './pages/Catalog';
import ProductDetail from './pages/ProductDetail';
import Checkout from './pages/Checkout';
import OrderConfirmation from './pages/OrderConfirmation';
import TatasLab from './pages/TatasLab';
import AboutTata from './pages/AboutTata';
import PartnerStore from './pages/PartnerStore';
import CustomerDashboard from './pages/CustomerDashboard';
import AdminDashboard from './pages/AdminDashboard';

export default function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <ToastProvider>
          <Router>
            <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
              <Navbar />
              <CartDrawer />
              <main style={{ flexGrow: 1 }}>
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/estudio-de-artes" element={<EstudioDeArtes />} />
                  <Route path="/catalogo" element={<Catalog />} />
                  <Route path="/produto/:slug" element={<ProductDetail />} />
                  <Route path="/checkout" element={<Checkout />} />
                  <Route path="/confirmacao-pedido/:id" element={<OrderConfirmation />} />
                  <Route path="/laboratorio-diy" element={<TatasLab />} />
                  <Route path="/quem-e-o-tata" element={<AboutTata />} />
                  <Route path="/seja-parceiro" element={<PartnerStore />} />
                  <Route path="/painel-cliente" element={<CustomerDashboard />} />
                  <Route path="/admin" element={<AdminDashboard />} />
                </Routes>
              </main>
              <Footer />
            </div>
          </Router>
        </ToastProvider>
      </CartProvider>
    </AuthProvider>
  );
}
