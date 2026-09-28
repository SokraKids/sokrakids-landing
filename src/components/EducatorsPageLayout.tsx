import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  GraduationCap, 
  Users, 
  School, 
  Radar, 
  Sparkles, 
  Mail, 
  ArrowLeft, 
  Clock, 
  ChevronRight,
  ShieldCheck,
  Heart,
  ExternalLink
} from 'lucide-react';
import { SocratesHead } from './SocratesHead';

export interface TocItem {
  id: string;
  title: string;
}

export interface EducatorsPageLayoutProps {
  title: string;
  subtitle: string;
  badge: string;
  badgeColor?: string;
  audienceTag: string;
  readTime: string;
  summary: string;
  toc: TocItem[];
  prevPage?: { path: string; label: string };
  nextPage?: { path: string; label: string };
  children: React.ReactNode;
}

const EDUCATORS_NAV = [
  { path: '/educadores-hogar', label: 'Educadores & Hogar', icon: GraduationCap },
  { path: '/planes-familias', label: 'Planes para Familias', icon: Users },
  { path: '/sokrakids-aula', label: 'SokraKids en el Aula', icon: School },
  { path: '/radar-lagunas', label: 'Radar de Lagunas', icon: Radar },
  { path: '/acceso-prioritario', label: 'Acceso Prioritario', icon: Sparkles },
  { path: '/contacto-colegios', label: 'Contacto Colegios', icon: Mail },
];

