import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShieldCheck, FileDown, ArrowUpRight } from 'lucide-react';
import { SocratesHead } from './SocratesHead';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#1E293B] text-white pt-16 pb-12 border-t-4 border-[#2B5B84] relative z-10 print:hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-[#334155]">
          
          {/* Columna Marca */}
          <div className="lg:col-span-2 flex flex-col items-start">
            <Link to="/" className="flex items-center gap-3 mb-4 group">
              <div className="w-12 h-12 flex items-center justify-center bg-white border-2 border-[#2B5B84] rounded-2xl shadow-[0_3px_0_#1E3A56] group-hover:rotate-6 transition-transform overflow-hidden p-1">
                <SocratesHead size={38} />
              </div>
              <span className="text-3xl font-black font-quicksand tracking-tight text-white">
                Sokra<span className="text-[#FF8C42]">Kids</span>
              </span>
            </Link>

            <p className="text-sm font-medium text-[#94A3B8] leading-relaxed max-w-sm mb-6">
              El tutor socrático de matemáticas por voz para niños. Aprender a pensar, no a copiar: andamiaje cognitivo que despierta el razonamiento y la perseverancia.
            </p>

            <Link
              to="/seguridad-coppa"
              className="flex items-center gap-2 text-xs font-bold text-[#E2E8F0] bg-[#334155] hover:bg-[#3E4F66] px-3 py-1.5 rounded-xl border border-[#475569] transition-all cursor-pointer group"
              title="Ver protocolos y arquitectura de seguridad COPPA"
            >
              <ShieldCheck className="w-4 h-4 text-[#38B000] group-hover:scale-110 transition-transform" />
              <span>Conforme a COPPA · 100% Libre de Publicidad</span>
              <ArrowUpRight className="w-3 h-3 text-[#94A3B8] group-hover:text-white" />
            </Link>
          </div>

          {/* Columna Método */}
          <div>
            <Link to="/metodologia" className="group block mb-4">
              <h4 className="text-xs font-black font-quicksand uppercase tracking-wider text-[#FF8C42] group-hover:text-white transition-colors">
                Metodología
              </h4>
            </Link>
            <ul className="space-y-2.5 text-sm font-semibold text-[#94A3B8]">
              <li><Link to="/metodo-socratico" className="hover:text-white transition-colors">Método Socrático</Link></li>
              <li><Link to="/andamiaje-cognitivo" className="hover:text-white transition-colors">Andamiaje Cognitivo</Link></li>
              <li><Link to="/simulador-voz" className="hover:text-white transition-colors">Simulador de Voz</Link></li>
              <li><Link to="/curriculum-edades" className="hover:text-white transition-colors">Currículum por Edades</Link></li>
              <li><Link to="/pizarra-reactiva" className="hover:text-white transition-colors">Pizarra Reactiva</Link></li>
            </ul>
          </div>

          {/* Columna Para Familias y Colegios */}
          <div>
            <Link to="/educadores-hogar" className="group block mb-4">
              <h4 className="text-xs font-black font-quicksand uppercase tracking-wider text-[#38B000] group-hover:text-white transition-colors">
                Educadores & Hogar
              </h4>
            </Link>
            <ul className="space-y-2.5 text-sm font-semibold text-[#94A3B8]">
              <li><Link to="/planes-familias" className="hover:text-white transition-colors">Planes para Familias</Link></li>
              <li><Link to="/sokrakids-aula" className="hover:text-white transition-colors">SokraKids en el Aula</Link></li>
              <li><Link to="/radar-lagunas" className="hover:text-white transition-colors">Radar de Lagunas Conceptuales</Link></li>
              <li><Link to="/acceso-prioritario" className="hover:text-white transition-colors">Acceso Prioritario</Link></li>
              <li><Link to="/contacto-colegios" className="hover:text-white transition-colors">Contacto para Colegios</Link></li>
            </ul>
          </div>

          {/* Columna Legal y Seguridad - Páginas independientes profesionales */}
          <div>
            <Link
              to="/politica-privacidad"
              className="group flex items-center gap-1.5 text-left mb-4"
              title="Abrir Centro de Privacidad y Seguridad"
            >
              <h4 className="text-xs font-black font-quicksand uppercase tracking-wider text-[#38B000] group-hover:text-white transition-colors">
                Privacidad y Seguridad
              </h4>
              <ArrowUpRight className="w-3 h-3 text-[#38B000] group-hover:text-white transition-colors" />
            </Link>
            <ul className="space-y-2.5 text-sm font-semibold text-[#94A3B8]">
              <li>
                <Link
                  to="/politica-privacidad"
                  className="hover:text-white transition-colors flex items-center justify-between group"
                >
                  <span>Política de Privacidad Infantil</span>
                </Link>
              </li>
              <li>
                <Link
                  to="/compromiso-voz"
                  className="hover:text-white transition-colors flex items-center justify-between group"
                >
                  <span>Compromiso Ético de Voz</span>
                </Link>
              </li>
              <li>
                <Link
                  to="/terminos-servicio"
                  className="hover:text-white transition-colors flex items-center justify-between group"
                >
                  <span>Términos de Servicio</span>
                </Link>
              </li>
              <li>
                <Link
                  to="/seguridad-coppa"
                  className="hover:text-white transition-colors flex items-center justify-between group"
                >
                  <span>Seguridad de Datos COPPA</span>
                </Link>
              </li>
              <li>
                <Link
                  to="/guia-padres"
                  className="hover:text-white text-[#FF8C42] transition-colors flex items-center gap-1.5 group font-bold"
                >
                  <span>Guía para Padres</span>
                  <span className="bg-[#FF8C42] text-white text-[10px] font-black px-1.5 py-0.5 rounded-md flex items-center gap-1 group-hover:bg-[#FFA05E]">
                    <FileDown className="w-3 h-3" />
                    PDF
                  </span>
                </Link>
              </li>
            </ul>
          </div>

        </div>

        {/* Fila Inferior de Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs font-semibold text-[#64748B] gap-4">
          <p>© 2026 SokraKids Educational Technologies S.L. Todos los derechos reservados.</p>
          <a href={`${import.meta.env.BASE_URL}presentacion/`} className="text-[#FF8C42] hover:text-white transition-colors font-bold">
            Presentación del proyecto
          </a>
          <div className="flex items-center gap-1.5 text-[#94A3B8]">
            <span>Diseñado con pasión pedagógica</span>
            <Heart className="w-3.5 h-3.5 text-[#FF8C42] fill-current" />
            <span>para que ningún niño tema a las matemáticas.</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
