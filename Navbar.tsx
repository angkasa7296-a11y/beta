import { Link, useLocation } from "react-router-dom";
import { Menu } from "lucide-react";
import { cn } from "../../lib/utils";

export function Navbar() {
  const location = useLocation();
  const path = location.pathname;

  const links = [
    { to: "/", label: "Home" },
    { to: "/about", label: "About Us" },
    { to: "/products", label: "Products" },
    { to: "/logistics", label: "Logistics" },
    { to: "/sustainability", label: "Sustainability" },
    { to: "/quality", label: "Quality" },
  ];

  return (
    <header className="fixed top-0 w-full z-50 glass-nav shadow-[0_20px_40px_rgba(0,30,64,0.06)] transition-all duration-300">
      <div className="flex justify-between items-center w-full px-8 md:px-16 py-6 max-w-[1920px] mx-auto">
        <Link to="/" className="text-2xl font-bold tracking-tighter text-primary font-headline">
          NEXA GLOBAL
        </Link>
        <nav className="hidden md:flex gap-8 items-center">
          {links.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={cn(
                "font-label text-sm tracking-[0.1em] uppercase transition-colors duration-300 font-medium",
                path === link.to
                  ? "text-primary border-b-2 border-primary pb-1 font-bold"
                  : "text-slate-500 hover:text-[#003366]"
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <button className="hidden md:flex bg-primary text-on-primary font-label px-8 py-3 rounded-none text-sm tracking-[0.1em] uppercase hover-nexa-gradient transition-all duration-300 scale-95 hover:scale-100 ease-in-out">
          Contact Us
        </button>
        <button className="md:hidden text-primary">
          <Menu className="w-8 h-8" />
        </button>
      </div>
    </header>
  );
}
