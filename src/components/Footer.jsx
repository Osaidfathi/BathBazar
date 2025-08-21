import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Facebook, Twitter, Instagram, Youtube, Heart } from 'lucide-react';

const Footer = () => {
  const { t } = useLanguage();

  const footerSections = [
    {
      title: t('aboutUs'),
      links: [
        { name: t('aboutUs'), href: '/about' },
        { name: t('contactUs'), href: '/contact' },
        { name: t('careers'), href: '/careers' },
        { name: t('news'), href: '/news' }
      ]
    },
    {
      title: t('support'),
      links: [
        { name: t('helpCenter'), href: '/help' },
        { name: t('shipping'), href: '/shipping' },
        { name: t('returns'), href: '/returns' },
        { name: t('faq'), href: '/faq' }
      ]
    },
    {
      title: t('forSellers'),
      links: [
        { name: t('startSelling'), href: '/sell' },
        { name: t('sellerCenter'), href: '/seller-center' },
        { name: t('sellerGuide'), href: '/seller-guide' },
        { name: t('sellingFees'), href: '/fees' }
      ]
    }
  ];

  const socialLinks = [
    { name: 'Facebook', icon: Facebook, href: '#', color: 'hover:text-blue-600' },
    { name: 'Twitter', icon: Twitter, href: '#', color: 'hover:text-blue-400' },
    { name: 'Instagram', icon: Instagram, href: '#', color: 'hover:text-pink-600' },
    { name: 'YouTube', icon: Youtube, href: '#', color: 'hover:text-red-600' }
  ];

  return (
    <footer className="bg-gray-900 text-white">
      {/* Newsletter Section */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-700">
        <div className="container mx-auto px-4 py-12">
          <div className="text-center max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold mb-4">{t('subscribeNewsletter')}</h3>
            <p className="text-blue-100 mb-6">
              احصل على آخر العروض والمنتجات الجديدة مباشرة في بريدك الإلكتروني
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder={t('emailPlaceholder')}
                className="flex-1 px-4 py-3 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-white"
              />
              <button className="px-6 py-3 bg-white text-blue-600 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
                {t('subscribe')}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <img 
                src="/logo_bath_bazar.png" 
                alt="بثّ بازار" 
                className="h-12 w-auto"
              />
              <div>
                <div className="text-2xl font-bold">بثّ بازار</div>
                <div className="text-sm text-gray-400">منصة التسوق التفاعلية</div>
              </div>
            </div>
            <p className="text-gray-300 mb-6 leading-relaxed">
              منصة التسوق عبر البث المباشر الأولى في الخليج العربي. تسوق واستمتع بتجربة تفاعلية فريدة مع أفضل المنتجات والعروض الحصرية.
            </p>
            
            {/* Contact Info */}
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-blue-400" />
                <span className="text-gray-300">+973 1234 5678</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-blue-400" />
                <span className="text-gray-300">info@bathbazar.com</span>
              </div>
              <div className="flex items-center gap-3">
                <MapPin className="h-5 w-5 text-blue-400" />
                <span className="text-gray-300">{t('location')}</span>
              </div>
            </div>
          </div>

          {/* Footer Links */}
          {footerSections.map((section, index) => (
            <div key={index}>
              <h4 className="text-lg font-semibold mb-4">{section.title}</h4>
              <ul className="space-y-2">
                {section.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <Link
                      to={link.href}
                      className="text-gray-300 hover:text-white transition-colors duration-200"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Social Media Links */}
        <div className="border-t border-gray-800 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center gap-4 mb-4 md:mb-0">
              <span className="text-gray-400">تابعنا على:</span>
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  className={`p-2 rounded-full bg-gray-800 text-gray-400 ${social.color} transition-colors duration-200`}
                  aria-label={social.name}
                >
                  <social.icon className="h-5 w-5" />
                </a>
              ))}
            </div>
            
            {/* App Download Links */}
            <div className="flex items-center gap-4">
              <span className="text-gray-400">حمل التطبيق:</span>
              <div className="flex gap-2">
                <button className="bg-gray-800 hover:bg-gray-700 px-4 py-2 rounded-lg transition-colors">
                  <div className="text-xs text-gray-300">متوفر على</div>
                  <div className="text-sm font-semibold">App Store</div>
                </button>
                <button className="bg-gray-800 hover:bg-gray-700 px-4 py-2 rounded-lg transition-colors">
                  <div className="text-xs text-gray-300">احصل عليه من</div>
                  <div className="text-sm font-semibold">Google Play</div>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center text-sm text-gray-400">
            <div className="flex items-center gap-2 mb-4 md:mb-0">
              <span>{t('copyright')}</span>
              <span>{t('madeWith')}</span>
              <Heart className="h-4 w-4 text-red-500 fill-current" />
              <span>{t('madeIn')}</span>
            </div>
            
            <div className="flex items-center gap-6">
              <Link to="/terms" className="hover:text-white transition-colors">
                {t('terms')}
              </Link>
              <Link to="/privacy" className="hover:text-white transition-colors">
                {t('privacy')}
              </Link>
              <Link to="/cookies" className="hover:text-white transition-colors">
                {t('cookies')}
              </Link>
              <Link to="/intellectual" className="hover:text-white transition-colors">
                {t('intellectual')}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

