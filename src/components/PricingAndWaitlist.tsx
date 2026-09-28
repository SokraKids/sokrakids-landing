import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { Check, Sparkles, Send, Gift } from 'lucide-react';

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
              Planes Transparentes para Familias y Colegios
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black font-quicksand text-[#1E293B] mb-4">
            Inversión en el pensamiento de tus hijos
          </h2>
          <p className="text-base sm:text-lg font-medium text-[#64748B] mb-8">
            Menos de lo que cuesta una sola hora de academia presencial al mes, con tutoría socrática diaria e ilimitada.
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
                isAnnual ? 'bg-[#FF8C42] text-white shadow-[0_2px_0_#D96016]' : 'text-[#64748B]'
              }`}
            >
              <span>Facturación Anual</span>
              <span className="bg-white text-[#D96016] text-[10px] font-black px-1.5 py-0.5 rounded-md">
                2 MESES GRATIS
              </span>
            </button>
          </div>
        </div>

        {/* Tarjetas de Precios */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto mb-16">
          
          {/* Plan 1: Gratuito */}
          <div className="crayon-card p-6 sm:p-8 flex flex-col justify-between bg-white">
            <div>
              <div className="text-xs font-black uppercase tracking-wider text-[#64748B] mb-2">
                Plan Inicial
              </div>
              <h3 className="text-2xl font-black font-quicksand text-[#1E293B] mb-1">
                Explorador
              </h3>
              <p className="text-xs text-[#64748B] mb-6">
                Para probar el método y descubrir la magia socrática.
              </p>

              <div className="flex items-baseline gap-1 mb-6">
                <span className="text-4xl font-black font-quicksand text-[#1E293B]">0€</span>
                <span className="text-xs font-bold text-[#64748B]">/ siempre gratis</span>
              </div>

              <ul className="space-y-3 text-xs sm:text-sm font-bold text-[#475569] mb-8">
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#38B000]" />
                  <span>3 sesiones socráticas guiadas a la semana</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#38B000]" />
                  <span>1 perfil de estudiante</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#38B000]" />
                  <span>Pizarra reactiva básica</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#38B000]" />
                  <span>Diagnóstico general de errores</span>
                </li>
              </ul>
            </div>

            <a
              href="#waitlist"
              className="crayon-btn-3d w-full py-3 text-xs font-black text-center"
            >
              Comenzar Gratis
            </a>
          </div>

          {/* Plan 2: Familiar (Destacado) */}
          <div className="crayon-card p-6 sm:p-8 flex flex-col justify-between bg-[#FFF3EB] border-[#FF8C42] shadow-[0_6px_0_#D96016] relative -translate-y-2">
            <div className="washi-tape">
              MÁS ELEGIDO POR PADRES
            </div>

            <div>
              <div className="text-xs font-black uppercase tracking-wider text-[#E06F26] mb-2">
                Plan Familiar Completo
              </div>
              <h3 className="text-2xl font-black font-quicksand text-[#1E293B] mb-1">
                Prodigio Familiar
              </h3>
              <p className="text-xs text-[#64748B] mb-6">
                Tutoría diaria ilimitada y preparación para exámenes.
              </p>

              <div className="flex items-baseline gap-1 mb-6">
                <span className="text-4xl font-black font-quicksand text-[#E06F26]">
                  {isAnnual ? '7.99€' : '9.99€'}
                </span>
                <span className="text-xs font-bold text-[#64748B]">/ mes</span>
              </div>

              <ul className="space-y-3 text-xs sm:text-sm font-bold text-[#1E293B] mb-8">
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#FF8C42] stroke-[3]" />
                  <span><strong>Sesiones socráticas ilimitadas</strong> por voz</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#FF8C42] stroke-[3]" />
                  <span>Hasta <strong>3 perfiles de hijos</strong> incluidos</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#FF8C42] stroke-[3]" />
                  <span>Simulador adaptativo de exámenes</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#FF8C42] stroke-[3]" />
                  <span>Radar semanal de lagunas conceptuales</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#FF8C42] stroke-[3]" />
                  <span>Sin anuncios y con garantía de 14 días</span>
                </li>
              </ul>
            </div>

            <a
              href="#waitlist"
              className="crayon-mic-btn w-full py-3.5 text-xs font-black text-center"
            >
              Reservar Acceso Familiar (14 Días Gratis)
            </a>
          </div>

          {/* Plan 3: Colegios y Docentes */}
          <div className="crayon-card p-6 sm:p-8 flex flex-col justify-between bg-white">
            <div>
              <div className="text-xs font-black uppercase tracking-wider text-[#2B5B84] mb-2">
                Institucional
              </div>
              <h3 className="text-2xl font-black font-quicksand text-[#1E293B] mb-1">
                Colegios y Aulas
              </h3>
              <p className="text-xs text-[#64748B] mb-6">
                Para centros educativos y departamentos de matemáticas.
              </p>

              <div className="flex items-baseline gap-1 mb-6">
                <span className="text-3xl font-black font-quicksand text-[#2B5B84]">2.50€</span>
                <span className="text-xs font-bold text-[#64748B]">/ alumno / mes</span>
              </div>

              <ul className="space-y-3 text-xs sm:text-sm font-bold text-[#475569] mb-8">
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#2B5B84]" />
                  <span>Panel docente con métricas agregadas</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#2B5B84]" />
                  <span>Detección de dudas comunes del aula</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#2B5B84]" />
                  <span>Exportación de informes para padres</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#2B5B84]" />
                  <span>Cumplimiento FERPA y soporte técnico dedicado</span>
                </li>
              </ul>
            </div>

            <a
              href="mailto:colegios@sokrakids.com"
              className="crayon-btn-3d w-full py-3 text-xs font-black text-center"
            >
              Contactar para Colegios
            </a>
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
