import Link from "next/link";
import { Instagram, Phone, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer className="mt-20 border-t border-white/10 bg-black/60">
      <div className="h-0.5 w-full bg-gradient-to-r from-transparent via-[#c00000]/40 to-transparent" />
      <div className="mx-auto max-w-6xl px-6 py-10 grid md:grid-cols-3 gap-8 text-sm">
        <div>
          <div className="text-white font-display tracking-widest">SCARFADES</div>
          <p className="mt-3 text-white/70">Luxury grooming with a futuristic edge.</p>
        </div>
        <div className="text-white/80 space-y-2">
          <Link href="#about" className="hover:text-white">About</Link><br />
          <Link href="#services" className="hover:text-white">Services</Link><br />
          <Link href="#gallery" className="hover:text-white">Gallery</Link>
        </div>
        <div className="text-white/80 space-y-3">
          <div className="flex items-center gap-2"><Phone className="w-4 h-4" /> +47 123 45 678</div>
          <div className="flex items-center gap-2"><Instagram className="w-4 h-4" /> @scarfades</div>
          <div className="flex items-center gap-2"><MapPin className="w-4 h-4" /> Oslo, Norway</div>
        </div>
      </div>
      <div className="py-4 text-center text-xs text-white/60">© {new Date().getFullYear()} Scarfades. All rights reserved.</div>
    </footer>
  );
}

