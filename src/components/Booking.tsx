import React, { useEffect } from 'react';
import { useLanguage } from '../contexts/LanguageContext';

const Booking: React.FC = () => {
  const { language } = useLanguage();

  useEffect(() => {
    // Load Setmore script
    const script = document.createElement('script');
    script.src = 'https://storage.googleapis.com/fullintegration-live/webComponentAppListing/Container/setmoreIframeLive.js';
    script.async = true;
    script.id = 'setmore_script';
    document.head.appendChild(script);

    return () => {
      // Cleanup script when component unmounts
      const existingScript = document.getElementById('setmore_script');
      if (existingScript) {
        document.head.removeChild(existingScript);
      }
    };
  }, []);

  return (
    <div className="container mx-auto px-4 py-20">
      <h2 className="text-4xl font-bold text-center mb-8 text-white">
        {language === 'no' ? 'BESTILL TIME' : 'BOOK APPOINTMENT'}
      </h2>
      <div className="flex justify-center">
        <div dangerouslySetInnerHTML={{
          __html: `<a style='float:none' id='Setmore_button_iframe' href='https://booking.setmore.com/scheduleappointment/e2ccc93f-87de-4bf0-849e-3181b478b297'>
            <button class="bg-red-600 text-white px-8 py-4 rounded-lg hover:bg-red-700 transition-colors duration-300 inline-block">
              ${language === 'no' ? 'BESTILL TIME NÅ' : 'BOOK NOW'}
            </button>
          </a>`
        }} />
      </div>
    </div>
  );
};

export default Booking;