/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { Briefcase, LineChart, Leaf, Menu, X } from "lucide-react";
import { LoanProposal } from "./components/LoanProposal";
import { FinancialProjections } from "./components/FinancialProjections";
import { Sustainability } from "./components/Sustainability";
import { cn } from "./utils";
import cattleBg from "./assets/images/cattle_background_1787796220222.jpg";
import frudelcaLogo from "./logo frudelca.png";

type Tab = "proposal" | "financials" | "sustainability";

export default function App() {
  const [activeTab, setActiveTab] = useState<Tab>("proposal");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const tabs = [
    { id: "proposal", label: "Solicitud de Crédito", icon: Briefcase },
    { id: "financials", label: "Análisis Financiero", icon: LineChart },
    { id: "sustainability", label: "Impacto Regenerativo", icon: Leaf },
  ] as const;

  return (
    <div className="min-h-screen bg-[#0f0e0d] text-[#f5f2ed] font-sans relative overflow-x-hidden">
      
      {/* Abstract Cattle Background Texture */}
      <div 
        className="fixed inset-0 pointer-events-none opacity-[0.06] mix-blend-screen z-0"
        style={{
          backgroundImage: `url(${cattleBg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat'
        }}
      />

      {/* Navbar / Header */}
      <header className="sticky top-0 z-40 w-full bg-[#1a1614] border-b border-[#a67c52]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-3 relative z-10">
              <div className="w-10 h-10 rounded-full overflow-hidden flex items-center justify-center bg-white border border-[#a67c52]/30 shadow-md">
                <img src={frudelcaLogo} alt="Frudelca Logo" className="w-full h-full object-cover" />
              </div>
              <span className="text-xl font-serif tracking-tight font-semibold">
                PROYECTO GANADERO <span className="text-[#a67c52]">REGENERATIVO</span>
              </span>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex space-x-6 text-sm font-medium uppercase tracking-widest text-[#a67c52]/70 relative z-10">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={cn(
                    "flex items-center gap-2 pb-1 transition-colors",
                    activeTab === tab.id
                      ? "text-[#a67c52] border-b border-[#a67c52]"
                      : "hover:text-[#a67c52]"
                  )}
                >
                  {tab.label}
                </button>
              ))}
            </nav>

            <div className="flex items-center gap-4 relative z-10">
              {/* Mobile Menu Toggle */}
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="p-2 md:hidden text-[#a67c52]"
              >
                {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Navigation */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-[#1a1614] border-b border-[#a67c52]/30 relative z-40">
          <div className="px-4 py-3 space-y-3">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => {
                  setActiveTab(tab.id);
                  setIsMobileMenuOpen(false);
                }}
                className={cn(
                  "w-full text-left py-2 text-sm font-medium uppercase tracking-widest transition-colors",
                  activeTab === tab.id
                    ? "text-[#a67c52] border-l-2 border-[#a67c52] pl-2"
                    : "text-[#a67c52]/70 hover:text-[#a67c52]"
                )}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <div className="bg-[#0f0e0d] relative z-10 min-h-screen">
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 relative">
          
          <div className={cn("transition-opacity duration-300", activeTab === "proposal" ? "block" : "hidden")}>
            <LoanProposal />
          </div>
          <div className={cn("transition-opacity duration-300", activeTab === "financials" ? "block" : "hidden")}>
            <FinancialProjections />
          </div>
          <div className={cn("transition-opacity duration-300", activeTab === "sustainability" ? "block" : "hidden")}>
            <Sustainability />
          </div>
          
        </main>
      </div>
    </div>
  );
}
