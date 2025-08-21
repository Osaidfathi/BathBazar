import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { Link } from 'react-router-dom';
import { Play, ShoppingCart } from 'lucide-react';

const HomePage = () => {
  const { t } = useLanguage();

  return (
    <div className="relative overflow-hidden bg-gradient-to-br from-blue-50 to-purple-50 min-h-[calc(100vh-80px)] flex items-center justify-center">
      <div className="container mx-auto px-4 py-16 text-center relative z-10">
        <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold text-gray-900 leading-tight mb-4 animate-fade-in-up">
          {t('heroTitle')}
        </h1>
        <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto animate-fade-in-up animation-delay-200">
          {t('heroSubtitle')}
        </p>
        <p className="text-lg text-gray-500 mb-10 max-w-4xl mx-auto animate-fade-in-up animation-delay-400">
          {t('heroDescription')}
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4 animate-fade-in-up animation-delay-600">
          <Link
            to="/products"
            className="inline-flex items-center justify-center px-8 py-4 border border-transparent text-base font-medium rounded-full shadow-lg text-white bg-gradient-to-r from-blue-600 to-purple-700 hover:from-blue-700 hover:to-purple-800 transition-all duration-300 transform hover:scale-105"
          >
            <ShoppingCart className="h-5 w-5 mr-2" />
            {t('shopNow')}
          </Link>
          <Link
            to="/streams"
            className="inline-flex items-center justify-center px-8 py-4 border border-gray-300 text-base font-medium rounded-full shadow-lg text-gray-800 bg-white hover:bg-gray-100 transition-all duration-300 transform hover:scale-105"
          >
            <Play className="h-5 w-5 mr-2" />
            {t('watchLive')}
          </Link>
        </div>
      </div>

      {/* Background elements for visual appeal */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-blue-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-200"></div>
        <div className="absolute top-1/2 right-1/4 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-400"></div>
        <div className="absolute bottom-1/4 left-1/3 w-56 h-56 bg-pink-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-600"></div>
      </div>

      {/* Keyframes for blob animation (add to App.css if not already there) */}
      {/*
      @keyframes blob {
        0% { transform: translate(0, 0) scale(1); }
        33% { transform: translate(30px, -50px) scale(1.1); }
        66% { transform: translate(-20px, 20px) scale(0.9); }
        100% { transform: translate(0, 0) scale(1); }
      }
      */}
    </div>
  );
};

export default HomePage;


