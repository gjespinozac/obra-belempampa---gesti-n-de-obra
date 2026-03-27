/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  LayoutDashboard, 
  ClipboardList, 
  Truck, 
  BarChart3, 
  Calendar, 
  Sun, 
  Moon, 
  HardHat, 
  Clock,
  Menu,
  X,
  ChevronRight,
  Plus,
  Download,
  Send,
  CloudSun,
  CloudRain,
  Cloud,
  CheckCircle2,
  AlertCircle,
  Construction
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from './lib/utils';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  PieChart, 
  Pie, 
  Cell,
  LineChart,
  Line
} from 'recharts';
import jsPDF from 'jspdf';
import 'jspdf-autotable';

// --- Types ---
import { ParteDiario, Maquinaria, Personal, Material } from './types';

// --- Mock Data ---
const MOCK_MAQUINARIA: Maquinaria[] = [
  { id: 'MQ-001', descripcion: 'Excavadora CAT 320', operador: 'Juan Perez', horometroInicial: 1250.5, horometroFinal: 1258.2, combustible: 45, rendimiento: 5.8, estado: 'Operativo', observaciones: 'Sin novedades' },
  { id: 'MQ-002', descripcion: 'Cargador Frontal Volvo', operador: 'Mario Casas', horometroInicial: 840.2, horometroFinal: 845.5, combustible: 38, rendimiento: 7.2, estado: 'Mantenimiento', observaciones: 'Cambio de aceite' },
  { id: 'MQ-003', descripcion: 'Rodillo Compactador', operador: 'Luis Quispe', horometroInicial: 450.0, horometroFinal: 450.0, combustible: 0, rendimiento: 0, estado: 'Inactivo', observaciones: 'Standby' },
];

const REPORT_DATA = [
  { name: 'Lun', avance: 12, maquinaria: 85 },
  { name: 'Mar', avance: 18, maquinaria: 90 },
  { name: 'Mie', avance: 15, maquinaria: 70 },
  { name: 'Jue', avance: 22, maquinaria: 95 },
  { name: 'Vie', avance: 25, maquinaria: 88 },
  { name: 'Sab', avance: 10, maquinaria: 40 },
];

const PIE_DATA = [
  { name: 'Operativo', value: 70, color: '#B5EAD7' },
  { name: 'Mantenimiento', value: 20, color: '#FFE4A0' },
  { name: 'Inactivo', value: 10, color: '#FF6B8A' },
];

