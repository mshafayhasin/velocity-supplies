/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Search, Filter, Calendar, User, Clock, ChevronRight, X, Sparkles, BookOpen } from 'lucide-react';
import { BLOGS } from '../data';
import { BlogPost } from '../types';

export default function BlogSection() {
  const [searchTerm, setSearchTerm] = React.useState<string>('');
  const [selectedCategory, setSelectedCategory] = React.useState<string>('All');
  const [activePost, setActivePost] = React.useState<BlogPost | null>(null);

  const categories = ['All', 'Procurement', 'Branding', 'HVAC', 'Industrial'];

  const filteredBlogs = BLOGS.filter((post) => {
    const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          post.excerpt.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          post.content.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesCategory = selectedCategory === 'All' || post.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <section id="insights-section" className="w-full bg-transparent py-16 px-4 md:px-8 text-white min-h-screen">
      <div className="max-w-7xl mx-auto">
        
        {/* Blog Section Header styling */}
        <div className="text-center mb-12 flex flex-col items-center">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-violet-500/10 border border-violet-500/20 text-xs font-semibold text-violet-400 uppercase tracking-widest mb-4 rounded-full font-mono">
            <BookOpen className="w-3 h-3 text-violet-400" />
            <span>Velocity Knowledge hub</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-white mb-4">
            Industrial Insights & Sourcing Briefs
          </h1>
          <p className="text-slate-300 text-sm max-w-2xl leading-relaxed">
            Stay aligned with current legal guidelines, logistics corridors, material checks, and central energy footprint audits curated by our top field engineers.
          </p>
        </div>

        {/* Filter Controls Bar */}
        <div className="flex flex-col md:flex-row gap-4 justify-between items-center bg-white/5 border border-white/10 p-4 rounded-full mb-8">
          {/* Categories select */}
          <div className="flex flex-wrap gap-1.5 justify-center md:justify-start">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 text-xs font-semibold rounded-full transition-all duration-200 uppercase tracking-wider cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-violet-600 text-white shadow-md border border-violet-500/20'
                    : 'text-slate-300 hover:text-white hover:bg-white/5 border border-transparent'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search bar */}
          <div className="relative w-full md:w-80">
            <Search className="absolute left-4 top-3.5 w-4 h-4 text-slate-400" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search sourcing briefs..."
              className="w-full bg-white/5 text-xs font-medium text-white pl-11 pr-4 py-3 rounded-full border border-white/10 focus:outline-none focus:border-violet-500 placeholder-slate-500"
            />
          </div>
        </div>

        {filteredBlogs.length === 0 ? (
          <div className="text-center py-20 bg-white/5 border border-dashed border-white/10 rounded-xl">
            <Filter className="w-12 h-12 text-violet-500/40 mx-auto mb-4 animate-bounce" />
            <p className="text-slate-200 font-bold">No sourcing briefs found for current parameters.</p>
            <p className="text-xs text-slate-400 mt-1">Try resetting the categories or search parameters to discover other reports.</p>
            <button
              onClick={() => { setSearchTerm(''); setSelectedCategory('All'); }}
              className="mt-4 px-5 py-2.5 bg-violet-600 text-xs text-white font-bold rounded-full uppercase tracking-wider transition-colors cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          /* Grid of Blog Posts */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredBlogs.map((post) => (
              <article 
                key={post.id} 
                onClick={() => setActivePost(post)}
                className="glass-card border border-white/10 rounded-2xl overflow-hidden shadow-xl hover:border-violet-500/30 transition-all group duration-300 cursor-pointer flex flex-col h-full"
              >
                {/* Header Image */}
                <div className="relative aspect-video overflow-hidden">
                  <div className="absolute top-3 left-3 z-10 text-[10px] bg-violet-950/90 text-violet-200 border border-violet-800/40 px-2.5 py-1 rounded-full font-bold uppercase tracking-widest font-mono">
                    {post.category}
                  </div>
                  <img 
                    src={post.imageUrl} 
                    alt={post.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0d041c] via-transparent to-transparent"></div>
                </div>

                {/* Body Details */}
                <div className="p-6 flex flex-col flex-1">
                  <div className="flex gap-4 items-center text-xs text-slate-400 mb-3 font-mono">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-violet-400" /> {post.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-violet-400" /> {post.readTime}
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-white mb-2 leading-snug group-hover:text-violet-300 duration-200 transition-colors uppercase">
                    {post.title}
                  </h3>

                  <p className="text-slate-400 leading-relaxed mb-6 flex-1 text-xs">
                    {post.excerpt}
                  </p>

                  <div className="flex items-center justify-between pt-4 border-t border-white/5 mt-auto">
                    <div className="flex items-center gap-2">
                      <img 
                        src={post.author.avatar} 
                        alt={post.author.name} 
                        className="w-8 h-8 rounded-full border border-white/10"
                        referrerPolicy="no-referrer"
                      />
                      <div className="text-left font-sans">
                        <span className="text-xs font-bold block text-white">{post.author.name}</span>
                        <span className="text-[10px] text-slate-400 block">{post.author.role}</span>
                      </div>
                    </div>
                    <span className="text-xs text-violet-400 group-hover:translate-x-1 duration-200 transition-all font-bold uppercase tracking-wider flex items-center gap-1 font-mono">
                      Read Report <ChevronRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Detailed Modal Overlay */}
        {activePost && (
          <div className="fixed inset-0 z-50 bg-[#0d041c]/80 backdrop-blur-md flex items-center justify-center p-4">
            <div className="glass-card border border-white/15 rounded-2xl w-full max-w-3xl max-h-[85vh] overflow-y-auto shadow-2xl relative custom-scrollbar">
              
              {/* Close Button */}
              <button
                onClick={() => setActivePost(null)}
                className="absolute top-4 right-4 z-10 w-9 h-9 flex items-center justify-center bg-white/5 border border-white/10 hover:bg-white/10 rounded-full text-slate-300 hover:text-white cursor-pointer transition-all"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Banner */}
              <div className="relative h-64 md:h-80 w-full overflow-hidden">
                <img 
                  src={activePost.imageUrl} 
                  alt={activePost.title} 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0d041c] via-[#0d041c]/50 to-transparent"></div>
                <div className="absolute bottom-6 left-6 pr-12">
                  <span className="text-xs bg-violet-950/80 px-3 py-1 border border-violet-500/20 rounded-full font-bold uppercase tracking-widest text-[#c084fc] font-mono">
                    {activePost.category}
                  </span>
                  <h2 className="text-xl md:text-3xl font-extrabold text-white mt-3 leading-tight leading-snug">
                    {activePost.title}
                  </h2>
                </div>
              </div>

              {/* Body */}
              <div className="p-6 md:p-8">
                {/* Meta details */}
                <div className="flex flex-wrap gap-6 items-center text-xs text-slate-400 pb-5 border-b border-white/5 mb-6 font-mono">
                  <div className="flex items-center gap-2">
                    <img 
                      src={activePost.author.avatar} 
                      alt={activePost.author.name} 
                      className="w-9 h-9 rounded-full border border-white/10"
                      referrerPolicy="no-referrer"
                    />
                    <div className="text-left font-sans">
                      <span className="font-bold text-white block">{activePost.author.name}</span>
                      <span className="text-[10px] text-slate-500 block">{activePost.author.role}</span>
                    </div>
                  </div>
                  <span className="text-white/5">|</span>
                  <span className="flex items-center gap-1.5 font-medium">
                    <Calendar className="w-4 h-4 text-violet-400" /> {activePost.date}
                  </span>
                  <span className="text-white/5">|</span>
                  <span className="flex items-center gap-1.5 font-medium">
                    <Clock className="w-4 h-4 text-violet-400" /> {activePost.readTime}
                  </span>
                </div>

                {/* Real-Markdown simulation with customized typography */}
                <div className="text-slate-200 text-sm md:text-base leading-relaxed flex flex-col gap-5">
                  {activePost.content.split('\n\n').map((paragraph, index) => {
                    if (paragraph.startsWith('###')) {
                      return (
                        <h4 key={index} className="text-sm font-bold text-white tracking-tight mt-4 pt-2 border-b border-white/5 pb-1 uppercase text-violet-400 font-mono">
                          {paragraph.replace('###', '').trim()}
                        </h4>
                      );
                    }
                    if (paragraph.includes('1.')) {
                      return (
                        <ul key={index} className="list-decimal pl-6 flex flex-col gap-1.5 text-sm my-2 text-slate-400">
                          {paragraph.split('\n').map((li, idx) => (
                            <li key={idx}>
                              {li.replace(/^\d+\.\s*/, '').trim()}
                            </li>
                          ))}
                        </ul>
                      );
                    }
                    return (
                      <p key={index} className="text-slate-300 leading-relaxed text-xs md:text-sm">
                        {paragraph}
                      </p>
                    );
                  })}
                </div>

                {/* Article Tags */}
                <div className="mt-8 pt-6 border-t border-white/5 flex flex-wrap gap-2 font-mono">
                  <span className="text-xs text-slate-400 font-bold uppercase tracking-wider block mr-2 self-center">Report Tags:</span>
                  {activePost.tags.map((tg) => (
                    <span key={tg} className="text-[10px] uppercase font-bold tracking-wider bg-white/5 border border-white/10 px-2.5 py-1 rounded text-[#c084fc]">
                      #{tg}
                    </span>
                  ))}
                </div>

                {/* Internal disclaimer */}
                <div className="mt-8 p-4 rounded-xl bg-violet-950/20 border border-violet-500/20 flex gap-3 text-xs text-slate-305">
                  <Sparkles className="w-5 h-5 text-violet-400 shrink-0" />
                  <p>
                    All strategic material advice and safety compliance references are verified under international standard constraints. For legal procurement evaluations, please contact our Karachi headquarters.
                  </p>
                </div>
              </div>

            </div>
          </div>
        )}

      </div>
    </section>
  );
}
