"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Instagram } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const team = [
  { name: "Sultan", role: "Co-founder / Master Barber", img: "/t1.jpg" },
  { name: "Faisal", role: "Co-founder / Stylist", img: "/t2.jpg" },
  { name: "Naren", role: "Creative Director", img: "/t3.jpg" },
];

export function Team() {
  return (
    <section id="team" className="section">
      <div className="mx-auto max-w-6xl px-6">
        <h2 className="text-3xl sm:text-4xl font-bold text-white font-display">Our Team</h2>
        <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {team.map((m, i) => (
            <motion.div
              key={m.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group relative overflow-hidden rounded-xl glass border-white/10"
            >
              <div className="relative aspect-[4/5]">
                <Image src={m.img} alt={m.name} fill className="object-cover" />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
                <div>
                  <p className="text-white font-semibold text-lg">{m.name}</p>
                  <p className="text-white/70 text-sm">{m.role}</p>
                </div>
                <a href="#" className="opacity-0 group-hover:opacity-100 transition-opacity p-2 rounded-md bg-black/60 border border-white/10 text-white">
                  <Instagram className="w-5 h-5" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

