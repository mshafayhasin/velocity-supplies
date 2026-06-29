/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { 
  ArrowRight, ShieldCheck, Award, Zap, Wind, Settings, Scissors, Gift, 
  Megaphone, Printer, Globe, Users, Trophy, ChevronRight, Quote, Heart, ArrowUpRight,
  Building2, Landmark, GraduationCap, Activity, Factory, ShoppingBag
} from 'lucide-react';
import { DIVISIONS, INDUSTRIES, PROJECTS, TESTIMONIALS, OFFICE_CONTACT_INFO } from '../data';
import { Project } from '../types';

interface HomeSectionProps {
  setCurrentTab: (tab: string) => void;
}

export default function HomeSection({ setCurrentTab }: HomeSectionProps) {
  const [activeProjectFilter, setActiveProjectFilter] = React.useState<string>('All');
  const [activeTestimonialIdx, setActiveTestimonialIdx] = React.useState<number>(0);

  const categories = ['All', 'Textile - Velocity Stitch', 'Electrical & Hardware', 'Event Branding & Marketing', 'HVAC Solutions', 'Industrial Supplies'];

  // Maps each industry's icon name (from data.ts) to its matching lucide-react icon component
  const getIndustryIcon = (iconName: string) => {
    switch (iconName) {
      case 'Building2': return <Building2 className="w-5 h-5 text-violet-400" />;
      case 'Landmark': return <Landmark className="w-5 h-5 text-violet-400" />;
      case 'GraduationCap': return <GraduationCap className="w-5 h-5 text-violet-400" />;
      case 'Activity': return <Activity className="w-5 h-5 text-violet-400" />;
      case 'Factory': return <Factory className="w-5 h-5 text-violet-400" />;
      case 'ShoppingBag': return <ShoppingBag className="w-5 h-5 text-violet-400" />;
      default: return <Building2 className="w-5 h-5 text-violet-400" />;
    }
  };

  const filteredProjects = activeProjectFilter === 'All' 
    ? PROJECTS 
    : PROJECTS.filter(p => p.division === activeProjectFilter);

  // Auto scroll testimonials
  React.useEffect(() => {
    const timer = setInterval(() => {
      setActiveTestimonialIdx((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const getDivisionIcon = (iconName: string) => {
    switch(iconName) {
      case 'Zap': return <Zap className="w-5 h-5 text-[#a78bfa]" />;
      case 'Wind': return <Wind className="w-5 h-5 text-[#a78bfa]" />;
      case 'Settings': return <Settings className="w-5 h-5 text-[#a78bfa]" />;
      case 'Scissors': return <Scissors className="w-5 h-5 text-[#a78bfa]" />;
      case 'Gift': return <Gift className="w-5 h-5 text-[#a78bfa]" />;
      case 'Megaphone': return <Megaphone className="w-5 h-5 text-[#a78bfa]" />;
      case 'Printer': return <Printer className="w-5 h-5 text-[#a78bfa]" />;
      case 'Globe': return <Globe className="w-5 h-5 text-[#a78bfa]" />;
      default: return <Settings className="w-5 h-5 text-[#a78bfa]" />;
    }
  };

  const clientLogos = [
    { name: 'Artistic Milliners', type: 'Textile Industry' },
    { name: 'Gerry\'s Visa Services', type: 'Global Visa Operations' },
    { name: 'Costa Coffee', type: 'Premium Café franchise' },
    { name: 'Dupak Tameer Limited', type: 'Heavy Infrastructure Dev' },
    { name: 'Orient Energy Systems', type: 'Power Generation solutions' },
    { name: 'Velosi Engineering Group', type: 'Safety Auditing consultants' },
    { name: 'Vital Tea (FTP)', type: 'National retail beverage lines' },
    { name: 'Yamaha Motors (PK)', type: 'Automobile assembly lines' }
  ];
  return (
    <div id="executive-homepage" className="w-full bg-transparent text-slate-100">
      
      {/* 1. HERO SECTION (Aligned with Slide 1 typography and corporate theme) */}
      <section className="relative min-h-[92vh] flex items-center justify-center overflow-hidden px-4 py-16 border-b border-white/5 bg-[#0a0314]/20 backdrop-blur-[2px]">
        {/* Dynamic mesh background layout */}
        <div className="absolute inset-0 opacity-[0.04] pointer-events-none">
          <div className="absolute top-10 right-20 w-[450px] h-[450px] rounded-full bg-gradient-to-r from-violet-500 to-purple-600 blur-[130px]"></div>
          <div className="absolute bottom-20 left-10 w-[350px] h-[350px] rounded-full bg-gradient-to-r from-violet-600 to-purple-800 blur-[100px]"></div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 grid grid-cols-12 gap-5 w-full opacity-10">
            {Array.from({ length: 48 }).map((_, i) => (
              <div key={i} className="h-52 border-l border-white/10 transform -skew-x-[24deg]"></div>
            ))}
          </div>
        </div>

        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
          
          {/* Left Text details */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-violet-500/10 border border-violet-500/25 text-[10px] font-bold uppercase tracking-widest text-violet-400 mb-6 rounded-full">
              <ShieldCheck className="w-4 h-4 text-violet-400" />
              <span>General Order Supplier & Service Provider</span>
            </span>

            <h1 className="text-5xl md:text-6.5xl font-black tracking-tight text-white leading-tight mb-1 select-none uppercase">
              VELOCITY <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 via-purple-300 to-white">
                SUPPLIES
              </span>
            </h1>

            <span className="text-xs md:text-sm font-medium text-slate-400 tracking-[0.15em] uppercase block mb-4">
              (PVT). Limited
            </span>

            {/* Subtitle from the slide exactly */}
            <p className="text-sm md:text-base font-semibold uppercase tracking-[0.22em] text-slate-300 mb-6 font-mono border-l-2 border-violet-500 pl-4">
              Empowering Momentum | Delivering Excellence
            </p>

            <span className="text-xs uppercase font-medium text-slate-400 block tracking-widest bg-white/5 px-3 py-1.5 rounded-lg border border-white/10 mb-6">
              Electrical | Hardware | Industrial | HVAC | Textile | Branding
            </span>

            <p className="text-slate-300/90 text-sm max-w-xl leading-relaxed mb-8">
              A single-window B2B contracting partner supplying certified electrical wiring gear, HVAC ductwork, protective uniforms (Velocity Stitch), corporate seasonal giveaways, and heavy enterprise machinery parts.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
              <button
                onClick={() => setCurrentTab('portal')}
                className="px-8 py-4 bg-violet-600 hover:bg-violet-500 text-white text-xs font-bold uppercase tracking-widest rounded-full shadow-lg shadow-violet-600/30 flex items-center justify-center gap-1.5 hover:scale-[1.02] duration-200 transition-all cursor-pointer"
              >
                <span>Request a Quote</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => setCurrentTab('contact')}
                className="px-8 py-4 bg-white/5 hover:bg-white/10 border border-white/10 text-slate-200 text-xs font-bold uppercase tracking-widest rounded-full hover:scale-[1.02] duration-200 transition-all cursor-pointer"
              >
                <span>Contact Us</span>
              </button>
            </div>
          </div>

          {/* Right graphics dashboard (Visual representation of Page 1 drone view screenshot) */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl p-2.5 glass-panel">
              <div className="absolute inset-x-0 top-0 h-4 bg-gradient-to-b from-violet-500/20 to-transparent z-10 pointer-events-none"></div>
              {/* Image from Unsplash representing Karachi PECHS/corporate highrise */}
              <img 
                src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=700" 
                alt="Karachi Corporate Skyline Velocity Supplies" 
                className="w-full h-full object-cover rounded-[1.4rem] opacity-90 brightness-[0.85] contrast-[1.05]"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0d041c] via-transparent to-transparent"></div>
              
              {/* Dynamic Overlay badge */}
              <div className="absolute bottom-6 left-6 right-6 bg-slate-950/85 backdrop-blur-md border border-white/10 p-4 rounded-xl flex justify-between items-center text-left">
                <div>
                  <span className="text-[10px] text-violet-400 font-bold uppercase tracking-wider block">Registered Office</span>
                  <span className="text-sm font-extrabold text-white">PECHS Block 02, Karachi</span>
                </div>
                <div className="bg-emerald-950/80 text-emerald-400 border border-emerald-900 text-[10px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-full flex items-center gap-1">
                  <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-ping"></span>
                  Active Supplier
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 2. CORPORATE INTRODUCTION (Aligned with Slide 2 "Who We Are") */}
      <section className="bg-[#0d041c]/40 backdrop-blur-md py-16 px-4 md:px-8 border-b border-white/5">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left illustration */}
          <div className="lg:col-span-5 relative rounded-2xl overflow-hidden aspect-video lg:aspect-square border border-white/10 p-1 bg-white/5">
            <img 
              src="https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&q=80&w=650" 
              alt="Sourcing warehouse logistics operations staff" 
              className="w-full h-full object-cover brightness-95 rounded-xl"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0d041c] via-transparent to-transparent"></div>
          </div>

          {/* Right Text details */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            <span className="text-xs uppercase font-mono font-bold text-violet-400 tracking-widest mb-2 block">WELCOME TO VELOCITY SUPPLIES</span>
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-white mb-6 uppercase">
              WHO WE ARE — SOLUTIONS TAILORED FOR CORPORATE EXCELLENCE
            </h2>
            
            <div className="flex flex-col gap-5 text-slate-300 text-sm leading-relaxed">
              <div className="flex gap-3.5">
                <div className="w-5.5 h-5.5 bg-violet-500/10 rounded-full flex items-center justify-center shrink-0 border border-violet-500/20 text-violet-400 text-xs font-bold mt-0.5">✓</div>
                <p>
                  Velocity Supplies is a premier enterprise supplier specializing in commercial <strong className="text-white font-semibold">Electrical, reliable Hardware, and heavy-duty Industrial Supplies</strong> for advanced plants, healthcare hubs, and corporate sectors.
                </p>
              </div>

              <div className="flex gap-3.5">
                <div className="w-5.5 h-5.5 bg-violet-500/10 rounded-full flex items-center justify-center shrink-0 border border-violet-500/20 text-violet-400 text-xs font-bold mt-0.5">✓</div>
                <p>
                  Through our dedicated operational segments, we design and produce tailored staff outfits (<strong className="text-white font-semibold">Velocity Stitch</strong>), premium gift sets (<strong className="text-white font-semibold">Velocity Giveaways</strong>), and spacious <strong className="text-white font-semibold">corporate event brand sets</strong>.
                </p>
              </div>

              <div className="flex gap-3.5">
                <div className="w-5.5 h-5.5 bg-violet-500/10 rounded-full flex items-center justify-center shrink-0 border border-violet-500/20 text-violet-400 text-xs font-bold mt-0.5">✓</div>
                <p>
                  Our persistent corporate promise is to support seamless, highly dependable buying processes that eliminate supply breaks, optimize transaction cycles, and facilitate client operational success.
                </p>
              </div>
            </div>

            <div className="flex gap-3 sm:gap-6 md:gap-8 mt-10 p-4 sm:p-5 glass-card rounded-2xl border border-white/10 w-full">
              <div className="text-center flex-1 min-w-0">
                <span className="text-xl sm:text-2xl md:text-3xl font-black text-white block">14+</span>
                <span className="text-[8px] sm:text-[10px] uppercase tracking-wider text-slate-400 leading-tight block">Mean Lead Days</span>
              </div>
              <div className="border-r border-white/10"></div>
              <div className="text-center flex-1 min-w-0">
                <span className="text-xl sm:text-2xl md:text-3xl font-black text-white block">200+</span>
                <span className="text-[8px] sm:text-[10px] uppercase tracking-wider text-slate-400 leading-tight block">Vetted Manufacturers</span>
              </div>
              <div className="border-r border-white/10"></div>
              <div className="text-center flex-1 min-w-0">
                <span className="text-xl sm:text-2xl md:text-3xl font-black text-white block">1,200+</span>
                <span className="text-[8px] sm:text-[10px] uppercase tracking-wider text-slate-400 leading-tight block">Sourcing Units</span>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 3. CORE DIVISIONS CARD GRID (Aligned with slides 5 & 6) */}
      <section className="py-16 px-4 md:px-8 bg-transparent">
        <div className="max-w-7xl mx-auto">
          
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 mb-12">
            <div className="text-left">
              <span className="text-xs font-bold text-violet-400 uppercase tracking-widest font-mono">Our Operations Map</span>
              <h2 className="text-3xl md:text-4xl font-extrabold uppercase mt-2 text-white">
                Core Sourcing Divisions
              </h2>
            </div>
            <button 
              onClick={() => setCurrentTab('services')}
              className="text-xs uppercase font-bold tracking-wider text-violet-400 hover:text-white flex items-center gap-1 transition-colors cursor-pointer"
            >
              <span>Explore division catalogs</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {DIVISIONS.map((div) => {
              return (
                <div 
                  key={div.id}
                  onClick={() => setCurrentTab('services')}
                  className="glass-card rounded-2xl overflow-hidden p-6 hover:shadow-2xl hover:border-white/20 hover:scale-[1.01] transition-all duration-300 group cursor-pointer flex flex-col justify-between"
                >
                  <div className="flex flex-col">
                    <div className="w-11 h-11 bg-white/5 rounded-xl border border-white/10 flex items-center justify-center mb-4 text-violet-400 group-hover:bg-violet-500/15 group-hover:text-violet-305 transition-colors">
                      {getDivisionIcon(div.iconName)}
                    </div>
                    <span className="text-[10px] text-violet-400 font-bold tracking-widest uppercase font-mono block mb-1">
                      {div.subtitle}
                    </span>
                    <h3 className="text-lg font-bold text-white group-hover:text-violet-300 transition-colors mb-3">
                      {div.title}
                    </h3>
                    <p className="text-xs text-slate-350 leading-relaxed mb-6">
                      {div.description}
                    </p>
                  </div>

                  <div className="flex gap-2.5 items-end text-xs text-slate-400 pt-4 border-t border-white/5 uppercase font-semibold">
                    <span>Sourcing Categories: {div.categories.length}</span>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* 4. INDUSTRIES WE SERVE (With customized corporate grid) */}
      <section className="bg-[#0d041c]/40 backdrop-blur-md border-y border-white/5 py-16 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          
          <div className="text-center mb-12">
            <span className="text-xs font-bold text-violet-400 uppercase tracking-widest font-mono">B2B client vectors</span>
            <h2 className="text-3xl md:text-4xl font-extrabold uppercase mt-2 text-white">
              Industries We Serve
            </h2>
            <p className="text-slate-450 text-xs mt-1">Providing tailored compliance and structural bulk solutions across six key fields</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {INDUSTRIES.map((ind) => (
              <div 
                key={ind.id} 
                className="glass-card p-6 rounded-2xl border border-white/10 hover:border-violet-500/30 transition-all duration-305"
              >
                {/* Embedded subtle illustration background */}
                <div className="absolute right-0 bottom-0 w-24 h-24 opacity-[0.03] group-hover:opacity-10 transition-opacity">
                  <img src={ind.image} alt="" className="w-full h-full object-cover rounded-full" referrerPolicy="no-referrer" />
                </div>

                <h3 className="text-lg font-bold text-white uppercase mb-2 flex items-center gap-2">
                  {getIndustryIcon(ind.icon)} {ind.name}
                </h3>
                <p className="text-xs text-slate-300 leading-relaxed mb-4">
                  {ind.desc}
                </p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 5. FEATURED PORTFOLIO OF COMPLETED B2B PROJECTS (Slides 13 & 14) */}
      <section className="py-16 px-4 md:px-8 bg-transparent">
        <div className="max-w-7xl mx-auto">
          
          <div className="text-center mb-10">
            <span className="text-xs font-bold text-violet-400 uppercase tracking-widest font-mono">Our track record of trust</span>
            <h2 className="text-3xl md:text-4xl font-extrabold uppercase mt-2 text-white">
              Completed Sourcing Projects
            </h2>
          </div>

          {/* Filters */}
          <div className="flex flex-wrap gap-1.5 justify-center mb-12 bg-white/5 p-2.5 rounded-full border border-white/10 max-w-4xl mx-auto">
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => setActiveProjectFilter(c)}
                className={`px-4 py-2 text-[11px] font-bold rounded-full uppercase tracking-wider transition-all cursor-pointer ${
                  activeProjectFilter === c
                    ? 'bg-violet-600 text-white shadow-md'
                    : 'text-slate-300 hover:text-white hover:bg-white/5'
                }`}
              >
                {c.replace('Textile - Velocity Stitch', 'Stitch').replace('Event Branding & Marketing', 'Event Branding')}
              </button>
            ))}
          </div>

          {/* Projects Deck */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((p) => (
              <div 
                key={p.id}
                className="glass-card rounded-2xl overflow-hidden shadow-xl hover:border-violet-500/30 transition-all duration-300 group flex flex-col h-full"
              >
                <div className="aspect-video overflow-hidden relative">
                  <img 
                    src={p.imageUrl} 
                    alt={p.title} 
                    className="w-full h-full object-cover group-hover:scale-103 duration-500 transition-all"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0d041c] via-transparent to-transparent"></div>
                  
                  {/* tag identifier */}
                  <span className="absolute top-3 left-3 text-[9px] uppercase font-bold tracking-widest font-mono bg-slate-950/90 border border-white/10 rounded px-2.5 py-1 text-slate-201">
                    {p.category}
                  </span>
                </div>

                <div className="p-6 flex flex-col flex-1 justify-between">
                  <div>
                    <span className="text-[10px] text-violet-400 uppercase font-bold tracking-wider font-mono block mb-1">Client: {p.client}</span>
                    <h3 className="text-base font-bold text-white mb-2 leading-snug">{p.title}</h3>
                    <p className="text-xs text-slate-350 leading-relaxed mb-4">{p.description}</p>
                  </div>

                  <div className="pt-4 border-t border-white/5 flex justify-between items-center text-xs mt-auto">
                    <span className="text-[10px] text-slate-400 font-medium">Division: {p.division.replace('Textile - Velocity Stitch', 'Velocity Stitch')}</span>
                    {p.metrics && (
                      <span className="px-2.5 py-1 bg-slate-900/80 border border-white/10 text-emerald-400 font-bold font-mono text-[11px] rounded">
                        {p.metrics.value}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 6. LOGO WATERFALL MARQUEE OF REAL TRUSTED CORPORATES (Slides 13 & 14) */}
      <section className="bg-[#0d041c]/40 backdrop-blur-md py-12 px-4 shadow-xl border-y border-white/5 overflow-hidden">
        <div className="max-w-7xl mx-auto flex flex-col items-center">
          <span className="text-[10px] uppercase font-bold tracking-widest text-violet-400 font-mono mb-6">
            Trusted By Major Commercial Leaders
          </span>
          
          <div className="w-full relative flex overflow-hidden">
            <div className="flex gap-8 md:gap-14 animate-infiniteScroll whitespace-nowrap py-1">
              {clientLogos.concat(clientLogos).map((client, cIdx) => (
                <div 
                  key={cIdx} 
                  className="flex flex-col bg-white/5 border border-white/10 py-3.5 px-6 rounded-xl hover:border-white/20 hover:bg-white/10 duration-200 cursor-pointer min-w-[200px]"
                >
                  <span className="text-sm font-bold text-slate-100 select-none tracking-tight">{client.name}</span>
                  <span className="text-[9px] uppercase tracking-wider text-violet-400/80 font-mono mt-0.5">{client.type}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. TESTIMONIALS SLIDER SECTION (Highly dynamic client voices) */}
      <section className="py-16 px-4 md:px-8 bg-transparent">
        <div className="max-w-4xl mx-auto text-center relative">
          
          <div className="w-12 h-12 bg-white/5 border border-white/10 rounded-full flex items-center justify-center mx-auto mb-8">
            <Quote className="w-5 h-5 text-violet-400 rotate-180" />
          </div>

          <div className="relative overflow-hidden min-h-[225px]">
            {TESTIMONIALS.map((t, tIdx) => {
              const active = tIdx === activeTestimonialIdx;
              return (
                <div 
                  key={t.id} 
                  className={`transition-all duration-500 absolute w-full top-0 left-0 ${
                    active ? 'opacity-100 translate-y-0 relative' : 'opacity-0 translate-y-4 pointer-events-none'
                  }`}
                >
                  <p className="text-sm md:text-base text-slate-305 leading-relaxed italic mb-6">
                    "{t.quote}"
                  </p>
                  <h4 className="text-white font-bold text-sm uppercase">{t.author}</h4>
                  <span className="text-xs text-violet-400 font-semibold mt-1 block uppercase tracking-wider">{t.role} — {t.company}</span>
                </div>
              );
            })}
          </div>

          {/* Dots controller */}
          <div className="flex gap-2 justify-center mt-8">
            {TESTIMONIALS.map((_, dotIdx) => (
              <button
                key={dotIdx}
                onClick={() => setActiveTestimonialIdx(dotIdx)}
                className={`w-2 h-2 rounded-full transition-all duration-200 cursor-pointer ${
                  dotIdx === activeTestimonialIdx ? 'w-6 bg-violet-500' : 'bg-white/10 hover:bg-white/20'
                }`}
                aria-label={`Go to slide ${dotIdx + 1}`}
              ></button>
            ))}
          </div>

        </div>
      </section>

      {/* 8. GENERAL ACTION CALL CARD */}
      <section className="relative overflow-hidden bg-gradient-to-r from-violet-950/80 to-[#13072b]/80 backdrop-blur-xl border border-white/10 py-16 px-4 md:px-8 text-center rounded-3xl max-w-6xl mx-auto my-12 shadow-2xl select-none">
        <div className="absolute inset-0 opacity-[0.02]">
          <div className="absolute top-0 right-0 w-80 h-80 bg-white rounded-full blur-3xl"></div>
        </div>
        
        <div className="max-w-2xl mx-auto relative z-10">
          <span className="text-xs font-bold text-violet-400 uppercase tracking-widest font-mono block mb-2">SECURE CONTRACTING PORTAL</span>
          <h2 className="text-3xl md:text-4xl font-extrabold uppercase tracking-tight text-white mb-4">
            Partner with Velocity Supplies
          </h2>
          <p className="text-slate-300 text-sm mb-8 leading-relaxed max-w-lg mx-auto">
            Ready to completely optimize your operations, cut raw material waste, or order elite embroidered outfits for your next season rollout? Start a request right now.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => setCurrentTab('portal')}
              className="px-8 py-3.5 bg-violet-600 hover:bg-violet-500 text-white text-xs font-bold uppercase tracking-widest rounded-full hover:scale-[1.02] transition-colors flex items-center justify-center gap-1.5 shadow-md duration-200 cursor-pointer"
            >
              <span>Procurement Portal (RFQ)</span>
              <ArrowUpRight className="w-4 h-4 text-white" />
            </button>
            <button
              onClick={() => setCurrentTab('contact')}
              className="px-8 py-3.5 bg-white/5 hover:bg-white/10 border border-white/10 text-white text-xs font-bold uppercase tracking-widest rounded-full transition-all hover:scale-[1.02] duration-200 cursor-pointer"
            >
              Contact HQ Support Desk
            </button>
          </div>
        </div>
      </section>

    </div>
  );
}
