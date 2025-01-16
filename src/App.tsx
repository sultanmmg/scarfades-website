import React, { useEffect } from 'react';
import { Menu, X, Phone, Clock, MapPin, Scissors } from 'lucide-react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import About from './components/About';
import Contact from './components/Contact';
import CookieConsent from './components/CookieConsent';
import SocialIcons from './components/SocialIcons';
import { useLanguage } from './contexts/LanguageContext';

function App() {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  const { language } = useLanguage();

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth) * 100;
      const y = (e.clientY / window.innerHeight) * 100;
      document.documentElement.style.setProperty('--mouse-x', `${x}%`);
      document.documentElement.style.setProperty('--mouse-y', `${y}%`);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="min-h-screen bg-black text-white">
      <Navbar isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen} />
      
      <main>
        <section id="hjem">
          <Hero />
        </section>

        <section id="vårt-team" className="animated-bg py-20">
          <Services />
        </section>

        <section id="om-oss" className="animated-bg py-20">
          <About />
        </section>

        <section id="kontakt" className="animated-bg py-20">
          <Contact />
        </section>
      </main>

      <footer className="bg-black border-t border-red-800 py-8">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-xl font-bold mb-4">
                {language === 'no' ? 'BESTILLINGSTIDER' : 'BOOKING HOURS'}
              </h3>
              <div className="flex items-center space-x-2">
                <Clock className="text-red-600" />
                <p>{language === 'no' ? 'Man-Søn: 12:00 - 21:00' : 'Mon-Sun: 12:00 - 21:00'}</p>
              </div>
            </div>
            
            <div>
              <h3 className="text-xl font-bold mb-4">
                {language === 'no' ? 'KONTAKT' : 'CONTACT'}
              </h3>
              <div className="flex items-center space-x-2">
                <Phone className="text-red-600" />
                <p>+47 123 45 678</p>
              </div>
              <div className="flex items-center space-x-2 mt-2">
                <MapPin className="text-red-600" />
                <p>Utsikten 14, 0196 Oslo</p>
              </div>
            </div>

            <div>
              <h3 className="text-xl font-bold mb-4">
                {language === 'no' ? 'FØLG OSS' : 'FOLLOW US'}
              </h3>
              <SocialIcons />
            </div>
          </div>
          
          <div className="mt-8 text-center border-t border-red-800 pt-8">
            <p>&copy; {new Date().getFullYear()} SCARFADES. {language === 'no' ? 'Alle rettigheter reservert.' : 'All rights reserved.'}</p>
          </div>
        </div>
      </footer>

      <CookieConsent />
    </div>
  );
}

export default App;