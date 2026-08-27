import { Leaf, Sprout, Sun, Droplets, Target, ShieldCheck } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui";
import { motion } from "motion/react";

export function Sustainability() {
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 50 } }
  };

  return (
    <div className="space-y-8 relative z-10 pb-12">
      <div className="mb-8 relative">
        <motion.h2 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-4xl font-serif leading-tight text-[#f5f2ed] mb-2"
        >
          Impacto Regenerativo
        </motion.h2>
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-[#a67c52]/80 max-w-2xl text-sm leading-relaxed"
        >
          El proyecto integra modelos de sostenibilidad y biotecnología que aseguran el valor de mercado a largo plazo, transformando la ganadería tradicional en un ecosistema resiliente.
        </motion.p>
      </div>

      {/* Hero Stats */}
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="grid grid-cols-2 md:grid-cols-4 gap-4"
      >
        <motion.div variants={itemVariants} className="bg-[#1a1614] border border-[#a67c52]/20 rounded-xl p-4 text-center hover:bg-[#a67c52]/5 transition-colors shadow-lg">
          <div className="text-3xl font-serif text-[#a67c52] mb-1">+40%</div>
          <div className="text-[10px] uppercase tracking-widest text-[#f5f2ed]/70">Captura de Carbono</div>
        </motion.div>
        <motion.div variants={itemVariants} className="bg-[#1a1614] border border-[#2d4a3e]/30 rounded-xl p-4 text-center hover:bg-[#2d4a3e]/10 transition-colors shadow-lg">
          <div className="text-3xl font-serif text-[#2d4a3e] mb-1">-60%</div>
          <div className="text-[10px] uppercase tracking-widest text-[#f5f2ed]/70">Insumos Externos</div>
        </motion.div>
        <motion.div variants={itemVariants} className="bg-[#1a1614] border border-[#a67c52]/20 rounded-xl p-4 text-center hover:bg-[#a67c52]/5 transition-colors shadow-lg">
          <div className="text-3xl font-serif text-[#a67c52] mb-1">100%</div>
          <div className="text-[10px] uppercase tracking-widest text-[#f5f2ed]/70">Trazabilidad</div>
        </motion.div>
        <motion.div variants={itemVariants} className="bg-[#1a1614] border border-[#2d4a3e]/30 rounded-xl p-4 text-center hover:bg-[#2d4a3e]/10 transition-colors shadow-lg">
          <div className="text-3xl font-serif text-[#2d4a3e] mb-1">x2.5</div>
          <div className="text-[10px] uppercase tracking-widest text-[#f5f2ed]/70">Carga Animal / Ha</div>
        </motion.div>
      </motion.div>

      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="grid grid-cols-1 md:grid-cols-2 gap-6"
      >
        <motion.div variants={itemVariants} whileHover={{ scale: 1.02 }} className="transition-transform">
          <Card className="h-full bg-gradient-to-br from-[#1a1614] to-[#141210]">
            <CardHeader>
              <CardTitle className="flex items-center gap-3">
                <div className="p-2 bg-[#2d4a3e]/20 rounded-lg">
                  <Sprout className="w-5 h-5 text-[#2d4a3e]" />
                </div>
                Pastoreo Racional Voisin (PRV)
              </CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col h-[calc(100%-76px)]">
              <p className="text-[#f5f2ed]/70 text-sm leading-relaxed mb-6">
                Rotación estratégica del ganado para permitir la recuperación óptima de las pasturas. Incrementa la carga animal por hectárea y fomenta la biodiversidad del suelo.
              </p>
              <div className="space-y-2 mt-auto">
                <div className="flex justify-between text-[10px] uppercase tracking-widest text-[#a67c52]">
                  <span>Recuperación de Pastos</span>
                  <span>Alta</span>
                </div>
                <div className="w-full bg-[#0f0e0d] rounded-full h-1.5 border border-[#a67c52]/10 overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    whileInView={{ width: "85%" }}
                    transition={{ duration: 1, delay: 0.2 }}
                    className="bg-[#2d4a3e] h-full rounded-full"
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div variants={itemVariants} whileHover={{ scale: 1.02 }} className="transition-transform">
          <Card className="h-full bg-gradient-to-br from-[#1a1614] to-[#141210]">
            <CardHeader>
              <CardTitle className="flex items-center gap-3">
                <div className="p-2 bg-[#2d4a3e]/20 rounded-lg">
                  <Leaf className="w-5 h-5 text-[#2d4a3e]" />
                </div>
                Sistemas Silvopastoriles
              </CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col h-[calc(100%-76px)]">
              <p className="text-[#f5f2ed]/70 text-sm leading-relaxed mb-6">
                Integración de árboles en áreas de pastoreo. Reduce el estrés calórico del ganado, mejorando la conversión alimenticia y capturando carbono significativamente.
              </p>
              <div className="space-y-2 mt-auto">
                <div className="flex justify-between text-[10px] uppercase tracking-widest text-[#a67c52]">
                  <span>Bienestar Animal (Sombra)</span>
                  <span>Óptimo</span>
                </div>
                <div className="w-full bg-[#0f0e0d] rounded-full h-1.5 border border-[#a67c52]/10 overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    whileInView={{ width: "92%" }}
                    transition={{ duration: 1, delay: 0.4 }}
                    className="bg-[#2d4a3e] h-full rounded-full"
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div variants={itemVariants} whileHover={{ scale: 1.02 }} className="transition-transform">
          <Card className="h-full bg-gradient-to-br from-[#1a1614] to-[#141210]">
            <CardHeader>
              <CardTitle className="flex items-center gap-3">
                <div className="p-2 bg-[#a67c52]/20 rounded-lg">
                  <Droplets className="w-5 h-5 text-[#a67c52]" />
                </div>
                Gestión Eficiente del Agua
              </CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col h-[calc(100%-76px)]">
              <p className="text-[#f5f2ed]/70 text-sm leading-relaxed mb-6">
                Acueductos ganaderos y bebederos estratégicos para proteger fuentes hídricas naturales, evitando la erosión y la contaminación directa de cuerpos de agua.
              </p>
              <div className="space-y-2 mt-auto">
                <div className="flex justify-between text-[10px] uppercase tracking-widest text-[#a67c52]">
                  <span>Protección Hídrica</span>
                  <span>95%</span>
                </div>
                <div className="w-full bg-[#0f0e0d] rounded-full h-1.5 border border-[#a67c52]/10 overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    whileInView={{ width: "95%" }}
                    transition={{ duration: 1, delay: 0.6 }}
                    className="bg-[#a67c52] h-full rounded-full"
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div variants={itemVariants} whileHover={{ scale: 1.02 }} className="transition-transform">
          <Card className="h-full bg-gradient-to-br from-[#1a1614] to-[#141210]">
            <CardHeader>
              <CardTitle className="flex items-center gap-3">
                <div className="p-2 bg-[#a67c52]/20 rounded-lg">
                  <Sun className="w-5 h-5 text-[#a67c52]" />
                </div>
                Infraestructura Renovable
              </CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col h-[calc(100%-76px)]">
              <p className="text-[#f5f2ed]/70 text-sm leading-relaxed mb-6">
                Uso de bombeo solar para distribución de agua y cercas eléctricas solares, reduciendo drásticamente costos operativos y dependencia fósil.
              </p>
              <div className="space-y-2 mt-auto">
                <div className="flex justify-between text-[10px] uppercase tracking-widest text-[#a67c52]">
                  <span>Autonomía Energética</span>
                  <span>100%</span>
                </div>
                <div className="w-full bg-[#0f0e0d] rounded-full h-1.5 border border-[#a67c52]/10 overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    whileInView={{ width: "100%" }}
                    transition={{ duration: 1, delay: 0.8 }}
                    className="bg-[#a67c52] h-full rounded-full"
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </motion.div>

      {/* Bottom Summary Banner */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mt-8 bg-gradient-to-r from-[#2d4a3e]/20 via-[#1a1614] to-[#a67c52]/10 border border-[#2d4a3e]/30 rounded-xl p-6 flex flex-col md:flex-row items-center justify-between gap-6 shadow-2xl"
      >
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-[#2d4a3e] rounded-full flex items-center justify-center shrink-0 shadow-[0_0_15px_rgba(45,74,62,0.5)]">
            <ShieldCheck className="w-6 h-6 text-[#f5f2ed]" />
          </div>
          <div>
            <h3 className="text-lg font-serif text-[#f5f2ed] mb-1">Modelo de Alta Resiliencia</h3>
            <p className="text-[#a67c52]/80 text-xs leading-relaxed max-w-lg">
              Al priorizar la biología del suelo y el bienestar animal, el proyecto minimiza riesgos climáticos, asegura primas de precio por sostenibilidad (bonos de carbono, sellos verdes) y estabiliza el flujo de caja a largo plazo.
            </p>
          </div>
        </div>
        <Target className="w-16 h-16 text-[#a67c52]/20 shrink-0 hidden md:block" />
      </motion.div>
    </div>
  );
}