export const EducatorsPageLayout: React.FC<EducatorsPageLayoutProps> = ({
  title,
  subtitle,
  badge,
  badgeColor = '#38B000',
  audienceTag,
  readTime,
  summary,
  toc,
  prevPage,
  nextPage,
  children
}) => {
  const location = useLocation();
  const [activeTocId, setActiveTocId] = useState<string>(toc[0]?.id || '');

  // Scroll al inicio al cambiar de página
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  // Observer reactivo para el índice lateral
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
    <div className="min-h-screen bg-[#F8F9FA] text-[#1E293B] flex flex-col font-sans selection:bg-[#38B000] selection:text-white print:bg-white print:text-black">
      
      {/* ================= ENCABEZADO SUPERIOR STICKY ================= */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b-2 border-[#D0DBE5] print:hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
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
                <span className="text-[10px] font-bold tracking-wide uppercase text-[#38B000]">
                  Comunidad Educativa & Hogar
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
                <span>Volver a Inicio</span>
              </Link>

              <Link
                to="/contacto-colegios"
                className="crayon-btn-3d px-3.5 py-1.5 text-xs text-[#2B5B84] flex items-center gap-1.5"
              >
                <School className="w-3.5 h-3.5 text-[#38B000]" />
                <span className="hidden sm:inline">Solicitar</span> Demo Colegios
              </Link>

              <a
                href="https://app.sokrakids.com"
                target="_blank"
                rel="noopener noreferrer"
                className="crayon-btn-primary px-3.5 py-1.5 text-xs flex items-center gap-1.5"
              >
                <span>Acceder a la App</span>
                <ExternalLink className="w-3 h-3 opacity-80" />
              </a>
            </div>

          </div>

          {/* ================= SUB-BARRA DE NAVEGACIÓN EDUCATIVA ================= */}
          <nav 
            className="flex items-center gap-1 sm:gap-2 overflow-x-auto py-2 border-t border-[#E2E8F0] scrollbar-none text-xs font-bold font-quicksand"
            aria-label="Navegación del Área Educadores y Hogar"
          >
            {EDUCATORS_NAV.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl whitespace-nowrap transition-all ${
                    isActive
                      ? 'bg-[#38B000] text-white shadow-[0_2px_0_#2B8000] font-black'
                      : 'text-[#475569] hover:text-[#1E293B] hover:bg-[#EAF0F6]'
                  }`}
                >
                  <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-white' : 'text-[#38B000]'}`} />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>

        </div>
      </header>

      {/* ================= HERO HEADER DEL DOCUMENTO ================= */}
      <section className="bg-gradient-to-b from-[#EAF6ED] via-[#F3FAF5] to-[#F8F9FA] border-b-2 border-[#D0DBE5] pt-8 pb-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Breadcrumbs de navegación */}
          <div className="flex items-center gap-1.5 text-xs font-bold text-[#64748B] mb-5 print:hidden">
            <Link to="/" className="hover:text-[#2B5B84] transition-colors">Inicio</Link>
            <ChevronRight className="w-3.5 h-3.5 text-[#94A3B8]" />
            <Link to="/educadores-hogar" className="hover:text-[#38B000] transition-colors">Educadores & Hogar</Link>
            <ChevronRight className="w-3.5 h-3.5 text-[#94A3B8]" />
            <span className="text-[#1E293B] font-extrabold truncate max-w-[200px] sm:max-w-none">{title}</span>
          </div>

          <div className="max-w-4xl">
            {/* Badges de meta-información */}
            <div className="flex flex-wrap items-center gap-2.5 mb-4">
              <span 
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider text-white shadow-[0_2px_0_rgba(0,0,0,0.15)]"
                style={{ backgroundColor: badgeColor }}
              >
                <Sparkles className="w-3.5 h-3.5" />
                {badge}
              </span>

              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider bg-white text-[#2B5B84] border-2 border-[#2B5B84]/30 shadow-xs">
                {audienceTag}
              </span>

              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-[#EAF0F6] text-[#475569] border border-[#CBD5E1]">
                <Clock className="w-3.5 h-3.5 text-[#38B000]" />
                Lectura: {readTime}
              </span>
            </div>

            {/* Título Principal */}
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black font-quicksand text-[#1E293B] tracking-tight leading-tight mb-4">
              {title}
            </h1>

            {/* Subtítulo descriptivo */}
            <p className="text-base sm:text-lg lg:text-xl font-bold font-quicksand text-[#475569] leading-relaxed mb-6">
              {subtitle}
            </p>

            {/* Resumen pedagógico */}
            <div className="crayon-card bg-white p-4 sm:p-5 border-2 border-[#38B000]/40 shadow-[0_3px_0_#38B000]">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-xl bg-[#EAF6ED] text-[#38B000] flex items-center justify-center shrink-0 mt-0.5 border border-[#38B000]/30 font-black text-xs">
                  🌱
                </div>
                <div>
                  <h4 className="text-xs font-black uppercase tracking-wider text-[#38B000] mb-1 font-quicksand">
                    Misión Educativa
                  </h4>
                  <p className="text-sm font-semibold text-[#334155] leading-normal">
                    {summary}
                  </p>
                </div>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* ================= CONTENIDO PRINCIPAL Y SIDEBAR ================= */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14 flex-1 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          
          {/* Columna de Navegación Lateral (TOC) */}
          <aside className="lg:col-span-4 print:hidden">
            <div className="sticky top-28 space-y-6">
              
              <div className="crayon-card p-5 bg-white border-2 border-[#D0DBE5]">
                <h3 className="text-xs font-black uppercase tracking-wider text-[#2B5B84] mb-3.5 flex items-center gap-2 font-quicksand">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#38B000] inline-block animate-pulse"></span>
                  Índice del Documento
                </h3>
                <nav className="space-y-1.5" aria-label="Secciones de la página">
                  {toc.map((item, idx) => {
                    const isActive = activeTocId === item.id;
                    return (
                      <a
                        key={item.id}
                        href={`#${item.id}`}
                        onClick={(e) => {
                          e.preventDefault();
                          const el = document.getElementById(item.id);
                          if (el) {
                            const y = el.getBoundingClientRect().top + window.scrollY - 100;
                            window.scrollTo({ top: y, behavior: 'smooth' });
                            setActiveTocId(item.id);
                          }
                        }}
                        className={`block text-xs font-bold py-2 px-3 rounded-xl transition-all ${
                          isActive
                            ? 'bg-[#EAF6ED] text-[#2B8000] font-black border-l-4 border-[#38B000] translate-x-1 shadow-xs'
                            : 'text-[#64748B] hover:text-[#1E293B] hover:bg-[#F1F5F9]'
                        }`}
                      >
                        <span className="opacity-60 mr-1.5 font-mono">0{idx + 1}.</span>
                        {item.title}
                      </a>
                    );
                  })}
                </nav>
              </div>

              {/* Tarjeta de Garantía Educativa */}
              <div className="crayon-card p-4 sm:p-5 bg-gradient-to-br from-[#FFF9EB] to-[#FFF3D6] border-2 border-[#FFB703] relative overflow-hidden">
                <div className="flex items-center gap-2 mb-2">
                  <ShieldCheck className="w-4 h-4 text-[#D48B00]" />
                  <span className="text-xs font-black uppercase tracking-wider text-[#996500] font-quicksand">
                    Garantía para el Aula y el Hogar
                  </span>
                </div>
                <p className="text-xs font-semibold text-[#664400] leading-relaxed">
                  SokraKids garantiza un entorno <strong>100% libre de anuncios</strong>, sin algoritmos de adicción ni micropagos. Respetamos el ritmo biológico y emocional de cada alumno.
                </p>
                <div className="mt-3 pt-3 border-t border-[#FFD166]/50 flex items-center justify-between text-[11px] font-bold text-[#996500]">
                  <span>Cumplimiento LOMLOE & COPPA</span>
                  <span className="text-emerald-700">✓ Certificado</span>
                </div>
              </div>

            </div>
          </aside>

          {/* Columna de Contenido Central */}
          <article className="lg:col-span-8 space-y-10 min-w-0">
            {children}

            {/* Paginación Inferior Anterior / Siguiente */}
            <div className="pt-8 border-t-2 border-[#E2E8F0] grid grid-cols-1 sm:grid-cols-2 gap-4 print:hidden">
              {prevPage ? (
                <Link
                  to={prevPage.path}
                  className="crayon-card p-4 bg-white hover:bg-[#F8FAFC] border-2 border-[#CBD5E1] flex flex-col group transition-all"
                >
                  <span className="text-[10px] font-black uppercase tracking-wider text-[#64748B] group-hover:text-[#2B5B84] flex items-center gap-1 mb-1">
                    ← Sección Anterior
                  </span>
                  <span className="text-sm font-black font-quicksand text-[#1E293B] group-hover:text-[#2B5B84]">
                    {prevPage.label}
                  </span>
                </Link>
              ) : <div />}

              {nextPage && (
                <Link
                  to={nextPage.path}
                  className="crayon-card p-4 bg-white hover:bg-[#F8FAFC] border-2 border-[#CBD5E1] flex flex-col text-right sm:items-end group transition-all"
                >
                  <span className="text-[10px] font-black uppercase tracking-wider text-[#64748B] group-hover:text-[#38B000] flex items-center gap-1 justify-end mb-1">
                    Siguiente Sección →
                  </span>
                  <span className="text-sm font-black font-quicksand text-[#1E293B] group-hover:text-[#38B000]">
                    {nextPage.label}
                  </span>
                </Link>
              )}
            </div>

            {/* Banner Call to Action para Colegios y Familias */}
            <div className="crayon-card p-6 sm:p-8 !bg-[#2B5B84] text-white border-3 border-[#1E3A56] shadow-[0_5px_0_#14283C] text-center print:hidden relative">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-white/15 text-[#FF8C42] border-2 border-white/20 mb-3 shadow-xs">
                <Heart className="w-6 h-6 fill-[#FF8C42]" />
              </div>
              <h3 className="text-xl sm:text-2xl font-black font-quicksand text-white mb-2">
                ¿Lideras un centro educativo o educas en casa?
              </h3>
              <p className="text-sm font-semibold text-white/90 max-w-xl mx-auto mb-5 leading-relaxed">
                Descubre cómo SokraKids transforma el bloqueo matemático en confianza intelectual. Solicita una demostración guiada o prueba gratis en tu dispositivo.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3">
                {location.pathname !== '/contacto-colegios' ? (
                  <Link
                    to="/contacto-colegios"
                    className="crayon-btn-3d px-5 py-2.5 text-sm !bg-white !text-[#2B5B84] hover:!bg-[#F0F6FA] !border-white shadow-[0_4px_0_rgba(0,0,0,0.2)] font-black"
                  >
                    Hablar con el Equipo Pedagógico
                  </Link>
                ) : (
                  <a
                    href="#formulario-colegios"
                    onClick={(e) => {
                      e.preventDefault();
                      const el = document.getElementById('formulario-colegios');
                      if (el) el.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="crayon-btn-3d px-5 py-2.5 text-sm !bg-white !text-[#2B5B84] hover:!bg-[#F0F6FA] !border-white shadow-[0_4px_0_rgba(0,0,0,0.2)] font-black"
                  >
                    Ir al Formulario de Solicitud
                  </a>
                )}
                <Link
                  to="/simulador-voz"
                  className="px-5 py-2.5 text-sm font-black font-quicksand rounded-2xl bg-white/15 hover:bg-white/25 text-white border-2 border-white/30 transition-all shadow-xs"
                >
                  Probar el Simulador de Voz
                </Link>
              </div>
            </div>

          </article>

        </div>
      </main>

    </div>
  );
};
