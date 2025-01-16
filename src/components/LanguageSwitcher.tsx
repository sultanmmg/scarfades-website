import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';

const LanguageSwitcher: React.FC = () => {
  const { language, setLanguage } = useLanguage();

  return (
    <button
      onClick={() => setLanguage(language === 'no' ? 'en' : 'no')}
      className="px-4 py-2 rounded border border-red-600 hover:bg-red-600 transition-colors"
    >
      {language === 'no' ? 'EN' : 'NO'}
    </button>
  );
};

export default LanguageSwitcher;