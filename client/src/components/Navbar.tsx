/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Menu, X, Phone, Mail, Shield } from 'lucide-react';
import logo from '../../assets/logo.png';
interface NavbarProps {
  currentTab: string;
  setCurrentTab: (tab: string) => void;
}

export default function Navbar({ currentTab, setCurrentTab }: NavbarProps) {
  const [isOpen, setIsOpen] = React.useState(false);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'services', label: 'Core Divisions' },
    { id: 'portal', label: 'Procurement Portal' },
    { id: 'about', label: 'About Velocity' },
    { id: 'blog', label: 'Insights & Updates' },
    { id: 'contact', label: 'Get in Touch' }
  ];

  const handleNavClick = (tabId: string) => {
    setCurrentTab(tabId);
    setIsOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="w-full h-auto sticky top-0 z-50">
      {/* Top micro bar for high-end corporate feel */}
      <div className="w-full bg-[#0d041c]/70 text-slate-300 border-b border-white/5 text-xs py-2 px-4 backdrop-blur-md hidden md:block">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1.5 font-medium">
              <Phone className="w-3.5 h-3.5 text-violet-400" />
              <span className="text-slate-400">Call: </span>
              <a href="tel:+923334613999" className="hover:text-white transition-colors">+92 333 4613999</a>
            </span>
            <span className="flex items-center gap-1.5 font-medium">
              <Mail className="w-3.5 h-3.5 text-violet-400" />
              <span className="text-slate-400">Sales: </span>
              <a href="mailto:sales@velocitysupplies.pk" className="hover:text-white transition-colors">sales@velocitysupplies.pk</a>
            </span>
          </div>
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1 text-emerald-400 font-medium">
              <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse"></span>
              24/7 Corporate Sourcing Active
            </span>
            <span className="text-white/10">|</span>
            <span className="flex items-center gap-1 text-slate-400 hover:text-white cursor-pointer transition-colors">
              <Shield className="w-3 h-3 text-violet-400" />
              Verified ISO Quality Standard Partner
            </span>
          </div>
        </div>
      </div>

      {/* Main glassmorphic navbar */}
      <nav id="corporate-navbar" className="w-full bg-white/5 backdrop-blur-xl border-b border-white/10 py-3.5 px-4 transition-all shadow-lg text-white">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          {/* Logo Brand derived from the slides exactly */}
          <div 
            onClick={() => handleNavClick('home')} 
            className="flex items-center gap-3 cursor-pointer group"
          >
            {/* dynamic SVG corporate logo representing the visual logo attached */}
            <div className="relative flex items-center justify-center w-10 h-10 bg-white/5 rounded-lg border border-white/10 shadow-inner group-hover:border-white/20 transition-all overflow-hidden">
              <img src={logo} alt="Velocity Supplies Logo" className="w-full h-full object-contain p-1" />
            </div>
            
            <div className="flex flex-col">
              <span className="text-xl font-bold tracking-tight text-white leading-none group-hover:text-violet-400 transition-colors">
                VELOCITY
              </span>
              <span className="text-[10px] font-semibold text-violet-400 tracking-[0.35em] uppercase leading-none mt-1">
                SUPPLIES
              </span>
              <span className="text-[8px] font-medium text-slate-400 tracking-wide leading-none mt-1">
                (PVT). Limited
              </span>
            </div>
          </div>

          {/* Desktop Nav menu */}
          <div className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => {
              const isActive = currentTab === item.id;
              return (
                <button
                  key={item.id}
                  id={`nav-item-${item.id}`}
                  onClick={() => handleNavClick(item.id)}
                  className={`px-4 py-2 text-sm font-medium rounded-lg transition-all duration-250 cursor-pointer ${
                    isActive
                      ? 'bg-white/5 text-white border-b-2 border-violet-550 shadow-sm'
                      : 'text-slate-300 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          {/* Desktop Right CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <button
              id="header-cta-quote"
              onClick={() => handleNavClick('portal')}
              className="px-5 py-2 text-xs font-semibold uppercase tracking-wider text-white bg-[#8142c6] hover:bg-[#ad75eb]/90 rounded-full shadow-lg shadow-violet-950/40 transition-all hover:scale-[1.02] cursor-pointer"
            >
              Request a Quote
            </button>
          </div>

          {/* Mobile hamburger icon */}
          <div className="flex lg:hidden">
            <button
              id="mobile-menu-toggle"
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 text-slate-300 hover:text-white hover:bg-white/5 rounded-lg transition-colors cursor-pointer"
              aria-label="Toggle Menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile menu panel */}
        {isOpen && (
          <div className="w-full lg:hidden bg-[#0d041c]/95 backdrop-blur-2xl mt-3 border-t border-white/10 py-3 rounded-xl shadow-2xl flex flex-col gap-1 px-2">
            {navItems.map((item) => {
              const isActive = currentTab === item.id;
              return (
                <button
                  key={item.id}
                  id={`mobile-nav-item-${item.id}`}
                  onClick={() => handleNavClick(item.id)}
                  className={`w-full text-left px-4 py-3 text-sm font-medium rounded-lg transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-white/10 text-white border-l-4 border-violet-500'
                      : 'text-slate-300 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
            <div className="mt-4 p-2 flex flex-col gap-2">
              <button
                id="mobile-cta-quote"
                onClick={() => handleNavClick('portal')}
                className="w-full text-center px-4 py-3 text-xs font-semibold uppercase tracking-wider text-white bg-[#8142c6] rounded-full shadow-md"
              >
                Request a Quote
              </button>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
