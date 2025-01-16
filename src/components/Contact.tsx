import React from 'react';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useLanguage } from '../contexts/LanguageContext';

const Contact: React.FC = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  });

  const { language } = useLanguage();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5
      }
    }
  };

  return (
    <div className="container mx-auto px-4">
      <motion.h2 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-4xl font-bold text-center mb-16"
      >
        {language === 'no' ? 'KONTAKT OSS' : 'CONTACT US'}
      </motion.h2>
      
      <motion.div 
        ref={ref}
        variants={containerVariants}
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
        className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto"
      >
        <div className="space-y-8">
          <motion.div variants={itemVariants}>
            <h3 className="text-2xl font-bold mb-4">
              {language === 'no' ? 'FINN OSS' : 'FIND US'}
            </h3>
            <div className="space-y-4">
              <div className="flex items-center space-x-4">
                <MapPin className="text-red-600" />
                <p>Utsikten 14, 0196 Oslo</p>
              </div>
              <div className="flex items-center space-x-4">
                <Phone className="text-red-600" />
                <p>+47 123 45 678</p>
              </div>
              <div className="flex items-center space-x-4">
                <Mail className="text-red-600" />
                <p>scarfades.as@gmail.com</p>
              </div>
            </div>
          </motion.div>

          <motion.div variants={itemVariants}>
            <h3 className="text-2xl font-bold mb-4">
              {language === 'no' ? 'BESTILLINGSTIDER' : 'BOOKING HOURS'}
            </h3>
            <div className="space-y-2">
              <div className="flex items-center space-x-4">
                <Clock className="text-red-600" />
                <div>
                  <p>{language === 'no' ? 'Mandag - Søndag: 12:00 - 21:00' : 'Monday - Sunday: 12:00 - 21:00'}</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div variants={itemVariants}>
          <form className="space-y-6">
            <div>
              <label htmlFor="name" className="block text-sm font-medium mb-2">
                {language === 'no' ? 'NAVN' : 'NAME'}
              </label>
              <input
                type="text"
                id="name"
                className="w-full px-4 py-2 bg-zinc-900 border border-red-800 rounded-lg focus:outline-none focus:border-red-600"
              />
            </div>
            
            <div>
              <label htmlFor="email" className="block text-sm font-medium mb-2">
                {language === 'no' ? 'E-POST' : 'EMAIL'}
              </label>
              <input
                type="email"
                id="email"
                className="w-full px-4 py-2 bg-zinc-900 border border-red-800 rounded-lg focus:outline-none focus:border-red-600"
              />
            </div>
            
            <div>
              <label htmlFor="message" className="block text-sm font-medium mb-2">
                {language === 'no' ? 'MELDING' : 'MESSAGE'}
              </label>
              <textarea
                id="message"
                rows={4}
                className="w-full px-4 py-2 bg-zinc-900 border border-red-800 rounded-lg focus:outline-none focus:border-red-600"
              ></textarea>
            </div>
            
            <button
              type="submit"
              className="w-full bg-red-600 text-white py-3 rounded-lg hover:bg-red-700 transition-colors"
            >
              {language === 'no' ? 'SEND MELDING' : 'SEND MESSAGE'}
            </button>
          </form>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default Contact;