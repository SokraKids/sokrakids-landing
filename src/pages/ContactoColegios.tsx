import React, { useState } from 'react';
import { EducatorsPageLayout, TocItem } from '../components/EducatorsPageLayout';
import { 
  School, 
  Mail, 
  Phone, 
  Send, 
  CheckCircle2, 
  HelpCircle, 
  ShieldCheck, 
  Clock,
  Sparkles
} from 'lucide-react';

const TOC: TocItem[] = [
  { id: 'formulario-colegios', title: 'Solicitud de Demostración o Piloto Escolar' },
  { id: 'que-ocurre-despues', title: 'Qué Sucede tras Enviar tu Solicitud (Paso a Paso)' },
  { id: 'modalidades-adopcion', title: 'Modalidades de Adopción en Centros Educativos' },
  { id: 'faq-institucional', title: 'Preguntas Frecuentes de Equipos Directivos y TIC' },
  { id: 'canales-directos', title: 'Canales de Contacto Directo con el Equipo' },
];

export const ContactoColegios: React.FC = () => {
  const [centerName, setCenterName] = useState('');
  const [contactName, setContactName] = useState('');
  const [role, setRole] = useState('profesor');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [studentsRange, setStudentsRange] = useState('100-300');
  const [interestType, setInterestType] = useState('piloto-30-dias');
  const [message, setMessage] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (centerName.trim() && contactName.trim() && email.trim()) {
      setIsSubmitted(true);
    }
  };

  return (
    <EducatorsPageLayout
      title="Contacto para Colegios: Lleva la Mayéutica a tu Centro"
      subtitle="Diseñamos planes a medida para colegios, institutos y agrupaciones educativas. Habla directamente con nuestros pedagogos y asesores de innovación curricular."
      badge="Área Institucional"
      badgeColor="#2B5B84"
      audienceTag="Equipos Directivos, Jefaturas de Estudios y Coordinadores TIC"
      readTime="5 min"
      summary="Solicita una demostración guiada de 25 minutos para tu departamento de ciencias o tramita el acceso gratuito a nuestro programa piloto de 30 días con acompañamiento pedagógico completo para tu centro escolar."
      toc={TOC}
      prevPage={{ path: '/acceso-prioritario', label: 'Acceso Prioritario' }}
    >
      
      {/* 1. Formulario Institucional */}
      <section id="formulario-colegios" className="crayon-card p-6 sm:p-8 bg-white border-2 border-[#D0DBE5] relative">
        <div className="washi-tape">Formulario Oficial</div>
        <h2 className="text-2xl sm:text-3xl font-black font-quicksand text-[#1E293B] mb-2">
          Solicitud de Demostración y Piloto Escolar
        </h2>
        <p className="text-xs sm:text-sm text-[#64748B] font-semibold mb-6">
          Un asesor pedagógico responderá a tu solicitud en menos de 24 horas laborables.
        </p>

        {isSubmitted ? (
          <div className="p-6 sm:p-8 rounded-3xl bg-[#EAF6ED] border-3 border-[#38B000] text-center shadow-xs">
            <div className="w-14 h-14 rounded-2xl bg-[#38B000] text-white flex items-center justify-center mx-auto mb-3 shadow-[0_3px_0_#2B8000]">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="text-xl sm:text-2xl font-black font-quicksand text-[#1E293B] mb-2">
              ¡Solicitud Institucional Recibida!
            </h3>
            <p className="text-xs sm:text-sm font-semibold text-[#475569] max-w-md mx-auto mb-4">
              Muchas gracias, <strong>{contactName}</strong>. Hemos registrado el interés de <strong>{centerName}</strong>. Nos pondremos en contacto contigo a través de <strong>{email}</strong> para coordinar la demo telemática.
            </p>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white text-[#2B8000] border-2 border-[#38B000]/40 text-xs font-black">
              <Clock className="w-4 h-4" />
              <span>Tiempo estimado de respuesta: &lt; 24h</span>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-black uppercase tracking-wider text-[#475569] font-quicksand block mb-1.5">
                  Nombre del Colegio o Instituto *
                </label>
                <input
                  type="text"
                  required
                  value={centerName}
                  onChange={(e) => setCenterName(e.target.value)}
                  placeholder="Ej. CEIP San Jerónimo / IES Ramón y Cajal"
                  className="w-full px-4 py-2.5 rounded-2xl border-2 border-[#CBD5E1] text-xs font-semibold text-[#1E293B] placeholder-[#94A3B8] focus:border-[#2B5B84] focus:outline-none focus:ring-2 focus:ring-[#2B5B84]/20 bg-[#F8FAFC] transition-all"
                />
              </div>

              <div>
                <label className="text-xs font-black uppercase tracking-wider text-[#475569] font-quicksand block mb-1.5">
                  Persona de Contacto *
                </label>
                <input
                  type="text"
                  required
                  value={contactName}
                  onChange={(e) => setContactName(e.target.value)}
                  placeholder="Ej. Prof. Carlos Méndez"
                  className="w-full px-4 py-2.5 rounded-2xl border-2 border-[#CBD5E1] text-xs font-semibold text-[#1E293B] placeholder-[#94A3B8] focus:border-[#2B5B84] focus:outline-none focus:ring-2 focus:ring-[#2B5B84]/20 bg-[#F8FAFC] transition-all"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="text-xs font-black uppercase tracking-wider text-[#475569] font-quicksand block mb-1.5">
                  Cargo en el Centro
                </label>
                <select
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-2xl border-2 border-[#CBD5E1] text-xs font-semibold text-[#1E293B] focus:border-[#2B5B84] focus:outline-none focus:ring-2 focus:ring-[#2B5B84]/20 bg-[#F8FAFC] transition-all cursor-pointer"
                >
                  <option value="profesor">Profesor/a de Matemáticas</option>
                  <option value="jefe-departamento">Jefe/a de Departamento</option>
                  <option value="jefe-estudios">Jefe/a de Estudios</option>
                  <option value="director">Director/a de Centro</option>
                  <option value="coordinador-tic">Coordinador/a TIC / Innovación</option>
                  <option value="ampa">Representante AMPA / AFA</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-black uppercase tracking-wider text-[#475569] font-quicksand block mb-1.5">
                  Correo Institucional *
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="carlos@colegio.es"
                  className="w-full px-4 py-2.5 rounded-2xl border-2 border-[#CBD5E1] text-xs font-semibold text-[#1E293B] placeholder-[#94A3B8] focus:border-[#2B5B84] focus:outline-none focus:ring-2 focus:ring-[#2B5B84]/20 bg-[#F8FAFC] transition-all"
                />
              </div>

              <div>
                <label className="text-xs font-black uppercase tracking-wider text-[#475569] font-quicksand block mb-1.5">
                  Teléfono de Contacto
                </label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+34 600 000 000"
                  className="w-full px-4 py-2.5 rounded-2xl border-2 border-[#CBD5E1] text-xs font-semibold text-[#1E293B] placeholder-[#94A3B8] focus:border-[#2B5B84] focus:outline-none focus:ring-2 focus:ring-[#2B5B84]/20 bg-[#F8FAFC] transition-all"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-black uppercase tracking-wider text-[#475569] font-quicksand block mb-1.5">
                  Nº Estimado de Alumnos
                </label>
                <select
                  value={studentsRange}
                  onChange={(e) => setStudentsRange(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-2xl border-2 border-[#CBD5E1] text-xs font-semibold text-[#1E293B] focus:border-[#2B5B84] focus:outline-none focus:ring-2 focus:ring-[#2B5B84]/20 bg-[#F8FAFC] transition-all cursor-pointer"
                >
                  <option value="25-50">1 o 2 grupos (25 - 50 alumnos)</option>
                  <option value="50-100">Etapa parcial (50 - 100 alumnos)</option>
                  <option value="100-300">Primaria completa (100 - 300 alumnos)</option>
                  <option value="300+">Centro completo (+300 alumnos)</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-black uppercase tracking-wider text-[#475569] font-quicksand block mb-1.5">
                  Modalidad de Interés Principal
                </label>
                <select
                  value={interestType}
                  onChange={(e) => setInterestType(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-2xl border-2 border-[#CBD5E1] text-xs font-semibold text-[#1E293B] focus:border-[#2B5B84] focus:outline-none focus:ring-2 focus:ring-[#2B5B84]/20 bg-[#F8FAFC] transition-all cursor-pointer"
                >
                  <option value="piloto-30-dias">Piloto Gratuito de 30 Días en el Aula</option>
                  <option value="demo-telemática">Demostración Telemática por Videollamada (25 min)</option>
                  <option value="presupuesto">Presupuesto Formal para Aprobación en Consejo Escolar</option>
                </select>
              </div>
            </div>

            <div>
              <label className="text-xs font-black uppercase tracking-wider text-[#475569] font-quicksand block mb-1.5">
                Comentarios o Necesidades Específicas
              </label>
              <textarea
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Indícanos si utilizáis Google Classroom, iPads, ordenadores Chromebook, pizarras SMART o si tenéis algún objetivo didáctico concreto..."
                className="w-full px-4 py-2.5 rounded-2xl border-2 border-[#CBD5E1] text-xs font-semibold text-[#1E293B] placeholder-[#94A3B8] focus:border-[#2B5B84] focus:outline-none focus:ring-2 focus:ring-[#2B5B84]/20 bg-[#F8FAFC] transition-all"
              />
            </div>

            <button
              type="submit"
              className="w-full crayon-btn-primary py-3 text-xs sm:text-sm flex items-center justify-center gap-2"
            >
              <Send className="w-4 h-4" />
              <span>Enviar Solicitud al Departamento Pedagógico</span>
            </button>

            <p className="text-[11px] text-center text-[#94A3B8] font-bold">
              🔒 Garantizamos estricta confidencialidad institucional conforme al RGPD y a la legislación educativa autonómica.
            </p>
          </form>
        )}
      </section>

      {/* 2. Qué Ocurre Después */}
      <section id="que-ocurre-despues" className="crayon-card p-6 sm:p-8 bg-white border-2 border-[#D0DBE5]">
        <div className="washi-tape">Proceso de Acompañamiento</div>
        <h2 className="text-2xl sm:text-3xl font-black font-quicksand text-[#1E293B] mb-4">
          Qué Sucede tras Enviar tu Solicitud (Paso a Paso)
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="p-4 rounded-2xl bg-[#F8FAFC] border-2 border-[#CBD5E1]">
            <div className="w-7 h-7 rounded-xl bg-[#2B5B84] text-white flex items-center justify-center font-bold text-xs mb-2">
              1
            </div>
            <h4 className="text-xs font-black uppercase text-[#1E293B] font-quicksand mb-1">
              Contacto Inicial
            </h4>
            <p className="text-[11px] text-[#64748B] font-semibold leading-relaxed">
              En menos de 24h acordamos fecha para la demo telemática según la disponibilidad de tu equipo.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-[#F8FAFC] border-2 border-[#CBD5E1]">
            <div className="w-7 h-7 rounded-xl bg-[#2B5B84] text-white flex items-center justify-center font-bold text-xs mb-2">
              2
            </div>
            <h4 className="text-xs font-black uppercase text-[#1E293B] font-quicksand mb-1">
              Demostración en Vivo
            </h4>
            <p className="text-[11px] text-[#64748B] font-semibold leading-relaxed">
              Sesión de 25 minutos con simulación de voz y exploración del Teacher Dashboard interactivo.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-[#F8FAFC] border-2 border-[#CBD5E1]">
            <div className="w-7 h-7 rounded-xl bg-[#2B5B84] text-white flex items-center justify-center font-bold text-xs mb-2">
              3
            </div>
            <h4 className="text-xs font-black uppercase text-[#1E293B] font-quicksand mb-1">
              Despliegue del Piloto
            </h4>
            <p className="text-[11px] text-[#64748B] font-semibold leading-relaxed">
              Alta de profesores y alumnos en 15 minutos mediante lista de correo o sincronización Classroom.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-[#F8FAFC] border-2 border-[#CBD5E1]">
            <div className="w-7 h-7 rounded-xl bg-[#2B5B84] text-white flex items-center justify-center font-bold text-xs mb-2">
              4
            </div>
            <h4 className="text-xs font-black uppercase text-[#1E293B] font-quicksand mb-1">
              Evaluación de Impacto
            </h4>
            <p className="text-[11px] text-[#64748B] font-semibold leading-relaxed">
              Informe final cuantitativo y cualitativo de la mejora de la autonomía y reducción de lagunas.
            </p>
          </div>
        </div>
      </section>

      {/* 3. Modalidades de Adopción */}
      <section id="modalidades-adopcion" className="crayon-card p-6 sm:p-8 bg-white border-2 border-[#D0DBE5]">
        <div className="washi-tape">Flexibilidad</div>
        <h2 className="text-2xl sm:text-3xl font-black font-quicksand text-[#1E293B] mb-4">
          Modalidades de Adopción en Centros Educativos
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="p-4 rounded-2xl bg-[#EAF0F6] border-2 border-[#2B5B84]/30">
            <h4 className="text-sm font-black font-quicksand text-[#2B5B84] mb-2 flex items-center gap-2">
              <School className="w-4 h-4 text-[#2B5B84]" />
              Licencia de Centro Institucional
            </h4>
            <p className="text-xs text-[#475569] font-semibold leading-relaxed mb-3">
              Financiada directamente por el colegio o la administración pública. Todos los alumnos de la etapa disfrutan de acceso tanto en el aula como en sus hogares.
            </p>
            <span className="text-[11px] font-black text-[#2B5B84] bg-white px-2 py-0.5 rounded-lg border border-[#2B5B84]/20">
              Descuento por volumen (+100 licencias)
            </span>
          </div>

          <div className="p-4 rounded-2xl bg-[#EAF6ED] border-2 border-[#38B000]/30">
            <h4 className="text-sm font-black font-quicksand text-[#2B8000] mb-2 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#38B000]" />
              Programa Colegios Amigos (Subvencionado)
            </h4>
            <p className="text-xs text-[#475569] font-semibold leading-relaxed mb-3">
              El colegio incorpora el uso en el aula de forma gratuita y las familias del centro disponen de un código de descuento del 50% para practicar en casa.
            </p>
            <span className="text-[11px] font-black text-[#2B8000] bg-white px-2 py-0.5 rounded-lg border border-[#38B000]/20">
              Ideal para proyectos piloto de innovación
            </span>
          </div>
        </div>
      </section>

      {/* 4. FAQ Institucional */}
      <section id="faq-institucional" className="crayon-card p-6 sm:p-8 bg-white border-2 border-[#D0DBE5]">
        <div className="washi-tape">Preguntas Frecuentes</div>
        <h2 className="text-2xl sm:text-3xl font-black font-quicksand text-[#1E293B] mb-6">
          Preguntas Frecuentes de Equipos Directivos y Docentes
        </h2>

        <div className="space-y-4">
          <div className="p-4 rounded-2xl bg-[#F8FAFC] border-2 border-[#CBD5E1]">
            <h4 className="text-sm font-black font-quicksand text-[#2B5B84] mb-1.5 flex items-center gap-2">
              <HelpCircle className="w-4 h-4 text-[#FF8C42]" />
              ¿Qué dispositivos técnicos se necesitan en el colegio?
            </h4>
            <p className="text-xs sm:text-sm text-[#64748B] font-semibold leading-relaxed">
              Cualquier dispositivo con navegador moderno (Chrome, Safari, Edge o Firefox) y micrófono: tabletas iPad, tabletas Android, ordenadores portátiles Chromebook, PCs con auriculares o pizarras digitales interactivas.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-[#F8FAFC] border-2 border-[#CBD5E1]">
            <h4 className="text-sm font-black font-quicksand text-[#2B5B84] mb-1.5 flex items-center gap-2">
              <HelpCircle className="w-4 h-4 text-[#FF8C42]" />
              ¿Emitís facturas oficiales para justificar subvenciones públicas o fondos europeos?
            </h4>
            <p className="text-xs sm:text-sm text-[#64748B] font-semibold leading-relaxed">
              Sí. Cumplimos con todos los requisitos de contratación administrativa y facturación electrónica oficial (Facturae / FACE) para centros públicos, concertados y privados.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-[#F8FAFC] border-2 border-[#CBD5E1]">
            <h4 className="text-sm font-black font-quicksand text-[#2B5B84] mb-1.5 flex items-center gap-2">
              <HelpCircle className="w-4 h-4 text-[#FF8C42]" />
              ¿Qué formación recibe el claustro de profesores?
            </h4>
            <p className="text-xs sm:text-sm text-[#64748B] font-semibold leading-relaxed">
              Todos los centros piloto reciben un taller telemático de 45 minutos certificado donde enseñamos a interpretar el Radar de Lagunas y a diseñar sesiones socráticas en el aula ordinaria.
            </p>
          </div>
        </div>
      </section>

      {/* 5. Canales Directos */}
      <section id="canales-directos" className="crayon-card p-6 sm:p-8 !bg-[#2B5B84] text-white border-2 border-[#1E3A56] shadow-[0_4px_0_#14283C] relative">
        <div className="washi-tape">Atención Rápida</div>
        <h2 className="text-2xl sm:text-3xl font-black font-quicksand text-white mb-4">
          Canales de Contacto Directo
        </h2>
        <p className="text-xs sm:text-sm text-white/90 font-medium leading-relaxed mb-6">
          Si prefieres contactar directamente por correo electrónico o hablar por teléfono con un asesor educativo:
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-bold font-quicksand">
          <a
            href="mailto:colegios@sokrakids.com"
            className="flex items-center gap-3.5 p-4 rounded-2xl bg-white/10 hover:bg-white/20 border border-white/25 transition-all text-white shadow-xs group"
          >
            <div className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center shrink-0 border border-white/20 group-hover:scale-105 transition-transform">
              <Mail className="w-5 h-5 text-[#FF8C42]" />
            </div>
            <div>
              <span className="block text-white/75 text-[10px] uppercase font-bold tracking-wider">Correo Institucional</span>
              <span className="text-sm font-black text-white group-hover:underline">colegios@sokrakids.com</span>
            </div>
          </a>

          <a
            href="tel:+34910000000"
            className="flex items-center gap-3.5 p-4 rounded-2xl bg-white/10 hover:bg-white/20 border border-white/25 transition-all text-white shadow-xs group"
          >
            <div className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center shrink-0 border border-white/20 group-hover:scale-105 transition-transform">
              <Phone className="w-5 h-5 text-[#38B000]" />
            </div>
            <div>
              <span className="block text-white/75 text-[10px] uppercase font-bold tracking-wider">Línea de Centros Escolares</span>
              <span className="text-sm font-black text-white group-hover:underline">+34 910 000 000</span>
            </div>
          </a>
        </div>

        <div className="mt-6 pt-4 border-t border-white/20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-white/80">
          <span>Horario de atención a colegios: Lunes a Viernes de 8:30 a 18:00 (CET)</span>
          <div className="flex items-center gap-1.5 font-bold text-white">
            <ShieldCheck className="w-4 h-4 text-[#38B000]" />
            <span>Atención Prioritaria a Centros</span>
          </div>
        </div>
      </section>

    </EducatorsPageLayout>
  );
};
