"use client";

import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Instagram, Phone, MapPin, Send } from "lucide-react";
import { motion } from "framer-motion";

export function Contact() {
  return (
    <section id="contact" className="section">
      <div className="mx-auto max-w-6xl px-6 grid lg:grid-cols-2 gap-10 items-start">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
          <h2 className="text-3xl sm:text-4xl font-bold text-white font-display">Find us</h2>
          <div className="mt-6 overflow-hidden rounded-xl border border-white/10">
            <iframe
              title="Scarfades location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d10309.46039835099!2d10.7300!3d59.9139!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sOslo!5e0!3m2!1sen!2sno!4v1710000000000"
              width="100%"
              height="360"
              style={{ border: 0 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
          <div className="mt-6 space-y-3 text-white/80">
            <div className="flex items-center gap-3"><Phone className="w-5 h-5" /> +47 123 45 678</div>
            <div className="flex items-center gap-3"><Instagram className="w-5 h-5" /> @scarfades</div>
            <div className="flex items-center gap-3"><MapPin className="w-5 h-5" /> Oslo, Norway</div>
          </div>
        </motion.div>
        <motion.form initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.1 }} className="glass border-white/10 p-6 rounded-xl space-y-4">
          <div>
            <label className="text-sm text-white/80">Name</label>
            <Input placeholder="Your name" className="mt-1 bg-black/40 border-white/15 text-white" />
          </div>
          <div>
            <label className="text-sm text-white/80">Email</label>
            <Input type="email" placeholder="you@example.com" className="mt-1 bg-black/40 border-white/15 text-white" />
          </div>
          <div>
            <label className="text-sm text-white/80">Message</label>
            <Textarea placeholder="How can we help?" className="mt-1 bg-black/40 border-white/15 text-white min-h-32" />
          </div>
          <Button type="submit" className="bg-[#c00000] hover:bg-[#a80000] text-white">
            <Send className="w-4 h-4 mr-2" /> Send
          </Button>
        </motion.form>
      </div>
    </section>
  );
}

