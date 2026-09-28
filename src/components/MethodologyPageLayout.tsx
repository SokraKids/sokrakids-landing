import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  Brain, 
  Sparkles, 
  Mic, 
  BookOpen, 
  PenTool, 
  ArrowLeft, 
  Clock, 
  ChevronRight,
  ShieldCheck,
  Heart,
  Layers,
  ExternalLink
} from 'lucide-react';
import { SocratesHead } from './SocratesHead';

export interface TocItem {
  id: string;
  title: string;
}

export interface MethodologyPageLayoutProps {
  title: string;
  subtitle: string;
  badge: string;
  badgeColor?: string;
  pillarTag: string;
  targetAge?: string;
  readTime: string;
  summary: string;
  toc: TocItem[];
  prevPage?: { path: string; label: string };
  nextPage?: { path: string; label: string };
  children: React.ReactNode;
}

const METHODOLOGY_NAV = [
  { path: '/metodologia', label: 'Visión Metodológica', icon: Brain },
  { path: '/metodo-socratico', label: 'Método Socrático', icon: Sparkles },
  { path: '/andamiaje-cognitivo', label: 'Andamiaje Cognitivo', icon: Layers },
  { path: '/simulador-voz', label: 'Simulador de Voz', icon: Mic },
  { path: '/curriculum-edades', label: 'Currículum por Edades', icon: BookOpen },
  { path: '/pizarra-reactiva', label: 'Pizarra Reactiva', icon: PenTool },
];

