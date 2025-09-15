"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section id="home" className="relative min-h-[100svh] w-full flex items-center justify-center overflow-hidden">
      <video
        className="absolute inset-0 w-full h-full object-cover opacity-50"
        autoPlay
        muted
        loop
        playsInline
        poster="/poster.jpg"
      >
        <source src="/barbershop.mp4" type="video/mp4" />
      </video>

      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/70 to-black/90" />
      <div className="pointer-events-none absolute -inset-32 blur-3xl opacity-30" style={{ background: "radial-gradient(50% 50% at 50% 50%, rgba(192,0,0,0.25) 0%, rgba(0,0,0,0) 70%)" }} />

      <div className="relative z-10 mx-auto max-w-6xl px-6 text-center">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-white font-display neon-text"
        >
          Scarfades Barbershop
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.1 }}
          className="mt-6 text-white/80 text-lg sm:text-xl max-w-2xl mx-auto"
        >
          Luxury Cuts. Timeless Style. Futuristic Vibes.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.2 }}
          className="mt-10"
        >
          <Button asChild size="lg" className="bg-[#c00000] hover:bg-[#a80000] text-white px-8 py-6 text-base glow">
            <a href="#booking">Book Your Appointment</a>
          </Button>
        </motion.div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-black to-transparent" />
    </section>
  );
}

