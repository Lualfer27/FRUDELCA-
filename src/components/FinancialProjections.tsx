import { useState } from "react";
import { Area, AreaChart, Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis, Cell, PieChart, Pie } from "recharts";
import { financialData, revenueBreakdown, herdGrowth } from "../data";
import { Card, CardContent, CardHeader, CardTitle } from "./ui";
import { TrendingUp, Activity, BarChart3, PieChart as PieChartIcon } from "lucide-react";
import { cn } from "../utils";

type SubTab = "sales" | "margin" | "fcl" | "breakdown";

export function FinancialProjections() {
  const [activeSubTab, setActiveSubTab] = useState<SubTab>("sales");

  const formatCurrency = (value: number) => 
    new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 }).format(value);

  const subTabs = [
    { id: "sales", label: "Ventas y Utilidad", icon: TrendingUp },
    { id: "breakdown", label: "Composición del Negocio", icon: PieChartIcon },
    { id: "margin", label: "Margen Bruto", icon: BarChart3 },
    { id: "fcl", label: "Flujo de Caja Libre", icon: Activity },
  ] as const;

  const COLORS = ['#a67c52', '#2d4a3e', '#d97706', '#78716c'];

  return (
    <div className="space-y-6 relative z-10">
      <div className="mb-6">
        <h2 className="text-4xl font-serif leading-tight text-[#f5f2ed] mb-2">
          Análisis Financiero
        </h2>
        <p className="text-[#a67c52]/80 max-w-3xl text-sm leading-relaxed">
          Proyecciones de rendimiento económico y viabilidad financiera (2024 - 2035).
          Cifras expresadas en millones de COP.
        </p>
      </div>

      {/* Sub-tabs Navigation */}
      <div className="flex flex-wrap gap-3 pb-2">
        {subTabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeSubTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveSubTab(tab.id)}
              className={cn(
                "flex-1 sm:flex-none flex items-center justify-center gap-2 px-5 py-3 text-xs font-bold uppercase tracking-widest transition-all rounded-lg border shadow-sm",
                isActive
                  ? "bg-[#a67c52] text-[#0f0e0d] border-[#a67c52] shadow-[0_0_15px_rgba(166,124,82,0.2)] scale-[1.02]"
                  : "bg-[#1a1614] text-[#a67c52] border-[#a67c52]/20 hover:bg-[#a67c52]/10 hover:border-[#a67c52]/50 hover:scale-[1.02]"
              )}
            >
              <Icon className="w-4 h-4" />
              {tab.label}
            </button>
          );
        })}
      </div>

      <div className="mt-6">
        {activeSubTab === "sales" && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-in fade-in duration-500">
            <Card className="col-span-1 lg:col-span-2 relative overflow-hidden">
              <div className="absolute inset-0 opacity-10 bg-[url('/assets/images/cattle_background_1787796220222.jpg')] bg-cover bg-center pointer-events-none mix-blend-screen" />
              <CardHeader className="relative z-10">
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-[#a67c52]" />
                  Proyección de Ventas y Utilidad Neta
                </CardTitle>
              </CardHeader>
              <CardContent className="relative z-10">
                <div className="h-[400px] w-full mt-4">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={financialData} margin={{ top: 10, right: 30, left: 20, bottom: 0 }}>
                      <defs>
                        <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#a67c52" stopOpacity={0.3} />
                          <stop offset="95%" stopColor="#a67c52" stopOpacity={0} />
                        </linearGradient>
                        <linearGradient id="colorNet" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#2d4a3e" stopOpacity={0.3} />
                          <stop offset="95%" stopColor="#2d4a3e" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <XAxis dataKey="year" stroke="#a67c52" tick={{ fill: '#a67c52' }} />
                      <YAxis stroke="#a67c52" tick={{ fill: '#a67c52' }} tickFormatter={(value) => `$${value / 1000}k`} />
                      <CartesianGrid strokeDasharray="3 3" stroke="#a67c52" strokeOpacity={0.15} vertical={false} />
                      <Tooltip 
                        formatter={(value: number, name: string) => [formatCurrency(value), name]}
                        contentStyle={{ backgroundColor: '#1a1614', border: '1px solid rgba(166,124,82,0.2)', borderRadius: '8px', color: '#f5f2ed' }}
                      />
                      <Legend wrapperStyle={{ color: '#a67c52' }} />
                      <Area 
                        type="monotone" 
                        dataKey="sales" 
                        name="Ventas Totales" 
                        stroke="#a67c52" 
                        fillOpacity={1} 
                        fill="url(#colorSales)" 
                        strokeWidth={2}
                        animationDuration={1500}
                      />
                      <Area 
                        type="monotone" 
                        dataKey="netIncome" 
                        name="Utilidad Neta" 
                        stroke="#2d4a3e" 
                        fillOpacity={1} 
                        fill="url(#colorNet)" 
                        strokeWidth={2}
                        animationDuration={1500}
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-[#2d4a3e]/10 border-[#2d4a3e]/30">
              <CardHeader>
                <CardTitle className="text-[#2d4a3e]">
                  Resumen de Viabilidad
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-bold text-[#2d4a3e] uppercase text-xs tracking-wider mb-2">Crecimiento Sostenido</h4>
                    <p className="text-[#f5f2ed]/80 text-xs leading-relaxed">
                      Se proyecta un crecimiento constante en las ventas totales, superando los $120.000 Millones para 2029, apalancado por la expansión de capacidad y adecuaciones del terreno iniciales. El <strong>CAGR (Tasa de Crecimiento Anual Compuesto)</strong> esperado en los primeros 5 años supera el 12%, demostrando una escalabilidad sólida en el sector agropecuario.
                    </p>
                  </div>
                  <div className="h-px w-full bg-[#2d4a3e]/30" />
                  <div>
                    <h4 className="font-bold text-[#2d4a3e] uppercase text-xs tracking-wider mb-2">Estabilidad Operativa</h4>
                    <p className="text-[#f5f2ed]/80 text-xs leading-relaxed">
                      La utilidad neta mantiene una trayectoria positiva robusta post-inversión, garantizando la solvencia y la rentabilidad estructural del negocio a largo plazo. La relación de cobertura de servicio de deuda (DSCR) supera el 1.5x a partir del tercer año.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="col-span-1 lg:col-span-3 mt-2 border-[#a67c52]/20">
              <CardHeader>
                <CardTitle className="text-[#a67c52] flex items-center gap-2">
                  <TrendingUp className="w-4 h-4" />
                  Resumen de Estado de Resultados (Millones COP)
                </CardTitle>
              </CardHeader>
              <CardContent className="overflow-x-auto">
                <table className="w-full text-xs text-left min-w-[800px]">
                  <thead>
                    <tr className="text-[#a67c52] border-b border-[#a67c52]/20">
                      <th className="p-3 font-bold uppercase">Concepto</th>
                      {financialData.slice(0, 7).map(d => <th key={`header-es-${d.year}`} className="p-3 font-bold text-right">{d.year}</th>)}
                    </tr>
                  </thead>
                  <tbody className="text-[#f5f2ed]/80">
                    <tr className="border-b border-[#a67c52]/10 hover:bg-[#a67c52]/5 transition-colors">
                      <td className="p-3 font-bold text-[#a67c52]">Ingresos Operacionales (Ventas Netas)</td>
                      {financialData.slice(0, 7).map(d => <td key={`ventas-${d.year}`} className="p-3 text-right text-[#a67c52] font-bold">{formatCurrency(d.ventasNetas || 0)}</td>)}
                    </tr>
                    <tr className="border-b border-[#a67c52]/10 hover:bg-[#a67c52]/5 transition-colors">
                      <td className="p-3 pl-6">Costo de Ventas</td>
                      {financialData.slice(0, 7).map(d => <td key={`costo-${d.year}`} className="p-3 text-right text-red-400/80">-{formatCurrency(d.costoVentas || 0)}</td>)}
                    </tr>
                    <tr className="border-b border-[#a67c52]/20 hover:bg-[#a67c52]/5 transition-colors bg-[#1a1614]/50">
                      <td className="p-3 font-bold text-[#f5f2ed]">Utilidad Bruta en Ventas</td>
                      {financialData.slice(0, 7).map(d => <td key={`bruta-${d.year}`} className="p-3 text-right font-bold text-[#f5f2ed]">{formatCurrency((d.ventasNetas || 0) - (d.costoVentas || 0))}</td>)}
                    </tr>
                    <tr className="border-b border-[#a67c52]/10 hover:bg-[#a67c52]/5 transition-colors">
                      <td className="p-3 pl-6">Gastos Operacionales</td>
                      {financialData.slice(0, 7).map(d => <td key={`goper-${d.year}`} className="p-3 text-right text-red-400/80">-{formatCurrency(d.gastosOperacionales || 0)}</td>)}
                    </tr>
                    <tr className="border-b border-[#a67c52]/10 hover:bg-[#a67c52]/5 transition-colors">
                      <td className="p-3 pl-6 text-[#2d4a3e]">Ingresos No Operacionales</td>
                      {financialData.slice(0, 7).map(d => <td key={`inoper-${d.year}`} className="p-3 text-right text-[#2d4a3e]">+{formatCurrency(d.ingresosNoOperacionales || 0)}</td>)}
                    </tr>
                    <tr className="border-b border-[#a67c52]/10 hover:bg-[#a67c52]/5 transition-colors">
                      <td className="p-3 pl-6">Gastos No Operacionales</td>
                      {financialData.slice(0, 7).map(d => <td key={`gnoper-${d.year}`} className="p-3 text-right text-red-400/80">-{formatCurrency(d.gastosNoOperacionales || 0)}</td>)}
                    </tr>
                    <tr className="border-b border-[#a67c52]/20 hover:bg-[#a67c52]/5 transition-colors bg-[#1a1614]/50">
                      <td className="p-3 font-bold text-[#f5f2ed]">Utilidad Antes de Impuestos</td>
                      {financialData.slice(0, 7).map(d => <td key={`uai-${d.year}`} className="p-3 text-right font-bold text-[#f5f2ed]">{formatCurrency(d.utilidadAntesImpuestos || 0)}</td>)}
                    </tr>
                    <tr className="font-bold text-[#2d4a3e] bg-[#2d4a3e]/10 hover:bg-[#2d4a3e]/20 transition-colors">
                      <td className="p-3">Utilidad Neta del Periodo</td>
                      {financialData.slice(0, 7).map(d => <td key={`net-${d.year}`} className="p-3 text-right text-lg">{formatCurrency(d.netIncome)}</td>)}
                    </tr>
                  </tbody>
                </table>
              </CardContent>
            </Card>
          </div>
        )}

        {activeSubTab === "breakdown" && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 animate-in fade-in zoom-in-95 duration-500">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <PieChartIcon className="w-5 h-5 text-[#a67c52]" />
                  Distribución de Ingresos
                </CardTitle>
              </CardHeader>
              <CardContent className="relative">
                <div className="h-[350px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={revenueBreakdown}
                        cx="50%"
                        cy="50%"
                        innerRadius={80}
                        outerRadius={120}
                        paddingAngle={5}
                        dataKey="value"
                        animationDuration={1500}
                        animationBegin={200}
                      >
                        {revenueBreakdown.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip 
                        formatter={(value: number) => [`${value}%`, 'Participación']}
                        contentStyle={{ backgroundColor: '#1a1614', border: '1px solid rgba(166,124,82,0.2)', borderRadius: '8px', color: '#f5f2ed' }}
                        itemStyle={{ color: '#f5f2ed' }}
                      />
                      <Legend wrapperStyle={{ color: '#a67c52', fontSize: '12px' }} />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                {/* Custom center graphic overlay */}
                <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none pb-8">
                  <span className="text-4xl">🐮</span>
                  <span className="text-[#a67c52] text-xs font-bold uppercase tracking-widest mt-2">Ganado</span>
                </div>
              </CardContent>
            </Card>

            <Card className="relative overflow-hidden">
              <div className="absolute inset-0 opacity-10 bg-[url('/assets/images/cattle_background_1787796220222.jpg')] bg-cover bg-center pointer-events-none mix-blend-screen" />
              <CardHeader className="relative z-10">
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-[#2d4a3e]" />
                  Crecimiento Proyectado del Hato
                </CardTitle>
              </CardHeader>
              <CardContent className="relative z-10">
                <p className="text-[#a67c52]/80 text-xs mb-4 leading-relaxed">
                  Incremento estimado en el inventario de cabezas de ganado a través de retención de vientres y compra estratégica, apalancado por el financiamiento inicial.
                </p>
                <div className="h-[280px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={herdGrowth} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                      <XAxis dataKey="year" stroke="#a67c52" tick={{ fill: '#a67c52' }} />
                      <YAxis stroke="#a67c52" tick={{ fill: '#a67c52' }} />
                      <CartesianGrid strokeDasharray="3 3" stroke="#a67c52" strokeOpacity={0.15} vertical={false} />
                      <Tooltip 
                        formatter={(value: number) => [`${value} Cabezas`, 'Inventario']}
                        cursor={{fill: '#141210'}}
                        contentStyle={{ backgroundColor: '#1a1614', border: '1px solid rgba(166,124,82,0.2)', borderRadius: '8px', color: '#f5f2ed' }}
                        itemStyle={{ color: '#f5f2ed' }}
                      />
                      <Bar dataKey="heads" fill="#2d4a3e" radius={[4, 4, 0, 0]} animationDuration={1500} animationBegin={300}>
                        {herdGrowth.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={index === herdGrowth.length - 1 ? '#a67c52' : '#2d4a3e'} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {activeSubTab === "margin" && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <Card className="col-span-1 lg:col-span-2 relative overflow-hidden">
              <div className="absolute inset-0 opacity-10 bg-[url('/assets/images/cattle_background_1787796220222.jpg')] bg-cover bg-center pointer-events-none mix-blend-screen" />
              <CardHeader className="relative z-10">
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="w-5 h-5 text-[#a67c52]" />
                  Margen Bruto Proyectado (%)
                </CardTitle>
              </CardHeader>
              <CardContent className="relative z-10">
                <div className="h-[400px] w-full mt-4">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={financialData.slice(0, 10)} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                      <XAxis dataKey="year" stroke="#a67c52" tick={{ fill: '#a67c52' }} />
                      <YAxis stroke="#a67c52" tick={{ fill: '#a67c52' }} tickFormatter={(value) => `${value}%`} />
                      <CartesianGrid strokeDasharray="3 3" stroke="#a67c52" strokeOpacity={0.15} vertical={false} />
                      <Tooltip 
                        formatter={(value: number) => [`${value}%`, 'Margen Bruto']}
                        cursor={{fill: '#141210'}}
                        contentStyle={{ backgroundColor: '#1a1614', border: '1px solid rgba(166,124,82,0.2)', borderRadius: '8px', color: '#f5f2ed' }}
                        itemStyle={{ color: '#f5f2ed' }}
                      />
                      <Bar dataKey="grossMargin" fill="#2d4a3e" radius={[4, 4, 0, 0]} animationDuration={1200} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
            
            <Card className="bg-[#1a1614] border-[#a67c52]/20">
              <CardHeader>
                <CardTitle className="text-[#a67c52]">
                  Explicación del Margen
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div>
                    <h4 className="font-bold text-[#f5f2ed] uppercase text-xs tracking-wider mb-2">Estabilización Estructural</h4>
                    <p className="text-[#a67c52]/80 text-xs leading-relaxed">
                      Se observa una estabilización estructural en torno al 28-29% a partir del tercer año. Este margen es superior al promedio de la ganadería tradicional (15-20%) debido a la eficiencia en costos.
                    </p>
                  </div>
                  <div className="h-px w-full bg-[#a67c52]/10" />
                  <div>
                    <h4 className="font-bold text-[#f5f2ed] uppercase text-xs tracking-wider mb-2">Economías de Escala y PRV</h4>
                    <p className="text-[#a67c52]/80 text-xs leading-relaxed">
                      La implementación del Pastoreo Racional Voisin (PRV) reduce drásticamente la dependencia de fertilizantes sintéticos e insumos externos. La mayor carga animal por hectárea diluye los costos fijos.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {activeSubTab === "fcl" && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <Card className="col-span-1 lg:col-span-2 relative overflow-hidden">
              <div className="absolute inset-0 opacity-10 bg-[url('/assets/images/cattle_background_1787796220222.jpg')] bg-cover bg-center pointer-events-none mix-blend-screen" />
              <CardHeader className="relative z-10">
                <CardTitle className="flex items-center gap-2">
                  <Activity className="w-5 h-5 text-[#a67c52]" />
                  Flujo de Caja Libre (FCL)
                </CardTitle>
              </CardHeader>
              <CardContent className="relative z-10">
                <p className="text-[#a67c52]/80 text-sm mb-6">
                  Evolución del efectivo disponible tras cubrir inversiones en infraestructura ganadera y capital de trabajo.
                </p>
                <div className="h-[350px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={financialData.filter(d => d.fcl !== null)} margin={{ top: 10, right: 30, left: 20, bottom: 0 }}>
                      <XAxis dataKey="year" stroke="#a67c52" tick={{ fill: '#a67c52' }} />
                      <YAxis stroke="#a67c52" tick={{ fill: '#a67c52' }} tickFormatter={formatCurrency} />
                      <CartesianGrid strokeDasharray="3 3" stroke="#a67c52" strokeOpacity={0.15} vertical={false} />
                      <Tooltip 
                        formatter={(value: number) => [formatCurrency(value), 'FCL']}
                        cursor={{fill: '#141210'}}
                        contentStyle={{ backgroundColor: '#1a1614', border: '1px solid rgba(166,124,82,0.2)', borderRadius: '8px', color: '#f5f2ed' }}
                        itemStyle={{ color: '#f5f2ed' }}
                      />
                      <Legend wrapperStyle={{ color: '#a67c52' }} />
                      <Bar dataKey="fcl" name="Flujo de Caja Libre (Millones COP)" animationDuration={1500}>
                        {financialData.filter(d => d.fcl !== null).map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={(entry.fcl ?? 0) >= 0 ? '#a67c52' : '#7f1d1d'} radius={[4, 4, 4, 4]} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-[#a67c52]/5 border-[#a67c52]/20">
              <CardHeader>
                <CardTitle className="text-[#a67c52]">
                  Análisis del FCL para Repago
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="bg-[#1a1614] p-4 rounded-lg border border-[#a67c52]/10 transition-colors hover:border-[#a67c52]/30">
                  <h4 className="text-xs font-bold text-[#f5f2ed] mb-2 uppercase tracking-wide">Fase de Inversión (Año 1)</h4>
                  <p className="text-[#a67c52]/80 text-xs leading-relaxed">
                    El FCL presenta un comportamiento de absorción inicial (-$72M) esperado, correspondiente a la inyección fuerte de capital en adecuaciones del terreno e insumos ganaderos de alta calidad.
                  </p>
                </div>
                
                <div className="bg-[#1a1614] p-4 rounded-lg border border-[#a67c52]/10 transition-colors hover:border-[#a67c52]/30">
                  <h4 className="text-xs font-bold text-[#f5f2ed] mb-2 uppercase tracking-wide">Periodo de Gracia (Años 1 y 2)</h4>
                  <p className="text-[#a67c52]/80 text-xs leading-relaxed">
                    Durante los dos primeros años de gracia a capital, el proyecto genera la liquidez necesaria para estabilizar las operaciones regenerativas y preparar el inicio de pagos.
                  </p>
                </div>
                
                <div className="bg-[#2d4a3e]/20 p-4 rounded-lg border border-[#2d4a3e]/30 transition-colors hover:border-[#2d4a3e]/50">
                  <h4 className="text-xs font-bold text-emerald-400 mb-2 uppercase tracking-wide">Capacidad de Pago Sostenible</h4>
                  <p className="text-[#f5f2ed]/90 text-xs leading-relaxed">
                    A partir de 2028, el FCL se consolida sólidamente en terreno positivo (+$408M), incrementándose exponencialmente año tras año. Esta liquidez estructural garantiza ampliamente el servicio de la deuda.
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card className="col-span-1 lg:col-span-3 mt-2 border-[#a67c52]/20">
              <CardHeader>
                <CardTitle className="text-[#a67c52] flex items-center gap-2">
                  <Activity className="w-4 h-4" />
                  Cuadro Resumen: Flujo de Caja Libre (Millones COP)
                </CardTitle>
              </CardHeader>
              <CardContent className="overflow-x-auto">
                <table className="w-full text-xs text-left min-w-[800px]">
                  <thead>
                    <tr className="text-[#a67c52] border-b border-[#a67c52]/20">
                      <th className="p-3 font-bold uppercase">Concepto</th>
                      {financialData.filter(d => d.fcl !== null).slice(0, 7).map(d => <th key={`header-fcl-${d.year}`} className="p-3 font-bold text-right">{d.year}</th>)}
                    </tr>
                  </thead>
                  <tbody className="text-[#f5f2ed]/80">
                    <tr className="border-b border-[#a67c52]/10 hover:bg-[#a67c52]/5 transition-colors">
                      <td className="p-3 font-medium">Saldo Anterior</td>
                      {financialData.filter(d => d.fcl !== null).slice(0, 7).map(d => (
                        <td key={`saldo-${d.year}`} className={`p-3 text-right ${(d.saldoAnterior || 0) < 0 ? 'text-red-400/80' : ''}`}>
                          {d.saldoAnterior !== null ? formatCurrency(d.saldoAnterior) : '-'}
                        </td>
                      ))}
                    </tr>
                    <tr className="border-b border-[#a67c52]/10 hover:bg-[#a67c52]/5 transition-colors">
                      <td className="p-3 font-medium">Depreciaciones y Amortizaciones</td>
                      {financialData.filter(d => d.fcl !== null).slice(0, 7).map(d => (
                        <td key={`dep-${d.year}`} className="p-3 text-right text-[#2d4a3e]">
                          {d.depreciaciones !== null ? `+${formatCurrency(d.depreciaciones)}` : '-'}
                        </td>
                      ))}
                    </tr>
                    <tr className="border-b border-[#a67c52]/10 hover:bg-[#a67c52]/5 transition-colors">
                      <td className="p-3 font-medium">Abono a Capital en Préstamos</td>
                      {financialData.filter(d => d.fcl !== null).slice(0, 7).map(d => (
                        <td key={`abono-${d.year}`} className="p-3 text-right text-[#a67c52]">
                          {d.abonoCapital !== null ? formatCurrency(d.abonoCapital) : '-'}
                        </td>
                      ))}
                    </tr>
                    <tr className="border-b border-[#a67c52]/10 hover:bg-[#a67c52]/5 transition-colors">
                      <td className="p-3 font-medium">Inversiones</td>
                      {financialData.filter(d => d.fcl !== null).slice(0, 7).map(d => (
                        <td key={`inv-${d.year}`} className="p-3 text-right text-red-400/80">
                          {d.inversiones !== null ? `-${formatCurrency(d.inversiones)}` : '-'}
                        </td>
                      ))}
                    </tr>
                    <tr className="border-b border-[#a67c52]/10 hover:bg-[#a67c52]/5 transition-colors">
                      <td className="p-3 font-medium">Préstamos Adicionales</td>
                      {financialData.filter(d => d.fcl !== null).slice(0, 7).map(d => (
                        <td key={`prest-${d.year}`} className="p-3 text-right text-[#2d4a3e]">
                          {d.prestamosAdicionales !== null ? `+${formatCurrency(d.prestamosAdicionales)}` : '-'}
                        </td>
                      ))}
                    </tr>
                    <tr className="border-b border-[#a67c52]/20 hover:bg-[#a67c52]/10 transition-colors bg-[#a67c52]/5 font-bold">
                      <td className="p-3 text-lg text-[#f5f2ed]">Flujo de Caja Libre (FCL)</td>
                      {financialData.filter(d => d.fcl !== null).slice(0, 7).map(d => (
                        <td key={`fcl-${d.year}`} className={`p-3 text-right text-lg ${d.fcl !== null && d.fcl < 0 ? 'text-red-400' : 'text-[#2d4a3e]'}`}>
                          {d.fcl !== null ? formatCurrency(d.fcl) : '-'}
                        </td>
                      ))}
                    </tr>
                  </tbody>
                </table>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}
