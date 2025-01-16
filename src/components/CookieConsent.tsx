import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLanguage } from '../contexts/LanguageContext';
import { X, Cookie, Settings } from 'lucide-react';

interface CookieSettings {
  necessary: boolean;
  analytics: boolean;
  marketing: boolean;
}

const CookieConsent = () => {
  const [showConsent, setShowConsent] = useState<boolean>(false);
  const [showSettings, setShowSettings] = useState<boolean>(false);
  const { language } = useLanguage();
  const [settings, setSettings] = useState<CookieSettings>({
    necessary: true,
    analytics: false,
    marketing: false
  });

  useEffect(() => {
    // Remove any existing consent to test
    localStorage.removeItem('cookieConsent');
    
    // Show the consent banner after a short delay
    const timer = setTimeout(() => {
      const hasConsented = localStorage.getItem('cookieConsent');
      if (!hasConsented) {
        setShowConsent(true);
      }
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  const handleAcceptAll = () => {
    const allAccepted = {
      necessary: true,
      analytics: true,
      marketing: true
    };
    localStorage.setItem('cookieConsent', JSON.stringify(allAccepted));
    setSettings(allAccepted);
    setShowConsent(false);
    setShowSettings(false);
  };

  const handleSaveSettings = () => {
    localStorage.setItem('cookieConsent', JSON.stringify(settings));
    setShowConsent(false);
    setShowSettings(false);
  };

  const handleNecessaryOnly = () => {
    const necessaryOnly = {
      necessary: true,
      analytics: false,
      marketing: false
    };
    localStorage.setItem('cookieConsent', JSON.stringify(necessaryOnly));
    setSettings(necessaryOnly);
    setShowConsent(false);
    setShowSettings(false);
  };

  return (
    <AnimatePresence>
      {(showConsent || showSettings) && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="fixed bottom-0 left-0 right-0 bg-zinc-900/95 backdrop-blur-md border-t border-red-800 p-6 z-[9999]"
        >
          <div className="container mx-auto max-w-4xl">
            {!showSettings ? (
              <div className="space-y-6">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <Cookie className="text-red-600 w-6 h-6" />
                    <h2 className="text-xl font-bold">
                      {language === 'no' ? 'Personverninnstillinger' : 'Privacy Settings'}
                    </h2>
                  </div>
                  <button
                    onClick={() => setShowConsent(false)}
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <p className="text-gray-300">
                  {language === 'no'
                    ? 'Vi bruker informasjonskapsler for å forbedre din opplevelse på nettsiden vår. Du kan velge hvilke kategorier du vil godta. Du kan når som helst endre disse innstillingene.'
                    : 'We use cookies to enhance your experience on our website. You can choose which categories to accept. You can change these settings at any time.'}
                </p>

                <div className="flex flex-wrap gap-4">
                  <button
                    onClick={handleAcceptAll}
                    className="flex-1 bg-red-600 text-white px-6 py-2 rounded hover:bg-red-700 transition-colors"
                  >
                    {language === 'no' ? 'Godta alle' : 'Accept all'}
                  </button>
                  <button
                    onClick={handleNecessaryOnly}
                    className="flex-1 border border-red-600 text-red-600 px-6 py-2 rounded hover:bg-red-600 hover:text-white transition-colors"
                  >
                    {language === 'no' ? 'Kun nødvendige' : 'Necessary only'}
                  </button>
                  <button
                    onClick={() => setShowSettings(true)}
                    className="flex-1 flex items-center justify-center gap-2 border border-gray-600 text-gray-300 px-6 py-2 rounded hover:bg-gray-800 transition-colors"
                  >
                    <Settings className="w-4 h-4" />
                    {language === 'no' ? 'Tilpass innstillinger' : 'Customize settings'}
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-6">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <Settings className="text-red-600 w-6 h-6" />
                    <h2 className="text-xl font-bold">
                      {language === 'no' ? 'Tilpass innstillinger' : 'Customize Settings'}
                    </h2>
                  </div>
                  <button
                    onClick={() => setShowSettings(false)}
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-semibold">
                        {language === 'no' ? 'Nødvendige' : 'Necessary'}
                      </h3>
                      <p className="text-sm text-gray-400">
                        {language === 'no'
                          ? 'Disse er nødvendige for at nettsiden skal fungere.'
                          : 'These are required for the website to function.'}
                      </p>
                    </div>
                    <input
                      type="checkbox"
                      checked={settings.necessary}
                      disabled
                      className="h-4 w-4 accent-red-600"
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-semibold">
                        {language === 'no' ? 'Analyse' : 'Analytics'}
                      </h3>
                      <p className="text-sm text-gray-400">
                        {language === 'no'
                          ? 'Hjelper oss å forstå hvordan nettsiden brukes.'
                          : 'Helps us understand how the website is used.'}
                      </p>
                    </div>
                    <input
                      type="checkbox"
                      checked={settings.analytics}
                      onChange={(e) => setSettings({ ...settings, analytics: e.target.checked })}
                      className="h-4 w-4 accent-red-600"
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-semibold">
                        {language === 'no' ? 'Markedsføring' : 'Marketing'}
                      </h3>
                      <p className="text-sm text-gray-400">
                        {language === 'no'
                          ? 'Brukes til å vise relevant markedsføring.'
                          : 'Used to show relevant marketing.'}
                      </p>
                    </div>
                    <input
                      type="checkbox"
                      checked={settings.marketing}
                      onChange={(e) => setSettings({ ...settings, marketing: e.target.checked })}
                      className="h-4 w-4 accent-red-600"
                    />
                  </div>
                </div>

                <button
                  onClick={handleSaveSettings}
                  className="w-full bg-red-600 text-white px-6 py-2 rounded hover:bg-red-700 transition-colors"
                >
                  {language === 'no' ? 'Lagre innstillinger' : 'Save Settings'}
                </button>
              </div>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default CookieConsent;