import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

export function Footer() {
  return (
    <footer className="w-full bg-primary mt-auto">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-12 px-8 md:px-16 py-20 max-w-[1920px] mx-auto text-white">
        <div className="col-span-1 md:col-span-2">
          <div className="text-xl font-black text-white mb-6 font-headline">
              NEXA GLOBAL
          </div>
          <p className="font-body text-sm leading-relaxed max-w-sm opacity-90">
              Architecting the future of global commodity logistics with precision and trust.
          </p>
        </div>
        <div className="col-span-1">
          <h4 className="font-headline text-xs uppercase tracking-widest text-slate-400 mb-6 font-semibold">Legal &amp; Policy</h4>
          <ul className="space-y-4 font-body text-sm leading-relaxed">
            <li><Link to="#" className="text-slate-400 hover:text-white transition-colors opacity-80 hover:opacity-100 hover:underline decoration-slate-500 underline-offset-8">Privacy Policy</Link></li>
            <li><Link to="#" className="text-slate-400 hover:text-white transition-colors opacity-80 hover:opacity-100 hover:underline decoration-slate-500 underline-offset-8">Terms of Service</Link></li>
            <li><Link to="#" className="text-slate-400 hover:text-white transition-colors opacity-80 hover:opacity-100 hover:underline decoration-slate-500 underline-offset-8">Compliance</Link></li>
          </ul>
        </div>
        <div className="col-span-1">
          <h4 className="font-headline text-xs uppercase tracking-widest text-slate-400 mb-6 font-semibold">Corporate Info</h4>
          <ul className="space-y-4 font-body text-sm leading-relaxed">
            <li><Link to="/about" className="text-slate-400 hover:text-white transition-colors opacity-80 hover:opacity-100 hover:underline decoration-slate-500 underline-offset-8">About Us</Link></li>
            <li><Link to="/logistics" className="text-slate-400 hover:text-white transition-colors opacity-80 hover:opacity-100 hover:underline decoration-slate-500 underline-offset-8">Global Logistics</Link></li>
            <li><Link to="/sustainability" className="text-slate-400 hover:text-white transition-colors opacity-80 hover:opacity-100 hover:underline decoration-slate-500 underline-offset-8">Sustainability</Link></li>
          </ul>
        </div>
        <div className="col-span-1 md:col-span-4 mt-8 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="font-body text-sm leading-relaxed text-slate-400">
              © 2026 PT. Nexa Global Group. All Rights Reserved.
          </p>
          <Link to="#" className="inline-flex items-center gap-2 text-white hover:text-slate-300 transition-colors">
            <span className="font-headline text-xs uppercase tracking-widest">Client Portal</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </footer>
  );
}
