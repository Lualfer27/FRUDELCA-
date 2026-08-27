import { Leaf, Target, TrendingUp, HandCoins, ShieldCheck } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui";
import { motion } from "motion/react";

const CowDrawing = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className}>
    {/* Head Outline */}
    <path d="M6 10L4 12C3 13 3 15 4 16L7 20C8 21.5 10 22 12 22C14 22 16 21.5 17 20L20 16C21 15 21 13 20 12L18 10" />
    {/* Snout */}
    <ellipse cx="12" cy="18" rx="4" ry="2.5" />
    {/* Nose holes */}
    <circle cx="10.5" cy="17.5" r="0.5" fill="currentColor" />
    <circle cx="13.5" cy="17.5" r="0.5" fill="currentColor" />
    {/* Eyes */}
    <circle cx="9.5" cy="13.5" r="1" fill="currentColor" />
    <circle cx="14.5" cy="13.5" r="1" fill="currentColor" />
    {/* Ears */}
    <path d="M6 10C4 10 2 11 2 13C2 14 3 14 4 14C5.5 14 7 12 7 12" />
    <path d="M18 10C20 10 22 11 22 13C22 14 21 14 20 14C18.5 14 17 12 17 12" />
    {/* Horns */}
    <path d="M7 10C7 8 5.5 5 4 4C6.5 4 9 6.5 10 9" />
    <path d="M17 10C17 8 18.5 5 20 4C17.5 4 15 6.5 14 9" />
    {/* Top of head */}
    <path d="M10 9C10.5 8.5 11.5 8 12 8C12.5 8 13.5 8.5 14 9" />
  </svg>
);

