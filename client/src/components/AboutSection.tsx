/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { CORE_VALUES, TEAM_MEMBERS } from '../data';
import { ShieldCheck, Target, Eye, Rocket, Quote, Users, Sparkles, Network } from 'lucide-react';

export default function AboutSection() {
  const steps = [
    { num: '01', title: 'Target Identification', desc: 'Confirm mechanical limits, voltage parameters, and uniform sizing rules.' },
    { num: '02', title: 'Strategic Tender Sourcing', desc: 'Gather quotes across our hub of 200+ certified regional and global manufacturer corridors.' },
    { num: '03', title: 'Quality Assurance Testing', desc: 'Perform visual, tensile strength and insulation test checkouts on dispatched inventory batches.' },
    { num: '04', title: 'Physical Cargo Dispatch', desc: 'Coordinate priority customs clearance and automated tracked cargo routes straight to the buyer.' }
  ];

  return (
    <section id="about-us-view" className="w-full bg-transparent py-16 px-4 md:px-8 text-white min-h-screen">
      <div className="max-w-7xl mx-auto">
        
        {/* Header Block */}
        <div className="text-center mb-16 flex flex-col items-center">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-violet-500/10 border border-violet-500/20 text-[10px] font-bold uppercase tracking-widest text-violet-400 mb-4 rounded-full">
            <Users className="w-3.5 h-3.5" />
            <span>Company Pedigree</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-white mb-4">
            Welcome to Velocity Supplies
          </h1>
          <p className="text-slate-300 text-sm max-w-2xl leading-relaxed">
            A premium general order supplier specializing in certified industrial hardware, customized corporate uniform stitching, luxury seasonal giveaways, and high-fidelity offset commercial printing.
          </p>
        </div>

        {/* Vision, Mission, Goals - aligned with precise Slide 3 parameters */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          
          {/* Mission card */}
          <div className="glass-card rounded-2xl p-6 relative group overflow-hidden shadow-xl hover:-translate-y-1 duration-300 transition-all">
            <div className="absolute top-0 right-0 h-1 w-full bg-violet-500"></div>
            <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center mb-5 border border-white/10">
              <Rocket className="text-violet-400 w-6 h-6 group-hover:scale-110 transition-transform" />
            </div>
            <h3 className="text-lg font-bold text-white uppercase tracking-wider mb-3">Our Mission</h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              To provide highly reliable, certified, high-quality Electrical, Hardware, and Industrial Supplies that empower target industries and corporate clients to operate seamlessly and efficiently.
            </p>
          </div>

          {/* Vision card */}
          <div className="glass-card rounded-2xl p-6 relative group overflow-hidden shadow-xl hover:-translate-y-1 duration-300 transition-all">
            <div className="absolute top-0 right-0 h-1 w-full bg-violet-500"></div>
            <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center mb-5 border border-white/10">
              <Eye className="text-violet-400 w-6 h-6 group-hover:scale-110 transition-transform" />
            </div>
            <h3 className="text-lg font-bold text-white uppercase tracking-wider mb-3">Our Vision</h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              To be the premier preferred partner for integrated, seamless, and dependable supply and procurement solutions across major international and regional commercial sectors.
            </p>
          </div>

          {/* Goals card */}
          <div className="glass-card rounded-2xl p-6 relative group overflow-hidden shadow-xl hover:-translate-y-1 duration-300 transition-all">
            <div className="absolute top-0 right-0 h-1 w-full bg-violet-500"></div>
            <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center mb-5 border border-white/10">
              <Target className="text-violet-400 w-6 h-6 group-hover:scale-110 transition-transform" />
            </div>
            <h3 className="text-lg font-bold text-white uppercase tracking-wider mb-3">Our Goals</h3>
            <p className="text-xs text-slate-300 leading-relaxed border-0">
              To continually deliver absolute sourcing excellence, supply line safety, and client time efficiency in every bulk deal, printing catalog, or custom clothing run we deliver.
            </p>
          </div>

        </div>

        {/* Core Values derived exactly from Slide 4 */}
        <div className="mb-20">
          <div className="text-center mb-10">
            <h2 className="text-2xl md:text-3xl font-extrabold uppercase tracking-tight text-white mb-2">
              Our Core Architectural Values
            </h2>
            <p className="text-slate-400 text-xs">Four pillars that define how Velocity Supplies serves B2B grids daily</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {CORE_VALUES.map((colVal) => (
              <div key={colVal.id} className="glass-card rounded-2xl p-6 relative overflow-hidden flex flex-col justify-between">
                <div>
                  <div className="flex gap-3.5 items-center mb-4">
                     <div className="px-3.5 py-1.5 bg-violet-500/10 border border-violet-500/20 text-xs rounded-full font-bold text-violet-400 uppercase tracking-widest">
                      {colVal.title}
                    </div>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed mb-6">
                    {colVal.description}
                  </p>
                </div>

                <div className="bg-white/5 border border-white/10 p-4 rounded-xl flex flex-col gap-2">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-1">Standard Operating Criteria</span>
                  {colVal.bullets.map((b, idx) => (
                    <div key={idx} className="flex gap-2 items-start text-xs text-white">
                      <span className="text-violet-400 mt-0.5">•</span>
                      <p className="leading-tight"><span className="font-bold">{b.split(':')[0]}:</span>{b.split(':')[1]}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
