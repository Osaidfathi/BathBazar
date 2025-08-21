import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import {
  Search,
  ShoppingCart,
  User,
  Menu,
  X,
  Bell,
  Heart,
  Globe,
  ChevronDown,
  Play,
  Store,
  Gift,
  Zap,
  Star,
  Crown,
  Sparkles
} from 'lucide-react';

const Navbar = () => {
  const { t, toggleLanguage, language, direction } = useLanguage();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [cartCount] = useState(3);
  const [notificationCount] = useState(5);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { 
      name: t('home'), 
      path: '/', 
      icon: Sparkles,
      color: 'from-blue-500 to-purple-600'
    },
    { 
      name: t('liveStreams'), 
      path: '/streams', 
      icon: Play,
      color: 'from-red-500 to-pink-600',
      badge: t('liveNow')
    },
    { 
      name: t('products'), 
      path: '/products', 
      icon: Gift,
      color: 'from-green-500 to-emerald-600'
    },
    { 
      name: t('stores'), 
      path: '/stores', 
      icon: Store,
      color: 'from-orange-500 to-yellow-600'
    }
  ];

  const countries = [
    { name: t('bahrain'), flag: '🇧🇭' },
    { name: t('saudi'), flag: '🇸🇦' },
    { name: t('uae'), flag: '🇦🇪' },
    { name: t('kuwait'), flag: '🇰🇼' },
    { name: t('qatar'), flag: '🇶🇦' },
    { name: t('oman'), flag: '🇴🇲' }
  ];

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled ? 'glass shadow-2xl border-b border-gray-200/50' : 'bg-white/90 backdrop-blur-sm'}`}>
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-3 group">
              <div className="relative">
                <img 
                  src="/logo_bath_bazar.png" 
                  alt="بثّ بازار" 
                  className="h-12 w-auto group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute -inset-2 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-lg"></div>
              </div>
              <div className="hidden md:block">
                <div className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  بثّ بازار
                </div>
                <div className="text-xs text-gray-500 font-medium">{t('heroSubtitle')}</div>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-2">
              {navItems.map((item) => {
                const isActive = location.pathname === item.path;
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`group relative px-6 py-3 rounded-2xl font-semibold transition-all duration-300 ${
                      isActive
                        ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg'
                        : 'text-gray-700 hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 hover:text-blue-600'
                    }`}
                  >
                    <item.icon className={`h-5 w-5 ${isActive ? 'text-white' : 'text-gray-500 group-hover:text-blue-500'} transition-colors`} />
                    {item.name}
                    {item.badge && (
                      <span className="bg-red-500 text-white text-xs px-2 py-1 rounded-full animate-pulse">
                        {item.badge}
                      </span>
                    )}
                    {isActive && (
                      <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-2 h-2 bg-white rounded-full"></div>
                    )}
                  </Link>
                );
              })}
            </div>

            {/* Search Bar */}
            <div className="hidden md:flex flex-1 max-w-md mx-8">
              <div className={`relative w-full transition-all duration-300 ${isSearchFocused ? 'scale-105' : ''}`}>
                <input
                  type="text"
                  placeholder={t('searchPlaceholder')}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onFocus={() => setIsSearchFocused(true)}
                  onBlur={() => setIsSearchFocused(false)}
                  className={`w-full px-6 py-4 pr-14 rounded-2xl border-2 transition-all duration-300 bg-white/80 backdrop-blur-sm ${
                    isSearchFocused 
                      ? 'border-blue-500 shadow-lg shadow-blue-500/25' 
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                />
                <Search className={`absolute right-4 top-1/2 transform -translate-y-1/2 h-6 w-6 transition-colors ${isSearchFocused ? 'text-blue-500' : 'text-gray-400'}`} />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery('')}
                    className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    <X className="h-5 w-5" />
                  </button>
                )}
              </div>
            </div>

            {/* Right Side Actions */}
            <div className="flex items-center gap-3">
              {/* Country Selector */}
              <div className="hidden md:flex items-center gap-2 px-4 py-2 rounded-xl bg-gray-50 hover:bg-gray-100 transition-colors cursor-pointer group">
                <Globe className="h-5 w-5 text-gray-600 group-hover:text-blue-600 transition-colors" />
                <span className="text-sm font-medium text-gray-700">{countries[0].flag} {countries[0].name}</span>
                <ChevronDown className="h-4 w-4 text-gray-500 group-hover:text-blue-500 transition-colors" />
              </div>

              {/* Notifications */}
              <button className="relative p-3 rounded-xl bg-gray-50 hover:bg-blue-50 transition-all duration-300 group hover:scale-105">
                <Bell className="h-6 w-6 text-gray-600 group-hover:text-blue-600 transition-colors" />
                {notificationCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-gradient-to-r from-red-500 to-pink-500 text-white text-xs w-6 h-6 rounded-full flex items-center justify-center font-bold animate-pulse">
                    {notificationCount}
                  </span>
                )}
              </button>

              {/* Wishlist */}
              <button className="relative p-3 rounded-xl bg-gray-50 hover:bg-pink-50 transition-all duration-300 group hover:scale-105">
                <Heart className="h-6 w-6 text-gray-600 group-hover:text-pink-600 transition-colors" />
                <span className="absolute -top-1 -right-1 bg-gradient-to-r from-pink-500 to-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold">
                  2
                </span>
              </button>

              {/* Shopping Cart */}
              <button className="relative p-3 rounded-xl bg-gray-50 hover:bg-green-50 transition-all duration-300 group hover:scale-105">
                <ShoppingCart className="h-6 w-6 text-gray-600 group-hover:text-green-600 transition-colors" />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-gradient-to-r from-green-500 to-emerald-500 text-white text-xs w-6 h-6 rounded-full flex items-center justify-center font-bold animate-bounce">
                    {cartCount}
                  </span>
                )}
              </button>

              {/* User Profile */}
              <Link 
                to="/login" 
                className="flex items-center gap-3 px-4 py-3 rounded-xl bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl group"
              >
                <User className="h-5 w-5 group-hover:scale-110 transition-transform" />
                <span className="hidden md:block font-semibold">{t('login')}</span>
              </Link>

              {/* Language Toggle */}
              <button onClick={toggleLanguage} className="ml-4 px-3 py-1 rounded bg-blue-500 hover:bg-blue-600 text-white">
                {language === 'ar' ? 'English' : 'العربية'}
              </button>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="lg:hidden p-3 rounded-xl bg-gray-50 hover:bg-gray-100 transition-colors"
              >
                {isMenuOpen ? (
                  <X className="h-6 w-6 text-gray-600" />
                ) : (
                  <Menu className="h-6 w-6 text-gray-600" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Search Bar */}
        <div className="md:hidden px-4 pb-4">
          <div className="relative">
            <input
              type="text"
              placeholder={t('search')}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-6 py-3 pr-12 rounded-xl border-2 border-gray-200 focus:border-blue-500 transition-colors bg-white/80 backdrop-blur-sm"
            />
            <Search className="absolute right-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {isMenuOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setIsMenuOpen(false)}></div>
          <div className="absolute top-0 right-0 w-80 h-full bg-white shadow-2xl transform transition-transform duration-300">
            <div className="p-6 pt-24">
              <div className="space-y-4">
                {navItems.map((item) => {
                  const isActive = location.pathname === item.path;
                  return (
                    <Link
                      key={item.path}
                      to={item.path}
                      onClick={() => setIsMenuOpen(false)}
                      className={`flex items-center gap-4 px-6 py-4 rounded-2xl font-semibold transition-all duration-300 ${
                        isActive
                          ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg'
                          : 'text-gray-700 hover:bg-gray-50'
                      }`}
                    >
                      <item.icon className={`h-6 w-6 ${isActive ? 'text-white' : 'text-gray-500'}`} />
                      {item.name}
                      {item.badge && (
                        <span className="bg-red-500 text-white text-xs px-2 py-1 rounded-full animate-pulse">
                          {item.badge}
                        </span>
                      )}
                    </Link>
                  );
                })}
              </div>

              {/* Mobile Country Selector */}
              <div className="mt-8 p-4 bg-gray-50 rounded-2xl">
                <h3 className="font-semibold text-gray-800 mb-3 flex items-center gap-2">
                  <Globe className="h-5 w-5" />
                  {t('selectCountry')}
                </h3>
                <div className="grid grid-cols-2 gap-2">
                  {countries.map((country) => (
                    <button
                      key={country.name}
                      className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-white transition-colors text-sm"
                    >
                      <span className="text-lg">{country.flag}</span>
                      {country.name}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Spacer for fixed navbar */}
      <div className="h-20"></div>
    </>
  );
};

export default Navbar;