export function LoanProposal() {
  return (
    <div className="space-y-6 relative z-10">
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h2 className="text-4xl font-serif leading-tight text-[#f5f2ed] mb-2">
          Propuesta de Financiación
        </h2>
        <p className="text-[#a67c52]/80 max-w-2xl text-sm leading-relaxed">
          Detalles de la solicitud de crédito orientada a la expansión y sostenibilidad del proyecto ganadero.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          <Card className="bg-[#141210] border-[#a67c52]/30 relative overflow-hidden h-full shadow-[0_0_30px_rgba(166,124,82,0.1)] hover:border-[#a67c52]/60 transition-colors">
            {/* Cinematic Cattle Background */}
            <div className="absolute inset-0 bg-[url('/assets/images/cattle_background_1787796220222.jpg')] bg-cover bg-center opacity-[0.15] mix-blend-screen scale-105" />
            
            {/* Gradient Overlay for text readability */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#141210] via-[#141210]/90 to-[#141210]/50" />
            
            <CardContent className="p-6 flex flex-row items-center justify-between h-full relative z-10">
              <div className="flex flex-col text-left">
                <h3 className="text-[10px] uppercase tracking-[0.2em] text-[#a67c52] font-bold mb-2">
                  Monto Solicitado
                </h3>
                <p className="text-3xl md:text-4xl font-serif text-white drop-shadow-lg leading-none mb-1">
                  $3.000 <span className="text-xl md:text-2xl text-[#f5f2ed]/80 font-sans tracking-tight">Millones</span>
                </p>
                <p className="text-xs text-[#f5f2ed]/60 uppercase tracking-widest font-medium">
                  Pesos Colombianos (COP)
                </p>
              </div>
              <div className="w-14 h-14 rounded-full bg-[#1a1614]/80 border border-[#a67c52]/50 flex flex-shrink-0 items-center justify-center backdrop-blur-sm shadow-xl text-[#a67c52] ml-4">
                <HandCoins className="w-6 h-6" />
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <Card className="bg-[#141210] border-[#2d4a3e]/30 relative overflow-hidden h-full shadow-[0_0_30px_rgba(45,74,62,0.1)] hover:border-[#2d4a3e]/60 transition-colors group">
            {/* Abstract drawing background */}
            <div className="absolute -right-8 -bottom-8 opacity-[0.03] group-hover:opacity-[0.08] transition-opacity duration-700 pointer-events-none text-[#2d4a3e]">
              <CowDrawing className="w-48 h-48" />
            </div>

            <CardContent className="p-6 flex flex-row items-center justify-between h-full relative z-10">
              <div className="flex flex-col text-left">
                <h3 className="text-[10px] uppercase tracking-[0.2em] text-[#2d4a3e] font-bold mb-2">
                  Capacidad Operativa Inicial
                </h3>
                <p className="text-3xl md:text-4xl font-serif text-white drop-shadow-lg leading-none mb-1">
                  5.000 <span className="text-xl md:text-2xl text-[#f5f2ed]/80 font-sans tracking-tight">Cabezas</span>
                </p>
                <p className="text-xs text-[#f5f2ed]/60 uppercase tracking-widest font-medium">
                  Inventario Inicial
                </p>
              </div>
              <div className="w-14 h-14 rounded-full bg-[#1a1614]/80 border border-[#2d4a3e]/50 flex flex-shrink-0 items-center justify-center backdrop-blur-sm shadow-xl text-[#2d4a3e] ml-4 group-hover:scale-110 transition-transform duration-500">
                <CowDrawing className="w-6 h-6" />
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="lg:col-span-2"
        >
          <Card className="h-full border-[#a67c52]/10 bg-[#1a1614]/80">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-[#a67c52]">
                <Target className="w-5 h-5" />
                Objetivo Estratégico
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-[#f5f2ed]/80 leading-relaxed text-sm">
                El objetivo principal de esta financiación es <strong>garantizar la continuidad y expansión</strong> de nuestra línea de negocio de compra, engorde y venta de ganado, estableciendo un inventario inicial robusto de 5.000 animales.
              </p>
              <p className="text-[#f5f2ed]/80 leading-relaxed text-sm mt-4">
                Los fondos se destinarán estratégicamente a la adquisición de vientres, mantenimiento óptimo del hato y adecuaciones estructurales del terreno (cercas, acueductos). Nuestra visión está enfocada en <strong>escalar la rentabilidad operativa</strong> y expandir nuestra capacidad ganadera de manera sostenible, integrando prácticas regenerativas que maximizan el valor a largo plazo.
              </p>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <h3 className="text-lg font-serif italic mt-10 mb-4 text-[#f5f2ed]">
          Estructura del Crédito
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <Card className="hover:bg-[#a67c52]/5 transition-colors group">
            <CardContent className="p-6">
              <div className="flex flex-col">
                <span className="text-[10px] uppercase text-[#a67c52]/50 mb-1 group-hover:text-[#a67c52] transition-colors">Periodo de Gracia</span>
                <span className="text-xl font-bold text-[#f5f2ed]">2 Años</span>
                <span className="text-xs text-[#a67c52]/70 mt-1">Para pago a capital</span>
              </div>
            </CardContent>
          </Card>
          <Card className="hover:bg-[#a67c52]/5 transition-colors group">
            <CardContent className="p-6">
              <div className="flex flex-col">
                <span className="text-[10px] uppercase text-[#a67c52]/50 mb-1 group-hover:text-[#a67c52] transition-colors">Destinación</span>
                <span className="text-xl font-bold text-[#f5f2ed]">Ceba y Cría</span>
                <span className="text-xs text-[#a67c52]/70 mt-1">Adecuaciones e Insumos</span>
              </div>
            </CardContent>
          </Card>
          <Card className="hover:bg-[#2d4a3e]/10 transition-colors border-[#2d4a3e]/10 group">
            <CardContent className="p-6">
              <div className="flex flex-col">
                <div className="flex items-center gap-2 mb-1">
                  <ShieldCheck className="w-3 h-3 text-[#2d4a3e]" />
                  <span className="text-[10px] uppercase text-[#2d4a3e]/70 group-hover:text-[#2d4a3e] transition-colors">Impacto Esperado</span>
                </div>
                <span className="text-xl font-bold text-[#f5f2ed]">Expansión del Hato</span>
                <span className="text-xs text-[#2d4a3e]/80 mt-1">Alta Resiliencia Operativa</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </motion.div>
    </div>
  );
}
