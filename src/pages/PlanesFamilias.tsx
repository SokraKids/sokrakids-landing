import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { EducatorsPageLayout, TocItem } from '../components/EducatorsPageLayout';
import { 
  Check, 
  Sparkles, 
  ShieldCheck, 
  HelpCircle, 
  Zap, 
  ArrowRight,
  Heart,
  Lock
} from 'lucide-react';

const TOC: TocItem[] = [
  { id: 'comparativa-planes', title: 'Planes Transparentes para Familias' },
  { id: 'garantia-14-dias', title: 'Garantía 100% de Satisfacción: 14 Días sin Riesgo' },
  { id: 'que-incluyen-planes', title: 'Qué Incluyen Todos los Planes de Suscripción' },
  { id: 'ahorro-frente-academias', title: 'Ahorro y Retorno: Frente a Academias y Clases Particulares' },
  { id: 'faq-facturacion', title: 'Preguntas Frecuentes sobre Facturación y Cancelación' },
];

export const PlanesFamilias: React.FC = () => {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'annual'>('annual');

  return (
    <EducatorsPageLayout
      title="Planes para Familias: Refuerzo Socrático en Casa"
      subtitle="Una inversión accesible y transparente en el futuro intelectual de tus hijos. Sin permanencias, sin publicidad y con 14 días de prueba garantizada."
      badge="Planes para el Hogar"
      badgeColor="#FF8C42"
      audienceTag="Hogares, Familias y Educación en Casa"
      readTime="5 min"
      summary="Elige el plan que mejor se adapte a tu hogar. Desde una suscripción individual para un estudiante hasta licencias compartidas multihijo, todos nuestros planes incluyen tutoría socrática por voz ilimitada, diagnóstico de lagunas y panel familiar."
      toc={TOC}
      prevPage={{ path: '/educadores-hogar', label: 'Educadores & Hogar' }}
      nextPage={{ path: '/sokrakids-aula', label: 'SokraKids en el Aula' }}
    >
      
      {/* 1. Selector de Ciclo de Facturación y Planes */}
      <section id="comparativa-planes" className="crayon-card p-6 sm:p-8 bg-white border-2 border-[#D0DBE5]">
        <div className="washi-tape">Precios Claros</div>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <h2 className="text-2xl sm:text-3xl font-black font-quicksand text-[#1E293B]">
              Planes Diseñados para Cada Familia
            </h2>
            <p className="text-xs sm:text-sm text-[#64748B] font-bold">
              Sin sorpresas ni cargos ocultos. Cancela en un solo clic desde tu perfil.
            </p>
          </div>

          {/* Toggle Mensual / Anual */}
          <div className="inline-flex items-center p-1 bg-[#F1F5F9] rounded-2xl border-2 border-[#CBD5E1] shrink-0 self-start sm:self-auto">
            <button
              onClick={() => setBillingCycle('monthly')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-black transition-all ${
                billingCycle === 'monthly'
                  ? 'bg-white text-[#2B5B84] shadow-xs'
                  : 'text-[#64748B] hover:text-[#1E293B]'
              }`}
            >
              Pago Mensual
            </button>
            <button
              onClick={() => setBillingCycle('annual')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-black transition-all flex items-center gap-1.5 ${
                billingCycle === 'annual'
                  ? 'bg-[#38B000] text-white shadow-xs'
                  : 'text-[#64748B] hover:text-[#1E293B]'
              }`}
            >
              <span>Pago Anual</span>
              <span className="bg-[#FF8C42] text-white text-[9px] px-1.5 py-0.2 rounded-md uppercase font-black">
                Ahorra 30%
              </span>
            </button>
          </div>
        </div>

        {/* Tarjetas de Precios */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-4">
          
          {/* Plan Explorador */}
          <div className="rounded-3xl p-6 bg-white border-2 border-[#CBD5E1] shadow-[0_4px_0_#94A3B8] flex flex-col justify-between">
            <div>
              <div className="text-xs font-black uppercase tracking-wider text-[#64748B] mb-2 font-quicksand">
                Básico
              </div>
              <h3 className="text-xl font-black font-quicksand text-[#1E293B] mb-1">
                Explorador
              </h3>
              <p className="text-xs text-[#64748B] font-semibold mb-4">
                Para familiarizarse con el método socrático y resolver dudas puntuales.
              </p>

              <div className="mb-6">
                <span className="text-3xl font-black font-quicksand text-[#1E293B]">
                  {billingCycle === 'annual' ? '6,99€' : '9,99€'}
                </span>
                <span className="text-xs text-[#64748B] font-bold"> / mes</span>
                {billingCycle === 'annual' && (
                  <p className="text-[11px] text-[#38B000] font-bold mt-0.5">Facturado anualmente (83,88€/año)</p>
                )}
              </div>

              <ul className="space-y-2.5 text-xs font-semibold text-[#475569] mb-6">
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
              className="w-full text-center py-2.5 rounded-2xl border-2 border-[#2B5B84] text-[#2B5B84] font-black text-xs hover:bg-[#EAF0F6] transition-all"
            >
              Comenzar con Explorador
            </Link>
          </div>

          {/* Plan Filósofo (Destacado) */}
          <div className="rounded-3xl p-6 bg-gradient-to-b from-[#FFFDF9] to-[#FFF7EE] border-3 border-[#FF8C42] shadow-[0_5px_0_#E06F26] flex flex-col justify-between relative">
            <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-[#FF8C42] text-white text-[10px] font-black uppercase tracking-wider px-3 py-1 rounded-full shadow-xs flex items-center gap-1">
              <Sparkles className="w-3 h-3" />
              Recomendado por Familias
            </div>

            <div>
              <div className="text-xs font-black uppercase tracking-wider text-[#FF8C42] mb-2 font-quicksand mt-2">
                Completo
              </div>
              <h3 className="text-xl font-black font-quicksand text-[#1E293B] mb-1">
                Filósofo Sabio
              </h3>
              <p className="text-xs text-[#64748B] font-semibold mb-4">
                La experiencia integral ilimitada con diagnóstico profundo de lagunas.
              </p>

              <div className="mb-6">
                <span className="text-4xl font-black font-quicksand text-[#1E293B]">
                  {billingCycle === 'annual' ? '11,99€' : '15,99€'}
                </span>
                <span className="text-xs text-[#64748B] font-bold"> / mes</span>
                {billingCycle === 'annual' && (
                  <p className="text-[11px] text-[#38B000] font-bold mt-0.5">Facturado anualmente (143,88€/año)</p>
                )}
              </div>

              <ul className="space-y-2.5 text-xs font-semibold text-[#475569] mb-6">
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#FF8C42] shrink-0" />
                  <span><strong>Tutoría por Voz Ilimitada</strong></span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#FF8C42] shrink-0" />
                  <span><strong>Radar de Lagunas Completo</strong></span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#FF8C42] shrink-0" />
                  <span>Pizarra Reactiva con KaTeX</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#FF8C42] shrink-0" />
                  <span>Currículum Primaria + ESO</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#FF8C42] shrink-0" />
                  <span>Panel Parental en Tiempo Real</span>
                </li>
              </ul>
            </div>

            <Link
              to="/acceso-prioritario"
              className="w-full text-center py-2.5 rounded-2xl bg-[#FF8C42] hover:bg-[#E06F26] text-white font-black text-xs shadow-[0_3px_0_#C55913] transition-all"
            >
              Probar 14 Días Gratis
            </Link>
          </div>

          {/* Plan Familia Multihijo */}
          <div className="rounded-3xl p-6 bg-white border-2 border-[#CBD5E1] shadow-[0_4px_0_#94A3B8] flex flex-col justify-between">
            <div>
              <div className="text-xs font-black uppercase tracking-wider text-[#38B000] mb-2 font-quicksand">
                Multiestudiante
              </div>
              <h3 className="text-xl font-black font-quicksand text-[#1E293B] mb-1">
                Familia Hogar
              </h3>
              <p className="text-xs text-[#64748B] font-semibold mb-4">
                Hasta 4 hermanos con perfiles y niveles independientes en casa.
              </p>

              <div className="mb-6">
                <span className="text-3xl font-black font-quicksand text-[#1E293B]">
                  {billingCycle === 'annual' ? '18,99€' : '24,99€'}
                </span>
                <span className="text-xs text-[#64748B] font-bold"> / mes</span>
                {billingCycle === 'annual' && (
                  <p className="text-[11px] text-[#38B000] font-bold mt-0.5">Facturado anualmente (227,88€/año)</p>
                )}
              </div>

              <ul className="space-y-2.5 text-xs font-semibold text-[#475569] mb-6">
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
              </ul>
            </div>

            <Link
              to="/acceso-prioritario"
              className="w-full text-center py-2.5 rounded-2xl border-2 border-[#2B5B84] text-[#2B5B84] font-black text-xs hover:bg-[#EAF0F6] transition-all"
            >
              Elegir Plan Familiar
            </Link>
          </div>

        </div>
      </section>

      {/* 2. Garantía de 14 Días */}
      <section id="garantia-14-dias" className="crayon-card p-6 sm:p-8 bg-[#EAF6ED] border-2 border-[#38B000]/40">
        <div className="washi-tape">Tranquilidad Total</div>
        <div className="flex flex-col sm:flex-row items-center gap-6">
          <div className="w-16 h-16 rounded-3xl bg-[#38B000] text-white flex items-center justify-center shrink-0 shadow-[0_4px_0_#2B8000]">
            <ShieldCheck className="w-8 h-8" />
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-black font-quicksand text-[#1E293B] mb-2">
              Prueba SokraKids 14 días sin ningún riesgo
            </h2>
            <p className="text-xs sm:text-sm text-[#475569] font-medium leading-relaxed mb-3">
              Si durante las dos primeras semanas sientes que el método no encaja con tu hijo, te devolvemos el 100% de tu dinero sin preguntas ni trámites engorrosos. Solo tienes que hacer clic en "Solicitar Reembolso" desde tu panel.
            </p>
            <div className="flex flex-wrap items-center gap-3 text-xs font-black text-[#2B8000]">
              <span className="flex items-center gap-1"><Check className="w-4 h-4" /> Cancelación inmediata</span>
              <span className="flex items-center gap-1"><Check className="w-4 h-4" /> Sin permanencias mínimas</span>
              <span className="flex items-center gap-1"><Check className="w-4 h-4" /> Reembolso directo a tu tarjeta</span>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Qué Incluyen Todos los Planes */}
      <section id="que-incluyen-planes" className="crayon-card p-6 sm:p-8 bg-white border-2 border-[#D0DBE5]">
        <div className="washi-tape">Valores Fundamentales</div>
        <h2 className="text-2xl sm:text-3xl font-black font-quicksand text-[#1E293B] mb-4">
          Lo Que Todo Plan Garantiza por Principio Ético
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="p-4 rounded-2xl bg-[#F8FAFC] border-2 border-[#E2E8F0] flex items-start gap-3">
            <Lock className="w-5 h-5 text-[#2B5B84] shrink-0 mt-0.5" />
            <div>
              <h4 className="text-sm font-black font-quicksand text-[#1E293B] mb-1">
                100% Libre de Publicidad
              </h4>
              <p className="text-xs text-[#64748B] font-semibold leading-relaxed">
                Ninguna empresa externa comprará la atención de tus hijos. Cero banners, cero patrocinios y cero venta de datos.
              </p>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-[#F8FAFC] border-2 border-[#E2E8F0] flex items-start gap-3">
            <Zap className="w-5 h-5 text-[#FF8C42] shrink-0 mt-0.5" />
            <div>
              <h4 className="text-sm font-black font-quicksand text-[#1E293B] mb-1">
                Sin Algoritmos Adictivos
              </h4>
              <p className="text-xs text-[#64748B] font-semibold leading-relaxed">
                No diseñamos bucles infinitos ni cajas de recompensa adictivas. El objetivo es que aprendan rápido y salgan a jugar.
              </p>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-[#F8FAFC] border-2 border-[#E2E8F0] flex items-start gap-3">
            <Heart className="w-5 h-5 text-[#E06F26] shrink-0 mt-0.5" />
            <div>
              <h4 className="text-sm font-black font-quicksand text-[#1E293B] mb-1">
                Voz Adaptada a la Infancia
              </h4>
              <p className="text-xs text-[#64748B] font-semibold leading-relaxed">
                El motor de voz reconoce dicciones infantiles sin penalizar titubeos ni errores de pronunciación comunes.
              </p>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-[#F8FAFC] border-2 border-[#E2E8F0] flex items-start gap-3">
            <ShieldCheck className="w-5 h-5 text-[#38B000] shrink-0 mt-0.5" />
            <div>
              <h4 className="text-sm font-black font-quicksand text-[#1E293B] mb-1">
                Cumplimiento COPPA & RGPD-e
              </h4>
              <p className="text-xs text-[#64748B] font-semibold leading-relaxed">
                Toda la información de la voz del menor se procesa en memoria volátil efímera y no se almacena para entrenar modelos externos.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Ahorro frente a Academias */}
      <section id="ahorro-frente-academias" className="crayon-card p-6 sm:p-8 bg-white border-2 border-[#D0DBE5]">
        <div className="washi-tape">Economía Doméstica</div>
        <h2 className="text-2xl sm:text-3xl font-black font-quicksand text-[#1E293B] mb-4">
          Ahorro y Retorno: Frente a Clases Particulares
        </h2>
        <p className="text-sm sm:text-base text-[#475569] leading-relaxed mb-6 font-medium">
          Una familia media en España gasta entre <strong>120€ y 220€ al mes</strong> en profesores particulares de matemáticas, a menudo con resultados desalentadores porque el profesor se limita a resolver los deberes en lugar de enseñar al alumno a razonar por sí mismo.
        </p>

        <div className="p-5 rounded-2xl bg-[#FFF9EB] border-2 border-[#FFB703] flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <div className="text-xs font-black uppercase text-[#996500] font-quicksand mb-1">
              Comparativa Anual Media
            </div>
            <p className="text-sm font-bold text-[#664400]">
              Academia Tradicional (1.500€/año) vs. SokraKids Filósofo Anual (143,88€/año)
            </p>
          </div>
          <div className="text-2xl sm:text-3xl font-black font-quicksand text-[#996500] shrink-0">
            Ahorro: +1.350€ / año
          </div>
        </div>
      </section>

      {/* 5. FAQ de Facturación */}
      <section id="faq-facturacion" className="crayon-card p-6 sm:p-8 bg-white border-2 border-[#D0DBE5]">
        <div className="washi-tape">Dudas Resueltas</div>
        <h2 className="text-2xl sm:text-3xl font-black font-quicksand text-[#1E293B] mb-6">
          Preguntas Frecuentes sobre la Suscripción
        </h2>

        <div className="space-y-4">
          <div className="p-4 rounded-2xl bg-[#F8FAFC] border-2 border-[#E2E8F0]">
            <h4 className="text-sm font-black font-quicksand text-[#2B5B84] mb-1.5 flex items-center gap-2">
              <HelpCircle className="w-4 h-4 text-[#FF8C42]" />
              ¿Puedo cambiar de plan mensual a anual en cualquier momento?
            </h4>
            <p className="text-xs sm:text-sm text-[#64748B] font-semibold leading-relaxed">
              Sí. Puedes actualizar a facturación anual en cualquier momento desde tu panel de usuario para beneficiarte del 30% de descuento. El tiempo restante no consumido del mes se descuenta automáticamente.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-[#F8FAFC] border-2 border-[#E2E8F0]">
            <h4 className="text-sm font-black font-quicksand text-[#2B5B84] mb-1.5 flex items-center gap-2">
              <HelpCircle className="w-4 h-4 text-[#FF8C42]" />
              ¿Cómo funciona la cancelación? ¿Hay permanencia?
            </h4>
            <p className="text-xs sm:text-sm text-[#64748B] font-semibold leading-relaxed">
              No existe ninguna permanencia. Con un solo clic en "Cancelar Suscripción", tu cuenta dejará de renovarse al finalizar el periodo contratado. Tu hijo conservará el acceso hasta el último día ya pagado.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-[#F8FAFC] border-2 border-[#E2E8F0]">
            <h4 className="text-sm font-black font-quicksand text-[#2B5B84] mb-1.5 flex items-center gap-2">
              <HelpCircle className="w-4 h-4 text-[#FF8C42]" />
              ¿Qué métodos de pago aceptáis?
            </h4>
            <p className="text-xs sm:text-sm text-[#64748B] font-semibold leading-relaxed">
              Aceptamos tarjetas de crédito y débito (Visa, Mastercard, American Express), Apple Pay y Google Pay mediante la pasarela segura Stripe con cifrado bancario TLS 1.3 de 256 bits.
            </p>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 p-4 rounded-2xl bg-[#EAF0F6] border-2 border-[#2B5B84]/30">
          <div>
            <p className="text-xs font-black text-[#2B5B84] font-quicksand">
              ¿Eres profesor o director de colegio?
            </p>
            <p className="text-xs text-[#64748B] font-semibold">
              Disponemos de licencias educativas grupales con panel de aula para centros escolares.
            </p>
          </div>
          <Link
            to="/sokrakids-aula"
            className="crayon-btn-3d px-4 py-2 text-xs text-[#2B5B84] flex items-center gap-1.5"
          >
            <span>Ver SokraKids en el Aula</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </section>

    </EducatorsPageLayout>
  );
};
