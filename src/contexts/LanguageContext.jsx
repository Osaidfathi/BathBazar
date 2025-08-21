import React, { createContext, useContext, useState, useEffect } from 'react';

const LanguageContext = createContext();

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};

const translations = {
  ar: {
    // Navigation
    home: 'الرئيسية',
    liveStreams: 'البثوث المباشرة',
    products: 'المنتجات',
    stores: 'المتاجر',
    login: 'تسجيل الدخول',
    register: 'إنشاء حساب',
    search: 'البحث...',
    searchPlaceholder: 'ابحث عن المنتجات، المتاجر، البثوث...',
    
    // Common
    loading: 'جاري التحميل...',
    error: 'حدث خطأ',
    retry: 'إعادة المحاولة',
    save: 'حفظ',
    cancel: 'إلغاء',
    confirm: 'تأكيد',
    close: 'إغلاق',
    next: 'التالي',
    previous: 'السابق',
    
    // Homepage
    heroTitle: 'منصة التسوق عبر البث المباشر',
    heroSubtitle: 'تسوق واستمتع بتجربة تفاعلية فريدة مع أفضل المنتجات والعروض الحصرية',
    heroDescription: 'اكتشف عالماً جديداً من التسوق التفاعلي حيث يمكنك مشاهدة المنتجات مباشرة، والتفاعل مع البائعين، والحصول على أفضل العروض في الوقت الفعلي.',
    shopNow: 'تسوق الآن',
    watchLive: 'شاهد البث المباشر',
    
    // Features
    featuresTitle: 'لماذا بثّ بازار؟',
    liveShoppingTitle: 'تسوق مباشر',
    liveShoppingDesc: 'شاهد المنتجات مباشرة واشتري في الوقت الفعلي',
    interactiveTitle: 'تفاعلي',
    interactiveDesc: 'تفاعل مع البائعين واطرح الأسئلة مباشرة',
    exclusiveDealsTitle: 'عروض حصرية',
    exclusiveDealsDesc: 'احصل على خصومات وعروض متاحة فقط أثناء البث',
    trustedSellersTitle: 'بائعون موثوقون',
    trustedSellersDesc: 'تسوق بثقة من متاجر معتمدة ومراجعة',
    
    // Live Streams
    liveNow: 'مباشر الآن',
    viewers: 'مشاهد',
    joinStream: 'انضم للبث',
    
    // Products
    addToCart: 'أضف للسلة',
    buyNow: 'اشتري الآن',
    price: 'السعر',
    discount: 'خصم',
    inStock: 'متوفر',
    outOfStock: 'غير متوفر',
    
    // Footer
    aboutUs: 'من نحن',
    contactUs: 'اتصل بنا',
    careers: 'الوظائف',
    news: 'الأخبار',
    support: 'الدعم',
    helpCenter: 'مركز المساعدة',
    shipping: 'الشحن والتوصيل',
    returns: 'الإرجاع والاستبدال',
    faq: 'الأسئلة الشائعة',
    forSellers: 'للبائعين',
    startSelling: 'ابدأ البيع',
    sellerCenter: 'مركز البائعين',
    sellerGuide: 'دليل البائع',
    sellingFees: 'رسوم البيع',
    newsletter: 'النشرة الإخبارية',
    subscribeNewsletter: 'اشترك في النشرة الإخبارية',
    emailPlaceholder: 'أدخل بريدك الإلكتروني',
    subscribe: 'اشتراك',
    phone: 'الهاتف',
    email: 'البريد الإلكتروني',
    address: 'العنوان',
    location: 'المنامة، البحرين',
    copyright: '© 2025 بثّ بازار. جميع الحقوق محفوظة.',
    madeWith: 'صُنع بـ',
    madeIn: 'في البحرين',
    terms: 'الشروط والأحكام',
    privacy: 'سياسة الخصوصية',
    cookies: 'سياسة الكوكيز',
    intellectual: 'حقوق الملكية الفكرية',
    
    // Countries
    bahrain: 'البحرين',
    saudi: 'السعودية',
    uae: 'الإمارات',
    kuwait: 'الكويت',
    qatar: 'قطر',
    oman: 'عمان',
    selectCountry: 'اختر دولتك',
  },
  en: {
    // Navigation
    home: 'Home',
    liveStreams: 'Live Streams',
    products: 'Products',
    stores: 'Stores',
    login: 'Login',
    register: 'Sign Up',
    search: 'Search...',
    searchPlaceholder: 'Search for products, stores, streams...',
    
    // Common
    loading: 'Loading...',
    error: 'An error occurred',
    retry: 'Retry',
    save: 'Save',
    cancel: 'Cancel',
    confirm: 'Confirm',
    close: 'Close',
    next: 'Next',
    previous: 'Previous',
    
    // Homepage
    heroTitle: 'Live Shopping Platform',
    heroSubtitle: 'Shop and enjoy a unique interactive experience with the best products and exclusive offers',
    heroDescription: 'Discover a new world of interactive shopping where you can watch products live, interact with sellers, and get the best deals in real-time.',
    shopNow: 'Shop Now',
    watchLive: 'Watch Live',
    
    // Features
    featuresTitle: 'Why BathBazar?',
    liveShoppingTitle: 'Live Shopping',
    liveShoppingDesc: 'Watch products live and buy in real-time',
    interactiveTitle: 'Interactive',
    interactiveDesc: 'Interact with sellers and ask questions directly',
    exclusiveDealsTitle: 'Exclusive Deals',
    exclusiveDealsDesc: 'Get discounts and offers available only during live streams',
    trustedSellersTitle: 'Trusted Sellers',
    trustedSellersDesc: 'Shop confidently from verified and reviewed stores',
    
    // Live Streams
    liveNow: 'Live Now',
    viewers: 'viewers',
    joinStream: 'Join Stream',
    
    // Products
    addToCart: 'Add to Cart',
    buyNow: 'Buy Now',
    price: 'Price',
    discount: 'Discount',
    inStock: 'In Stock',
    outOfStock: 'Out of Stock',
    
    // Footer
    aboutUs: 'About Us',
    contactUs: 'Contact Us',
    careers: 'Careers',
    news: 'News',
    support: 'Support',
    helpCenter: 'Help Center',
    shipping: 'Shipping & Delivery',
    returns: 'Returns & Exchange',
    faq: 'FAQ',
    forSellers: 'For Sellers',
    startSelling: 'Start Selling',
    sellerCenter: 'Seller Center',
    sellerGuide: 'Seller Guide',
    sellingFees: 'Selling Fees',
    newsletter: 'Newsletter',
    subscribeNewsletter: 'Subscribe to Newsletter',
    emailPlaceholder: 'Enter your email',
    subscribe: 'Subscribe',
    phone: 'Phone',
    email: 'Email',
    address: 'Address',
    location: 'Manama, Bahrain',
    copyright: '© 2025 BathBazar. All rights reserved.',
    madeWith: 'Made with',
    madeIn: 'in Bahrain',
    terms: 'Terms & Conditions',
    privacy: 'Privacy Policy',
    cookies: 'Cookie Policy',
    intellectual: 'Intellectual Property',
    
    // Countries
    bahrain: 'Bahrain',
    saudi: 'Saudi Arabia',
    uae: 'UAE',
    kuwait: 'Kuwait',
    qatar: 'Qatar',
    oman: 'Oman',
    selectCountry: 'Select Country',
  }
};

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState('ar');
  const [direction, setDirection] = useState('rtl');

  useEffect(() => {
    // Get saved language from localStorage or default to Arabic
    const savedLanguage = localStorage.getItem('bathbazar-language') || 'ar';
    setLanguage(savedLanguage);
    setDirection(savedLanguage === 'ar' ? 'rtl' : 'ltr');
    
    // Update HTML attributes
    document.documentElement.lang = savedLanguage;
    document.documentElement.dir = savedLanguage === 'ar' ? 'rtl' : 'ltr';
    document.body.className = savedLanguage === 'ar' ? 'font-arabic' : '';
  }, []);

  const toggleLanguage = () => {
    const newLanguage = language === 'ar' ? 'en' : 'ar';
    const newDirection = newLanguage === 'ar' ? 'rtl' : 'ltr';
    
    setLanguage(newLanguage);
    setDirection(newDirection);
    
    // Save to localStorage
    localStorage.setItem('bathbazar-language', newLanguage);
    
    // Update HTML attributes
    document.documentElement.lang = newLanguage;
    document.documentElement.dir = newDirection;
    document.body.className = newLanguage === 'ar' ? 'font-arabic' : '';
  };

  const t = (key) => {
    return translations[language][key] || key;
  };

  const value = {
    language,
    direction,
    toggleLanguage,
    t,
    isRTL: direction === 'rtl'
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
};

export default LanguageContext;

