"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Phone, QrCode } from "lucide-react";

export function Booking() {
  return (
    <section id="booking" className="section">
      <div className="mx-auto max-w-6xl px-6 grid md:grid-cols-2 gap-10 items-center">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
          <h2 className="text-3xl sm:text-4xl font-bold text-white font-display">Book Your Visit</h2>
          <p className="mt-4 text-white/75">Walk-ins welcome, but booking is recommended for the full experience.</p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Button asChild size="lg" className="bg-[#c00000] hover:bg-[#a80000] text-white px-6 glow">
              <a href="#">Book Now</a>
            </Button>
            <div className="flex items-center gap-2 text-white/80">
              <Phone className="w-5 h-5" />
              <span>+47 123 45 678</span>
            </div>
          </div>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.1 }}>
          <div className="grid place-items-center p-8 rounded-xl glass border-white/10">
            <div className="relative w-56 h-56">
              <Image src="/qr.png" alt="Booking QR" fill className="object-contain" />
            </div>
            <p className="mt-4 text-white/70 text-sm">Scan to book instantly</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

