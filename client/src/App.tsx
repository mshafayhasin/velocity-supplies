/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomeSection from './components/HomeSection';
import AboutSection from './components/AboutSection';
import ServicesSection from './components/ServicesSection';
import ProcurementPortal from './components/ProcurementPortal';
import BlogSection from './components/BlogSection';
import ContactSection from './components/ContactSection';

export default function App() {
  const [currentTab, setCurrentTab] = React.useState<string>('home');

  // Helper renderer to load sections dynamically
  const renderActiveSection = () => {
    switch (currentTab) {
      case 'home':
        return <HomeSection setCurrentTab={setCurrentTab} />;
      case 'about':
        return <AboutSection />;
      case 'services':
        return <ServicesSection setCurrentTab={setCurrentTab} />;
      case 'portal':
        return <ProcurementPortal />;
      case 'blog':
        return <BlogSection />;
      case 'contact':
        return <ContactSection />;
      default:
        return <HomeSection setCurrentTab={setCurrentTab} />;
    }
  };

  return (
    <div className="min-h-screen bg-[#090314] text-slate-100 flex flex-col font-sans selection:bg-violet-600 selection:text-white relative overflow-x-hidden">
      {/* Background Mesh Gradients from purple design theme */}
      <div className="fixed top-[-5%] left-[-10%] w-[600px] h-[600px] bg-violet-600/15 rounded-full blur-[120px] pointer-events-none z-0"></div>
      <div className="fixed top-[40%] right-[-10%] w-[500px] h-[500px] bg-purple-500/10 rounded-full blur-[120px] pointer-events-none z-0"></div>
      <div className="fixed bottom-[-10%] left-[20%] w-[600px] h-[600px] bg-violet-500/10 rounded-full blur-[130px] pointer-events-none z-0"></div>

      {/* Global Navigation Header */}
      <Navbar currentTab={currentTab} setCurrentTab={setCurrentTab} />

      {/* Main Corporate Workspace */}
      <main className="flex-grow relative z-10">
        {renderActiveSection()}
      </main>

      {/* Unified Corporate Footer block */}
      <Footer setCurrentTab={setCurrentTab} />
    </div>
  );
}

