import React, { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { Star, MapPin, Clock, Users, ShoppingBag, Heart, Eye } from 'lucide-react';

const StoresPage = () => {
  const { t } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState('all');

  // Mock data for stores
  const stores = [
    {
      id: 1,
      name: 'متجر الأناقة',
      category: 'fashion',
      rating: 4.8,
      reviews: 234,
      followers: 1200,
      products: 156,
      location: 'المنامة، البحرين',
      isOnline: true,
      avatar: '/api/placeholder/100/100',
      cover: '/api/placeholder/400/200',
      description: 'متجر متخصص في الأزياء النسائية العصرية والأنيقة'
    },
    {
      id: 2,
      name: 'تك ستور',
      category: 'electronics',
      rating: 4.9,
      reviews: 445,
      followers: 2100,
      products: 89,
      location: 'الرفاع، البحرين',
      isOnline: true,
      avatar: '/api/placeholder/100/100',
      cover: '/api/placeholder/400/200',
      description: 'أحدث الأجهزة الإلكترونية والتقنية بأفضل الأسعار'
    },
    {
      id: 3,
      name: 'بيوتي لاند',
      category: 'beauty',
      rating: 4.7,
      reviews: 189,
      followers: 890,
      products: 234,
      location: 'المحرق، البحرين',
      isOnline: false,
      avatar: '/api/placeholder/100/100',
      cover: '/api/placeholder/400/200',
      description: 'منتجات العناية بالبشرة والجمال الطبيعية'
    },
    {
      id: 4,
      name: 'هوم كيتشن',
      category: 'home',
      rating: 4.6,
      reviews: 156,
      followers: 567,
      products: 123,
      location: 'عيسى تاون، البحرين',
      isOnline: true,
      avatar: '/api/placeholder/100/100',
      cover: '/api/placeholder/400/200',
      description: 'أدوات المطبخ والمنزل الذكية والعملية'
    },
    {
      id: 5,
      name: 'سبورت زون',
      category: 'sports',
      rating: 4.8,
      reviews: 312,
      followers: 1500,
      products: 198,
      location: 'سترة، البحرين',
      isOnline: true,
      avatar: '/api/placeholder/100/100',
      cover: '/api/placeholder/400/200',
      description: 'ملابس ومعدات رياضية عالية الجودة'
    },
    {
      id: 6,
      name: 'كار اكسيس',
      category: 'automotive',
      rating: 4.5,
      reviews: 98,
      followers: 432,
      products: 67,
      location: 'الحد، البحرين',
      isOnline: false,
      avatar: '/api/placeholder/100/100',
      cover: '/api/placeholder/400/200',
      description: 'إكسسوارات وقطع غيار السيارات الأصلية'
    }
  ];

  const categories = [
    { id: 'all', name: 'الكل', nameEn: 'All' },
    { id: 'fashion', name: 'أزياء', nameEn: 'Fashion' },
    { id: 'electronics', name: 'إلكترونيات', nameEn: 'Electronics' },
    { id: 'beauty', name: 'جمال', nameEn: 'Beauty' },
    { id: 'home', name: 'منزل', nameEn: 'Home' },
    { id: 'sports', name: 'رياضة', nameEn: 'Sports' },
    { id: 'automotive', name: 'سيارات', nameEn: 'Automotive' }
  ];

  const filteredStores = selectedCategory === 'all' 
    ? stores 
    : stores.filter(store => store.category === selectedCategory);

  const StoreCard = ({ store }) => (
    <div className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group cursor-pointer transform hover:scale-105">
      {/* Store Cover */}
      <div className="relative h-32 bg-gradient-to-r from-blue-400 to-purple-500">
        {/* Online Status */}
        <div className={`absolute top-4 right-4 px-3 py-1 rounded-full text-sm font-semibold flex items-center gap-1 ${
          store.isOnline 
            ? 'bg-green-500 text-white' 
            : 'bg-gray-500 text-white'
        }`}>
          <div className={`w-2 h-2 rounded-full ${store.isOnline ? 'bg-white animate-pulse' : 'bg-gray-300'}`}></div>
          {store.isOnline ? 'متاح الآن' : 'غير متاح'}
        </div>

        {/* Heart Icon */}
        <button className="absolute top-4 left-4 p-2 bg-white/20 rounded-full hover:bg-white/30 transition-colors">
          <Heart className="h-5 w-5 text-white" />
        </button>
      </div>

      {/* Store Avatar */}
      <div className="relative px-6 -mt-8">
        <div className="w-16 h-16 bg-white rounded-full border-4 border-white shadow-lg flex items-center justify-center">
          <div className="w-12 h-12 bg-gradient-to-br from-gray-200 to-gray-300 rounded-full flex items-center justify-center">
            <span className="text-2xl">🏪</span>
          </div>
        </div>
      </div>

      {/* Store Info */}
      <div className="p-6 pt-4">
        <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
          {store.name}
        </h3>
        <p className="text-gray-600 text-sm mb-4 line-clamp-2">
          {store.description}
        </p>

        {/* Rating and Location */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <div className="flex items-center">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`h-4 w-4 ${
                    i < Math.floor(store.rating)
                      ? 'text-yellow-400 fill-current'
                      : 'text-gray-300'
                  }`}
                />
              ))}
            </div>
            <span className="text-sm text-gray-600">
              {store.rating} ({store.reviews})
            </span>
          </div>
          <div className="flex items-center gap-1 text-gray-500 text-sm">
            <MapPin className="h-4 w-4" />
            <span>{store.location.split('،')[0]}</span>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mb-4 text-center">
          <div>
            <div className="text-lg font-bold text-gray-900">{store.followers}</div>
            <div className="text-xs text-gray-500">متابع</div>
          </div>
          <div>
            <div className="text-lg font-bold text-gray-900">{store.products}</div>
            <div className="text-xs text-gray-500">منتج</div>
          </div>
          <div>
            <div className="text-lg font-bold text-gray-900">{store.reviews}</div>
            <div className="text-xs text-gray-500">تقييم</div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-2">
          <button className="flex-1 bg-gradient-to-r from-blue-500 to-purple-600 text-white py-2 px-4 rounded-lg font-semibold hover:from-blue-600 hover:to-purple-700 transition-all duration-300 flex items-center justify-center gap-2">
            <Eye className="h-4 w-4" />
            زيارة المتجر
          </button>
          <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
            <ShoppingBag className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            {t('stores')}
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            اكتشف أفضل المتاجر المعتمدة واستمتع بتجربة تسوق موثوقة
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-8">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                selectedCategory === category.id
                  ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg'
                  : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>

        {/* Stores Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredStores.map((store) => (
            <StoreCard key={store.id} store={store} />
          ))}
        </div>

        {/* Stats Section */}
        <div className="mt-16 bg-white rounded-2xl shadow-lg p-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold text-blue-600 mb-2">500+</div>
              <div className="text-gray-600">متجر معتمد</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-purple-600 mb-2">50K+</div>
              <div className="text-gray-600">منتج متاح</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-green-600 mb-2">100K+</div>
              <div className="text-gray-600">عميل راضي</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-orange-600 mb-2">4.8</div>
              <div className="text-gray-600">متوسط التقييم</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StoresPage;

