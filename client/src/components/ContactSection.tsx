/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { 
  Phone, Mail, MapPin, Clock, MessageSquare, Send, CheckCircle, 
  Trash2, ShieldCheck, Landmark, Globe, HelpCircle, Eye, Loader2, AlertTriangle
} from 'lucide-react';
import { OFFICE_CONTACT_INFO } from '../data';
import { ContactMessage } from '../types';
import { apiPost } from './services/api';

export default function ContactSection() {
  const [messages, setMessages] = React.useState<ContactMessage[]>([]);
  const [name, setName] = React.useState<string>('');
  const [email, setEmail] = React.useState<string>('');
  const [phone, setPhone] = React.useState<string>('');
  const [subject, setSubject] = React.useState<string>('Electrical & Hardware Procurement');
  const [msgText, setMsgText] = React.useState<string>('');
  
  const [submittedId, setSubmittedId] = React.useState<string | null>(null);
  const [showLedger, setShowLedger] = React.useState<boolean>(false);
  const [isSubmitting, setIsSubmitting] = React.useState<boolean>(false);
  const [submitError, setSubmitError] = React.useState<string | null>(null);

  // Session-only log of tickets submitted in this browser session (for the "Active Tickets" ledger view).
  // This is just a local UI convenience now — the source of truth lives in the database.
  React.useEffect(() => {
    try {
      const stored = sessionStorage.getItem('velocity_tickets_session');
      if (stored) {
        setMessages(JSON.parse(stored));
      }
    } catch (e) {
      console.warn("Session ticket retrieval failing", e);
    }
  }, []);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !msgText.trim()) return;

    setIsSubmitting(true);
    setSubmitError(null);

    try {
      // Backend generates ticketId, createdAt, and status — we just send the form fields.
      const created = await apiPost<{
        ticketId: string;
        name: string;
        email: string;
        phone: string;
        subject: string;
        message: string;
        status: 'Received' | 'Assigned' | 'Processing';
        createdAt: string;
      }>('/api/contact', {
        name: name.trim(),
        email: email.trim(),
        phone: phone.trim() || 'N/A',
        subject,
        message: msgText.trim(),
      });

      const newMsg: ContactMessage = {
        id: created.ticketId,
        name: created.name,
        email: created.email,
        phone: created.phone,
        subject: created.subject,
        message: created.message,
        createdAt: new Date(created.createdAt).toLocaleString(),
        status: created.status,
      };

      const updated = [newMsg, ...messages];
      setMessages(updated);
      try {
        sessionStorage.setItem('velocity_tickets_session', JSON.stringify(updated));
      } catch (err) {
        console.error(err);
      }

      setSubmittedId(newMsg.id);

      // Clear inputs
      setName('');
      setEmail('');
      setPhone('');
      setMsgText('');

      setTimeout(() => {
        setSubmittedId(null);
      }, 5500);
    } catch (err: any) {
      setSubmitError(err?.message || 'Could not send your message. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClearTickets = () => {
    sessionStorage.removeItem('velocity_tickets_session');
    setMessages([]);
    setShowLedger(false);
  };

  const subCategories = [
    'Electrical & Hardware Procurement',
    'HVAC Solutions & Custom Ducts Layouts',
    'Industrial Maintenance & Sourcing Logistics',
    'Velocity Stitch - Bulk Uniform Stitching',
    'Velocity Giveaways - Corporate hampers',
    'Event Setup & Spatial Media Solutions'
  ];

  return (
    <section id="contact-us-page" className="w-full bg-transparent py-16 px-4 md:px-8 text-white min-h-screen">
      <div className="max-w-7xl mx-auto">
        
        {/* Dynamic header */}
        <div className="text-center mb-12 flex flex-col items-center">
          <div className="inline-flex items-center gap-1 px-3 py-1 bg-violet-500/10 border border-violet-500/20 text-xs font-semibold uppercase tracking-widest text-violet-400 mb-4 rounded-full font-mono">
            <MessageSquare className="w-3.5 h-3.5" />
            <span>24/7 client desk channel</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-white mb-4">
            Connect With Velocity Desk
          </h1>
          <p className="text-slate-300 text-sm max-w-2xl leading-relaxed">
            Our priority account executives are active. Submit any general inquiries, specifications, drawings or contract queries for rapid processing.
          </p>
        </div>

        {/* Outer Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left panel: Info cells, hours, maps */}
          <div className="col-span-1 lg:col-span-5 flex flex-col gap-6">
            
            {/* Quick Cards */}
            <div className="glass-card border border-white/10 rounded-2xl p-6 shadow-xl flex flex-col gap-5">
              <h3 className="text-base font-bold uppercase tracking-wider text-white border-b border-white/5 pb-2 flex items-center gap-2">
                <Landmark className="w-4.5 h-4.5 text-violet-400" />
                Karachi HQ Credentials
              </h3>
              
              <div className="flex gap-4 items-start font-sans">
                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center shrink-0 border border-white/10">
                  <MapPin className="text-violet-400 w-5 h-5" />
                </div>
                <div className="text-left font-sans">
                  <span className="text-[10px] text-slate-400 font-bold uppercase block tracking-wider mb-0.5">Physical Office Address</span>
                  <p className="text-sm text-slate-205">{OFFICE_CONTACT_INFO.address}</p>
                </div>
              </div>

              <div className="flex gap-4 items-start font-sans">
                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center shrink-0 border border-white/10">
                  <Phone className="text-violet-400 w-5 h-5" />
                </div>
                <div className="text-left font-sans">
                  <span className="text-[10px] text-slate-400 font-bold uppercase block tracking-wider mb-0.5">Commercial Help Desk</span>
                  <a href={`tel:${OFFICE_CONTACT_INFO.phone}`} className="text-sm text-violet-300 hover:text-[#c084fc] transition-colors">{OFFICE_CONTACT_INFO.phone}</a>
                </div>
              </div>

              <div className="flex gap-4 items-start font-sans">
                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center shrink-0 border border-white/10">
                  <Mail className="text-violet-400 w-5 h-5" />
                </div>
                <div className="text-left flex flex-col font-sans">
                  <span className="text-[10px] text-slate-400 font-bold uppercase block tracking-wider mb-0.5">Sales & General Mail Inbox</span>
                  <a href={`mailto:${OFFICE_CONTACT_INFO.salesEmail}`} className="text-sm text-violet-300 hover:text-[#c084fc] transition-colors">{OFFICE_CONTACT_INFO.salesEmail}</a>
                  <a href={`mailto:${OFFICE_CONTACT_INFO.infoEmail}`} className="text-sm text-slate-300 hover:text-[#c084fc] transition-colors mt-0.5">{OFFICE_CONTACT_INFO.infoEmail}</a>
                </div>
              </div>

              <div className="flex gap-4 items-start font-sans">
                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center shrink-0 border border-white/10">
                  <Clock className="text-violet-400 w-5 h-5" />
                </div>
                <div className="text-left font-sans">
                  <span className="text-[10px] text-slate-400 font-bold uppercase block tracking-wider mb-0.5">Standard Trading Hours</span>
                  <p className="text-xs text-slate-305 font-medium">{OFFICE_CONTACT_INFO.hours}</p>
                </div>
              </div>
            </div>

            {/* Google map iframe wrapper exactly from slide P.E.C.H.S layout */}
            <div className="glass-card border border-white/10 rounded-2xl overflow-hidden p-1.5 shadow-xl">
              <div className="p-3 bg-white/5 flex items-center justify-between">
                <span className="text-xs font-bold text-violet-400 uppercase">Map Placement: Karachi PECHS Area</span>
                <span className="text-[9px] uppercase font-mono px-2 py-0.5 bg-[#0d041c] border border-violet-900 text-violet-400 rounded-full">Secure SSL</span>
              </div>
              <iframe
                title="Velocity Supplies Office Location PECHS"
                src={OFFICE_CONTACT_INFO.googleMapEmbedUrl}
                width="100%"
                height="240"
                style={{ border: '0' }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="opacity-90 grayscale-10 hover:grayscale-0 transition-all rounded-xl"
              ></iframe>
            </div>
          </div>

          {/* Right Panel: Active Contact form & Inquiry Log ledger */}
          <div className="col-span-1 lg:col-span-7 flex flex-col gap-6">
            
            {/* Forms block */}
            <div className="glass-card border border-white/10 rounded-2xl p-6 md:p-8 shadow-xl">
              <div className="flex justify-between items-center mb-6 pb-2.5 border-b border-white/5">
                <h3 className="text-base font-bold uppercase tracking-wider text-white">
                  Corporate Inquiry Client Form
                </h3>
                {messages.length > 0 && (
                  <button
                    onClick={() => setShowLedger(!showLedger)}
                    className="text-xs text-violet-405 hover:underline flex items-center gap-1 cursor-pointer font-bold"
                  >
                    <Eye className="w-4 h-4" />
                    <span>{showLedger ? "Hide" : "Show"} Active Tickets ({messages.length})</span>
                  </button>
                )}
              </div>

              <form onSubmit={handleSendMessage} className="flex flex-col gap-4 text-xs font-medium">
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-slate-300 font-bold uppercase tracking-wider">Your Full Name *</label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. M. Hassan Jahangir"
                      className="w-full glass-input p-3"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-slate-300 font-bold uppercase tracking-wider">Corporate Email Address *</label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="client@corporate.pk"
                      className="w-full glass-input p-3"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-slate-300 font-bold uppercase tracking-wider">Mobile Number</label>
                    <input
                      type="text"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+92 333 XX-XXXXX"
                      className="w-full glass-input p-3"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-slate-300 font-bold uppercase tracking-wider">Sourcing division</label>
                    <select
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      className="w-full glass-input p-3 font-semibold text-white focus:outline-none"
                    >
                      {subCategories.map((sub) => (
                        <option key={sub} value={sub} className="bg-[#130725] text-white">{sub}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-slate-300 font-bold uppercase tracking-wider">Detailed Specifications & Sourcing Requirements *</label>
                  <textarea
                    rows={4}
                    required
                    value={msgText}
                    onChange={(e) => setMsgText(e.target.value)}
                    placeholder="Describe material dimensions, target standard criteria, shipping urgency dates, or uniform stitching profiles."
                    className="w-full glass-input p-3 placeholder-slate-500 focus:outline-none"
                  ></textarea>
                </div>

                <div className="mt-2 flex flex-col sm:flex-row justify-between items-center gap-3">
                  <div className="flex items-center gap-2 text-[10px] text-slate-400">
                    <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>Your data is securely transmitted to our sourcing desk.</span>
                  </div>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="px-6 py-3 bg-violet-600 hover:bg-violet-550 disabled:opacity-60 disabled:cursor-not-allowed text-white font-bold uppercase tracking-wider rounded-lg flex items-center gap-1.5 cursor-pointer shadow-lg shadow-violet-955/35 transition-all"
                  >
                    {isSubmitting ? (
                      <>
                        <span>Sending...</span>
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      </>
                    ) : (
                      <>
                        <span>Send Message Ticket</span>
                        <Send className="w-3.5 h-3.5" />
                      </>
                    )}
                  </button>
                </div>

                {submitError && (
                  <div className="mt-2 p-3 bg-rose-500/10 border border-rose-500/20 text-rose-300 rounded-lg text-xs flex items-center gap-2.5 animate-fadeIn">
                    <AlertTriangle className="w-5 h-5 shrink-0" />
                    <p>{submitError}</p>
                  </div>
                )}

                {submittedId && (
                  <div className="mt-4 p-3 bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 rounded-lg text-xs flex items-center gap-2.5 animate-fadeIn">
                    <CheckCircle className="w-5 h-5 shrink-0" />
                    <div>
                      <p className="font-bold">Message Submitted Successfully!</p>
                      <p className="text-[10px] text-emerald-400 font-mono mt-0.5">Reference Ticket: {submittedId}. Our Account Directors will call you shortly.</p>
                    </div>
                  </div>
                )}
              </form>
            </div>

            {/* Dynamic Ledger Section (Self-service ticketing check) */}
            {showLedger && messages.length > 0 && (
              <div className="glass-card border border-white/10 rounded-2xl p-6 shadow-2xl animate-scaleIn">
                <div className="flex justify-between items-center mb-4 pb-2 border-b border-white/5">
                  <h4 className="text-xs font-bold uppercase text-slate-300 flex items-center gap-1.5 font-mono">
                    <Globe className="w-3.5 h-3.5 text-violet-400" />
                    Active Inquiries Ledger (This Session)
                  </h4>
                  <button
                    onClick={handleClearTickets}
                    className="text-[10px] text-slate-500 hover:text-rose-450 font-bold uppercase cursor-pointer"
                  >
                    Clear Tickets
                  </button>
                </div>
                
                <div className="flex flex-col gap-3.5 overflow-y-auto max-h-60 custom-scrollbar pr-1">
                  {messages.map((m) => (
                    <div key={m.id} className="bg-white/5 border border-white/10 p-4 rounded-xl text-left">
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <span className="font-bold block text-sm text-white">{m.name}</span>
                          <span className="text-[10px] text-slate-400 font-mono mt-0.5">{m.id} • {m.createdAt}</span>
                        </div>
                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-violet-955/85 text-violet-300 border border-violet-900 uppercase font-semibold font-mono">
                          {m.status}
                        </span>
                      </div>
                      <p className="text-xs text-slate-300 italic mt-2 border-l border-white/10 pl-2">
                        "{m.message}"
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

          </div>

        </div>

      </div>
    </section>
  );
}