export const MethodologyPageLayout: React.FC<MethodologyPageLayoutProps> = ({
  title,
  subtitle,
  badge,
  badgeColor = '#2B5B84',
  pillarTag,
  targetAge = '6 a 14 años',
  readTime,
  summary,
  toc,
  prevPage,
  nextPage,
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

  return (
    <div className="min-h-screen bg-[#F8F9FA] text-[#1E293B] flex flex-col font-sans selection:bg-[#FF8C42] selection:text-white print:bg-white print:text-black">
      
      {/* ================= ENCABEZADO SUPERIOR STICKY ================= */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b-2 border-[#D0DBE5] print:hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Fila Principal de la Barra de Navegación */}
          <div className="h-18 flex items-center justify-between gap-4 py-2">
            
            {/* Logo de SokraKids con la cabeza de Sócrates */}
            <Link to="/" className="flex items-center gap-3 group shrink-0">
              <div className="w-11 h-11 flex items-center justify-center bg-white border-2 border-[#2B5B84] rounded-2xl shadow-[0_3px_0_#1E3A56] group-hover:rotate-6 transition-transform overflow-hidden p-1">
                <SocratesHead size={36} />
              </div>
              <div className="flex flex-col">
                <span className="text-2xl font-black font-quicksand tracking-tight text-[#2B5B84] leading-none">
                  Sokra<span className="text-[#FF8C42]">Kids</span>
                </span>
                <span className="text-[10px] font-bold tracking-wide uppercase text-[#64748B]">
                  Marco Metodológico
                </span>
              </div>
            </Link>

            {/* Enlaces y Acciones */}
            <div className="flex items-center gap-2 sm:gap-3">
              <Link 
                to="/"
                className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold text-[#475569] hover:text-[#2B5B84] rounded-xl hover:bg-[#EAF0F6] transition-colors"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Volver a la Landing</span>
              </Link>

              <Link
                to="/simulador-voz"
                className="crayon-btn-3d px-3.5 py-1.5 text-xs text-[#2B5B84] flex items-center gap-1.5"
              >
                <Mic className="w-3.5 h-3.5 text-[#FF8C42]" />
                <span className="hidden sm:inline">Probar</span> Demo de Voz
              </Link>

              <a
                href="https://app.sokrakids.com"
                target="_blank"
                rel="noopener noreferrer"
                className="crayon-btn-primary px-3.5 py-1.5 text-xs flex items-center gap-1.5"
              >
                <span>Entrar al Aula</span>
                <ExternalLink className="w-3 h-3 opacity-80" />
              </a>
            </div>

          </div>

          {/* Subbarra Horizontal de Navegación entre Páginas Metodológicas */}
          <nav className="flex items-center gap-1 sm:gap-2 overflow-x-auto py-2 scrollbar-none border-t border-[#E2E8F0]">
            {METHODOLOGY_NAV.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                    isActive
                      ? 'bg-[#2B5B84] text-white shadow-[0_2px_0_#1E3A56]'
                      : 'text-[#64748B] hover:text-[#1E293B] hover:bg-[#EAF0F6]'
                  }`}
                >
                  <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-[#FF8C42]' : 'text-current'}`} />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>

        </div>
      </header>

      {/* ================= HERO DE LA PÁGINA ================= */}
      <section className="bg-gradient-to-b from-white to-[#F8F9FA] border-b-2 border-[#D0DBE5] pt-10 pb-12 print:border-b-0 print:pb-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Breadcrumbs */}
          <div className="flex items-center gap-2 text-xs font-bold text-[#64748B] mb-4 print:hidden">
            <Link to="/" className="hover:text-[#2B5B84]">Inicio</Link>
            <ChevronRight className="w-3 h-3 text-[#94A3B8]" />
            <Link to="/metodologia" className="hover:text-[#2B5B84]">Metodología</Link>
            <ChevronRight className="w-3 h-3 text-[#94A3B8]" />
            <span className="text-[#2B5B84]">{title}</span>
          </div>

          {/* Badges y Tags */}
          <div className="flex flex-wrap items-center gap-2.5 mb-4">
            <span 
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider text-white border-2 border-[#1E3A56] shadow-[0_2px_0_#1E3A56]"
              style={{ backgroundColor: badgeColor }}
            >
              <Sparkles className="w-3.5 h-3.5" />
              {badge}
            </span>

            <span className="px-3 py-1 bg-[#FFF3EB] text-[#E06F26] border border-[#FF8C42] rounded-full text-xs font-black uppercase tracking-wider">
              {pillarTag}
            </span>

            <span className="px-3 py-1 bg-[#EBF8E6] text-[#2D8C00] border border-[#38B000] rounded-full text-xs font-black uppercase tracking-wider">
              Edad: {targetAge}
            </span>
          </div>

          {/* Titular y Subtítulo */}
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black font-quicksand text-[#1E293B] tracking-tight mb-4">
            {title}
          </h1>

          <p className="text-lg sm:text-xl font-medium text-[#475569] leading-relaxed max-w-3xl mb-6">
            {subtitle}
          </p>

          {/* Metadatos y Tiempo de Lectura */}
          <div className="flex flex-wrap items-center gap-4 text-xs font-bold text-[#64748B] pt-4 border-t border-[#D0DBE5]">
            <div className="flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-[#FF8C42]" />
              <span>Lectura: {readTime}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Brain className="w-4 h-4 text-[#2B5B84]" />
              <span>Pedagogía cognitiva activa</span>
            </div>
            <div className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-[#38B000]" />
              <span>Avalado por docentes de matemáticas</span>
            </div>
          </div>

          {/* Resumen Ejecutivo Destacado */}
          <div className="mt-6 p-4 sm:p-5 bg-white border-2 border-[#2B5B84] rounded-2xl shadow-[0_3px_0_#1E3A56] max-w-3xl">
            <div className="text-xs font-black uppercase tracking-wider text-[#2B5B84] mb-1 flex items-center gap-1.5">
              <span>💡 Principio Pedagógico Clave</span>
            </div>
            <p className="text-sm font-semibold text-[#1E293B] leading-relaxed">
              {summary}
            </p>
          </div>

        </div>
      </section>

      {/* ================= CONTENIDO PRINCIPAL A 2 COLUMNAS ================= */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex-1 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          
          {/* ================= BARRA LATERAL (TOC) ================= */}
          <aside className="lg:col-span-4 sticky top-28 hidden lg:block print:hidden">
            <div className="crayon-card p-6 bg-white space-y-6">
              
              <div>
                <h3 className="text-xs font-black uppercase tracking-wider text-[#64748B] mb-3">
                  Índice del Capítulo
                </h3>
                <nav className="space-y-1">
                  {toc.map((item, idx) => (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      className={`block px-3 py-2 rounded-xl text-xs font-bold transition-all ${
                        activeTocId === item.id
                          ? 'bg-[#EAF0F6] text-[#2B5B84] border-l-4 border-[#2B5B84] translate-x-1'
                          : 'text-[#64748B] hover:text-[#1E293B] hover:bg-[#F8F9FA]'
                      }`}
                    >
                      <span className="mr-2 text-[#94A3B8]">{idx + 1}.</span>
                      {item.title}
                    </a>
                  ))}
                </nav>
              </div>

              {/* Tarjeta de Consejo de Sócrates */}
              <div className="p-4 bg-[#FFF3EB] border-2 border-[#FF8C42] rounded-2xl shadow-[0_2px_0_#D96016]">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-8 h-8 rounded-xl bg-white border border-[#FF8C42] flex items-center justify-center overflow-hidden p-0.5">
                    <SocratesHead size={28} />
                  </div>
                  <span className="text-xs font-black font-quicksand text-[#E06F26]">
                    Consejo de Sócrates
                  </span>
                </div>
                <p className="text-xs font-bold text-[#1E293B] leading-relaxed">
                  "El error en matemáticas no es un fracaso; es el peldaño que nos enseña qué pregunta formular a continuación."
                </p>
              </div>

              {/* Botón CTA al Simulador */}
              <Link
                to="/simulador-voz"
                className="crayon-mic-btn w-full py-3 px-4 text-xs font-black flex items-center justify-center gap-2 text-center"
              >
                <Mic className="w-4 h-4" />
                <span>Ver el Método en Vivo</span>
              </Link>

            </div>
          </aside>

          {/* ================= CONTENIDO DEL ARTÍCULO ================= */}
          <main className="lg:col-span-8 space-y-10">
            {children}

            {/* Paginación Inferior: Página Anterior / Siguiente */}
            <div className="pt-8 border-t-2 border-[#D0DBE5] grid grid-cols-1 sm:grid-cols-2 gap-4 print:hidden">
              {prevPage ? (
                <Link
                  to={prevPage.path}
                  className="p-4 bg-white border-2 border-[#D0DBE5] hover:border-[#2B5B84] rounded-2xl flex flex-col items-start transition-all shadow-[0_2px_0_#D0DBE5] hover:-translate-y-0.5"
                >
                  <span className="text-[11px] font-black uppercase tracking-wider text-[#64748B] flex items-center gap-1">
                    <ArrowLeft className="w-3 h-3" /> Tema Anterior
                  </span>
                  <span className="text-sm font-black font-quicksand text-[#2B5B84] mt-1">
                    {prevPage.label}
                  </span>
                </Link>
              ) : <div />}

              {nextPage ? (
                <Link
                  to={nextPage.path}
                  className="p-4 bg-white border-2 border-[#D0DBE5] hover:border-[#2B5B84] rounded-2xl flex flex-col items-end text-right transition-all shadow-[0_2px_0_#D0DBE5] hover:-translate-y-0.5"
                >
                  <span className="text-[11px] font-black uppercase tracking-wider text-[#64748B] flex items-center gap-1">
                    Siguiente Tema <ChevronRight className="w-3 h-3" />
                  </span>
                  <span className="text-sm font-black font-quicksand text-[#2B5B84] mt-1">
                    {nextPage.label}
                  </span>
                </Link>
              ) : <div />}
            </div>
          </main>

        </div>
      </div>

      {/* ================= FOOTER DE LA PÁGINA ================= */}
      <footer className="bg-[#1E293B] text-white pt-10 pb-8 border-t-4 border-[#2B5B84] mt-12 print:hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-semibold text-[#94A3B8]">
            <div className="flex items-center gap-2">
              <SocratesHead size={24} />
              <span>SokraKids — Marco Pedagógico & Metodología Socrática © 2026</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span>Hecho con</span>
              <Heart className="w-3.5 h-3.5 text-[#FF8C42] fill-current" />
              <span>para aprender a pensar, no a copiar.</span>
            </div>
          </div>
        </div>
      </footer>

    </div>
  );
};
export default MethodologyPageLayout;