export default function App() {
  const [activeTab, setActiveTab] = useState<'inicio' | 'partes' | 'maquinaria' | 'reportes'>('inicio');
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [currentTime, setCurrentTime] = useState(new Date());
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
    document.documentElement.classList.toggle('dark');
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'inicio': return <HomeSection setActiveTab={setActiveTab} />;
      case 'partes': return <DailyReportSection />;
      case 'maquinaria': return <MachinerySection />;
      case 'reportes': return <ReportsSection />;
      default: return <HomeSection setActiveTab={setActiveTab} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-bottom border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-coral p-2 rounded-lg">
              <Construction className="text-white w-6 h-6" />
            </div>
            <h1 className="font-bold text-xl tracking-tight hidden sm:block">
              OBRA <span className="text-coral">BELEMPAMPA</span>
            </h1>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-6">
            <NavButton active={activeTab === 'inicio'} onClick={() => setActiveTab('inicio')} icon={<LayoutDashboard size={18} />} label="Inicio" />
            <NavButton active={activeTab === 'partes'} onClick={() => setActiveTab('partes')} icon={<ClipboardList size={18} />} label="Partes Diarios" />
            <NavButton active={activeTab === 'maquinaria'} onClick={() => setActiveTab('maquinaria')} icon={<Truck size={18} />} label="Maquinaria" />
            <NavButton active={activeTab === 'reportes'} onClick={() => setActiveTab('reportes')} icon={<BarChart3 size={18} />} label="Reportes" />
          </nav>

          <div className="flex items-center gap-3">
            <div className="hidden lg:flex items-center gap-2 bg-slate-100 dark:bg-slate-800 px-3 py-1.5 rounded-full text-xs font-medium">
              <Clock size={14} className="text-coral" />
              <span>{format(currentTime, "EEEE, d 'de' MMMM", { locale: es })}</span>
              <span className="text-coral font-bold">{format(currentTime, 'HH:mm:ss')}</span>
            </div>
            
            <button 
              onClick={toggleDarkMode}
              className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            >
              {isDarkMode ? <Sun size={20} className="text-soft-yellow" /> : <Moon size={20} className="text-slate-600" />}
            </button>

            <button 
              className="md:hidden p-2"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-white dark:bg-slate-900 pt-20 px-4 md:hidden"
          >
            <div className="flex flex-col gap-4">
              <MobileNavButton active={activeTab === 'inicio'} onClick={() => { setActiveTab('inicio'); setIsMobileMenuOpen(false); }} icon={<LayoutDashboard />} label="Inicio" />
              <MobileNavButton active={activeTab === 'partes'} onClick={() => { setActiveTab('partes'); setIsMobileMenuOpen(false); }} icon={<ClipboardList />} label="Partes Diarios" />
              <MobileNavButton active={activeTab === 'maquinaria'} onClick={() => { setActiveTab('maquinaria'); setIsMobileMenuOpen(false); }} icon={<Truck />} label="Maquinaria" />
              <MobileNavButton active={activeTab === 'reportes'} onClick={() => { setActiveTab('reportes'); setIsMobileMenuOpen(false); }} icon={<BarChart3 />} label="Reportes" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main className="flex-1 pt-20 pb-12 px-4 max-w-7xl mx-auto w-full">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            {renderContent()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 py-8 px-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-center md:text-left">
            <h3 className="font-bold text-lg">OBRA BELEMPAMPA</h3>
            <p className="text-slate-500 text-sm">Av. 21 de Mayo S/N, Santiago, Cusco</p>
          </div>
          <div className="text-slate-400 text-sm">
            © 2025 Todos los derechos reservados
          </div>
        </div>
      </footer>
    </div>
  );
}

// --- Sub-components ---

function NavButton({ active, onClick, icon, label }: { active: boolean, onClick: () => void, icon: React.ReactNode, label: string }) {
  return (
    <button 
      onClick={onClick}
      className={cn(
        "flex items-center gap-2 px-3 py-2 rounded-lg transition-all duration-200 font-medium text-sm",
        active 
          ? "bg-coral/10 text-coral" 
          : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
      )}
    >
      {icon}
      {label}
    </button>
  );
}

function MobileNavButton({ active, onClick, icon, label }: { active: boolean, onClick: () => void, icon: React.ReactNode, label: string }) {
  return (
    <button 
      onClick={onClick}
      className={cn(
        "flex items-center gap-4 px-6 py-4 rounded-2xl transition-all duration-200 font-semibold text-lg w-full text-left",
        active 
          ? "bg-coral text-white shadow-lg shadow-coral/30" 
          : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400"
      )}
    >
      {icon}
      {label}
    </button>
  );
}

