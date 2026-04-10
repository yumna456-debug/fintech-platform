import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import HomePage from './pages/HomePage';
import ProductListingPage from './pages/ProductListingPage';
import ProductDetailPage from './pages/ProductDetailPage';
import UserProfilePage from './pages/UserProfilePage';
import PortfolioPage from './pages/PortfolioPage';
import RecommendationsPage from './pages/RecommendationsPage';
import NotFoundPage from './pages/NotFoundPage';
import { PortfolioProvider } from './contexts/PortfolioContext';
import { UserProfileProvider } from './contexts/UserProfileContext';
import './App.css';

function App() {
  return (
    <UserProfileProvider>
      <PortfolioProvider>
        <div className="App">
          <Navbar />
          <main className="main-content">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/products" element={<ProductListingPage />} />
              <Route path="/product/:id" element={<ProductDetailPage />} />
              <Route path="/profile" element={<UserProfilePage />} />
              <Route path="/portfolio" element={<PortfolioPage />} />
              <Route path="/recommendations" element={<RecommendationsPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </main>
        </div>
      </PortfolioProvider>
    </UserProfileProvider>
  );
}

export default App;