/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { 
  Zap, Wind, Settings, Scissors, Gift, Megaphone, Printer, Globe, Pencil,
  CheckCircle, ArrowRight, ShieldAlert, Sparkles, Layers, Award, ShieldCheck, ChevronRight
} from 'lucide-react';
import { DIVISIONS } from '../data';

interface ServicesSectionProps {
  setCurrentTab: (tab: string) => void;
}

export default function ServicesSection({ setCurrentTab }: ServicesSectionProps) {
  const [activeDivId, setActiveDivId] = React.useState<string>(DIVISIONS[0].id);

  const activeDiv = DIVISIONS.find((d) => d.id === activeDivId) || DIVISIONS[0];

  const getDivIconLarge = (iconName: string) => {
    switch(iconName) {
      case 'Zap': return <Zap className="w-6 h-6 text-violet-400" />;
      case 'Wind': return <Wind className="w-6 h-6 text-violet-400" />;
      case 'Settings': return <Settings className="w-6 h-6 text-violet-400" />;
      case 'Scissors': return <Scissors className="w-6 h-6 text-violet-400" />;
      case 'Gift': return <Gift className="w-6 h-6 text-violet-400" />;
      case 'Megaphone': return <Megaphone className="w-6 h-6 text-violet-400" />;
      case 'Printer': return <Printer className="w-6 h-6 text-violet-400" />;
      case 'Globe': return <Globe className="w-6 h-6 text-violet-400" />;
      case 'Pencil': return <Pencil className="w-6 h-6 text-violet-400" />;
      default: return <Settings className="w-6 h-6 text-violet-400" />;
    }
  };

  const handleRouteToPortal = () => {
    // Save state for selected division in local storage to auto populate
    try {
      localStorage.setItem('velocity_pref_division', activeDiv.id);
    } catch(e) {}
    setCurrentTab('portal');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section id="sourcing-divisions" className="w-full bg-transparent py-16 px-4 md:px-8 text-white min-h-screen">
      <div className="max-w-7xl mx-auto">
        
        {/* Header Title Grid */}
        <div className="text-center mb-14 flex flex-col items-center">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-violet-500/10 border border-violet-500/20 text-[10px] font-bold uppercase tracking-widest text-violet-400 mb-4 rounded-full">
            <Layers className="w-3.5 h-3.5 text-violet-400" />
            <span>Industrial catalogs & divisions</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-white mb-4">
            Our Key Sourcing Divisions
          </h1>
          <p className="text-slate-300 text-sm max-w-2xl leading-relaxed">
            Discover detailed compliance checks, sourcing standards, specialized benefits, and active pipeline categories for each functional sector.
          </p>
        </div>

        {/* Multi tab grid splitting layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left: Division selector list */}
          <div className="lg:col-span-4 glass-card p-4 rounded-2xl flex flex-col gap-1.5 shadow-xl border border-white/10">
            <span className="text-[10px] uppercase font-bold tracking-widest text-slate-400 block px-3 py-1 mb-2 font-mono">
              Operation Divisions Menu
            </span>
            {DIVISIONS.map((div) => {
              const active = div.id === activeDivId;
              return (
                <button
                  key={div.id}
                  onClick={() => setActiveDivId(div.id)}
                  className={`w-full text-left px-4 py-3.5 text-xs font-bold rounded-xl uppercase tracking-wider transition-all flex items-center justify-between group cursor-pointer ${
                    active
                      ? 'bg-violet-600 border-violet-500/30 text-white shadow-md border'
                      : 'text-slate-300 hover:text-white hover:bg-white/5 border border-transparent'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="shrink-0">{getDivIconLarge(div.iconName)}</span>
                    <span className="leading-tight">{div.title.split('(')[0]}</span>
                  </div>
                  <ChevronRight className={`w-4 h-4 transition-transform group-hover:translate-x-0.5 ${active ? 'text-white' : 'text-slate-500'}`} />
                </button>
              );
            })}
          </div>

          {/* Right: Detailed showcase of currently selected division */}
          <div className="lg:col-span-8 glass-card border border-white/10 rounded-2xl p-6 md:p-8 shadow-2xl relative overflow-hidden flex flex-col gap-8">
            <div className="absolute top-0 right-0 h-1.5 w-full bg-gradient-to-r from-violet-500 to-purple-600"></div>
            
            {/* Upper grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
              <div>
                <span className="text-xs uppercase font-mono font-bold tracking-widest text-violet-400 block mb-1">
                  {activeDiv.subtitle}
                </span>
                <h2 className="text-2xl md:text-3xl font-extrabold text-white mb-4 uppercase">
                  {activeDiv.title}
                </h2>
                <p className="text-xs md:text-sm text-slate-300 leading-relaxed mb-4">
                  {activeDiv.description}
                </p>
                <div className="flex items-center gap-2 text-[11px] font-bold text-emerald-400 mt-2 bg-emerald-950/20 border border-emerald-900/40 p-2.5 rounded-lg w-max">
                  <ShieldCheck className="w-4 h-4" />
                  <span>SLA Fulfilled under 14 Business Days</span>
                </div>
              </div>

              <div className="aspect-video md:aspect-[4/3] rounded-xl overflow-hidden border border-white/10">
                <img 
                  src={activeDiv.image} 
                  alt={activeDiv.title} 
                  className="w-full h-full object-cover grayscale-10 saturate-[1.10]"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>

            {/* Division Categories */}
            <div className="bg-white/5 border border-white/10 p-5 rounded-xl">
              <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-400 mb-3.5">
                Active Core Catalog Directories
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {activeDiv.categories.map((c, idx) => (
                  <div key={idx} className="flex gap-2 items-center text-xs font-semibold text-white bg-slate-900/40 p-2.5 rounded-lg border border-white/5">
                    <span className="text-violet-400">✦</span>
                    <span>{c}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Benefits list (Slide details) */}
            <div>
              <h3 className="text-sm font-bold uppercase text-white pb-2 border-b border-white/10 mb-4 tracking-wider flex items-center gap-1.5">
                <Award className="w-4 h-4 text-violet-400" /> Sourcing Benefits & Standards Compliance
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {activeDiv.benefits.map((b, bIdx) => (
                  <div key={bIdx} className="flex gap-2.5 items-start text-xs text-slate-300 leading-relaxed">
                    <CheckCircle className="w-4 h-4 text-violet-400 shrink-0 mt-0.5" />
                    <span>{b}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Process list */}
            <div>
              <h3 className="text-sm font-bold uppercase text-white pb-2 border-b border-white/10 mb-4 tracking-wider">
                Specification Delivery Workflow
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
                {activeDiv.process.map((p, pIdx) => (
                  <div key={pIdx} className="bg-white/5 border border-white/10 p-4 rounded-xl flex flex-col gap-2">
                    <span className="text-xs font-mono font-bold text-violet-400">{p.step}</span>
                    <h4 className="text-xs font-bold text-white uppercase">{p.title}</h4>
                    <p className="text-[10px] text-slate-450 leading-relaxed">{p.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* CTA action button */}
            <div className="pt-6 border-t border-white/10 mt-4 flex flex-col sm:flex-row justify-between items-center gap-4">
              <p className="text-[11px] text-slate-400 italic">
                Need customized parameters or specific raw material sheets? Request a quick quotation.
              </p>
              <button
                onClick={handleRouteToPortal}
                className="px-6 py-3 bg-violet-600 hover:bg-violet-500 text-white text-xs font-bold uppercase tracking-wider rounded-xl flex items-center gap-1.5 shrink-0 shadow-lg shadow-violet-950/25 cursor-pointer"
              >
                <span>Request Quotation</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
