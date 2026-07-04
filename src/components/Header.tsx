import React from "react";
import { Hammer, CalendarCheck, FileText, Smartphone, Menu, Phone, Calculator, ArrowRight } from "lucide-react";
import { IMAGES, KENYAN_CONTACTS } from "../data";

interface HeaderProps {
  currentTab: string;
  setCurrentTab: (tab: string) => void;
}

export default function Header({ currentTab, setCurrentTab }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  const navItems = [
    { id: "solutions", label: "Solutions", icon: Hammer },
    { id: "compare", label: "Traditional vs C-MAX", icon: FileText },
    { id: "products", label: "Product Range", icon: Smartphone },
    { id: "quote", label: "Quote Center", icon: Calculator },
  ];

  return (
    <header className="fixed top-0 w-full z-50 bg-white/95 backdrop-blur-md border-b-2 border-surface-container-highest transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-3 flex justify-between items-center">
        {/* Logo and Brand */}
        <div 
          className="flex items-center gap-2.5 cursor-pointer group"
          onClick={() => {
            setCurrentTab("solutions");
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
        >
          <img 
            alt="Panelique Building Systems Logo" 
            className="h-10 w-auto object-contain transition-transform group-hover:scale-105 duration-200" 
            src={IMAGES.logo}
          />
          <div className="flex flex-col">
            <span className="font-sans font-black text-xl tracking-tighter text-industrial-charcoal group-hover:text-safety-orange transition-colors duration-200 uppercase">
              PANELIQUE
            </span>
            <span className="font-mono text-[9px] text-safety-orange tracking-widest font-bold uppercase leading-none">
              BUILDING SYSTEMS
            </span>
          </div>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-1.5 lg:gap-3">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentTab === item.id;
            return (
              <button
                key={item.id}
                id={`nav-${item.id}`}
                onClick={() => {
                  setCurrentTab(item.id);
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className={`flex items-center gap-2 px-3.5 py-2 text-sm font-medium rounded transition-all duration-200 ${
                  isActive
                    ? "bg-industrial-charcoal text-white font-bold border-b-2 border-safety-orange"
                    : "text-slate-blue hover:text-safety-orange hover:bg-surface-container-low"
                }`}
              >
                <Icon size={15} className={isActive ? "text-safety-orange" : ""} />
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Action Buttons */}
        <div className="flex items-center gap-2.5">
          <a
            href={`tel:${KENYAN_CONTACTS.phoneFormatted}`}
            className="hidden sm:flex items-center justify-center p-2 text-slate-blue hover:text-safety-orange hover:bg-surface-container-low rounded-full transition-colors"
            title="Call Support"
          >
            <Phone size={18} />
          </a>
          <button
            onClick={() => {
              setCurrentTab("quote");
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="bg-safety-orange hover:bg-safety-orange-hover text-white text-xs font-mono uppercase tracking-wider font-bold px-4 md:px-5 py-2.5 rounded shadow-sm hover:shadow active:scale-95 transition-all flex items-center gap-2"
          >
            Get Quote
            <ArrowRight size={14} />
          </button>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-slate-blue hover:text-safety-orange transition-colors"
          >
            <Menu size={22} />
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-surface-container-highest bg-white absolute top-full left-0 w-full shadow-lg py-3 px-4 flex flex-col gap-2 animate-fadeIn">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setCurrentTab(item.id);
                  setMobileMenuOpen(false);
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className={`flex items-center gap-3 px-4 py-3 text-left text-sm font-medium rounded transition-colors ${
                  isActive
                    ? "bg-industrial-charcoal text-white font-bold border-l-4 border-safety-orange"
                    : "text-slate-blue hover:text-safety-orange hover:bg-surface-container-low"
                }`}
              >
                <Icon size={16} className={isActive ? "text-safety-orange" : "text-slate-blue/60"} />
                {item.label}
              </button>
            );
          })}
          <div className="flex justify-between items-center pt-3 border-t border-surface-container px-2">
            <span className="text-xs font-mono text-on-surface-variant">Direct Office Line:</span>
            <a 
              href={`tel:${KENYAN_CONTACTS.phoneFormatted}`} 
              className="text-xs font-bold font-mono text-safety-orange flex items-center gap-1.5"
            >
              <Phone size={12} />
              {KENYAN_CONTACTS.phone}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
