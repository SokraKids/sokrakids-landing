import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  Shield, 
  Mic, 
  FileText, 
  Lock, 
  BookOpen, 
  ArrowLeft, 
  Printer, 
  Download, 
  Calendar, 
  Clock, 
  ChevronRight,
  ShieldCheck,
  Heart
} from 'lucide-react';
import { Socrates } from './Socrates';

export interface TocItem {
  id: string;
  title: string;
}

export interface LegalPageLayoutProps {
  title: string;
  subtitle: string;
  badge: string;
  badgeColor?: string;
  regulationTag: string;
  lastUpdated: string;
  readTime: string;
  summary: string;
  toc: TocItem[];
  pdfDownloadUrl?: string;
  children: React.ReactNode;
}

const LEGAL_NAV = [
  { path: '/politica-privacidad', label: 'Privacidad Infantil', icon: Shield },
  { path: '/compromiso-voz', label: 'Compromiso Ético de Voz', icon: Mic },
  { path: '/terminos-servicio', label: 'Términos de Servicio', icon: FileText },
  { path: '/seguridad-coppa', label: 'Seguridad de Datos COPPA', icon: Lock },
  { path: '/guia-padres', label: 'Guía Familias (PDF)', icon: BookOpen, hasPdf: true },
];

export const LegalPageLayout: React.FC<LegalPageLayoutProps> = ({
  title,
  subtitle,
  badge,
  badgeColor = '#2B5B84',
  regulationTag,
  lastUpdated,
  readTime,
  summary,
  toc,
  pdfDownloadUrl,
  children
}) => {
  const location = useLocation();
  const [activeTocId, setActiveTocId] = useState<string>(toc[0]?.id || '');

  // Scroll to top on route change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  // Observer para el índice de contenidos
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 160;
      for (let i = toc.length - 1; i >= 0; i--) {
        const el = document.getElementById(toc[i].id);
        if (el && el.offsetTop <= scrollPosition) {
          setActiveTocId(toc[i].id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [toc]);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-[#F8F9FA] text-[#1E293B] flex flex-col font-sans selection:bg-[#FF8C42] selection:text-white print:bg-white print:text-black">
      
      {/* ================= ENCABEZADO SUPERIOR STICKY (Oculto en Impresión) ================= */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b-2 border-[#D0DBE5] print:hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Fila Principal de la Barra de Navegación */}
          <div className="h-18 flex items-center justify-between gap-4 py-2">
            
            {/* Logo de SokraKids con enlace a la Landing */}
            <Link to="/" className="flex items-center gap-3 group shrink-0">
              <div className="w-11 h-11 flex items-center justify-center bg-white border-2 border-[#2B5B84] rounded-2xl shadow-[0_2px_0_#1E3A56] group-hover:rotate-6 transition-transform overflow-hidden p-0.5">
                <Socrates size={38} state="idle" showBubble={false} showThought={false} slate="π" />
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-black font-quicksand tracking-tight text-[#2B5B84] leading-none">
                  Sokra<span className="text-[#FF8C42]">Kids</span>
                </span>
                <span className="text-[10px] font-bold tracking-wider uppercase text-[#64748B]">
                  Marco Legal & Familias
                </span>
              </div>
            </Link>

            {/* Selector de Documentos en Escritorio */}
            <nav className="hidden lg:flex items-center gap-1.5 overflow-x-auto py-1">
              {LEGAL_NAV.map((item) => {
                const Icon = item.icon;
                const isActive = location.pathname === item.path;
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                      isActive
                        ? 'bg-[#2B5B84] text-white shadow-[0_2px_0_#1E3A56] translate-y-[-1px]'
                        : 'text-[#64748B] hover:text-[#1E293B] hover:bg-[#EAF0F6]'
                    }`}
                  >
                    <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-[#FF8C42]' : 'text-current'}`} />
                    <span>{item.label}</span>
                    {item.hasPdf && (
                      <span className="bg-[#FF8C42] text-white text-[9px] font-black px-1.5 py-0.2 rounded">
                        PDF
                      </span>
                    )}
                  </Link>
                );
              })}
            </nav>

            {/* Botones de Acción */}
            <div className="flex items-center gap-2">
              <button
                onClick={handlePrint}
                className="crayon-btn-3d px-3 py-1.5 text-xs text-[#2B5B84] border-2 border-[#2B5B84] shadow-[0_2px_0_#1E3A56] flex items-center gap-1.5"
                title="Imprimir documento con maquetación limpia"
              >
                <Printer className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Imprimir</span>
              </button>

              {pdfDownloadUrl && (
                <a
                  href={pdfDownloadUrl}
                  download="Guia-Familias-SokraKids.pdf"
                  className="crayon-btn-3d px-3 py-1.5 text-xs text-white bg-[#FF8C42] hover:bg-[#FFA05E] border-2 border-[#2B5B84] shadow-[0_2px_0_#D96016] flex items-center gap-1.5"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Descargar PDF</span>
                </a>
              )}

              <Link
                to="/"
                className="crayon-btn-primary px-3 py-1.5 text-xs flex items-center gap-1.5 ml-1"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Volver a Inicio</span>
              </Link>
            </div>

          </div>

          {/* Selector de pestañas para móvil */}
          <div className="lg:hidden flex items-center gap-1.5 overflow-x-auto py-2 border-t border-[#E2E8F0] scrollbar-none">
            {LEGAL_NAV.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap transition-all ${
                    isActive
                      ? 'bg-[#2B5B84] text-white shadow-sm'
                      : 'text-[#64748B] hover:text-[#1E293B] bg-[#F1F5F9]'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </div>

        </div>
      </header>

      {/* ================= CONTENEDOR PRINCIPAL ================= */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 print:p-0 print:max-w-none">
        
        {/* Breadcrumb de Navegación (Oculto en Impresión) */}
        <nav className="flex items-center gap-2 text-xs font-bold text-[#64748B] mb-6 print:hidden">
          <Link to="/" className="hover:text-[#2B5B84] transition-colors">Inicio</Link>
          <ChevronRight className="w-3.5 h-3.5 text-[#94A3B8]" />
          <span>Privacidad, Seguridad y Familias</span>
          <ChevronRight className="w-3.5 h-3.5 text-[#94A3B8]" />
          <span className="text-[#2B5B84]">{title}</span>
        </nav>

        {/* Encabezado Oficial del Documento */}
        <div className="bg-white border-3 border-[#2B5B84] rounded-3xl p-6 sm:p-10 shadow-[0_6px_0_#1E3A56] mb-10 relative overflow-hidden print:border-2 print:border-black print:rounded-xl print:p-6 print:shadow-none print:mb-6">
          
          {/* Etiquetas Reguladoras y Metadatos */}
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <div className="flex flex-wrap items-center gap-2">
              <span 
                className="text-xs font-black uppercase tracking-wider px-3.5 py-1 rounded-full text-white print:text-black print:border print:border-black print:bg-white"
                style={{ backgroundColor: badgeColor }}
              >
                {badge}
              </span>
              <span className="text-xs font-black uppercase tracking-wider px-3 py-1 rounded-full bg-[#EAF0F6] text-[#2B5B84] border border-[#2B5B84] print:border-black print:text-black">
                {regulationTag}
              </span>
            </div>

            <div className="flex items-center gap-4 text-xs font-bold text-[#64748B] print:text-black">
              <div className="flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-[#2B5B84] print:text-black" />
                <span>{lastUpdated}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-[#FF8C42] print:text-black" />
                <span>{readTime}</span>
              </div>
            </div>
          </div>

          <h1 className="text-2xl sm:text-4xl lg:text-5xl font-black font-quicksand text-[#1E293B] tracking-tight leading-tight print:text-black print:text-3xl">
            {title}
          </h1>

          <p className="text-base sm:text-lg font-semibold text-[#475569] mt-3 leading-relaxed max-w-4xl print:text-black">
            {subtitle}
          </p>

          {/* Caja Resumen Ejecutivo */}
          <div className="mt-6 p-4 sm:p-5 bg-[#F8FAFC] border-2 border-[#CBD5E1] rounded-2xl print:border-black print:bg-white">
            <h4 className="text-xs font-black uppercase tracking-wider text-[#2B5B84] mb-1 print:text-black">
              Declaración Institucional SokraKids:
            </h4>
            <p className="text-xs sm:text-sm font-medium text-[#334155] leading-relaxed print:text-black">
              {summary}
            </p>
          </div>

          {/* Barra de acción rápida para impresión en versión web */}
          <div className="mt-6 pt-5 border-t border-[#E2E8F0] flex flex-wrap items-center justify-between gap-4 print:hidden">
            <div className="flex items-center gap-2 text-xs font-bold text-[#64748B]">
              <ShieldCheck className="w-4 h-4 text-[#38B000]" />
              <span>Documento oficial de obligado cumplimiento para SokraKids Educational Technologies S.L.</span>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={handlePrint}
                className="text-xs font-black text-[#2B5B84] hover:text-[#1E4160] underline flex items-center gap-1"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>Imprimir o exportar a PDF</span>
              </button>
            </div>
          </div>

        </div>

        {/* ================= CONTENIDO CON ÍNDICE LATERAL ================= */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Índice de Contenidos Sticky en Escritorio (Oculto en Impresión) */}
          <aside className="lg:col-span-4 sticky top-28 bg-white border-2 border-[#2B5B84] rounded-2xl p-5 shadow-[0_3px_0_#1E3A56] print:hidden">
            <div className="flex items-center justify-between mb-3 pb-2 border-b border-[#E2E8F0]">
              <h3 className="text-xs font-black font-quicksand uppercase tracking-wider text-[#2B5B84]">
                Índice de la Regulación
              </h3>
              <span className="text-[10px] font-bold text-[#94A3B8]">
                {toc.length} apartados
              </span>
            </div>

            <nav className="space-y-1">
              {toc.map((item, idx) => {
                const isActive = activeTocId === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      const target = document.getElementById(item.id);
                      if (target) {
                        const top = target.getBoundingClientRect().top + window.scrollY - 100;
                        window.scrollTo({ top, behavior: 'smooth' });
                        setActiveTocId(item.id);
                      }
                    }}
                    className={`block px-3 py-2 rounded-xl text-xs font-bold transition-all text-left ${
                      isActive
                        ? 'bg-[#EAF0F6] text-[#2B5B84] border-l-4 border-[#2B5B84] pl-3.5 font-black'
                        : 'text-[#64748B] hover:text-[#1E293B] hover:bg-[#F8FAFC]'
                    }`}
                  >
                    <span className="text-[#94A3B8] font-medium mr-1.5">{idx + 1}.</span>
                    <span>{item.title}</span>
                  </a>
                );
              })}
            </nav>

            {/* Enlace DPO */}
            <div className="mt-5 pt-4 border-t border-[#E2E8F0] text-[11px] text-[#64748B]">
              <p className="font-bold text-[#1E293B]">¿Consultas sobre esta política?</p>
              <a 
                href="mailto:privacidad@sokrakids.com" 
                className="text-[#2B5B84] hover:underline font-bold mt-0.5 inline-block"
              >
                privacidad@sokrakids.com
              </a>
            </div>
          </aside>

          {/* Cuerpo Central del Documento */}
          <div className="lg:col-span-8 space-y-8 print:col-span-12 print:space-y-6">
            {children}
          </div>

        </div>

      </main>

      {/* ================= PIE DE PÁGINA ESPECÍFICO ================= */}
      <footer className="bg-[#1E293B] text-white pt-12 pb-10 border-t-4 border-[#2B5B84] mt-16 print:border-t-2 print:border-black print:bg-white print:text-black print:mt-8 print:pt-4 print:pb-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 pb-8 border-b border-[#334155] print:border-b print:border-black print:pb-4">
            
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <span className="text-xl font-black font-quicksand text-white print:text-black">
                  Sokra<span className="text-[#FF8C42]">Kids</span>
                </span>
                <span className="text-[10px] font-bold bg-[#334155] text-[#38B000] px-2 py-0.5 rounded border border-[#475569] print:hidden">
                  Compliance
                </span>
              </div>
              <p className="text-xs text-[#94A3B8] leading-relaxed font-medium print:text-black">
                Plataforma de tutoría socrática adaptativa por voz para niños y escuelas. Regulada conforme a los más altos estándares éticos y de ciberseguridad internacional.
              </p>
            </div>

            <div>
              <h5 className="text-xs font-black font-quicksand uppercase tracking-wider text-[#FF8C42] mb-3 print:text-black">
                Marco Legal Infantil
              </h5>
              <ul className="space-y-2 text-xs font-semibold text-[#94A3B8] print:text-black">
                <li><Link to="/politica-privacidad" className="hover:text-white transition-colors">Política de Privacidad Infantil</Link></li>
                <li><Link to="/compromiso-voz" className="hover:text-white transition-colors">Compromiso Ético de Voz e IA</Link></li>
                <li><Link to="/terminos-servicio" className="hover:text-white transition-colors">Términos de Servicio y Cancelación</Link></li>
                <li><Link to="/seguridad-coppa" className="hover:text-white transition-colors">Seguridad de Datos COPPA</Link></li>
              </ul>
            </div>

            <div>
              <h5 className="text-xs font-black font-quicksand uppercase tracking-wider text-[#38B000] mb-3 print:text-black">
                Recursos para Familias
              </h5>
              <ul className="space-y-2 text-xs font-semibold text-[#94A3B8] print:text-black">
                <li><Link to="/guia-padres" className="hover:text-white transition-colors font-bold text-[#FF8C42]">Guía para Padres (PDF Oficial)</Link></li>
                <li><Link to="/#metodo" className="hover:text-white transition-colors">Método Socrático Explicado</Link></li>
                <li><Link to="/#pilares" className="hover:text-white transition-colors">Radar de Lagunas Conceptuales</Link></li>
                <li><a href="mailto:hola@sokrakids.com" className="hover:text-white transition-colors">Atención Pedagógica</a></li>
              </ul>
            </div>

            <div>
              <h5 className="text-xs font-black font-quicksand uppercase tracking-wider text-[#2B5B84] mb-3 print:text-black">
                Cumplimiento Regulatorio
              </h5>
              <div className="space-y-2 text-xs text-[#94A3B8] font-medium print:text-black">
                <p>✦ COPPA Rule 16 C.F.R. § 312 (FTC)</p>
                <p>✦ RGPD / GDPR-K (Reglamento UE 2016/679)</p>
                <p>✦ EU AI Act (Reglamento UE 2024/1689)</p>
                <p>✦ LOPDGDD 3/2018 (España)</p>
                <p>✦ TRLGDCU RD 1/2007 (Consumidores)</p>
              </div>
            </div>

          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-[#64748B] font-semibold gap-3 print:pt-3 print:text-black">
            <p>© 2026 SokraKids Educational Technologies S.L. Todos los derechos reservados.</p>
            <div className="flex items-center gap-1.5 text-[#94A3B8] print:text-black">
              <span>Diseñado con rigor ético</span>
              <Heart className="w-3.5 h-3.5 text-[#FF8C42] fill-current" />
              <span>para proteger la infancia en el entorno digital.</span>
            </div>
          </div>

        </div>
      </footer>

    </div>
  );
};
