"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Menu, Scissors, Instagram, Phone, MapPin } from "lucide-react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { motion } from "framer-motion";

const navItems = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#services", label: "Services" },
  { href: "#team", label: "Team" },
  { href: "#gallery", label: "Gallery" },
  { href: "#booking", label: "Booking" },
  { href: "#contact", label: "Contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 10);
    handler();
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <motion.header
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed top-0 inset-x-0 z-50 transition-colors ${
        scrolled ? "bg-black/70 backdrop-blur-xl border-b border-white/10" : "bg-transparent"
      }`}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="h-16 flex items-center justify-between">
          <Link href="#home" className="flex items-center gap-2 group">
            <div className="p-2 rounded-md bg-black border border-white/10 glow-soft">
              <Scissors className="w-5 h-5 text-white" />
            </div>
            <span className="text-white tracking-widest text-lg font-semibold font-display group-hover:text-[#c00000] transition-colors">SCARFADES</span>
          </Link>

          <nav className="hidden md:flex items-center gap-6">
            {navItems.map((item) => (
              <a key={item.href} href={item.href} className="text-sm text-white/80 hover:text-white transition-colors">
                {item.label}
              </a>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <Button asChild className="bg-[#c00000] hover:bg-[#a80000] text-white glow-soft">
              <a href="#booking">Book Now</a>
            </Button>
          </div>

          <div className="md:hidden">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="outline" className="bg-black/40 border-white/15 text-white hover:bg-black/60">
                  <Menu className="w-5 h-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="bg-black/90 border-white/10">
                <div className="mt-8 flex flex-col gap-4">
                  {navItems.map((item) => (
                    <a key={item.href} href={item.href} className="text-white/90 text-lg">
                      {item.label}
                    </a>
                  ))}
                  <Button asChild className="mt-4 bg-[#c00000] hover:bg-[#a80000] text-white">
                    <a href="#booking">Book Now</a>
                  </Button>
                  <div className="pt-6 flex items-center gap-3 text-white/70 text-sm">
                    <Phone className="w-4 h-4" />
                    <span>+47 123 45 678</span>
                  </div>
                  <div className="flex items-center gap-3 text-white/70 text-sm">
                    <Instagram className="w-4 h-4" />
                    <span>@scarfades</span>
                  </div>
                  <div className="flex items-center gap-3 text-white/70 text-sm">
                    <MapPin className="w-4 h-4" />
                    <span>Oslo, Norway</span>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
      <div className="h-px w-full bg-gradient-to-r from-transparent via-[#c00000]/40 to-transparent" />
    </motion.header>
  );
}

