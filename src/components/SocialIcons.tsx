import React from 'react';
import { motion } from 'framer-motion';
import { Instagram, Facebook, MessageCircle } from 'lucide-react';

const SocialIcons: React.FC = () => {
  return (
    <div className="flex space-x-4">
      <a
        href="https://instagram.com/scarfades.oslo"
        target="_blank"
        rel="noopener noreferrer"
        className="text-red-600 hover:text-red-400 transition-colors"
        aria-label="Follow us on Instagram"
      >
        <motion.div
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
        >
          <Instagram className="w-6 h-6" />
        </motion.div>
      </a>
      <a
        href="#"
        className="text-red-600 hover:text-red-400 transition-colors"
        aria-label="Facebook"
      >
        <motion.div
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
        >
          <Facebook className="w-6 h-6" />
        </motion.div>
      </a>
      <a
        href="#"
        className="text-red-600 hover:text-red-400 transition-colors"
        aria-label="TikTok"
      >
        <motion.div
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
        >
          <MessageCircle className="w-6 h-6" />
        </motion.div>
      </a>
    </div>
  );
};

export default SocialIcons;