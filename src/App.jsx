import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { useLanguage } from './contexts/LanguageContext';
import { useEffect } from 'react';

// Import your pages (will create these later)
import HomePage from './pages/HomePage';
import LiveStreamsPage from './pages/LiveStreamsPage';
import ProductsPage from './pages/ProductsPage';
import StoresPage from './pages/StoresPage';
import LoginPage from './pages/LoginPage';

// Import your Navbar and Footer (will create these later)
import Navbar from './components/Navbar';
import Footer from './components/Footer';

import './App.css';

function App() {
  const { direction } = useLanguage();

  useEffect(() => {
    document.documentElement.dir = direction;
  }, [direction]);

  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/streams" element={<LiveStreamsPage />} />
            <Route path="/products" element={<ProductsPage />} />
            <Route path="/stores" element={<StoresPage />} />
            <Route path="/login" element={<LoginPage />} />
            {/* Add more routes as needed */}
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;