function HomeSection({ setActiveTab }: { setActiveTab: (tab: any) => void }) {
  return (
    <div className="space-y-12">
      {/* Hero */}
      <section className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-pastel-blue/30 via-white to-mint/30 dark:from-slate-900 dark:to-slate-800 p-8 md:p-16 border border-white/40 dark:border-slate-700 shadow-xl">
        <div className="absolute top-0 right-0 w-64 h-64 bg-coral/10 rounded-full -mr-20 -mt-20 blur-3xl" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-mint/10 rounded-full -ml-20 -mb-20 blur-3xl" />
        
        <div className="relative z-10 max-w-2xl">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="inline-flex items-center gap-2 bg-coral/10 text-coral px-4 py-1.5 rounded-full text-sm font-bold mb-6"
          >
            <Construction size={16} />
            <span>Santiago, Cusco</span>
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6 leading-tight"
          >
            Control Total de Obra en <span className="text-coral">Tiempo Real</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg text-slate-600 dark:text-slate-400 mb-10 max-w-lg"
          >
            Gestión eficiente de partes diarios, control de maquinaria y reportes detallados para la Obra Belempampa.
          </motion.p>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-wrap gap-4"
          >
            <button 
              onClick={() => setActiveTab('partes')}
              className="btn-primary bg-coral text-white shadow-lg shadow-coral/30 hover:bg-coral/90"
            >
              <ClipboardList size={20} />
              Ver Parte Diario
            </button>
            <button 
              onClick={() => setActiveTab('maquinaria')}
              className="btn-primary bg-white dark:bg-slate-800 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700"
            >
              <Truck size={20} />
              Registro de Maquinaria
            </button>
          </motion.div>
        </div>
      </section>

      {/* Dashboard Cards */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <DashboardCard 
          icon={<ClipboardList className="text-coral" />} 
          title="Parte Diario" 
          description="Registro de actividades y personal" 
          color="bg-coral/10"
          onClick={() => setActiveTab('partes')}
        />
        <DashboardCard 
          icon={<Truck className="text-pastel-blue" />} 
          title="Maquinaria" 
          description="Control de horómetros y combustible" 
          color="bg-pastel-blue/10"
          onClick={() => setActiveTab('maquinaria')}
        />
        <DashboardCard 
          icon={<BarChart3 className="text-mint" />} 
          title="Reportes" 
          description="Gráficas y estadísticas de avance" 
          color="bg-mint/10"
          onClick={() => setActiveTab('reportes')}
        />
        <DashboardCard 
          icon={<Calendar className="text-soft-yellow" />} 
          title="Historial" 
          description="Consulta registros anteriores" 
          color="bg-soft-yellow/10"
          onClick={() => setActiveTab('partes')}
        />
      </section>
    </div>
  );
}

function DashboardCard({ icon, title, description, color, onClick }: { icon: React.ReactNode, title: string, description: string, color: string, onClick: () => void }) {
  return (
    <button 
      onClick={onClick}
      className="card-pastel p-6 text-left group"
    >
      <div className={cn("w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-transform group-hover:scale-110", color)}>
        {icon}
      </div>
      <h3 className="font-bold text-lg mb-1">{title}</h3>
      <p className="text-slate-500 text-sm leading-relaxed">{description}</p>
      <div className="mt-4 flex items-center text-xs font-bold text-coral opacity-0 group-hover:opacity-100 transition-opacity">
        ACCEDER <ChevronRight size={14} />
      </div>
    </button>
  );
}

function DailyReportSection() {
  const [personal, setPersonal] = useState<Personal[]>([
    { id: '1', nombre: '', cargo: '', horasTrabajadas: 8 }
  ]);
  const [materiales, setMateriales] = useState<Material[]>([
    { id: '1', item: '', unidad: '', cantidad: 0 }
  ]);
  const [clima, setClima] = useState<'soleado' | 'nublado' | 'lluvia'>('soleado');

  const addPersonal = () => setPersonal([...personal, { id: Date.now().toString(), nombre: '', cargo: '', horasTrabajadas: 8 }]);
  const addMaterial = () => setMateriales([...materiales, { id: Date.now().toString(), item: '', unidad: '', cantidad: 0 }]);

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold">Parte Diario Detallado</h2>
          <p className="text-slate-500">Registro de actividades diarias en obra</p>
        </div>
        <div className="flex gap-2">
          <button className="btn-primary bg-mint text-slate-900 text-sm py-2">
            <Download size={18} /> PDF
          </button>
          <button className="btn-primary bg-coral text-white text-sm py-2">
            <Send size={18} /> Enviar
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Form */}
        <div className="lg:col-span-2 space-y-6">
          <div className="card-pastel p-6 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <InputGroup label="Fecha" type="date" defaultValue={format(new Date(), 'yyyy-MM-dd')} />
              <InputGroup label="N° de Parte" type="text" placeholder="P-2025-001" />
              <InputGroup label="Responsable" type="text" placeholder="Ing. Residente" />
            </div>

            <div className="space-y-4">
              <label className="block text-sm font-bold text-slate-700 dark:text-slate-300">Actividades Ejecutadas</label>
              <textarea 
                className="w-full min-h-[150px] p-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 focus:ring-2 focus:ring-coral/20 focus:border-coral outline-none transition-all"
                placeholder="Describa detalladamente las actividades del día..."
              />
            </div>

            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <label className="text-sm font-bold text-slate-700 dark:text-slate-300">Personal en Obra</label>
                <button onClick={addPersonal} className="text-coral hover:text-coral/80 flex items-center gap-1 text-sm font-bold">
                  <Plus size={16} /> Agregar
                </button>
              </div>
              <div className="space-y-3">
                {personal.map((p, idx) => (
                  <div key={p.id} className="grid grid-cols-1 md:grid-cols-12 gap-3 items-end">
                    <div className="md:col-span-1 text-center font-mono text-xs text-slate-400 pb-3">{idx + 1}</div>
                    <div className="md:col-span-5">
                      <input type="text" placeholder="Nombre completo" className="w-full p-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-sm" />
                    </div>
                    <div className="md:col-span-4">
                      <input type="text" placeholder="Cargo" className="w-full p-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-sm" />
                    </div>
                    <div className="md:col-span-2">
                      <input type="number" placeholder="Hrs" className="w-full p-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-sm" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar Form */}
        <div className="space-y-6">
          <div className="card-pastel p-6 space-y-6">
            <div className="space-y-4">
              <label className="block text-sm font-bold text-slate-700 dark:text-slate-300">Estado del Clima</label>
              <div className="grid grid-cols-3 gap-2">
                <ClimaButton active={clima === 'soleado'} onClick={() => setClima('soleado')} icon={<Sun />} label="Soleado" />
                <ClimaButton active={clima === 'nublado'} onClick={() => setClima('nublado')} icon={<CloudSun />} label="Nublado" />
                <ClimaButton active={clima === 'lluvia'} onClick={() => setClima('lluvia')} icon={<CloudRain />} label="Lluvia" />
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <label className="text-sm font-bold text-slate-700 dark:text-slate-300">Materiales</label>
                <button onClick={addMaterial} className="text-coral hover:text-coral/80 flex items-center gap-1 text-sm font-bold">
                  <Plus size={16} />
                </button>
              </div>
              <div className="space-y-3">
                {materiales.map(m => (
                  <div key={m.id} className="grid grid-cols-3 gap-2">
                    <input type="text" placeholder="Item" className="col-span-1 p-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-xs" />
                    <input type="text" placeholder="Und" className="col-span-1 p-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-xs" />
                    <input type="number" placeholder="Cant" className="col-span-1 p-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-xs" />
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <label className="block text-sm font-bold text-slate-700 dark:text-slate-300">Observaciones</label>
              <textarea 
                className="w-full min-h-[100px] p-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm outline-none"
                placeholder="Notas adicionales..."
              />
            </div>

            <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
              <div className="flex items-center gap-3 p-3 rounded-xl bg-mint/10 text-mint text-xs font-bold">
                <CheckCircle2 size={16} />
                <span>APROBACIÓN DE SUPERVISOR PENDIENTE</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function InputGroup({ label, type, placeholder, defaultValue }: { label: string, type: string, placeholder?: string, defaultValue?: string }) {
  return (
    <div className="space-y-1.5">
      <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider">{label}</label>
      <input 
        type={type} 
        placeholder={placeholder}
        defaultValue={defaultValue}
        className="w-full p-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 focus:ring-2 focus:ring-coral/20 focus:border-coral outline-none transition-all text-sm" 
      />
    </div>
  );
}

function ClimaButton({ active, onClick, icon, label }: { active: boolean, onClick: () => void, icon: React.ReactNode, label: string }) {
  return (
    <button 
      onClick={onClick}
      className={cn(
        "flex flex-col items-center gap-1 p-2 rounded-xl transition-all duration-200 border",
        active 
          ? "bg-coral/10 border-coral text-coral" 
          : "bg-slate-50 dark:bg-slate-900 border-transparent text-slate-400"
      )}
    >
      {icon}
      <span className="text-[10px] font-bold uppercase">{label}</span>
    </button>
  );
}

function MachinerySection() {
  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold">Maquinaria y Equipos</h2>
          <p className="text-slate-500">Control de rendimiento y estado técnico</p>
        </div>
        <button className="btn-primary bg-pastel-blue text-slate-900">
          <Plus size={20} /> Nueva Máquina
        </button>
      </div>

      <div className="card-pastel overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-100 dark:border-slate-800">
                <th className="p-4 text-xs font-bold text-slate-500 uppercase">ID / Descripción</th>
                <th className="p-4 text-xs font-bold text-slate-500 uppercase">Operador</th>
                <th className="p-4 text-xs font-bold text-slate-500 uppercase">Horómetro (I/F)</th>
                <th className="p-4 text-xs font-bold text-slate-500 uppercase">Combustible</th>
                <th className="p-4 text-xs font-bold text-slate-500 uppercase">Estado</th>
                <th className="p-4 text-xs font-bold text-slate-500 uppercase text-right">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {MOCK_MAQUINARIA.map((m) => (
                <tr key={m.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-colors">
                  <td className="p-4">
                    <div className="font-bold text-sm">{m.id}</div>
                    <div className="text-xs text-slate-500">{m.descripcion}</div>
                  </td>
                  <td className="p-4 text-sm">{m.operador}</td>
                  <td className="p-4">
                    <div className="flex items-center gap-2 text-xs font-mono">
                      <span className="text-slate-400">{m.horometroInicial}</span>
                      <ChevronRight size={12} className="text-slate-300" />
                      <span className="font-bold text-coral">{m.horometroFinal}</span>
                    </div>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center gap-2">
                      <div className="w-16 h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                        <div className="h-full bg-pastel-blue" style={{ width: `${(m.combustible / 60) * 100}%` }} />
                      </div>
                      <span className="text-xs font-bold">{m.combustible} Gal</span>
                    </div>
                  </td>
                  <td className="p-4">
                    <StatusBadge status={m.estado} />
                  </td>
                  <td className="p-4 text-right">
                    <button className="p-2 text-slate-400 hover:text-coral transition-colors">
                      <AlertCircle size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function StatusBadge({ status }: { status: string }) {
  const styles = {
    'Operativo': 'bg-mint/10 text-mint border-mint/20',
    'Mantenimiento': 'bg-soft-yellow/10 text-soft-yellow border-soft-yellow/20',
    'Inactivo': 'bg-coral/10 text-coral border-coral/20',
  };
  
  return (
    <span className={cn(
      "px-2.5 py-1 rounded-full text-[10px] font-bold uppercase border",
      styles[status as keyof typeof styles] || 'bg-slate-100 text-slate-400'
    )}>
      {status}
    </span>
  );
}

function ReportsSection() {
  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold">Reportes Generales</h2>
          <p className="text-slate-500">Análisis de rendimiento y avance semanal</p>
        </div>
        <div className="flex gap-2">
          <select className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-2 text-sm outline-none">
            <option>Esta Semana</option>
            <option>Este Mes</option>
            <option>Últimos 3 Meses</option>
          </select>
          <button className="btn-primary bg-coral text-white text-sm py-2">
            <Download size={18} /> Exportar Excel
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Bar Chart */}
        <div className="card-pastel p-6">
          <h3 className="font-bold mb-6 flex items-center gap-2">
            <BarChart3 size={18} className="text-coral" />
            Avance de Obra vs Uso de Maquinaria
          </h3>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={REPORT_DATA}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#94a3b8' }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#94a3b8' }} />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                  cursor={{ fill: '#f8fafc' }}
                />
                <Bar dataKey="avance" fill="#FF6B8A" radius={[4, 4, 0, 0]} name="Avance %" />
                <Bar dataKey="maquinaria" fill="#A8D8EA" radius={[4, 4, 0, 0]} name="Uso Maq %" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Pie Chart */}
        <div className="card-pastel p-6">
          <h3 className="font-bold mb-6 flex items-center gap-2">
            <Truck size={18} className="text-pastel-blue" />
            Estado de Flota Actual
          </h3>
          <div className="h-[300px] w-full flex items-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={PIE_DATA}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {PIE_DATA.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="space-y-3 pr-8">
              {PIE_DATA.map((item) => (
                <div key={item.name} className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                  <span className="text-xs font-bold text-slate-600 dark:text-slate-400">{item.name}</span>
                  <span className="text-xs font-mono ml-auto">{item.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Line Chart */}
        <div className="lg:col-span-2 card-pastel p-6">
          <h3 className="font-bold mb-6 flex items-center gap-2">
            <Clock size={18} className="text-mint" />
            Rendimiento de Combustible (Promedio Diario)
          </h3>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={REPORT_DATA}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#94a3b8' }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#94a3b8' }} />
                <Tooltip />
                <Line type="monotone" dataKey="maquinaria" stroke="#B5EAD7" strokeWidth={3} dot={{ fill: '#B5EAD7', r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
