import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useLanguage } from '../contexts/LanguageContext';

const About: React.FC = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  });

  const { language } = useLanguage();

  return (
    <div className="container mx-auto px-4">
      <div className="max-w-4xl mx-auto">
        <motion.h2 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-4xl font-bold text-center mb-16"
        >
          {language === 'no' ? 'OM SCARFADES' : 'ABOUT SCARFADES'}
        </motion.h2>
        
        <div ref={ref} className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <img 
              src="https://images.unsplash.com/photo-1503951914875-452162b0f3f1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2400&q=80"
              alt="Modern Barbershop Interior"
              className="rounded-lg shadow-xl object-cover h-[600px] w-full"
            />
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="space-y-6"
          >
            <p className="text-lg">
              {language === 'no' 
                ? 'Scarfades er ikke bare en barbershop – det er en historie om familie, stil og lidenskap. Vi åpnet dørene våre i 2023, startet av brødrene Sultan og Faisal, som deler en felles drøm om å skape noe unikt. Inspirert av den ikoniske filmen Scarface har vi bygget en barbershop som skiller seg ut, både i atmosfære og kvalitet. Navnet "Scarfades" gjenspeiler vår kreative visjon – der klassiske fades møter en edgy, filmatisk stil.'
                : 'Scarfades is not just a barbershop – it\'s a story of family, style, and passion. We opened our doors in 2023, founded by brothers Sultan and Faisal, who share a common dream of creating something unique. Inspired by the iconic film Scarface, we\'ve built a barbershop that stands out in both atmosphere and quality. The name "Scarfades" reflects our creative vision – where classic fades meet an edgy, cinematic style.'}
            </p>
            
            <p className="text-lg">
              {language === 'no'
                ? 'Hos Scarfades handler det om mer enn bare hårklipp. Vi legger sjelen vår i hver klipp, hver fade, og hver kundeopplevelse. Vi ønsker at kundene våre skal forlate stolen med en følelse av selvtillit og stil – klare til å ta verden med storm.'
                : 'At Scarfades, it\'s about more than just haircuts. We put our soul into every cut, every fade, and every customer experience. We want our customers to leave the chair with a sense of confidence and style – ready to take on the world.'}
            </p>
            
            <p className="text-lg">
              {language === 'no'
                ? 'I teamet vårt finner du også Naren, den yngste barbereren i gjengen. Ikke la alderen lure deg – Naren er ekstremt talentfull og presis, med et skarpt øye for detaljer. Hans engasjement for barberfaget viser seg i hver klipp han utfører, og han har raskt blitt en favoritt blant kundene våre.'
                : 'Our team also includes Naren, the youngest barber in the crew. Don\'t let age fool you – Naren is extremely talented and precise, with a sharp eye for detail. His dedication to the craft shows in every cut he performs, and he has quickly become a favorite among our customers.'}
            </p>

            <p className="text-lg">
              {language === 'no'
                ? 'Scarfades er mer enn en barbershop – det er et sted hvor kultur, stil og fellesskap møtes. Vi ønsker alle velkommen til å oppleve den unike atmosfæren vi har skapt, der gamle tradisjoner møter moderne trender. Her handler det om å bli den beste versjonen av deg selv – én klipp om gangen.'
                : 'Scarfades is more than a barbershop – it\'s a place where culture, style, and community meet. We welcome everyone to experience the unique atmosphere we\'ve created, where old traditions meet modern trends. Here, it\'s about becoming the best version of yourself – one cut at a time.'}
            </p>

            <p className="text-lg font-bold italic">
              {language === 'no'
                ? 'Velkommen til Scarfades.\nLa oss gjøre deg klar for din neste scene.'
                : 'Welcome to Scarfades.\nLet\'s get you ready for your next scene.'}
            </p>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default About;