import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { EducatorsPageLayout, TocItem } from '../components/EducatorsPageLayout';
import { 
  Sparkles, 
  CheckCircle2, 
  Send, 
  ShieldCheck, 
  Clock, 
  Gift,
  Award
} from 'lucide-react';

const TOC: TocItem[] = [
  { id: 'formulario-registro', title: 'Registro en la Lista de Acceso Prioritario' },
  { id: 'beneficios-fundadores', title: 'Privilegios Exclusivos para Miembros Fundadores' },
  { id: 'fases-despliegue', title: 'Calendario y Fases de Apertura del Aula' },
  { id: 'garantia-transparencia', title: 'Garantía de Cero Spam y Cero Letra Pequeña' },
];

export const AccesoPrioritario: React.FC = () => {
  const [role, setRole] = useState<'family' | 'teacher'>('family');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [grade, setGrade] = useState('3-primaria');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim() && name.trim()) {
      setIsSubmitted(true);
    }
  };

  return (
    <EducatorsPageLayout
      title="Acceso Prioritario: Sé Parte del Programa Pionero"
      subtitle="Únete al grupo selecto de familias y colegios que transformarán la relación de sus alumnos con las matemáticas. Plazas limitadas con condiciones preferentes."
      badge="Programa Pionero"
      badgeColor="#FF8C42"
      audienceTag="Primeras 500 Familias y Centros Innovadores"
      readTime="4 min"
      summary="Inscríbete hoy en la lista prioritaria para garantizar un 40% de descuento vitalicio, acceso anticipado a la plataforma y una sesión de bienvenida personalizada con nuestros asesores pedagógicos."
      toc={TOC}
      prevPage={{ path: '/radar-lagunas', label: 'Radar de Lagunas' }}
      nextPage={{ path: '/contacto-colegios', label: 'Contacto para Colegios' }}
    >
      
      {/* 1. Formulario de Registro */}
      <section id="formulario-registro" className="crayon-card p-6 sm:p-8 bg-white border-2 border-[#D0DBE5]">
        <div className="washi-tape">Reserva Gratuita</div>
        <h2 className="text-2xl sm:text-3xl font-black font-quicksand text-[#1E293B] mb-2">
          Reserva tu Plaza en el Programa Pionero
        </h2>
        <p className="text-xs sm:text-sm text-[#64748B] font-semibold mb-6">
          No requiere tarjeta de crédito ni compromiso de permanencia. Te notificaremos en cuanto se abra la siguiente tanda de accesos.
        </p>

        {isSubmitted ? (
          <div className="p-6 sm:p-8 rounded-3xl bg-[#EAF6ED] border-3 border-[#38B000] text-center shadow-xs">
            <div className="w-14 h-14 rounded-2xl bg-[#38B000] text-white flex items-center justify-center mx-auto mb-3 shadow-[0_3px_0_#2B8000]">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="text-xl sm:text-2xl font-black font-quicksand text-[#1E293B] mb-2">
              ¡Plaza Prioritaria Reservada con Éxito!
            </h3>
            <p className="text-xs sm:text-sm font-semibold text-[#475569] max-w-md mx-auto mb-4">
              Gracias, <strong>{name}</strong>. Hemos enviado un correo de confirmación a <strong>{email}</strong> con tu número de turno preferente y las instrucciones para el acceso anticipado.
            </p>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white text-[#2B8000] border-2 border-[#38B000]/40 text-xs font-black">
              <Award className="w-4 h-4" />
              <span>Insignia de Fundador Socrático Asignada</span>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5">
            
            {/* Selector de Rol */}
            <div>
              <label className="text-xs font-black uppercase tracking-wider text-[#2B5B84] font-quicksand block mb-2">
                ¿Cuál es tu perfil?
              </label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setRole('family')}
                  className={`p-3 rounded-2xl border-2 text-xs font-black font-quicksand transition-all flex items-center justify-center gap-2 ${
                    role === 'family'
                      ? 'bg-[#2B5B84] text-white border-[#1E3A56] shadow-[0_3px_0_#14283C]'
                      : 'bg-[#F8FAFC] text-[#475569] border-[#CBD5E1] hover:bg-[#EAF0F6]'
                  }`}
                >
                  <span>👨‍👩‍👧 Familia / Madre / Padre</span>
                </button>
                <button
                  type="button"
                  onClick={() => setRole('teacher')}
                  className={`p-3 rounded-2xl border-2 text-xs font-black font-quicksand transition-all flex items-center justify-center gap-2 ${
                    role === 'teacher'
                      ? 'bg-[#38B000] text-white border-[#2B8000] shadow-[0_3px_0_#1E5E00]'
                      : 'bg-[#F8FAFC] text-[#475569] border-[#CBD5E1] hover:bg-[#EAF0F6]'
                  }`}
                >
                  <span>🏫 Docente / Centro Escolar</span>
                </button>
              </div>
            </div>

            {/* Campos de Nombre y Correo */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-black uppercase tracking-wider text-[#475569] font-quicksand block mb-1.5">
                  Nombre Completo
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Ej. Laura Morales"
                  className="w-full px-4 py-2.5 rounded-2xl border-2 border-[#CBD5E1] text-xs font-semibold text-[#1E293B] placeholder-[#94A3B8] focus:border-[#2B5B84] focus:outline-none focus:ring-2 focus:ring-[#2B5B84]/20 bg-[#F8FAFC] transition-all"
                />
              </div>

              <div>
                <label className="text-xs font-black uppercase tracking-wider text-[#475569] font-quicksand block mb-1.5">
                  Correo Electrónico
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="laura@ejemplo.com"
                  className="w-full px-4 py-2.5 rounded-2xl border-2 border-[#CBD5E1] text-xs font-semibold text-[#1E293B] placeholder-[#94A3B8] focus:border-[#2B5B84] focus:outline-none focus:ring-2 focus:ring-[#2B5B84]/20 bg-[#F8FAFC] transition-all"
                />
              </div>
            </div>

            {/* Curso o Nivel de Interés */}
            <div>
              <label className="text-xs font-black uppercase tracking-wider text-[#475569] font-quicksand block mb-1.5">
                {role === 'family' ? 'Curso o edad de tu hijo/a' : 'Nivel o etapa educativa de tu clase'}
              </label>
              <select
                value={grade}
                onChange={(e) => setGrade(e.target.value)}
                className="w-full px-4 py-2.5 rounded-2xl border-2 border-[#CBD5E1] text-xs font-semibold text-[#1E293B] focus:border-[#2B5B84] focus:outline-none focus:ring-2 focus:ring-[#2B5B84]/20 bg-[#F8FAFC] transition-all cursor-pointer"
              >
                <option value="1-primaria">1º de Primaria (6-7 años)</option>
                <option value="2-primaria">2º de Primaria (7-8 años)</option>
                <option value="3-primaria">3º de Primaria (8-9 años)</option>
                <option value="4-primaria">4º de Primaria (9-10 años)</option>
                <option value="5-primaria">5º de Primaria (10-11 años)</option>
                <option value="6-primaria">6º de Primaria (11-12 años)</option>
                <option value="1-eso">1º de E.S.O. (12-13 años)</option>
                <option value="2-eso">2º de E.S.O. (13-14 años)</option>
              </select>
            </div>

            {/* Botón de Enviar */}
            <button
              type="submit"
              className="w-full crayon-btn-primary py-3 text-xs sm:text-sm flex items-center justify-center gap-2"
            >
              <Send className="w-4 h-4" />
              <span>Garantizar mi Plaza Prioritaria Gratuita</span>
            </button>

            <p className="text-[11px] text-center text-[#94A3B8] font-bold">
              🔒 Tus datos están protegidos bajo el RGPD europeo. Nunca compartiremos tu correo con terceros.
            </p>
          </form>
        )}
      </section>

      {/* 2. Beneficios para Miembros Fundadores */}
      <section id="beneficios-fundadores" className="crayon-card p-6 sm:p-8 bg-white border-2 border-[#D0DBE5]">
        <div className="washi-tape">Ventajas Exclusivas</div>
        <h2 className="text-2xl sm:text-3xl font-black font-quicksand text-[#1E293B] mb-4">
          Privilegios Exclusivos para Miembros Fundadores
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="p-4 rounded-2xl bg-[#FFF9EB] border-2 border-[#FFB703] flex items-start gap-3">
            <Gift className="w-5 h-5 text-[#D48B00] shrink-0 mt-0.5" />
            <div>
              <h4 className="text-sm font-black font-quicksand text-[#996500] mb-1">
                40% de Descuento Vitalicio
              </h4>
              <p className="text-xs text-[#664400] font-semibold leading-relaxed">
                El precio preferente con el que te unas quedará congelado para siempre durante toda la vida de tu suscripción.
              </p>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-[#EAF0F6] border-2 border-[#2B5B84]/30 flex items-start gap-3">
            <Clock className="w-5 h-5 text-[#2B5B84] shrink-0 mt-0.5" />
            <div>
              <h4 className="text-sm font-black font-quicksand text-[#2B5B84] mb-1">
                Acceso Anticipado de 3 Semanas
              </h4>
              <p className="text-xs text-[#475569] font-semibold leading-relaxed">
                Tu hijo podrá explorar la plataforma y comenzar a dialogar con Sócrates antes de la apertura pública general.
              </p>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-[#EAF6ED] border-2 border-[#38B000]/30 flex items-start gap-3">
            <Sparkles className="w-5 h-5 text-[#38B000] shrink-0 mt-0.5" />
            <div>
              <h4 className="text-sm font-black font-quicksand text-[#2B8000] mb-1">
                Sesión 1 a 1 Pedagógica
              </h4>
              <p className="text-xs text-[#475569] font-semibold leading-relaxed">
                Videollamada de 20 minutos con uno de nuestros psicopedagogos para resolver dudas y configurar el perfil de aprendizaje.
              </p>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-[#FFF3EB] border-2 border-[#FF8C42]/30 flex items-start gap-3">
            <Award className="w-5 h-5 text-[#E06F26] shrink-0 mt-0.5" />
            <div>
              <h4 className="text-sm font-black font-quicksand text-[#E06F26] mb-1">
                Insignia Dorada de Fundador
              </h4>
              <p className="text-xs text-[#475569] font-semibold leading-relaxed">
                Reconocimiento especial permanente en el avatar de la app para celebrar que fuiste parte del nacimiento de SokraKids.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Fases de Despliegue */}
      <section id="fases-despliegue" className="crayon-card p-6 sm:p-8 bg-white border-2 border-[#D0DBE5]">
        <div className="washi-tape">Hoja de Ruta</div>
        <h2 className="text-2xl sm:text-3xl font-black font-quicksand text-[#1E293B] mb-4">
          Calendario y Fases de Apertura del Aula
        </h2>

        <div className="space-y-4">
          <div className="p-4 rounded-2xl bg-[#F8FAFC] border-2 border-[#CBD5E1] flex items-center justify-between">
            <div>
              <span className="text-xs font-black uppercase text-[#2B5B84] font-quicksand block">
                Fase 1 · Pruebas Alfa Cerradas
              </span>
              <p className="text-xs text-[#64748B] font-semibold">
                Validación de modelos de voz con 50 familias piloto (Completado).
              </p>
            </div>
            <span className="text-xs font-black text-[#38B000] bg-[#EAF6ED] px-2.5 py-1 rounded-xl">
              ✓ Superada
            </span>
          </div>

          <div className="p-4 rounded-2xl bg-[#FFF9EB] border-2 border-[#FFB703] flex items-center justify-between">
            <div>
              <span className="text-xs font-black uppercase text-[#996500] font-quicksand block">
                Fase 2 · Acceso Prioritario Fundadores (En Curso)
              </span>
              <p className="text-xs text-[#664400] font-semibold">
                Apertura para las primeras 500 plazas de la lista prioritaria.
              </p>
            </div>
            <span className="text-xs font-black text-[#996500] bg-white px-2.5 py-1 rounded-xl border border-[#FFB703]">
              Abierta Ahora
            </span>
          </div>

          <div className="p-4 rounded-2xl bg-[#F8FAFC] border-2 border-[#CBD5E1] flex items-center justify-between">
            <div>
              <span className="text-xs font-black uppercase text-[#64748B] font-quicksand block">
                Fase 3 · Lanzamiento General y Colegios
              </span>
              <p className="text-xs text-[#64748B] font-semibold">
                Apertura pública a nivel nacional e integración masiva con centros educativos.
              </p>
            </div>
            <span className="text-xs font-bold text-[#64748B] bg-[#E2E8F0] px-2.5 py-1 rounded-xl">
              Próximamente
            </span>
          </div>
        </div>
      </section>

      {/* 4. Garantía de Cero Spam */}
      <section id="garantia-transparencia" className="crayon-card p-6 sm:p-8 bg-white border-2 border-[#D0DBE5]">
        <div className="washi-tape">Compromiso Ético</div>
        <h2 className="text-2xl sm:text-3xl font-black font-quicksand text-[#1E293B] mb-4">
          Garantía de Cero Spam y Cero Letra Pequeña
        </h2>
        <p className="text-sm sm:text-base text-[#475569] leading-relaxed mb-6 font-medium">
          Odiamos el correo no deseado tanto como tú. Al inscribirte en la lista prioritaria solo recibirás:
        </p>

        <ul className="space-y-2.5 text-xs sm:text-sm font-semibold text-[#475569] mb-6">
          <li className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-[#38B000]" />
            <span>El correo con tu número de turno y confirmación de plaza.</span>
          </li>
          <li className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-[#38B000]" />
            <span>La invitación de acceso 48 horas antes de la apertura oficial de tu tanda.</span>
          </li>
          <li className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-[#38B000]" />
            <span>Posibilidad de darte de baja en un solo clic con enlace directo al pie de cada correo.</span>
          </li>
        </ul>

        <div className="p-4 rounded-2xl bg-[#EAF0F6] border-2 border-[#2B5B84]/30 flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs font-bold text-[#2B5B84]">
            <ShieldCheck className="w-4 h-4 text-[#2B5B84]" />
            <span>Protocolo de Protección de Datos Familiares Conforme al RGPD</span>
          </div>
          <Link to="/politica-privacidad" className="text-xs font-black text-[#2B5B84] hover:underline">
            Ver Política
          </Link>
        </div>
      </section>

    </EducatorsPageLayout>
  );
};
