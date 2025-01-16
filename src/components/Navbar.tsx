import React from 'react';
import { Menu, X } from 'lucide-react';
import { motion } from 'framer-motion';
import { useLanguage } from '../contexts/LanguageContext';
import LanguageSwitcher from './LanguageSwitcher';

interface NavbarProps {
  isMenuOpen: boolean;
  setIsMenuOpen: (isOpen: boolean) => void;
}

const Navbar: React.FC<NavbarProps> = ({ isMenuOpen, setIsMenuOpen }) => {
  const { language } = useLanguage();
  
  const navItems = [
    { no: 'VÅRT TEAM', en: 'OUR TEAM' },
    { no: 'OM OSS', en: 'ABOUT' },
    { no: 'KONTAKT', en: 'CONTACT' }
  ];

  const handleBookingClick = () => {
    window.open('https://booking.setmore.com/scheduleappointment/e2ccc93f-87de-4bf0-849e-3181b478b297', '_blank');
  };

  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed w-full z-50 glass border-b border-red-800/50"
    >
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center space-x-8">
            <motion.a 
              href="#"
              className="h-16"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <img 
                src="/scarfades-logo.png" 
                alt="SCARFADES"
                className="h-full w-auto"
              />
            </motion.a>
            <div className="hidden md:flex space-x-8">
              {navItems.slice(0, 2).map((item) => (
                <motion.a
                  key={item[language]}
                  href={`#${item.no.toLowerCase().replace(' ', '-')}`}
                  className="text-white hover:text-red-600 transition-colors relative group"
                  whileHover={{ scale: 1.05 }}
                >
                  {item[language]}
                  <motion.span
                    className="absolute bottom-0 left-0 w-0 h-0.5 bg-red-600"
                    whileHover={{ width: '100%' }}
                    transition={{ duration: 0.2 }}
                  />
                </motion.a>
              ))}
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <LanguageSwitcher />
            <div className="hidden md:flex space-x-8">
              <motion.a
                href="#kontakt"
                className="text-white hover:text-red-600 transition-colors relative group"
                whileHover={{ scale: 1.05 }}
              >
                {language === 'no' ? 'KONTAKT' : 'CONTACT'}
                <motion.span
                  className="absolute bottom-0 left-0 w-0 h-0.5 bg-red-600"
                  whileHover={{ width: '100%' }}
                  transition={{ duration: 0.2 }}
                />
              </motion.a>
              <motion.button 
                onClick={handleBookingClick}
                className="bg-red-600 px-6 py-2 rounded hover:bg-red-700 transition-colors glow"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {language === 'no' ? 'BESTILL TIME' : 'BOOK NOW'}
              </motion.button>
            </div>

            <button 
              className="md:hidden text-white"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {isMenuOpen && (
          <motion.div 
            className="md:hidden glass"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
          >
            <div className="px-2 pt-2 pb-3 space-y-1">
              {navItems.map((item) => (
                <motion.a
                  key={item[language]}
                  href={`#${item.no.toLowerCase().replace(' ', '-')}`}
                  className="block px-3 py-2 text-white hover:text-red-600"
                  onClick={() => setIsMenuOpen(false)}
                  whileHover={{ x: 10 }}
                >
                  {item[language]}
                </motion.a>
              ))}
              <motion.button 
                onClick={() => {
                  handleBookingClick();
                  setIsMenuOpen(false);
                }}
                className="block w-full px-3 py-2 bg-red-600 text-white rounded glow text-left"
                whileHover={{ x: 10 }}
              >
                {language === 'no' ? 'BESTILL TIME' : 'BOOK NOW'}
              </motion.button>
            </div>
          </motion.div>
        )}
      </div>
    </motion.nav>
  );
};

export default Navbar;