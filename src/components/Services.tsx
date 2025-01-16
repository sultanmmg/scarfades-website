import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useLanguage } from '../contexts/LanguageContext';

const Services: React.FC = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  });

  const { language } = useLanguage();

  const team = [
    {
      name: 'FAISAL',
      title: language === 'no' ? 'THE FADE SPECIALIST' : 'THE FADE SPECIALIST',
      image: '/faisal.jpg', // Placeholder for custom image
      description: language === 'no' 
        ? 'Faisal bringer energi og lidenskap til barbershoppen hver eneste dag. Med over 2 års erfaring har han allerede etablert seg som en spesialist på skinfades og moderne herreklipp. Faisal er kjent for sin energiske personlighet og gode samtaler med kundene. Han sørger for at hver klipp er mer enn bare en klipp – det er en opplevelse. Hans fades er alltid skarpe, jevne og tilpasset kundens stil.'
        : 'Faisal brings energy and passion to the barbershop every day. With over 2 years of experience, he has already established himself as a specialist in skin fades and modern men\'s cuts. Faisal is known for his energetic personality and great conversations with customers. He ensures that each cut is more than just a cut - it\'s an experience. His fades are always sharp, smooth, and tailored to the customer\'s style.'
    },
    {
      name: 'SULTAN',
      title: language === 'no' ? 'THE BEARD MASTER' : 'THE BEARD MASTER',
      image: '/sultan.jpg', // Placeholder for custom image
      description: language === 'no'
        ? 'Med over 10 års erfaring er Sultan en barber som kombinerer tradisjonell barberkunst med moderne teknikker. Han er kjent for sin ekspertise innen skjeggtrim – alt fra klassiske linjer til skreddersydde looks som passer hver enkelt kunde. Sultan legger stor vekt på detaljer og sørger alltid for at kundene hans forlater stolen med et perfekt resultat. Han har en rolig, profesjonell tilnærming som gir kundene en avslappende opplevelse.'
        : 'With over 10 years of experience, Sultan is a barber who combines traditional barbering with modern techniques. He is known for his expertise in beard trimming - from classic lines to tailored looks that suit each individual customer. Sultan places great emphasis on details and always ensures his customers leave the chair with a perfect result. He has a calm, professional approach that gives customers a relaxing experience.'
    },
    {
      name: 'NAREN',
      title: language === 'no' ? 'THE PRECISION ARTIST' : 'THE PRECISION ARTIST',
      image: '/naren.jpg', // Placeholder for custom image
      description: language === 'no'
        ? 'Til tross for at han er den yngste i teamet, har Naren allerede over 3 års erfaring og er kjent for sitt fokus på presisjon og detaljer. Han har en unik evne til å lage skarpe linjer og taper fades som skiller seg ut. Naren er en perfeksjonist som alltid sikter på å levere et feilfritt resultat. Hans nøye arbeid med presise overganger og detaljer gjør ham til en favoritt blant kunder som ønsker det lille ekstra.'
        : 'Despite being the youngest on the team, Naren already has over 3 years of experience and is known for his focus on precision and details. He has a unique ability to create sharp lines and taper fades that stand out. Naren is a perfectionist who always aims to deliver a flawless result. His careful work with precise transitions and details makes him a favorite among customers who want that extra touch.'
    }
  ];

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
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5,
        ease: "easeOut"
      }
    }
  };

  return (
    <div className="container mx-auto px-4">
      <motion.h2 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-4xl font-bold text-center mb-16 text-white"
      >
        {language === 'no' ? 'VÅRT TEAM' : 'OUR TEAM'}
      </motion.h2>
      <motion.div 
        ref={ref}
        variants={containerVariants}
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
        className="grid grid-cols-1 md:grid-cols-3 gap-8"
      >
        {team.map((member, index) => (
          <motion.div 
            key={index}
            variants={itemVariants}
            className="glass p-6 rounded-lg border border-red-800/50 hover:border-red-600 transition-all duration-300 hover-card"
            whileHover={{ scale: 1.02 }}
          >
            <div className="aspect-w-1 aspect-h-1 mb-6">
              <img 
                src={member.image}
                alt={member.name}
                className="w-full h-[400px] object-cover rounded-lg mb-4"
              />
            </div>
            <h3 className="text-2xl font-bold text-center mb-2 text-white">{member.name}</h3>
            <p className="text-red-600 text-center text-xl mb-4">{member.title}</p>
            <p className="text-gray-300 text-center leading-relaxed">{member.description}</p>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
};

export default Services;