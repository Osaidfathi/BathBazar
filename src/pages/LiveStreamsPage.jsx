import React, { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { Play, Users, Eye, Heart, Share2, MessageCircle, Star } from 'lucide-react';

const LiveStreamsPage = () => {
  const { t } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState('all');

  // Mock data for live streams
  const liveStreams = [
    {
      id: 1,
      title: 'عرض مباشر للأزياء الصيفية',
      seller: 'متجر الأناقة',
      viewers: 1234,
      thumbnail: '/api/placeholder/400/300',
      category: 'fashion',
      isLive: true,
      rating: 4.8
    },
    {
      id: 2,
      title: 'أحدث الإلكترونيات والتقنية',
      seller: 'تك ستور',
      viewers: 856,
      thumbnail: '/api/placeholder/400/300',
      category: 'electronics',
      isLive: true,
      rating: 4.9
    },
    {
      id: 3,
      title: 'منتجات العناية بالبشرة',
      seller: 'بيوتي لاند',
      viewers: 567,
      thumbnail: '/api/placeholder/400/300',
      category: 'beauty',
      isLive: true,
      rating: 4.7
    },
    {
      id: 4,
      title: 'أدوات المطبخ الذكية',
      seller: 'هوم كيتشن',
      viewers: 432,
      thumbnail: '/api/placeholder/400/300',
      category: 'home',
      isLive: true,
      rating: 4.6
    },
    {
      id: 5,
      title: 'ملابس رياضية عالية الجودة',
      seller: 'سبورت زون',
      viewers: 789,
      thumbnail: '/api/placeholder/400/300',
      category: 'sports',
      isLive: true,
      rating: 4.8
    },
    {
      id: 6,
      title: 'إكسسوارات السيارات',
      seller: 'كار اكسيس',
      viewers: 321,
      thumbnail: '/api/placeholder/400/300',
      category: 'automotive',
      isLive: true,
      rating: 4.5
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

  const filteredStreams = selectedCategory === 'all' 
    ? liveStreams 
    : liveStreams.filter(stream => stream.category === selectedCategory);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            {t('liveStreams')}
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            شاهد البثوث المباشرة واستمتع بتجربة تسوق تفاعلية فريدة
          </p>
          <div className="flex items-center justify-center gap-2 mt-4">
            <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
            <span className="text-red-500 font-semibold">{t('liveNow')}</span>
          </div>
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

        {/* Live Streams Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredStreams.map((stream) => (
            <div
              key={stream.id}
              className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group cursor-pointer transform hover:scale-105"
            >
              {/* Thumbnail */}
              <div className="relative">
                <div className="aspect-video bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center">
                  <Play className="h-16 w-16 text-white opacity-80" />
                </div>
                
                {/* Live Badge */}
                <div className="absolute top-4 left-4 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-semibold flex items-center gap-1">
                  <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
                  {t('liveNow')}
                </div>

                {/* Viewers Count */}
                <div className="absolute top-4 right-4 bg-black/50 text-white px-3 py-1 rounded-full text-sm flex items-center gap-1">
                  <Eye className="h-4 w-4" />
                  {stream.viewers.toLocaleString()}
                </div>

                {/* Rating */}
                <div className="absolute bottom-4 left-4 bg-white/90 text-gray-800 px-2 py-1 rounded-full text-sm flex items-center gap-1">
                  <Star className="h-4 w-4 text-yellow-400 fill-current" />
                  {stream.rating}
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                  {stream.title}
                </h3>
                <p className="text-gray-600 mb-4">{stream.seller}</p>
                
                {/* Action Buttons */}
                <div className="flex items-center justify-between">
                  <button className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg hover:from-blue-600 hover:to-purple-700 transition-all duration-300">
                    <Play className="h-4 w-4" />
                    {t('joinStream')}
                  </button>
                  
                  <div className="flex items-center gap-2">
                    <button className="p-2 text-gray-400 hover:text-red-500 transition-colors">
                      <Heart className="h-5 w-5" />
                    </button>
                    <button className="p-2 text-gray-400 hover:text-blue-500 transition-colors">
                      <Share2 className="h-5 w-5" />
                    </button>
                    <button className="p-2 text-gray-400 hover:text-green-500 transition-colors">
                      <MessageCircle className="h-5 w-5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Stats Section */}
        <div className="mt-16 bg-white rounded-2xl shadow-lg p-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold text-blue-600 mb-2">50+</div>
              <div className="text-gray-600">بث مباشر يومياً</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-purple-600 mb-2">10K+</div>
              <div className="text-gray-600">مشاهد نشط</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-green-600 mb-2">500+</div>
              <div className="text-gray-600">متجر مشارك</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-orange-600 mb-2">95%</div>
              <div className="text-gray-600">رضا العملاء</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LiveStreamsPage;

