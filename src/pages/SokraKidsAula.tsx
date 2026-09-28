import React from 'react';
import { Link } from 'react-router-dom';
import { EducatorsPageLayout, TocItem } from '../components/EducatorsPageLayout';
import { 
  School, 
  ArrowRight,
  TrendingUp,
  Cpu,
  Award,
  Layers
} from 'lucide-react';

const TOC: TocItem[] = [
  { id: 'panel-docente', title: 'El Panel del Profesor: Mapa de Calor del Aula en Tiempo Real' },
  { id: 'atencion-diversidad', title: 'Atención a la Diversidad: Ritmos Personalizados sin Estigmas' },
  { id: 'asignacion-desafios', title: 'Asignación de Desafíos Socráticos sin Corrección en Papel' },
  { id: 'integracion-lms', title: 'Integración Técnica: Google Workspace, Teams y Moodle' },
  { id: 'cumplimiento-lomloe', title: 'Alineación con la LOMLOE y Competencias Clave STEM' },
  { id: 'piloto-30-dias', title: 'Solicitar Piloto de 30 Días para tu Centro Educativo' },
];

export const SokraKidsAula: React.FC = () => {
  return (
    <EducatorsPageLayout
      title="SokraKids en el Aula: El Copiloto Socrático del Docente"
      subtitle="Multiplica tu capacidad de atención pedagógica en clases heterogéneas. Detecta de un vistazo qué alumno necesita apoyo antes del examen."
      badge="Centros Escolares & Colegios"
      badgeColor="#2B5B84"
      audienceTag="Claustros, Departamentos de Matemáticas y Directores"
      readTime="6 min"
      summary="SokraKids no sustituye al profesor: lo empodera. Mientras los alumnos dialogan con el tutor socrático en dispositivos del centro o en casa, el docente visualiza un mapa dinámico con las fortalezas y lagunas ontológicas de cada estudiante."
      toc={TOC}
      prevPage={{ path: '/planes-familias', label: 'Planes para Familias' }}
      nextPage={{ path: '/radar-lagunas', label: 'Radar de Lagunas' }}
    >
      
      {/* 1. El Panel del Docente */}
      <section id="panel-docente" className="crayon-card p-6 sm:p-8 bg-white border-2 border-[#D0DBE5]">
        <div className="washi-tape">Dashboard Pedagógico</div>
        <h2 className="text-2xl sm:text-3xl font-black font-quicksand text-[#1E293B] mb-4">
          El Panel del Profesor: Mapa de Calor del Aula en Tiempo Real
        </h2>
        <p className="text-sm sm:text-base text-[#475569] leading-relaxed mb-6 font-medium">
          En una clase de 25 o 30 estudiantes, es humanamente imposible escuchar simultáneamente los procesos deductivos de cada niño. El <strong>Teacher Dashboard de SokraKids</strong> actúa como un radar pedagógico que sintetiza los patrones de pensamiento del grupo.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
          <div className="p-4 rounded-2xl bg-[#EAF0F6] border-2 border-[#2B5B84]/30">
            <div className="text-xs font-black uppercase text-[#2B5B84] mb-1 font-quicksand">
              🟢 Verde: Fluidez
            </div>
            <p className="text-xs text-[#475569] font-semibold leading-relaxed">
              Alumnos que deducen con autonomía sin requerir pistas intermedias. Listos para retos de mayor complejidad o aprendizaje cooperativo.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-[#FFF9EB] border-2 border-[#FFB703]/50">
            <div className="text-xs font-black uppercase text-[#D48B00] mb-1 font-quicksand">
              🟡 Amarillo: En Construcción
            </div>
            <p className="text-xs text-[#475569] font-semibold leading-relaxed">
              Estudiantes que avanzan pero requieren andamiaje de nivel 2 o 3. Conceptos en fase de maduración activa.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-[#FFF3EB] border-2 border-[#FF8C42]/50">
            <div className="text-xs font-black uppercase text-[#E06F26] mb-1 font-quicksand">
              🔴 Naranja: Alerta Preventiva
            </div>
            <p className="text-xs text-[#475569] font-semibold leading-relaxed">
              Bloqueo reiterado en el concepto raíz (por ejemplo, fallo en división derivado de debilidad en la resta distributiva).
            </p>
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-[#F8FAFC] border-2 border-[#CBD5E1] text-xs font-semibold text-[#475569]">
          💡 <strong>Ahorro de tiempo docente:</strong> El profesor no pasa horas corrigiendo cálculos repetitivos, sino que invierte su tiempo en intervenciones socráticas directas allí donde el mapa indica que hay fricción.
        </div>
      </section>

      {/* 2. Atención a la Diversidad */}
      <section id="atencion-diversidad" className="crayon-card p-6 sm:p-8 bg-white border-2 border-[#D0DBE5]">
        <div className="washi-tape">Inclusión Real</div>
        <h2 className="text-2xl sm:text-3xl font-black font-quicksand text-[#1E293B] mb-4">
          Atención a la Diversidad: Ritmos Personalizados sin Estigmas
        </h2>
        <p className="text-sm sm:text-base text-[#475569] leading-relaxed mb-6 font-medium">
          Cada aula alberga una rica diversidad de ritmos cognitivos: estudiantes con altas capacidades que se aburren, alumnos con dificultades de aprendizaje (discalculia, TDAH) y estudiantes con bloqueos de confianza.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="p-4 rounded-2xl bg-[#F8FAFC] border-2 border-[#E2E8F0]">
            <h4 className="text-sm font-black font-quicksand text-[#2B5B84] mb-1.5 flex items-center gap-2">
              <Layers className="w-4 h-4 text-[#38B000]" />
              Adaptación sin señalamiento
            </h4>
            <p className="text-xs text-[#64748B] leading-relaxed font-semibold">
              Todos los niños trabajan con la misma interfaz táctil de Sócrates. Nadie sabe si a su compañero le están formulando una micro-pista de nivel 1 o de nivel 4.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-[#F8FAFC] border-2 border-[#E2E8F0]">
            <h4 className="text-sm font-black font-quicksand text-[#2B5B84] mb-1.5 flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-[#FF8C42]" />
              Desafíos de extensión cognitiva
            </h4>
            <p className="text-xs text-[#64748B] leading-relaxed font-semibold">
              Para alumnos que dominan rápidamente el currículum base, SokraKids abre ramas de paradojas lógicas y acertijos de pensamiento lateral matemático.
            </p>
          </div>
        </div>
      </section>

      {/* 3. Asignación de Desafíos Socráticos */}
      <section id="asignacion-desafios" className="crayon-card p-6 sm:p-8 bg-white border-2 border-[#D0DBE5]">
        <div className="washi-tape">Gestión de Tareas</div>
        <h2 className="text-2xl sm:text-3xl font-black font-quicksand text-[#1E293B] mb-4">
          Asignación de Desafíos Socráticos sin Corrección en Papel
        </h2>
        <p className="text-sm sm:text-base text-[#475569] leading-relaxed mb-6 font-medium">
          El profesor puede enviar retos específicos a toda la clase, a un grupo de refuerzo o a un alumno individual en 3 clics:
        </p>

        <div className="space-y-3 mb-6">
          <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-[#F8FAFC] border border-[#CBD5E1]">
            <div className="w-6 h-6 rounded-lg bg-[#2B5B84] text-white flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
              1
            </div>
            <div>
              <h4 className="text-xs font-black uppercase text-[#1E293B] font-quicksand">
                Selección de Unidad Didáctica o Competencia
              </h4>
              <p className="text-xs text-[#64748B] font-semibold">
                Desde operaciones con enteros en 1º ESO hasta fracciones equivalentes en 4º Primaria.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-[#F8FAFC] border border-[#CBD5E1]">
            <div className="w-6 h-6 rounded-lg bg-[#2B5B84] text-white flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
              2
            </div>
            <div>
              <h4 className="text-xs font-black uppercase text-[#1E293B] font-quicksand">
                Configuración del Grado de Autonomía
              </h4>
              <p className="text-xs text-[#64748B] font-semibold">
                El docente puede calibrar la velocidad de retirada del andamio o dejar que el sistema auto-calibre según las respuestas del alumno.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-[#F8FAFC] border border-[#CBD5E1]">
            <div className="w-6 h-6 rounded-lg bg-[#2B5B84] text-white flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
              3
            </div>
            <div>
              <h4 className="text-xs font-black uppercase text-[#1E293B] font-quicksand">
                Recepción Inmediata de Evidencias de Razonamiento
              </h4>
              <p className="text-xs text-[#64748B] font-semibold">
                La plataforma sintetiza los diálogos más significativos sin necesidad de transcribir grabaciones, respetando el secreto y la privacidad.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Integración LMS */}
      <section id="integracion-lms" className="crayon-card p-6 sm:p-8 bg-white border-2 border-[#D0DBE5]">
        <div className="washi-tape">Tecnología de Aula</div>
        <h2 className="text-2xl sm:text-3xl font-black font-quicksand text-[#1E293B] mb-4">
          Integración Técnica: Google Workspace, Teams y Moodle
        </h2>
        <p className="text-sm sm:text-base text-[#475569] leading-relaxed mb-6 font-medium">
          Diseñado para integrarse sin fricción en los entornos digitales escolares existentes:
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
          <div className="p-4 rounded-2xl bg-[#F8FAFC] border-2 border-[#CBD5E1] text-center">
            <Cpu className="w-6 h-6 text-[#2B5B84] mx-auto mb-2" />
            <h4 className="text-xs font-black uppercase tracking-wider text-[#1E293B] font-quicksand mb-1">
              Google for Education
            </h4>
            <p className="text-[11px] text-[#64748B] font-semibold">
              Single Sign-On (SSO) con cuentas de centro @colegio.es y sincronización directa con Google Classroom.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-[#F8FAFC] border-2 border-[#CBD5E1] text-center">
            <Cpu className="w-6 h-6 text-[#2B5B84] mx-auto mb-2" />
            <h4 className="text-xs font-black uppercase tracking-wider text-[#1E293B] font-quicksand mb-1">
              Microsoft 365 Education
            </h4>
            <p className="text-[11px] text-[#64748B] font-semibold">
              Inicio de sesión con Azure AD / Entra ID y distribución automática de credenciales protegidas.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-[#F8FAFC] border-2 border-[#CBD5E1] text-center">
            <Cpu className="w-6 h-6 text-[#2B5B84] mx-auto mb-2" />
            <h4 className="text-xs font-black uppercase tracking-wider text-[#1E293B] font-quicksand mb-1">
              LTI 1.3 / Moodle / Canvas
            </h4>
            <p className="text-[11px] text-[#64748B] font-semibold">
              Conexión estándar interoperable con los entornos virtuales de aprendizaje más extendidos.
            </p>
          </div>
        </div>
      </section>

      {/* 5. Cumplimiento LOMLOE */}
      <section id="cumplimiento-lomloe" className="crayon-card p-6 sm:p-8 bg-white border-2 border-[#D0DBE5]">
        <div className="washi-tape">Marco Curricular</div>
        <h2 className="text-2xl sm:text-3xl font-black font-quicksand text-[#1E293B] mb-4">
          Alineación con la LOMLOE y Competencias Clave STEM
        </h2>
        <p className="text-sm sm:text-base text-[#475569] leading-relaxed mb-6 font-medium">
          El marco curricular actual prioriza el desarrollo de <strong>competencias matemáticas</strong> por encima del cálculo memorístico: modelización, resolución de problemas y razonamiento lógico.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
          <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-[#EAF6ED] border border-[#38B000]/30">
            <Award className="w-5 h-5 text-[#38B000] shrink-0 mt-0.5" />
            <div>
              <h4 className="text-xs font-black uppercase text-[#2B8000] font-quicksand">
                Competencia Matemática y STEM
              </h4>
              <p className="text-xs text-[#475569] font-semibold">
                Capacidad de formular hipótesis, contrastar resultados y argumentar conclusiones lógicamente.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-[#EAF6ED] border border-[#38B000]/30">
            <Award className="w-5 h-5 text-[#38B000] shrink-0 mt-0.5" />
            <div>
              <h4 className="text-xs font-black uppercase text-[#2B8000] font-quicksand">
                Competencia en Comunicación Lingüística
              </h4>
              <p className="text-xs text-[#475569] font-semibold">
                Verbalización clara y estructurada de ideas abstractas y razonamientos matemáticos orales.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Piloto de 30 Días */}
      <section id="piloto-30-dias" className="crayon-card p-6 sm:p-8 bg-[#EAF0F6] border-2 border-[#2B5B84]/40">
        <div className="washi-tape">Programa Piloto</div>
        <div className="flex flex-col sm:flex-row items-center gap-6">
          <div className="w-16 h-16 rounded-3xl bg-[#2B5B84] text-white flex items-center justify-center shrink-0 shadow-[0_4px_0_#1E3A56]">
            <School className="w-8 h-8" />
          </div>
          <div className="flex-1">
            <h2 className="text-xl sm:text-2xl font-black font-quicksand text-[#1E293B] mb-2">
              Prueba SokraKids en tu Centro Escolar Durante 30 Días
            </h2>
            <p className="text-xs sm:text-sm text-[#475569] font-medium leading-relaxed mb-4">
              Ofrecemos a centros educativos un piloto gratuito de 30 días para hasta 3 aulas simultáneas. Incluye sesión de formación telemática para el claustro y acompañamiento de un asesor pedagógico.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <Link
                to="/contacto-colegios"
                className="crayon-btn-primary px-5 py-2.5 text-xs flex items-center gap-2"
              >
                <span>Solicitar Piloto Gratuito</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                to="/radar-lagunas"
                className="crayon-btn-3d px-4 py-2 text-xs text-[#2B5B84]"
              >
                Ver Radar de Lagunas
              </Link>
            </div>
          </div>
        </div>
      </section>

    </EducatorsPageLayout>
  );
};
