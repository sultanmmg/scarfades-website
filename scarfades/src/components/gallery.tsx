"use client";

import Image from "next/image";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Dialog, DialogContent } from "@/components/ui/dialog";

const images = [
  "/g1.jpg",
  "/g2.jpg",
  "/g3.jpg",
  "/g4.jpg",
  "/g5.jpg",
  "/g6.jpg",
];

export function Gallery() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string | null>(null);

  return (
    <section id="gallery" className="section">
      <div className="mx-auto max-w-6xl px-6">
        <h2 className="text-3xl sm:text-4xl font-bold text-white font-display">Gallery</h2>
        <div className="mt-8 columns-2 md:columns-3 gap-3 [column-fill:_balance]
          [&>*]:mb-3">
          {images.map((src, i) => (
            <motion.button
              key={src}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              className="relative block w-full overflow-hidden rounded-lg group"
              onClick={() => { setActive(src); setOpen(true); }}
            >
              <Image src={src} alt="Gallery image" width={800} height={1000} className="w-full h-auto object-cover group-hover:scale-[1.02] transition-transform" />
              <span className="absolute inset-0 ring-1 ring-white/10 rounded-lg" />
            </motion.button>
          ))}
        </div>

        <AnimatePresence>
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogContent className="max-w-4xl bg-black/90 border-white/10">
              {active && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                  <Image src={active} alt="Large" width={1600} height={1000} className="w-full h-auto rounded-lg" />
                </motion.div>
              )}
            </DialogContent>
          </Dialog>
        </AnimatePresence>
      </div>
    </section>
  );
}

