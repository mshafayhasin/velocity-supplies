/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { 
  Plus, Trash2, FileText, CheckCircle2, ChevronRight, ChevronLeft, 
  Layers, PackageOpen, Shuffle, MapPin, Sparkles, Building2, 
  Calendar, Phone, Mail, User, Info, AlertTriangle, RefreshCw, Loader2
} from 'lucide-react';
import { DIVISIONS, OFFICE_CONTACT_INFO } from '../data';
import { QuoteItem, QuoteRequest } from '../types';
import { apiPost } from './services/api';

export default function ProcurementPortal() {
  const [step, setStep] = React.useState<number>(1);
  const [selectedDivision, setSelectedDivision] = React.useState<string>(DIVISIONS[0].id);
  const [selectedSector, setSelectedSector] = React.useState<string>('Corporate Sector');
  
  // Line item builders
  const [items, setItems] = React.useState<QuoteItem[]>([
    { id: '1', category: 'General', description: 'Heavy Duty PVC Electrical Conductors 50mm', quantity: 250, unit: 'Meters' }
  ]);
  
  // New line item form fields
  const [customItemCategory, setCustomItemCategory] = React.useState<string>('');
  const [customItemDesc, setCustomItemDesc] = React.useState<string>('');
  const [customItemQty, setCustomItemQty] = React.useState<number>(100);
  const [customItemUnit, setCustomItemUnit] = React.useState<string>('Units');

  // Corporate credentials
  const [companyName, setCompanyName] = React.useState<string>('');
  const [contactName, setContactName] = React.useState<string>('');
  const [email, setEmail] = React.useState<string>('');
  const [phone, setPhone] = React.useState<string>('');
  const [neededBy, setNeededBy] = React.useState<string>('2026-07-15');
  const [deliveryAddress, setDeliveryAddress] = React.useState<string>('Plot No 191 J Block 02, PECHS, Karachi');
  const [additionalDetails, setAdditionalDetails] = React.useState<string>('');

  // Sourcing past RFQs (session-only convenience log; source of truth is the database)
  const [loggedRfqs, setLoggedRfqs] = React.useState<QuoteRequest[]>([]);
  const [activeTab, setActiveTab] = React.useState<'wizard' | 'logs'>('wizard');
  const [lastSubmittedId, setLastSubmittedId] = React.useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = React.useState<boolean>(false);
  const [submitError, setSubmitError] = React.useState<string | null>(null);

  React.useEffect(() => {
    try {
      const stored = sessionStorage.getItem('velocity_rfqs_session');
      if (stored) {
        setLoggedRfqs(JSON.parse(stored));
      }
    } catch (e) {
      console.warn("Session RFQ retrieval failed", e);
    }
  }, []);

  const handleCreateItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customItemDesc.trim()) return;

    const newItem: QuoteItem = {
      id: Date.now().toString(),
      category: customItemCategory || 'General Supplies',
      description: customItemDesc.trim(),
      quantity: Number(customItemQty) || 1,
      unit: customItemUnit || 'Units'
    };

    setItems([...items, newItem]);
    setCustomItemDesc('');
    setCustomItemQty(100);
  };

  const handleDeleteItem = (id: string) => {
    setItems(items.filter(item => item.id !== id));
  };

  const handleClearForm = () => {
    setItems([{ id: '1', category: 'General', description: 'Heavy Duty PVC Electrical Conductors 50mm', quantity: 250, unit: 'Meters' }]);
    setCompanyName('');
    setContactName('');
    setEmail('');
    setPhone('');
    setAdditionalDetails('');
    setStep(1);
    setLastSubmittedId(null);
    setSubmitError(null);
  };

  const handleSubmitRfq = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!companyName.trim() || !contactName.trim() || !email.trim() || items.length === 0) {
      alert("Please ensure your Company Name, Contact Name, Email are entered, and you have at least one line item added.");
      return;
    }

    setIsSubmitting(true);
    setSubmitError(null);

    try {
      // Backend generates rfqNumber, createdAt, and status — we just send the form fields.
      const created = await apiPost<{
        rfqNumber: string;
        companyName: string;
        contactName: string;
        email: string;
        phone: string;
        sector: string;
        division: string;
        neededBy: string;
        deliveryAddress: string;
        additionalDetails: string;
        items: QuoteItem[];
        status: 'Under Review' | 'Sourcing Active' | 'Quotation Sent';
        createdAt: string;
      }>('/api/rfq', {
        companyName: companyName.trim(),
        contactName: contactName.trim(),
        email: email.trim(),
        phone: phone.trim() || OFFICE_CONTACT_INFO.phone,
        sector: selectedSector,
        division: DIVISIONS.find(d => d.id === selectedDivision)?.title || selectedDivision,
        neededBy,
        deliveryAddress: deliveryAddress.trim(),
        additionalDetails: additionalDetails.trim(),
        items,
      });

      const newRfq: QuoteRequest = {
        id: created.rfqNumber,
        rfqNumber: created.rfqNumber,
        companyName: created.companyName,
        contactName: created.contactName,
        email: created.email,
        phone: created.phone,
        sector: created.sector,
        division: created.division,
        neededBy: created.neededBy,
        deliveryAddress: created.deliveryAddress,
        additionalDetails: created.additionalDetails,
        items: created.items,
        createdAt: new Date(created.createdAt).toLocaleString(),
        status: created.status,
      };

      const updated = [newRfq, ...loggedRfqs];
      setLoggedRfqs(updated);
      try {
        sessionStorage.setItem('velocity_rfqs_session', JSON.stringify(updated));
      } catch (err) {
        console.error(err);
      }

      setLastSubmittedId(newRfq.id);
      setStep(4);
    } catch (err: any) {
      setSubmitError(err?.message || 'Could not submit your RFQ. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const sectors = [
    'Corporate Sector',
    'Government Organization',
    'Educational Institution',
    'Healthcare Sector',
    'Manufacturing Industry',
    'Retail Chain'
  ];

  const activeDivisionDetails = DIVISIONS.find(d => d.id === selectedDivision) || DIVISIONS[0];

  return (
    <section id="procurement-portal" className="w-full bg-transparent py-12 px-4 md:px-8 text-white min-h-screen">
      <div className="max-w-7xl mx-auto">
        
        {/* Portal Header Accentuation */}
        <div className="text-center mb-10 flex flex-col items-center">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-violet-500/10 border border-violet-500/20 text-xs font-semibold text-violet-400 uppercase tracking-widest mb-4">
            <Layers className="w-3.5 h-3.5" />
            <span>Digital procurement engine</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-white mb-3">
            B2B Procurement Portal
          </h1>
          <p className="text-slate-305 text-sm max-w-2xl leading-relaxed">
            Construct multipoint tenders instantly online. Our corporate desk audits electrical limits, physical uniform dimensions, and HVAC capacities to issue competitive official quotes under 24 hours.
          </p>

          {/* Tab Selection */}
          <div className="flex gap-1.5 p-1 mt-8 bg-white/5 rounded-full border border-white/10">
            <button
              onClick={() => setActiveTab('wizard')}
              className={`px-5 py-2.5 text-xs font-semibold uppercase tracking-wider rounded-full transition-all flex items-center gap-2 cursor-pointer ${
                activeTab === 'wizard'
                  ? 'bg-violet-600 text-white shadow-md'
                  : 'text-slate-300 hover:text-white hover:bg-white/5'
              }`}
            >
              <FileText className="w-4 h-4" />
              <span>Raise RFQ Wizard</span>
            </button>
            <button
              onClick={() => setActiveTab('logs')}
              className={`px-5 py-2.5 text-xs font-semibold uppercase tracking-wider rounded-full transition-all relative flex items-center gap-2 cursor-pointer ${
                activeTab === 'logs'
                  ? 'bg-violet-600 text-white shadow-md'
                  : 'text-slate-300 hover:text-white hover:bg-white/5'
              }`}
            >
              <PackageOpen className="w-4 h-4" />
              <span>RFQ Audit Desk</span>
              {loggedRfqs.length > 0 && (
                <span className="absolute -top-1.5 -right-1 bg-violet-500 text-white text-[10px] w-5 h-5 rounded-full flex items-center justify-center font-bold">
                  {loggedRfqs.length}
                </span>
              )}
            </button>
          </div>
        </div>

        {activeTab === 'logs' ? (
          /* Logs Panel view */
          <div className="glass-card border border-white/10 rounded-2xl p-6 md:p-8 shadow-2xl">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold flex items-center gap-2 text-white">
                <Sparkles className="text-violet-400 w-5 h-5" />
                Submitted Request for Quotation (RFQ) Records
              </h2>
              <button 
                onClick={() => {
                  if(confirm("Clear local request history?")) {
                    localStorage.removeItem('velocity_rfqs');
                    setLoggedRfqs([]);
                  }
                }}
                className="text-xs text-slate-400 hover:text-rose-455 hover:underline transition-all flex items-center gap-1 cursor-pointer"
              >
                Clear History
              </button>
            </div>

            {loggedRfqs.length === 0 ? (
              <div className="text-center py-20 bg-white/5 rounded-xl border border-dashed border-white/10 flex flex-col items-center">
                <PackageOpen className="w-16 h-16 text-violet-500/70 mb-4 stroke-1 animate-pulse" />
                <p className="text-slate-200 font-medium font-sans">No previous RFQs detected in this browser session.</p>
                <p className="text-slate-400 text-xs mt-2">Use the Raising RFQ Wizard to lodge a sample bulk pricing request.</p>
                <button
                  onClick={() => setActiveTab('wizard')}
                  className="mt-6 px-5 py-2.5 bg-violet-600 hover:bg-violet-500 text-white text-xs font-semibold rounded-lg uppercase tracking-wider cursor-pointer"
                >
                  Create Request Now
                </button>
              </div>
            ) : (
              <div className="flex flex-col gap-6">
                {loggedRfqs.map((rfq) => (
                  <div key={rfq.id} className="bg-[#110521] border border-purple-900/40 rounded-xl p-6 relative overflow-hidden group">
                    <div className="absolute top-0 right-0 h-1.5 w-full bg-gradient-to-r from-purple-500 to-indigo-500"></div>
                    
                    {/* RFQ Meta Header */}
                    <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 pb-4 border-b border-purple-950/80 mb-4">
                      <div>
                        <div className="flex items-center gap-2 mb-1.5">
                          <span className="text-purple-300 font-mono text-sm font-semibold selection:bg-purple-900">
                            {rfq.rfqNumber}
                          </span>
                          <span className="text-[10px] bg-emerald-950/80 text-emerald-400 border border-emerald-900 px-2 py-0.5 rounded-full font-semibold uppercase tracking-wider">
                            {rfq.status}
                          </span>
                        </div>
                        <h3 className="text-lg font-bold text-white uppercase">{rfq.companyName}</h3>
                        <p className="text-xs text-purple-400 flex items-center gap-1.5 mt-1">
                          <User className="w-3 h-3 text-[#a78bfa]" /> {rfq.contactName} • <Mail className="w-3 h-3" /> {rfq.email} • <Phone className="w-3 h-3" /> {rfq.phone}
                        </p>
                      </div>
                      <div className="text-left lg:text-right">
                        <span className="text-xs text-purple-400 block">Submitted At:</span>
                        <span className="text-sm text-purple-250 font-medium">{rfq.createdAt}</span>
                        <span className="text-xs block mt-1 text-[#a78bfa] font-semibold">Requirement by: {rfq.neededBy}</span>
                      </div>
                    </div>

                    {/* RFQ Sourcing Matrix */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <h4 className="text-xs font-semibold text-purple-300 uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
                          <Building2 className="w-3.5 h-3.5 text-[#a78bfa]" /> Sector & Key Division
                        </h4>
                        <div className="flex gap-2">
                          <span className="text-xs bg-purple-950 border border-purple-900 px-3 py-1.5 rounded-lg font-medium text-purple-200">
                            🏢 {rfq.sector}
                          </span>
                          <span className="text-xs bg-purple-950 border border-purple-900 px-3 py-1.5 rounded-lg font-medium text-purple-200">
                            ⚙️ {rfq.division}
                          </span>
                        </div>
                        <div className="mt-4">
                          <h4 className="text-xs font-semibold text-purple-300 uppercase tracking-wider mb-2 flex items-center gap-1">
                            <MapPin className="w-3 h-3" /> Physical Delivery Destination
                          </h4>
                          <p className="text-xs text-purple-350 bg-purple-950/35 p-2 rounded border border-purple-900/20">
                            {rfq.deliveryAddress}
                          </p>
                        </div>
                      </div>

                      <div>
                        <h4 className="text-xs font-semibold text-purple-300 uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
                          <Layers className="w-3.5 h-3.5 text-[#a78bfa]" /> Sourced Materials List ({rfq.items.length} line items)
                        </h4>
                        <div className="overflow-x-auto max-h-40 overflow-y-auto custom-scrollbar bg-black/25 rounded-lg border border-purple-950">
                          <table className="w-full text-left border-collapse text-xs">
                            <thead>
                              <tr className="bg-purple-950/80 text-purple-300 border-b border-purple-900/30">
                                <th className="p-2 font-semibold">Sub-Category</th>
                                <th className="p-2 font-semibold">Required Item Specification</th>
                                <th className="p-2 font-semibold text-right">Volume</th>
                              </tr>
                            </thead>
                            <tbody>
                              {rfq.items.map((it, idx) => (
                                <tr key={idx} className="border-b border-purple-950/40 hover:bg-purple-950/30">
                                  <td className="p-2 text-purple-300 font-mono">{it.category}</td>
                                  <td className="p-2 text-white font-medium">{it.description}</td>
                                  <td className="p-2 text-right text-purple-200 font-bold">{it.quantity} {it.unit}</td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </div>
                    </div>

                    {rfq.additionalDetails && (
                      <div className="mt-4 p-3 bg-purple-950/20 border-l-2 border-purple-600 rounded-r text-xs text-purple-300 italic">
                        <span className="font-semibold block uppercase not-italic text-[10px] text-purple-400 mb-1">Additional Project Brief:</span>
                        "{rfq.additionalDetails}"
                      </div>
                    )}

                    {/* Simulation tracker */}
                    <div className="mt-4 pt-3.5 border-t border-purple-950 flex flex-col sm:flex-row justify-between items-center gap-3">
                      <span className="text-[10px] text-purple-400 italic">
                        🛠️ Sourcing engine matching this RFQ with over 85 active verified suppliers.
                      </span>
                      <div className="flex items-center gap-2 text-xs bg-purple-950/40 border border-purple-900/30 px-3.5 py-1.5 rounded-lg">
                        <RefreshCw className="w-3.5 h-3.5 text-[#a78bfa] animate-spin" />
                        <span className="text-[#a78bfa] font-bold">Desk Status: RFQ Staged & Allocated</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        ) : (
          /* Wizard flow */
          <div className="bg-[#1b0a2f] border border-purple-900/30 rounded-2xl p-6 md:p-8 shadow-2xl relative">
            <div className="absolute top-0 left-0 bg-[#a78bfa] h-1.5 transition-all duration-300 rounded-tl-2xl" style={{ width: `${(step / 4) * 100}%` }}></div>
            
            {/* Steps indicator headers */}
            <div className="grid grid-cols-4 gap-2 mb-8 text-center text-xs text-purple-300 font-semibold uppercase tracking-wider">
              <div className={`pb-2 border-b-2 transition-all ${step >= 1 ? 'border-[#a78bfa] text-white' : 'border-purple-950 text-purple-500'}`}>1. Segment</div>
              <div className={`pb-2 border-b-2 transition-all ${step >= 2 ? 'border-[#a78bfa] text-white' : 'border-purple-950 text-purple-500'}`}>2. Materials</div>
              <div className={`pb-2 border-b-2 transition-all ${step >= 3 ? 'border-[#a78bfa] text-white' : 'border-purple-950 text-purple-500'}`}>3. Logistics</div>
              <div className={`pb-2 border-b-2 transition-all ${step >= 4 ? 'border-[#a78bfa] text-white' : 'border-purple-950 text-purple-500'}`}>4. Receipt</div>
            </div>

            {/* Step 1: Sector & Division Choose */}
            {step === 1 && (
              <div className="flex flex-col gap-6 animate-fadeIn">
                <div className="flex items-start gap-3 bg-violet-950/15 border border-purple-900/40 p-4 rounded-xl">
                  <Info className="w-5 h-5 text-[#a78bfa] shrink-0 mt-0.5" />
                  <div className="text-xs text-purple-200">
                    <p className="font-bold uppercase text-white mb-1">Corporate Segment Matching Instruction:</p>
                    Each sourcing project is routed to the exact technical division managers. Please specify your key division below. If you require multi-sector supplies, choose Customized Business Solutions.
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-4">
                  {/* Sector select */}
                  <div className="flex flex-col gap-3">
                    <label className="text-sm font-bold uppercase tracking-wider text-purple-300 flex items-center gap-1.5">
                      <Building2 className="w-4 h-4 text-[#a78bfa]" /> Select Buying Industry/Sector
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      {sectors.map((sec) => (
                        <button
                          key={sec}
                          onClick={() => setSelectedSector(sec)}
                          className={`p-3 text-xs text-left rounded-xl transition-all border font-semibold ${
                            selectedSector === sec
                              ? 'bg-gradient-to-r from-purple-755 to-indigo-755 border-[#a78bfa] text-white shadow-md'
                              : 'bg-[#120622] border-purple-950 text-purple-200 hover:border-purple-800'
                          }`}
                        >
                          💼 {sec}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Sourcing Division Select */}
                  <div className="flex flex-col gap-3">
                    <label className="text-sm font-bold uppercase tracking-wider text-purple-300">
                      Primary Sourcing Division Allocation
                    </label>
                    <select
                      value={selectedDivision}
                      onChange={(e) => setSelectedDivision(e.target.value)}
                      className="w-full bg-[#120622] border border-purple-900/45 p-3.5 rounded-xl text-sm font-semibold text-white focus:outline-none focus:border-[#a78bfa] focus:ring-1 focus:ring-[#a78bfa]"
                    >
                      {DIVISIONS.map((div) => (
                        <option key={div.id} value={div.id}>
                          {div.title} ({div.subtitle})
                        </option>
                      ))}
                    </select>

                    <div className="mt-4 p-4 rounded-xl bg-[#130725] border border-purple-950 flex gap-4">
                      <img 
                        src={activeDivisionDetails.image} 
                        alt={activeDivisionDetails.title} 
                        className="w-20 h-20 object-cover rounded-lg shrink-0 border border-purple-900/40"
                        referrerPolicy="no-referrer"
                      />
                      <div className="text-xs">
                        <span className="font-bold block text-white uppercase text-[#a78bfa]">{activeDivisionDetails.title}</span>
                        <p className="text-purple-300 mt-1 line-clamp-3">{activeDivisionDetails.description}</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Footer Buttons */}
                <div className="flex justify-end pt-4 mt-4 border-t border-purple-950/60">
                  <button
                    onClick={() => setStep(2)}
                    className="px-6 py-2.5 bg-[#a78bfa] hover:bg-[#c084fc] text-[#110521] text-xs font-bold uppercase tracking-wider rounded-lg flex items-center gap-1 cursor-pointer"
                  >
                    <span>Proceed to Materials</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {/* Step 2: Line Items */}
            {step === 2 && (
              <div className="flex flex-col gap-6 animate-fadeIn">
                <div className="flex flex-col lg:flex-row gap-8">
                  {/* Item builder form */}
                  <div className="w-full lg:w-5/12 bg-[#120622] p-5 rounded-xl border border-purple-950">
                    <h3 className="text-sm font-bold uppercase tracking-wider text-purple-300 mb-4 flex items-center gap-1.5 border-b border-purple-950 pb-2">
                      <Plus className="w-4 h-4 text-[#a78bfa]" /> Add Line Sourcing Spec
                    </h3>
                    <form onSubmit={handleCreateItem} className="flex flex-col gap-4 text-xs">
                      <div className="flex flex-col gap-1.5">
                        <label className="font-semibold text-purple-400">Spec Sub-Category Reference</label>
                        <select
                          value={customItemCategory}
                          onChange={(e) => setCustomItemCategory(e.target.value)}
                          className="bg-[#1b0a2f] border border-purple-900/60 p-2.5 rounded-lg text-white"
                        >
                          <option value="">Default (General)</option>
                          {activeDivisionDetails.categories.map((c) => (
                            <option key={c} value={c}>{c}</option>
                          ))}
                        </select>
                      </div>

                      <div className="flex flex-col gap-1.5">
                        <label className="font-semibold text-purple-400">Detailed Sourcing Specification (e.g. thickness, grade, fabric color)</label>
                        <textarea
                          rows={2}
                          value={customItemDesc}
                          onChange={(e) => setCustomItemDesc(e.target.value)}
                          placeholder="e.g. Copper wiring 4mm heavy duty armored with fire sleeves, or White high-collar aviation uniforms"
                          className="bg-[#1b0a2f] border border-purple-900/60 p-2.5 rounded-lg text-white placeholder-purple-500 focus:outline-none"
                        ></textarea>
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div className="flex flex-col gap-1.5">
                          <label className="font-semibold text-purple-400">Volume Quantity</label>
                          <input
                            type="number"
                            min="1"
                            value={customItemQty}
                            onChange={(e) => setCustomItemQty(Number(e.target.value))}
                            className="bg-[#1b0a2f] border border-purple-900/60 p-2.5 rounded-lg text-white"
                          />
                        </div>
                        <div className="flex flex-col gap-1.5">
                          <label className="font-semibold text-purple-400">Trading Unit</label>
                          <input
                            type="text"
                            value={customItemUnit}
                            onChange={(e) => setCustomItemUnit(e.target.value)}
                            placeholder="Units, Meters, Liters, etc."
                            className="bg-[#1b0a2f] border border-purple-900/60 p-2.5 rounded-lg text-white"
                          />
                        </div>
                      </div>

                      <button
                        type="submit"
                        className="mt-2 w-full py-2.5 bg-purple-700 hover:bg-purple-600 text-white font-semibold rounded-lg uppercase tracking-wider flex items-center justify-center gap-1 cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" /> Add Sourcing Row
                      </button>
                    </form>
                  </div>

                  {/* Active List */}
                  <div className="w-full lg:w-7/12 flex flex-col">
                    <div className="flex justify-between items-center mb-4">
                      <h3 className="text-sm font-bold uppercase tracking-wider text-purple-300">
                        Active RFQ Sourcing Rows ({items.length})
                      </h3>
                      <button 
                        onClick={() => setItems([])}
                        className="text-[10px] text-red-405 hover:text-red-400 uppercase font-semibold cursor-pointer"
                      >
                        Reset Rows
                      </button>
                    </div>

                    {items.length === 0 ? (
                      <div className="flex-1 flex flex-col items-center justify-center py-10 bg-[#120622]/40 rounded-xl border border-dashed border-purple-950">
                        <PackageOpen className="w-12 h-12 text-purple-900/80 mb-3" />
                        <span className="text-xs text-purple-400 text-center px-4">Your current specification sheet is empty. Add at least one row using the builder form on the left.</span>
                      </div>
                    ) : (
                      <div className="flex-1 overflow-x-auto bg-[#120622]/80 border border-purple-950 rounded-xl max-h-80 overflow-y-auto">
                        <table className="w-full text-left border-collapse text-xs">
                          <thead>
                            <tr className="bg-[#1c0c32] text-purple-300 border-b border-purple-900/30">
                              <th className="p-3">Ref Segment</th>
                              <th className="p-3">Requirement Details</th>
                              <th className="p-3 text-right">Volume</th>
                              <th className="p-3 text-center">Action</th>
                            </tr>
                          </thead>
                          <tbody>
                            {items.map((item) => (
                              <tr key={item.id} className="border-b border-purple-950/60 hover:bg-purple-950/30">
                                <td className="p-3 font-mono text-purple-300 font-semibold">{item.category}</td>
                                <td className="p-3 text-white max-w-xs truncate">{item.description}</td>
                                <td className="p-3 text-right text-emerald-450 font-bold">{item.quantity} {item.unit}</td>
                                <td className="p-3 text-center">
                                  <button
                                    onClick={() => handleDeleteItem(item.id)}
                                    className="p-1 text-purple-400 hover:text-red-400 rounded transition-colors cursor-pointer"
                                  >
                                    <Trash2 className="w-4 h-4" />
                                  </button>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}
                  </div>
                </div>

                {/* Footer Buttons */}
                <div className="flex justify-between pt-4 mt-4 border-t border-purple-950/60">
                  <button
                    onClick={() => setStep(1)}
                    className="px-5 py-2.5 bg-purple-950 hover:bg-purple-900 text-purple-300 text-xs font-semibold uppercase tracking-wider rounded-lg flex items-center gap-1 cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    <span>Segment Selection</span>
                  </button>
                  <button
                    onClick={() => {
                      if (items.length === 0) {
                        alert("Please add at least one sourcing block line to continue.");
                        return;
                      }
                      setStep(3);
                    }}
                    className="px-6 py-2.5 bg-[#a78bfa] hover:bg-[#c084fc] text-[#110521] text-xs font-bold uppercase tracking-wider rounded-lg flex items-center gap-1 cursor-pointer"
                  >
                    <span>Proceed to Logistics</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {/* Step 3: Logistics & Sourcing details */}
            {step === 3 && (
              <div className="flex flex-col gap-6 animate-fadeIn">
                <form onSubmit={handleSubmitRfq} className="flex flex-col gap-6 text-xs">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Left fields */}
                    <div className="flex flex-col gap-4">
                      <div className="flex flex-col gap-1.5">
                        <label className="text-purple-300 font-semibold uppercase tracking-wider">Lodge Buying Company Name *</label>
                        <div className="relative">
                          <Building2 className="absolute left-3 top-3 w-4 h-4 text-purple-400" />
                          <input
                            type="text"
                            required
                            value={companyName}
                            onChange={(e) => setCompanyName(e.target.value)}
                            placeholder="e.g. Dupak Tameer Limited d.o.o"
                            className="w-full bg-[#120622] border border-purple-900/60 p-3 pl-10 rounded-lg text-white font-medium"
                          />
                        </div>
                      </div>

                      <div className="flex flex-col gap-1.5">
                        <label className="text-purple-300 font-semibold uppercase tracking-wider">Contact Person Full Name *</label>
                        <div className="relative">
                          <User className="absolute left-3 top-3 w-4 h-4 text-purple-400" />
                          <input
                            type="text"
                            required
                            value={contactName}
                            onChange={(e) => setContactName(e.target.value)}
                            placeholder="e.g. M. Hassan Jahangir"
                            className="w-full bg-[#120622] border border-purple-900/60 p-3 pl-10 rounded-lg text-white font-medium"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div className="flex flex-col gap-1.5">
                          <label className="text-purple-300 font-semibold uppercase tracking-wider">Email Address *</label>
                          <div className="relative">
                            <Mail className="absolute left-3 top-3 w-4 h-4 text-purple-400" />
                            <input
                              type="email"
                              required
                              value={email}
                              onChange={(e) => setEmail(e.target.value)}
                              placeholder="sales@company.com"
                              className="w-full bg-[#120622] border border-purple-900/60 p-3 pl-10 rounded-lg text-white font-medium"
                            />
                          </div>
                        </div>
                        <div className="flex flex-col gap-1.5">
                          <label className="text-purple-300 font-semibold uppercase tracking-wider">Cell Number / Phone</label>
                          <div className="relative">
                            <Phone className="absolute left-3 top-3 w-4 h-4 text-purple-400" />
                            <input
                              type="text"
                              value={phone}
                              onChange={(e) => setPhone(e.target.value)}
                              placeholder="+92 333 XX-XXXXX"
                              className="w-full bg-[#120622] border border-purple-900/60 p-3 pl-10 rounded-lg text-white font-medium"
                            />
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Right logistics fields */}
                    <div className="flex flex-col gap-4">
                      <div className="flex flex-col gap-1.5">
                        <label className="text-purple-300 font-semibold uppercase tracking-wider">Requested Delivery Sourcing Deadline</label>
                        <div className="relative">
                          <Calendar className="absolute left-3 top-3 w-4 h-4 text-purple-400" />
                          <input
                            type="date"
                            value={neededBy}
                            onChange={(e) => setNeededBy(e.target.value)}
                            className="w-full bg-[#120622] border border-purple-900/60 p-3 pl-10 rounded-lg text-white font-medium"
                          />
                        </div>
                      </div>

                      <div className="flex flex-col gap-1.5">
                        <label className="text-purple-300 font-semibold uppercase tracking-wider">Physical Site Delivery Address</label>
                        <div className="relative">
                          <MapPin className="absolute left-3 top-3 w-4 h-4 text-purple-400" />
                          <input
                            type="text"
                            value={deliveryAddress}
                            onChange={(e) => setDeliveryAddress(e.target.value)}
                            placeholder="Plot Address, PECHS, Karachi, Pakistan"
                            className="w-full bg-[#120622] border border-purple-900/60 p-3 pl-10 rounded-lg text-white font-medium"
                          />
                        </div>
                      </div>

                      <div className="flex flex-col gap-1.5">
                        <label className="text-purple-300 font-semibold uppercase tracking-wider">Special Logistics Guidelines or Notes</label>
                        <textarea
                          rows={3}
                          value={additionalDetails}
                          onChange={(e) => setAdditionalDetails(e.target.value)}
                          placeholder="Please note if we require safety logs, physical ISO certs upon entry, or bespoke wooden packing tags for humidity protection during sea cargo dispatch."
                          className="w-full bg-[#120622] border border-purple-900/60 p-3 rounded-lg text-white placeholder-purple-500 focus:outline-none"
                        ></textarea>
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-between items-center pt-4 mt-2 border-t border-purple-950/60">
                    <button
                      type="button"
                      onClick={() => setStep(2)}
                      className="px-5 py-2.5 bg-purple-950 hover:bg-purple-900 text-purple-300 text-xs font-semibold uppercase tracking-wider rounded-lg flex items-center gap-1 cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4" />
                      <span>Back to Sourcing Rows</span>
                    </button>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="px-8 py-3 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 disabled:opacity-60 disabled:cursor-not-allowed text-white text-xs font-bold uppercase tracking-wider rounded-lg flex items-center gap-1.5 shadow-lg shadow-emerald-900/25 cursor-pointer"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          <span>Submitting...</span>
                        </>
                      ) : (
                        <>
                          <CheckCircle2 className="w-4 h-4" />
                          <span>Lodge RFQ for Sourcing Desk Quote</span>
                        </>
                      )}
                    </button>
                  </div>

                  {submitError && (
                    <div className="mt-3 p-3 bg-rose-500/10 border border-rose-500/20 text-rose-300 rounded-lg text-xs flex items-center gap-2.5 animate-fadeIn">
                      <AlertTriangle className="w-5 h-5 shrink-0" />
                      <p>{submitError}</p>
                    </div>
                  )}
                </form>
              </div>
            )}

            {/* Step 4: Submission success receipt */}
            {step === 4 && lastSubmittedId && (
              <div className="flex flex-col items-center text-center py-8 animate-scaleIn select-none">
                <div className="w-16 h-16 bg-emerald-950 text-emerald-400 border border-emerald-500/30 rounded-full flex items-center justify-center mb-6 shadow-inner">
                  <CheckCircle2 className="w-9 h-9" />
                </div>
                
                <span className="text-[10px] bg-purple-950 px-3 py-1 rounded-full text-purple-300 font-mono font-bold tracking-widest mb-1 shadow">
                  LOCKED RFQ CONFIRMED
                </span>
                <h2 className="text-2xl md:text-3xl font-extrabold text-white">
                  Corporate RFQ Staged Successfully
                </h2>
                
                {/* Visual receipt mockup */}
                <div className="my-8 max-w-lg w-full bg-[#110521] border border-purple-900/40 p-6 rounded-2xl relative shadow-2xl text-left text-xs font-sans">
                  {/* barcode lines representation */}
                  <div className="flex justify-between items-center mb-4 pb-4 border-b border-purple-950">
                    <span className="text-[10px] uppercase font-bold text-purple-400 font-mono">VS Sourcing System</span>
                    <span className="text-purple-300 font-mono font-bold">{loggedRfqs.find(r => r.id === lastSubmittedId)?.rfqNumber}</span>
                  </div>

                  <div className="flex flex-col gap-2 pb-4 border-b border-purple-950">
                    <div className="flex justify-between"><span className="text-purple-400 font-medium">Buying Entity:</span><span className="text-white font-bold">{loggedRfqs.find(r => r.id === lastSubmittedId)?.companyName}</span></div>
                    <div className="flex justify-between"><span className="text-purple-400 font-medium">Attn:</span><span className="text-purple-200">{loggedRfqs.find(r => r.id === lastSubmittedId)?.contactName}</span></div>
                    <div className="flex justify-between"><span className="text-purple-400 font-medium font-mono">Delivery Desk Address:</span><span className="text-purple-200 text-right truncate max-w-xs">{loggedRfqs.find(r => r.id === lastSubmittedId)?.deliveryAddress}</span></div>
                    <div className="flex justify-between"><span className="text-purple-400 font-medium">Allocated division:</span><span className="text-purple-300 font-semibold">{loggedRfqs.find(r => r.id === lastSubmittedId)?.division}</span></div>
                  </div>

                  <div className="mt-4">
                    <span className="font-bold uppercase text-[10px] text-purple-400 block mb-2 tracking-wider">Specification summary details</span>
                    <div className="flex flex-col gap-1 bg-black/15 p-2.5 rounded border border-purple-950 font-mono text-[11px]">
                      {loggedRfqs.find(r => r.id === lastSubmittedId)?.items.map((i, id) => (
                        <div key={id} className="flex justify-between text-purple-300">
                          <span>• {i.description}</span>
                          <span className="text-white font-bold">{i.quantity} {i.unit}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 flex flex-col items-center text-center gap-1">
                    <div className="h-6 w-11/12 opacity-80 flex gap-0.5 justify-center">
                      {Array.from({ length: 48 }).map((_, i) => (
                        <div key={i} className="h-full bg-purple-300" style={{ width: i % 3 === 0 ? '1.5px' : i % 5 === 0 ? '3px' : '0.5px' }}></div>
                      ))}
                    </div>
                    <span className="text-[9px] font-mono text-purple-500 uppercase mt-1">ISO 9001 certified global logistics loop</span>
                  </div>
                </div>

                <div className="flex gap-3 justify-center">
                  <button
                    onClick={handleClearForm}
                    className="px-5 py-2.5 bg-purple-950 hover:bg-purple-900 border border-purple-800 text-purple-300 text-xs font-semibold uppercase tracking-wider rounded-lg cursor-pointer"
                  >
                    Raise New Segment Request
                  </button>
                  <button
                    onClick={() => {
                      setActiveTab('logs');
                    }}
                    className="px-5 py-2.5 bg-[#a78bfa] hover:bg-[#c084fc] text-[#110521] text-xs font-bold uppercase tracking-wider rounded-lg flex items-center gap-1 cursor-pointer"
                  >
                    <span>Audit Active RFQ Desk</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
