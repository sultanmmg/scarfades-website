"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Scissors, Sparkles, Crown } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const services = [
  {
    icon: Scissors,
    title: "Signature Fade",
    desc: "Precision fades tailored to your head shape for a seamless blend.",
  },
  {
    icon: Sparkles,
    title: "Beard Trim & Shape",
    desc: "Razor-sharp lines and balanced shaping for a powerful profile.",
  },
  {
    icon: Crown,
    title: "Luxury Grooming Package",
    desc: "Cut, hot towel, exfoliation, and finishing — an elevated ritual.",
  },
];

export function Services() {
  return (
    <section id="services" className="section">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex items-end justify-between gap-4">
          <h2 className="text-3xl sm:text-4xl font-bold text-white font-display">Services</h2>
          <Badge className="bg-[#c00000] text-white">Premium</Badge>
        </div>

        <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <Card className="group relative overflow-hidden glass hover:glow transition-transform will-change-transform hover:-translate-y-1 border-white/10">
                <CardHeader>
                  <div className="w-12 h-12 rounded-lg bg-[#c00000]/15 border border-[#c00000]/25 flex items-center justify-center text-[#c00000]">
                    <s.icon className="w-6 h-6" />
                  </div>
                  <CardTitle className="mt-4 text-white">{s.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-white/70 text-sm leading-relaxed">{s.desc}</p>
                </CardContent>
                <div className="pointer-events-none absolute -bottom-10 -right-10 w-40 h-40 rounded-full bg-[#c00000]/10 blur-2xl" />
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

