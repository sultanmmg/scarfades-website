"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export function About() {
  return (
    <section id="about" className="section">
      <div className="mx-auto max-w-6xl px-6 grid md:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="order-2 md:order-1"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-white font-display">About Scarfades</h2>
          <p className="mt-4 text-white/80 leading-relaxed">
            Inspired by the bold aesthetic of Scarface, Scarfades was founded by brothers Sultan & Faisal, with creative direction by Naren. Our philosophy blends precision craftsmanship with a futuristic, minimalist aesthetic — delivering an elevated grooming experience that feels premium from the moment you step in.
          </p>
          <p className="mt-4 text-white/70">
            Every cut is a statement. Every detail is considered. This is luxury grooming for the modern era.
          </p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="order-1 md:order-2"
        >
          <div className="relative aspect-[4/3] rounded-xl overflow-hidden glass glow-soft">
            <Image src="/about.jpg" alt="Barbers at work" fill className="object-cover" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}

