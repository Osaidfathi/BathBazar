import React, { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { ShoppingCart, Heart, Star, Filter, Search, Grid, List } from 'lucide-react';

const ProductsPage = () => {
  const { t } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [viewMode, setViewMode] = useState('grid');
  const [sortBy, setSortBy] = useState('popular');
  const [searchQuery, setSearchQuery] = useState('');

  // Mock data for products
  const products = [
    {
      id: 1,
      name: 'سماعات لاسلكية عالية الجودة',
      price: 299,
      originalPrice: 399,
      discount: 25,
      rating: 4.8,
      reviews: 234,
      image: '/api/placeholder/300/300',
      category: 'electronics',
      isNew: true,
      inStock: true
    },
    {
      id: 2,
      name: 'فستان صيفي أنيق',
      price: 149,
      originalPrice: 199,
      discount: 25,
      rating: 4.6,
      reviews: 156,
      image: '/api/placeholder/300/300',
      category: 'fashion',
      isNew: false,
      inStock: true
    },
    {
      id: 3,
      name: 'كريم مرطب للوجه',
      price: 89,
      originalPrice: 120,
      discount: 26,
      rating: 4.9,
      reviews: 89,
      image: '/api/placeholder/300/300',
      category: 'beauty',
      isNew: true,
      inStock: true
    },
    {
      id: 4,
      name: 'حذاء رياضي مريح',
      price: 199,
      originalPrice: 249,
      discount: 20,
      rating: 4.7,
      reviews: 312,
      image: '/api/placeholder/300/300',
      category: 'sports',
      isNew: false,
      inStock: false
    },
    {
      id: 5,
      name: 'ساعة ذكية متطورة',
      price: 599,
      originalPrice: 799,
      discount: 25,
      rating: 4.8,
      reviews: 445,
      image: '/api/placeholder/300/300',
      category: 'electronics',
      isNew: true,
      inStock: true
    },
    {
      id: 6,
      name: 'حقيبة يد عصرية',
      price: 179,
      originalPrice: 229,
      discount: 22,
      rating: 4.5,
      reviews: 78,
      image: '/api/placeholder/300/300',
      category: 'fashion',
      isNew: false,
      inStock: true
    }
  ];

  const categories = [
    { id: 'all', name: 'الكل', nameEn: 'All' },
    { id: 'electronics', name: 'إلكترونيات', nameEn: 'Electronics' },
    { id: 'fashion', name: 'أزياء', nameEn: 'Fashion' },
    { id: 'beauty', name: 'جمال', nameEn: 'Beauty' },
    { id: 'sports', name: 'رياضة', nameEn: 'Sports' },
    { id: 'home', name: 'منزل', nameEn: 'Home' }
  ];

  const filteredProducts = products.filter(product => {
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const ProductCard = ({ product }) => (
    <div className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group cursor-pointer transform hover:scale-105">
      {/* Product Image */}
      <div className="relative">
        <div className="aspect-square bg-gradient-to-br from-gray-200 to-gray-300 flex items-center justify-center">
          <div className="text-6xl text-gray-400">📦</div>
        </div>
        
        {/* Badges */}
        <div className="absolute top-4 left-4 flex flex-col gap-2">
          {product.isNew && (
            <span className="bg-green-500 text-white px-2 py-1 rounded-full text-xs font-semibold">
              جديد
            </span>
          )}
          {product.discount > 0 && (
            <span className="bg-red-500 text-white px-2 py-1 rounded-full text-xs font-semibold">
              -{product.discount}%
            </span>
          )}
        </div>

        {/* Action Buttons */}
        <div className="absolute top-4 right-4 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
          <button className="p-2 bg-white rounded-full shadow-lg hover:bg-gray-100 transition-colors">
            <Heart className="h-4 w-4 text-gray-600" />
          </button>
        </div>

        {/* Stock Status */}
        {!product.inStock && (
          <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
            <span className="bg-white text-gray-800 px-4 py-2 rounded-full font-semibold">
              {t('outOfStock')}
            </span>
          </div>
        )}
      </div>

      {/* Product Info */}
      <div className="p-6">
        <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors line-clamp-2">
          {product.name}
        </h3>
        
        {/* Rating */}
        <div className="flex items-center gap-2 mb-3">
          <div className="flex items-center">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`h-4 w-4 ${
                  i < Math.floor(product.rating)
                    ? 'text-yellow-400 fill-current'
                    : 'text-gray-300'
                }`}
              />
            ))}
          </div>
          <span className="text-sm text-gray-600">
            {product.rating} ({product.reviews})
          </span>
        </div>

        {/* Price */}
        <div className="flex items-center gap-2 mb-4">
          <span className="text-2xl font-bold text-gray-900">
            {product.price} د.ب
          </span>
          {product.originalPrice > product.price && (
            <span className="text-lg text-gray-500 line-through">
              {product.originalPrice} د.ب
            </span>
          )}
        </div>

        {/* Add to Cart Button */}
        <button
          disabled={!product.inStock}
          className={`w-full flex items-center justify-center gap-2 px-4 py-3 rounded-lg font-semibold transition-all duration-300 ${
            product.inStock
              ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white hover:from-blue-600 hover:to-purple-700'
              : 'bg-gray-300 text-gray-500 cursor-not-allowed'
          }`}
        >
          <ShoppingCart className="h-5 w-5" />
          {product.inStock ? t('addToCart') : t('outOfStock')}
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            {t('products')}
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            اكتشف مجموعة واسعة من المنتجات عالية الجودة بأفضل الأسعار
          </p>
        </div>

        {/* Filters and Search */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">
          <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
            {/* Search */}
            <div className="relative flex-1 max-w-md">
              <input
                type="text"
                placeholder={t('searchPlaceholder')}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-4 py-3 pr-12 rounded-lg border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all"
              />
              <Search className="absolute right-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            </div>

            {/* Category Filter */}
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`px-4 py-2 rounded-lg font-semibold transition-all duration-300 ${
                    selectedCategory === category.id
                      ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {category.name}
                </button>
              ))}
            </div>

            {/* View Mode */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 rounded-lg transition-colors ${
                  viewMode === 'grid' ? 'bg-blue-500 text-white' : 'bg-gray-100 text-gray-600'
                }`}
              >
                <Grid className="h-5 w-5" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-2 rounded-lg transition-colors ${
                  viewMode === 'list' ? 'bg-blue-500 text-white' : 'bg-gray-100 text-gray-600'
                }`}
              >
                <List className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Products Grid */}
        <div className={`grid gap-8 ${
          viewMode === 'grid' 
            ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4' 
            : 'grid-cols-1'
        }`}>
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {/* No Results */}
        {filteredProducts.length === 0 && (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">لا توجد منتجات</h3>
            <p className="text-gray-600">جرب البحث بكلمات مختلفة أو اختر فئة أخرى</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductsPage;

