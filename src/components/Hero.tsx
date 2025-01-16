import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';

const Hero: React.FC = () => {
  const { language } = useLanguage();
  
  const handleBookingClick = () => {
    window.open('https://booking.setmore.com/scheduleappointment/e2ccc93f-87de-4bf0-849e-3181b478b297', '_blank');
  };

  return (
    <div className="relative h-screen">
      {/* Video background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute inset-0 bg-black/70 z-10"></div>
        <div className="w-full h-full">
          <video
            className="w-full h-full object-cover"
            autoPlay
            muted
            loop
            playsInline
          >
            <source src="/barbershop.mp4" type="video/mp4" />
          </video>
        </div>
      </div>

      {/* Content */}
      <div className="relative z-20 h-full flex flex-col items-center justify-center text-center px-4">
        <img 
          src="/scarfades-logo.png" 
          alt="SCARFADES"
          className="w-auto h-64 md:h-96 mb-12 animate-fade-in"
        />

        <button 
          onClick={handleBookingClick}
          className="booking-button px-12 py-6 text-2xl md:text-3xl rounded-lg transform hover:scale-105 transition-all duration-300"
        >
          {language === 'no' ? 'BESTILL TIME NÅ' : 'BOOK NOW'}
        </button>
      </div>
    </div>
  );
};

export default Hero;