/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MapPin, Phone, Mail, Clock, Shield, Award, CheckCircle } from 'lucide-react';
import { OFFICE_CONTACT_INFO } from '../data';
import logo from '../../assets/logo.png';

interface FooterProps {
  setCurrentTab: (tab: string) => void;
}

export default function Footer({ setCurrentTab }: FooterProps) {
  const handleTabClick = (tabId: string) => {
    setCurrentTab(tabId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#030712]/90 backdrop-blur-md text-slate-300 border-t border-white/5 px-4 pt-16 pb-8 font-sans">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
        
        {/* Brand Bio */}
        <div className="flex flex-col gap-5">
          <div className="flex items-center gap-3">
            <div className="relative flex items-center justify-center w-10 h-10 bg-white/5 rounded-lg border border-white/10 shadow-inner group-hover:border-white/20 transition-all overflow-hidden">
              <img src={logo} alt="Velocity Supplies Logo" className="w-full h-full object-contain p-1" />
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-bold tracking-tight text-white leading-none">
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
          
          <p className="text-slate-400 text-sm leading-relaxed">
            Your single-window partner delivering elite general order supplies, heavy industrial sourcing, hospitality uniforms, and custom event branding across major corporate grids.
          </p>

          <div className="flex flex-col gap-2.5 mt-2">
            <div className="flex items-center gap-2 text-xs font-medium text-slate-400">
              <Shield className="w-4 h-4 text-violet-400" />
              <span>Sourcing Quality ISO Certified</span>
            </div>
            <div className="flex items-center gap-2 text-xs font-medium text-slate-400">
              <Award className="w-4 h-4 text-violet-400" />
              <span>Official B2B Contracting Reg No</span>
            </div>
          </div>
        </div>

        {/* Quick Access */}
        <div className="flex flex-col gap-5">
          <h3 className="text-white text-base font-semibold tracking-wider uppercase relative pb-2.5 after:absolute after:bottom-0 after:left-0 after:w-10 after:h-0.5 after:bg-violet-500">
            Corporate Navigation
          </h3>
          <ul className="flex flex-col gap-2 text-sm text-slate-400">
            <li>
              <button 
                onClick={() => handleTabClick('home')} 
                className="hover:text-white hover:translate-x-1 duration-200 transition-all text-left flex items-center gap-1.5 cursor-pointer"
              >
                <span>→</span> Home Executive Overview
              </button>
            </li>
            <li>
              <button 
                onClick={() => handleTabClick('services')} 
                className="hover:text-white hover:translate-x-1 duration-200 transition-all text-left flex items-center gap-1.5 cursor-pointer"
              >
                <span>→</span> Key Sourcing Divisions
              </button>
            </li>
            <li>
              <button 
                onClick={() => handleTabClick('portal')} 
                className="hover:text-white hover:translate-x-1 duration-200 transition-all text-left flex items-center gap-1.5 cursor-pointer"
              >
                <span>→</span> Procurement Portal (RFQ)
              </button>
            </li>
            <li>
              <button 
                onClick={() => handleTabClick('about')} 
                className="hover:text-white hover:translate-x-1 duration-200 transition-all text-left flex items-center gap-1.5 cursor-pointer"
              >
                <span>→</span> Who We Are & Credentials
              </button>
            </li>
            <li>
              <button 
                onClick={() => handleTabClick('blog')} 
                className="hover:text-white hover:translate-x-1 duration-200 transition-all text-left flex items-center gap-1.5 cursor-pointer"
              >
                <span>→</span> Industrial Blog & Sourcing Insights
              </button>
            </li>
            <li>
              <button 
                onClick={() => handleTabClick('contact')} 
                className="hover:text-white hover:translate-x-1 duration-200 transition-all text-left flex items-center gap-1.5 cursor-pointer"
              >
                <span>→</span> Locate Us & Raise Ticket
              </button>
            </li>
          </ul>
        </div>

        {/* Divisions Quick Jump */}
        <div className="flex flex-col gap-5">
          <h3 className="text-white text-base font-semibold tracking-wider uppercase relative pb-2.5 after:absolute after:bottom-0 after:left-0 after:w-10 after:h-0.5 after:bg-violet-500">
            Elite Service Lines
          </h3>
          <ul className="flex flex-col gap-2.5 text-sm text-slate-455">
            <li className="flex items-center gap-2">
              <CheckCircle className="w-3.5 h-3.5 text-violet-400" />
              <button onClick={() => handleTabClick('services')} className="hover:text-white transition-colors cursor-pointer">
                Electrical & Hardware
              </button>
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle className="w-3.5 h-3.5 text-violet-400" />
              <button onClick={() => handleTabClick('services')} className="hover:text-white transition-colors cursor-pointer">
                HVAC Solutions
              </button>
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle className="w-3.5 h-3.5 text-violet-400" />
              <button onClick={() => handleTabClick('services')} className="hover:text-white transition-colors cursor-pointer">
                Industrial Supplies
              </button>
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle className="w-3.5 h-3.5 text-violet-400" />
              <button onClick={() => handleTabClick('services')} className="hover:text-white transition-colors cursor-pointer">
                Velocity Stitch - Uniform Line
              </button>
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle className="w-3.5 h-3.5 text-violet-400" />
              <button onClick={() => handleTabClick('services')} className="hover:text-white transition-colors cursor-pointer">
                Velocity Giveaways & Hamper Packs
              </button>
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle className="w-3.5 h-3.5 text-violet-400" />
              <button onClick={() => handleTabClick('services')} className="hover:text-white transition-colors cursor-pointer">
                Corporate Space & Event Branding
              </button>
            </li>
          </ul>
        </div>

        {/* Registered Contact credentials */}
        <div className="flex flex-col gap-5">
          <h3 className="text-white text-base font-semibold tracking-wider uppercase relative pb-2.5 after:absolute after:bottom-0 after:left-0 after:w-10 after:h-0.5 after:bg-violet-500">
            General Office
          </h3>
          <div className="flex flex-col gap-4 text-sm text-slate-400">
            <div className="flex gap-2.5 items-start">
              <MapPin className="w-5 h-5 text-violet-400 shrink-0 mt-0.5" />
              <span>{OFFICE_CONTACT_INFO.address}</span>
            </div>
            <div className="flex gap-2.5 items-center">
              <Phone className="w-4 h-4 text-violet-400 shrink-0" />
              <a href="tel:+923334613999" className="hover:text-white transition-colors">{OFFICE_CONTACT_INFO.phone}</a>
            </div>
            <div className="flex gap-2.5 items-start">
              <Mail className="w-4 h-4 text-violet-400 shrink-0 mt-1" />
              <div className="flex flex-col">
                <a href={`mailto:${OFFICE_CONTACT_INFO.salesEmail}`} className="hover:text-white transition-colors">{OFFICE_CONTACT_INFO.salesEmail}</a>
                <a href={`mailto:${OFFICE_CONTACT_INFO.infoEmail}`} className="hover:text-white transition-colors mt-0.5">{OFFICE_CONTACT_INFO.infoEmail}</a>
              </div>
            </div>
            <div className="flex gap-2.5 items-center">
              <Clock className="w-4 h-4 text-violet-400 shrink-0" />
              <span className="text-xs text-slate-400">{OFFICE_CONTACT_INFO.hours}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto pt-8 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-slate-500">
        <p>© 2026 Velocity Supplies. Empowering Momentum | Delivering Excellence. All rights reserved.</p>
        <p className="flex items-center gap-1.5">
          <span>Registered B2B Partner in Karachi, PK</span>
          <span>•</span>
          <span>Security Guaranteed</span>
        </p>
      </div>
    </footer>
  );
}
