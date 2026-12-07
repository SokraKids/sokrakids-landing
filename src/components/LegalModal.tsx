import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Shield, 
  Mic, 
  FileText, 
  Lock, 
  BookOpen, 
  X, 
  Download, 
  Printer, 
  Search, 
  CheckCircle2, 
  AlertCircle, 
  Info, 
  Sparkles
} from 'lucide-react';
import { LEGAL_DOCUMENTS, LegalTabId, LegalSection } from '../data/legalContent';
import { SokraMascot } from './SokraMascot';

interface LegalModalProps {
  isOpen: boolean;
  activeTab: LegalTabId;
  onClose: () => void;
  onTabChange: (tab: LegalTabId) => void;
}

const TAB_CONFIG: { id: LegalTabId; title: string; icon: React.FC<{ className?: string }> }[] = [
  { id: 'privacidad', title: 'Privacidad Infantil', icon: Shield },
  { id: 'voz', title: 'Ética de Voz e IA', icon: Mic },
  { id: 'terminos', title: 'Términos de Servicio', icon: FileText },
  { id: 'coppa', title: 'Seguridad COPPA', icon: Lock },
  { id: 'guia-padres', title: 'Guía Familias (PDF)', icon: BookOpen },
];

export const LegalModal: React.FC<LegalModalProps> = ({
  isOpen,
  activeTab,
  onClose,
  onTabChange
}) => {
  const [searchQuery, setSearchQuery] = useState('');

  // Bloquear scroll de la página de fondo cuando el modal está abierto
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
      setSearchQuery('');
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  // Manejar tecla Escape
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const doc = LEGAL_DOCUMENTS[activeTab] || LEGAL_DOCUMENTS.privacidad;

  // Filtrado reactivo de secciones según la búsqueda
  const filteredSections = useMemo(() => {
    if (!searchQuery.trim()) return doc.sections;
    const q = searchQuery.toLowerCase();
    return doc.sections.filter(sec => {
      const matchTitle = sec.title.toLowerCase().includes(q);
      const matchParagraphs = sec.paragraphs.some(p => p.toLowerCase().includes(q));
      const matchBullets = sec.bullets?.some(b => b.toLowerCase().includes(q)) ?? false;
      const matchCallout = sec.callout ? (sec.callout.title.toLowerCase().includes(q) || sec.callout.text.toLowerCase().includes(q)) : false;
      return matchTitle || matchParagraphs || matchBullets || matchCallout;
    });
  }, [doc, searchQuery]);

  const handlePrint = () => {
    window.print();
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div 
        className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 md:p-6 overflow-y-auto print:p-0 print:static print:overflow-visible"
        role="dialog"
        aria-modal="true"
        aria-labelledby="legal-modal-title"
      >
        {/* Fondo oscuro con desenfoque / Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-[#0F172A]/75 backdrop-blur-sm transition-opacity print:hidden"
        />

        {/* Contenedor Principal del Modal */}
        <motion.div
          initial={{ scale: 0.94, opacity: 0, y: 15 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.95, opacity: 0, y: 15 }}
          transition={{ type: 'spring', damping: 25, stiffness: 320 }}
          className="relative w-full max-w-5xl bg-white border-3 border-[#2B5B84] rounded-3xl shadow-[0_12px_36px_rgba(30,58,86,0.28)] flex flex-col max-h-[92vh] overflow-hidden z-10 print:border-none print:shadow-none print:max-h-none print:rounded-none print:w-full"
        >
          {/* Cabecera Superior del Modal */}
          <div className="bg-[#1E293B] text-white px-5 sm:px-8 py-5 border-b-3 border-[#2B5B84] flex items-center justify-between shrink-0 print:bg-white print:text-black print:border-b-2">
            <div className="flex items-center gap-3.5">
              <div className="w-11 h-11 rounded-2xl bg-white flex items-center justify-center border-2 border-[#2B5B84] shadow-[0_2px_0_#1E3A56] shrink-0 print:border-black">
                <SokraMascot size={32} mood="celebrating" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xl sm:text-2xl font-black font-quicksand text-white print:text-black">
                    Sokra<span className="text-[#FF8C42]">Kids</span>
                  </span>
                  <span className="text-[11px] font-extrabold uppercase tracking-wider bg-[#334155] text-[#38B000] px-2.5 py-0.5 rounded-full border border-[#475569] hidden sm:inline-block">
                    Centro de Seguridad & Familias
                  </span>
                </div>
                <p className="text-xs text-[#94A3B8] font-medium hidden sm:block">
                  Transparencia legal, protección de menores y acompañamiento educativo
                </p>
              </div>
            </div>

            {/* Acciones superiores: Cerrar */}
            <div className="flex items-center gap-2">
              <button
                onClick={onClose}
                className="w-10 h-10 rounded-2xl bg-[#334155] hover:bg-[#475569] text-white flex items-center justify-center transition-colors border border-[#475569] active:scale-95 print:hidden"
                aria-label="Cerrar ventana modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Barra de Pestañas / Tabs de Navegación */}
          <div className="bg-[#F1F5F9] border-b-2 border-[#D0DBE5] px-4 sm:px-8 py-2.5 flex items-center gap-1.5 sm:gap-2 overflow-x-auto scrollbar-none shrink-0 print:hidden">
            {TAB_CONFIG.map(tab => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => {
                    onTabChange(tab.id);
                    setSearchQuery('');
                  }}
                  className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-black whitespace-nowrap transition-all select-none ${
                    isActive
                      ? 'bg-[#2B5B84] text-white shadow-[0_2px_0_#1E3A56] translate-y-[-1px]'
                      : 'text-[#64748B] hover:text-[#1E293B] hover:bg-[#E2E8F0]'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-[#FF8C42]' : 'text-current'}`} />
                  <span>{tab.title}</span>
                  {tab.id === 'guia-padres' && (
                    <span className="bg-[#FF8C42] text-white text-[10px] font-black px-1.5 py-0.2 rounded-md">
                      PDF
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Sub-barra de Utilidades: Búsqueda y Botones de Acción Rápida */}
          <div className="bg-[#F8F9FA] px-5 sm:px-8 py-3 border-b border-[#E2E8F0] flex flex-wrap items-center justify-between gap-3 shrink-0 print:hidden">
            {/* Buscador de contenido */}
            <div className="relative flex-1 min-w-[220px] max-w-md">
              <Search className="w-4 h-4 text-[#94A3B8] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                placeholder={`Buscar en "${doc.shortTitle}"...`}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-3 py-1.5 text-xs sm:text-sm bg-white border-2 border-[#CBD5E1] rounded-xl focus:outline-none focus:border-[#2B5B84] text-[#1E293B] placeholder-[#94A3B8] transition-colors"
              />
              {searchQuery && (
                <button 
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#94A3B8] hover:text-[#1E293B]"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* Botones de Descargar PDF o Imprimir */}
            <div className="flex items-center gap-2">
              {doc.id === 'guia-padres' ? (
                <>
                  <a
                    href={`${import.meta.env.BASE_URL}docs/guia-padres-sokrakids.pdf`}
                    download="Guia-Familias-SokraKids.pdf"
                    className="crayon-btn-3d px-3.5 py-1.5 text-xs sm:text-sm text-white bg-[#FF8C42] hover:bg-[#FFA05E] border-2 border-[#2B5B84] shadow-[0_2px_0_#D96016] flex items-center gap-1.5"
                  >
                    <Download className="w-4 h-4" />
                    <span>Descargar PDF Oficial</span>
                  </a>
                  <button
                    onClick={handlePrint}
                    className="crayon-btn-3d px-3 py-1.5 text-xs sm:text-sm text-[#2B5B84] border-2 border-[#2B5B84] shadow-[0_2px_0_#1E3A56] flex items-center gap-1.5 hidden sm:flex"
                    title="Imprimir documento maquetado"
                  >
                    <Printer className="w-4 h-4" />
                    <span>Imprimir</span>
                  </button>
                </>
              ) : (
                <button
                  onClick={handlePrint}
                  className="crayon-btn-3d px-3 py-1.5 text-xs sm:text-sm text-[#2B5B84] border-2 border-[#2B5B84] shadow-[0_2px_0_#1E3A56] flex items-center gap-1.5"
                  title="Imprimir o guardar como PDF"
                >
                  <Printer className="w-4 h-4" />
                  <span>Imprimir Copia</span>
                </button>
              )}
            </div>
          </div>

          {/* Área de Lectura con Scroll */}
          <div className="flex-1 overflow-y-auto p-5 sm:p-8 space-y-6 print:p-0 print:space-y-4">
            
            {/* Banner de Cabecera del Documento */}
            <div className="p-5 sm:p-6 bg-[#EAF0F6] border-2 border-[#2B5B84] rounded-2xl shadow-[0_3px_0_#1E3A56] relative overflow-hidden print:border-black print:bg-white">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-2">
                <span 
                  className="text-xs font-black uppercase tracking-wider px-3 py-1 rounded-full text-white"
                  style={{ backgroundColor: doc.badgeColor }}
                >
                  {doc.badge}
                </span>
                <div className="flex items-center gap-3 text-xs font-bold text-[#64748B] print:text-black">
                  <span>{doc.lastUpdated}</span>
                  <span>·</span>
                  <span>{doc.readTime}</span>
                </div>
              </div>

              <h2 id="legal-modal-title" className="text-xl sm:text-3xl font-black font-quicksand text-[#1E293B] leading-tight">
                {doc.title}
              </h2>
              <p className="text-sm sm:text-base font-semibold text-[#475569] mt-2 leading-relaxed">
                {doc.subtitle}
              </p>

              {/* Resumen ejecutivo */}
              <div className="mt-4 pt-4 border-t border-[#CBD5E1] text-xs sm:text-sm text-[#334155] font-medium leading-relaxed bg-white/70 p-3.5 rounded-xl border border-white">
                <span className="font-black text-[#2B5B84]">Resumen Clave: </span>
                {doc.summary}
              </div>
            </div>

            {/* Aviso especial si es la Guía para Padres */}
            {doc.id === 'guia-padres' && (
              <div className="p-4 sm:p-5 bg-[#FFF3EB] border-2 border-[#FF8C42] rounded-2xl shadow-[0_3px_0_#E06F26] flex items-center justify-between gap-4 flex-wrap print:hidden">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 bg-white text-[#FF8C42] rounded-xl border-2 border-[#FF8C42]">
                    <Sparkles className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-black font-quicksand text-[#1E293B]">
                      ¿Prefieres leerlo en papel o en tu lector electrónico?
                    </h4>
                    <p className="text-xs font-medium text-[#64748B]">
                      Hemos maquetado esta guía en un PDF descargable listo para imprimir o enviar al Kindle/tablet.
                    </p>
                  </div>
                </div>
                <a
                  href={`${import.meta.env.BASE_URL}docs/guia-padres-sokrakids.pdf`}
                  download="Guia-Familias-SokraKids.pdf"
                  className="crayon-btn-3d px-4 py-2 text-xs sm:text-sm text-white bg-[#FF8C42] hover:bg-[#FFA05E] border-2 border-[#2B5B84] shadow-[0_2px_0_#D96016] flex items-center gap-2 whitespace-nowrap"
                >
                  <Download className="w-4 h-4" />
                  <span>Descargar PDF (348 KB)</span>
                </a>
              </div>
            )}

            {/* Lista de Secciones del Documento */}
            {filteredSections.length === 0 ? (
              <div className="text-center py-12 bg-[#F8F9FA] rounded-2xl border-2 border-dashed border-[#CBD5E1]">
                <AlertCircle className="w-8 h-8 text-[#94A3B8] mx-auto mb-2" />
                <p className="text-sm font-bold text-[#64748B]">
                  No se encontraron coincidencias para "{searchQuery}"
                </p>
                <button
                  onClick={() => setSearchQuery('')}
                  className="mt-2 text-xs font-black text-[#2B5B84] underline"
                >
                  Limpiar búsqueda
                </button>
              </div>
            ) : (
              <div className="space-y-6">
                {filteredSections.map((section: LegalSection) => (
                  <article
                    key={section.id}
                    id={section.id}
                    className="p-5 sm:p-6 bg-white border-2 border-[#E2E8F0] rounded-2xl shadow-sm hover:border-[#2B5B84]/40 transition-colors print:border-none print:shadow-none print:p-0"
                  >
                    <h3 className="text-base sm:text-lg font-black font-quicksand text-[#1E293B] mb-3 flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-[#FF8C42]" />
                      <span>{section.title}</span>
                    </h3>

                    {/* Párrafos */}
                    <div className="space-y-3 text-xs sm:text-sm text-[#475569] font-medium leading-relaxed">
                      {section.paragraphs.map((p, idx) => (
                        <p key={idx}>{p}</p>
                      ))}
                    </div>

                    {/* Viñetas / Puntos clave */}
                    {section.bullets && section.bullets.length > 0 && (
                      <ul className="mt-4 space-y-2 text-xs sm:text-sm font-semibold text-[#334155] bg-[#F8FAFC] p-4 rounded-xl border border-[#E2E8F0] print:bg-white print:p-0">
                        {section.bullets.map((bullet, bIdx) => (
                          <li key={bIdx} className="flex items-start gap-2.5">
                            <CheckCircle2 className="w-4 h-4 text-[#38B000] shrink-0 mt-0.5" />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    {/* Tarjetas de llamada / Callouts */}
                    {section.callout && (
                      <div
                        className={`mt-4 p-4 rounded-xl border-2 flex items-start gap-3 ${
                          section.callout.type === 'success'
                            ? 'bg-[#EBF8E6] border-[#38B000] text-[#1E293B]'
                            : section.callout.type === 'warning'
                            ? 'bg-[#FFF3EB] border-[#FF8C42] text-[#1E293B]'
                            : section.callout.type === 'highlight'
                            ? 'bg-[#EAF0F6] border-[#2B5B84] text-[#1E293B]'
                            : 'bg-[#F1F5F9] border-[#64748B] text-[#1E293B]'
                        }`}
                      >
                        <div className="shrink-0 mt-0.5">
                          {section.callout.type === 'success' && <CheckCircle2 className="w-5 h-5 text-[#38B000]" />}
                          {section.callout.type === 'warning' && <AlertCircle className="w-5 h-5 text-[#FF8C42]" />}
                          {section.callout.type === 'highlight' && <Sparkles className="w-5 h-5 text-[#2B5B84]" />}
                          {section.callout.type === 'info' && <Info className="w-5 h-5 text-[#64748B]" />}
                        </div>
                        <div>
                          <h4 className="text-xs sm:text-sm font-black font-quicksand">
                            {section.callout.title}
                          </h4>
                          <p className="text-xs sm:text-sm font-medium mt-1 leading-snug text-[#475569]">
                            {section.callout.text}
                          </p>
                        </div>
                      </div>
                    )}
                  </article>
                ))}
              </div>
            )}

            {/* Pie del Documento con Contacto */}
            <div className="pt-6 border-t-2 border-[#E2E8F0] flex flex-col sm:flex-row items-center justify-between text-xs text-[#64748B] gap-4 print:pt-4">
              <div className="flex items-center gap-2">
                <Shield className="w-4 h-4 text-[#38B000]" />
                <span className="font-bold">
                  SokraKids EdTech S.L. · Inscrita en el Registro Mercantil · DPO: privacidad@sokrakids.com
                </span>
              </div>
              <button
                onClick={onClose}
                className="text-xs font-black text-[#2B5B84] hover:text-[#1E4160] underline print:hidden"
              >
                Volver a la landing
              </button>
            </div>

          </div>

        </motion.div>
      </div>
    </AnimatePresence>
  );
};
