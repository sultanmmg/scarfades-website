"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { Carousel, CarouselContent, CarouselItem } from "@/components/ui/carousel";

const testimonials = [
  { name: "Amir", text: "Best fade in Oslo. Attention to detail is next level.", rating: 5 },
  { name: "Jonas", text: "Luxury feel from the moment you sit. Highly recommend.", rating: 5 },
  { name: "Mina", text: "Booked for my brother — he won’t go anywhere else now.", rating: 5 },
];

export function Testimonials() {
  return (
    <section id="testimonials" className="section">
      <div className="mx-auto max-w-6xl px-6">
        <h2 className="text-3xl sm:text-4xl font-bold text-white font-display">What clients say</h2>
        <div className="mt-8">
          <Carousel className="w-full">
            <CarouselContent>
              {testimonials.map((t, i) => (
                <CarouselItem key={i} className="md:basis-1/2 lg:basis-1/3">
                  <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
                    <Card className="glass border-white/10 h-full">
                      <CardContent className="p-6 flex flex-col gap-4 h-full">
                        <div className="flex items-center gap-2 text-[#c00000]">
                          {Array.from({ length: t.rating }).map((_, idx) => (
                            <Star key={idx} className="w-5 h-5 fill-[#c00000]" />
                          ))}
                        </div>
                        <p className="text-white/80">{t.text}</p>
                        <div className="mt-auto flex items-center gap-3">
                          <Avatar>
                            <AvatarFallback>{t.name.slice(0, 2).toUpperCase()}</AvatarFallback>
                          </Avatar>
                          <div className="text-white/90 font-medium">{t.name}</div>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>
        </div>
      </div>
    </section>
  );
}

