import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import confetti from 'canvas-confetti';
import { Check, Sparkles, Send, Gift, School, ArrowRight } from 'lucide-react';

export const PricingAndWaitlist: React.FC = () => {
  const [isAnnual, setIsAnnual] = useState(true);
  const [emailInput, setEmailInput] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmitWaitlist = (e: React.FormEvent) => {
    e.preventDefault();
    if (!emailInput || !emailInput.includes('@')) return;

    setIsSubmitted(true);
    // Lanzar confeti alegre estilo SokraKids
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.65 },
      colors: ['#2B5B84', '#FF8C42', '#38B000', '#FFA66B'],
    });
  };

  return (
    <section id="precios" className="py-20 relative z-10 bg-[#FFFFFF]/70 border-t-2 border-[#D0DBE5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Cabecera */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#FFF3EB] border-2 border-[#FF8C42] rounded-full shadow-[0_2px_0_#E06F26] mb-4">
            <Gift className="w-4 h-4 text-[#FF8C42]" />
            <span className="text-xs font-black uppercase tracking-wider text-[#E06F26]">
              Planes Transparentes para Familias
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black font-quicksand text-[#1E293B] mb-4">
            Inversión en el pensamiento de tus hijos
          </h2>
          <p className="text-base sm:text-lg font-medium text-[#64748B] mb-8">
            Sin permanencias, sin publicidad y con 14 días de prueba garantizada sin ningún riesgo.
          </p>

          {/* Toggle Mensual / Anual */}
          <div className="inline-flex items-center p-1.5 bg-[#EAF0F6] border-2 border-[#2B5B84] rounded-2xl shadow-[0_2px_0_#1E3A56]">
            <button
              onClick={() => setIsAnnual(false)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-black transition-all ${
                !isAnnual ? 'bg-white text-[#2B5B84] shadow-[0_2px_0_#1E3A56]' : 'text-[#64748B]'
              }`}
            >
              Facturación Mensual
            </button>
            <button
              onClick={() => setIsAnnual(true)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-black transition-all flex items-center gap-1.5 ${
                isAnnual ? 'bg-[#38B000] text-white shadow-[0_2px_0_#2B8000]' : 'text-[#64748B]'
              }`}
            >
              <span>Facturación Anual</span>
              <span className="bg-[#FF8C42] text-white text-[10px] font-black px-1.5 py-0.5 rounded-md uppercase">
                Ahorra 30%
              </span>
            </button>
          </div>
        </div>

        {/* Tarjetas de Precios alineadas con PlanesFamilias */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto mb-12">
          
          {/* Plan 1: Explorador */}
          <div className="crayon-card p-6 sm:p-8 flex flex-col justify-between bg-white border-2 border-[#CBD5E1] shadow-[0_4px_0_#94A3B8]">
            <div>
              <div className="text-xs font-black uppercase tracking-wider text-[#64748B] mb-2 font-quicksand">
                Básico
              </div>
              <h3 className="text-2xl font-black font-quicksand text-[#1E293B] mb-1">
                Explorador
              </h3>
              <p className="text-xs text-[#64748B] mb-6 font-semibold">
                Para familiarizarse con el método socrático y resolver dudas puntuales.
              </p>

              <div className="mb-6">
                <span className="text-4xl font-black font-quicksand text-[#1E293B]">
                  {isAnnual ? '6,99€' : '9,99€'}
                </span>
                <span className="text-xs font-bold text-[#64748B]"> / mes</span>
                {isAnnual && (
                  <p className="text-[11px] text-[#38B000] font-bold mt-1">Facturado anualmente (83,88€/año)</p>
                )}
              </div>

              <ul className="space-y-3 text-xs sm:text-sm font-bold text-[#475569] mb-8">
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#38B000] shrink-0" />
                  <span>1 Perfil de Estudiante</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#38B000] shrink-0" />
                  <span>Hasta 30 minutos de voz/día</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#38B000] shrink-0" />
                  <span>Pizarra Reactiva Básica</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#38B000] shrink-0" />
                  <span>Informe Semanal por Email</span>
                </li>
              </ul>
            </div>

            <Link
              to="/acceso-prioritario"
              className="crayon-btn-3d w-full py-3 text-xs font-black text-center"
            >
              Comenzar con Explorador
            </Link>
          </div>

          {/* Plan 2: Filósofo Sabio (Destacado) */}
          <div className="crayon-card p-6 sm:p-8 pt-8 sm:pt-10 flex flex-col justify-between bg-gradient-to-b from-[#FFFDF9] to-[#FFF7EE] border-3 border-[#FF8C42] shadow-[0_6px_0_#D96016] relative -translate-y-2">
            <div className="washi-tape !-top-5 sm:!-top-6 shadow-[0_3px_0_#1E3A56] flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5" />
              <span>RECOMENDADO POR FAMILIAS</span>
            </div>

            <div className="pt-2">
              <div className="text-xs font-black uppercase tracking-wider text-[#FF8C42] mb-2 font-quicksand">
                Completo
              </div>
              <h3 className="text-2xl font-black font-quicksand text-[#1E293B] mb-1">
                Filósofo Sabio
              </h3>
              <p className="text-xs text-[#64748B] mb-6 font-semibold">
                La experiencia integral ilimitada con diagnóstico profundo de lagunas.
              </p>

              <div className="mb-6">
                <span className="text-4xl font-black font-quicksand text-[#E06F26]">
                  {isAnnual ? '11,99€' : '15,99€'}
                </span>
                <span className="text-xs font-bold text-[#64748B]"> / mes</span>
                {isAnnual && (
                  <p className="text-[11px] text-[#38B000] font-bold mt-1">Facturado anualmente (143,88€/año)</p>
                )}
              </div>

              <ul className="space-y-3 text-xs sm:text-sm font-bold text-[#1E293B] mb-8">
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#FF8C42] stroke-[3] shrink-0" />
                  <span><strong>Tutoría por Voz Ilimitada</strong></span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#FF8C42] stroke-[3] shrink-0" />
                  <span><strong>Radar de Lagunas Completo</strong></span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#FF8C42] stroke-[3] shrink-0" />
                  <span>Pizarra Reactiva con KaTeX</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#FF8C42] stroke-[3] shrink-0" />
                  <span>Currículum Primaria + ESO</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#FF8C42] stroke-[3] shrink-0" />
                  <span>Panel Parental en Tiempo Real</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#FF8C42] stroke-[3] shrink-0" />
                  <span>Garantía 100% de 14 días sin riesgo</span>
                </li>
              </ul>
            </div>

            <Link
              to="/acceso-prioritario"
              className="crayon-mic-btn w-full py-3.5 text-xs font-black text-center"
            >
              Probar 14 Días Gratis
            </Link>
          </div>

          {/* Plan 3: Familia Hogar */}
          <div className="crayon-card p-6 sm:p-8 flex flex-col justify-between bg-white border-2 border-[#CBD5E1] shadow-[0_4px_0_#94A3B8]">
            <div>
              <div className="text-xs font-black uppercase tracking-wider text-[#38B000] mb-2 font-quicksand">
                Multiestudiante
              </div>
              <h3 className="text-2xl font-black font-quicksand text-[#1E293B] mb-1">
                Familia Hogar
              </h3>
              <p className="text-xs text-[#64748B] mb-6 font-semibold">
                Hasta 4 hermanos con perfiles y niveles independientes en casa.
              </p>

              <div className="mb-6">
                <span className="text-4xl font-black font-quicksand text-[#1E293B]">
                  {isAnnual ? '18,99€' : '24,99€'}
                </span>
                <span className="text-xs font-bold text-[#64748B]"> / mes</span>
                {isAnnual && (
                  <p className="text-[11px] text-[#38B000] font-bold mt-1">Facturado anualmente (227,88€/año)</p>
                )}
              </div>

              <ul className="space-y-3 text-xs sm:text-sm font-bold text-[#475569] mb-8">
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#38B000] shrink-0" />
                  <span><strong>Hasta 4 Perfiles Independientes</strong></span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#38B000] shrink-0" />
                  <span>Voz ilimitada para todos los hijos</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#38B000] shrink-0" />
                  <span>Radares de lagunas separados</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#38B000] shrink-0" />
                  <span>Soporte prioritario por WhatsApp</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#38B000] shrink-0" />
                  <span>Garantía de devolución de 14 días</span>
                </li>
              </ul>
            </div>

            <Link
              to="/acceso-prioritario"
              className="crayon-btn-3d w-full py-3 text-xs font-black text-center"
            >
              Elegir Plan Familiar
            </Link>
          </div>

        </div>

        {/* Banner Institucional para Colegios y Aulas */}
        <div className="max-w-4xl mx-auto mb-16 p-5 sm:p-6 rounded-3xl bg-[#EAF0F6] border-2 border-[#2B5B84]/40 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3.5 text-left">
            <div className="w-12 h-12 rounded-2xl bg-[#2B5B84] text-white flex items-center justify-center shrink-0 shadow-[0_3px_0_#1E3A56]">
              <School className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-sm font-black font-quicksand text-[#2B5B84] uppercase tracking-wide">
                ¿Buscas licencias para colegios o aulas?
              </h4>
              <p className="text-xs text-[#475569] font-semibold">
                Planes institucionales para centros educativos con Teacher Dashboard y piloto gratuito de 30 días.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <Link
              to="/sokrakids-aula"
              className="crayon-btn-3d px-4 py-2 text-xs text-[#2B5B84]"
            >
              Ver Aula
            </Link>
            <Link
              to="/contacto-colegios"
              className="crayon-btn-primary px-4 py-2 text-xs flex items-center gap-1.5"
            >
              <span>Demo Colegios</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* Banner de Lista de Espera con Confeti */}
        <div id="waitlist" className="crayon-card max-w-4xl mx-auto p-8 sm:p-10 bg-gradient-to-r from-[#2B5B84] to-[#1E4160] text-white border-[#14283C] shadow-[0_8px_0_#14283C] relative">
          <div className="washi-tape">
            ACCESO ANTICIPADO LIMITADO
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center pt-2">
            <div className="md:col-span-7">
              <h3 className="text-2xl sm:text-3xl font-black font-quicksand mb-3">
                Sé de los primeros en transformar las matemáticas de tus hijos
              </h3>
              <p className="text-sm font-medium text-[#EAF0F6] leading-relaxed">
                Apúntate a la lista prioritaria y recibe <strong>1 mes gratis de Plan Familiar</strong> junto a la guía pedagógica en PDF: <em>"Cómo ayudar a tu hijo a razonar sin darle la respuesta"</em>.
              </p>
            </div>

            <div className="md:col-span-5">
              {!isSubmitted ? (
                <form onSubmit={handleSubmitWaitlist} className="flex flex-col gap-3">
                  <input
                    type="email"
                    required
                    value={emailInput}
                    onChange={(e) => setEmailInput(e.target.value)}
                    placeholder="Tu correo electrónico..."
                    className="w-full px-4 py-3 rounded-2xl bg-white text-[#1E293B] border-2 border-[#14283C] text-sm font-bold placeholder-[#94A3B8] focus:outline-none focus:ring-3 focus:ring-[#FF8C42]"
                  />
                  <button
                    type="submit"
                    className="crayon-mic-btn py-3 px-4 text-xs sm:text-sm font-black flex items-center justify-center gap-2 shadow-[0_4px_0_#D96016]"
                  >
                    <span>Reservar Mi Invitación</span>
                    <Send className="w-4 h-4" />
                  </button>
                </form>
              ) : (
                <div className="p-4 bg-white/10 backdrop-blur-md border-2 border-[#38B000] rounded-2xl text-center">
                  <div className="text-[#38B000] font-black text-sm flex items-center justify-center gap-1.5 mb-1">
                    <Sparkles className="w-4 h-4" />
                    <span>¡Invitación Registrada!</span>
                  </div>
                  <p className="text-xs text-white/90 font-medium">
                    Te hemos guardado sitio preferente con 1 mes gratis. Revisa tu bandeja de entrada en breve.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
