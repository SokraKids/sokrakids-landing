import React from 'react';
import { LegalPageLayout, TocItem } from '../components/LegalPageLayout';
import { CheckCircle2 } from 'lucide-react';

const TOC: TocItem[] = [
  { id: 'identificacion', title: 'Identificación Legal y Titularidad' },
  { id: 'objeto-servicio', title: 'Objeto y Naturaleza del Servicio Educativo' },
  { id: 'cuentas-tutores', title: 'Registro, Cuentas y Responsabilidad Parental' },
  { id: 'desistimiento-14dias', title: 'Garantía de Devolución de 14 Días' },
  { id: 'suscripciones-cancelacion', title: 'Suscripciones, Facturación y Cancelación en 1 Clic' },
  { id: 'propiedad-intelectual', title: 'Propiedad Intelectual y Licencia de Uso' },
  { id: 'uso-aceptable', title: 'Uso Aceptable y Conductas Prohibidas' },
  { id: 'licencias-escolares', title: 'Licencias para Colegios (Modo Aula / FERPA)' },
  { id: 'alcance-pedagogico', title: 'Alcance Pedagógico y Límite de Responsabilidad' },
  { id: 'ley-jurisdiccion', title: 'Legislación Aplicable y Resolución de Litigios' },
];

export const TerminosServicio: React.FC = () => {
  return (
    <LegalPageLayout
      title="Términos de Servicio y Condiciones de Contratación"
      subtitle="Condiciones transparentes, garantía de satisfacción de 14 días y cancelación en un clic conforme al TRLGDCU y la LSSI-CE."
      badge="Términos & Consumo"
      badgeColor="#2B5B84"
      regulationTag="TRLGDCU RD 1/2007 · LSSI-CE 34/2002 · Dir. UE 2019/770"
      lastUpdated="Septiembre 2026 · Versión 3.1"
      readTime="7 min de lectura"
      summary="Transparencia absoluta para las familias: derecho de desistimiento legal de 14 días con reembolso del 100%, cancelación inmediata sin permanencias y cuentas tuteladas exclusivamente por adultos."
      toc={TOC}
    >

      {/* 1. Identificación */}
      <section id="identificacion" className="bg-white border-2 border-[#E2E8F0] rounded-2xl p-6 sm:p-8 space-y-4 shadow-sm print:border-none print:p-0">
        <h2 className="text-xl sm:text-2xl font-black font-quicksand text-[#1E293B] flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-[#2B5B84]" />
          1. Identificación Legal y Datos del Prestador del Servicio
        </h2>
        <p className="text-sm text-[#475569] leading-relaxed">
          En cumplimiento del Artículo 10 de la Ley 34/2002, de 11 de julio, de Servicios de la Sociedad de la Información y de Comercio Electrónico (LSSI-CE), se facilitan los datos identificativos y de contacto de la entidad titular de la plataforma SokraKids:
        </p>
        <div className="bg-[#F8FAFC] border-2 border-[#2B5B84] p-4 sm:p-5 rounded-2xl text-xs sm:text-sm text-[#1E293B] space-y-1.5 print:bg-white print:border-black">
          <p>✦ <strong>Denominación Social:</strong> SokraKids Educational Technologies S.L.</p>
          <p>✦ <strong>Número de Identificación Fiscal (NIF):</strong> B-88749201</p>
          <p>✦ <strong>Domicilio Social:</strong> Calle Gran Vía 42, Planta 4ª, 28013 Madrid, España</p>
          <p>✦ <strong>Inscripción Registral:</strong> Registro Mercantil de Madrid, Tomo 41.205, Folio 128, Hoja M-730192</p>
          <p>✦ <strong>Contacto General:</strong> <a href="mailto:hola@sokrakids.com" className="text-[#2B5B84] underline">hola@sokrakids.com</a></p>
          <p>✦ <strong>Atención al Consumidor y Cancelaciones:</strong> <a href="mailto:soporte@sokrakids.com" className="text-[#2B5B84] underline">soporte@sokrakids.com</a></p>
        </div>
      </section>

      {/* 2. Objeto */}
      <section id="objeto-servicio" className="bg-white border-2 border-[#E2E8F0] rounded-2xl p-6 sm:p-8 space-y-4 shadow-sm print:border-none print:p-0">
        <h2 className="text-xl sm:text-2xl font-black font-quicksand text-[#1E293B] flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-[#2B5B84]" />
          2. Objeto y Naturaleza del Servicio Educativo
        </h2>
        <p className="text-sm text-[#475569] leading-relaxed">
          SokraKids es un servicio de software digital educativo interactivo (SaaS) diseñado para el refuerzo y aprendizaje de las matemáticas escolares en niños y adolescentes de 6 a 14 años. La plataforma combina:
        </p>
        <ul className="space-y-1.5 text-xs sm:text-sm text-[#475569] pl-2 font-medium">
          <li>✦ <strong>Tutoría Socrática Adaptativa por Voz:</strong> Diálogos pedagógicos guiados que estimulan la formulación de hipótesis sin entregar respuestas pasivas resueltas.</li>
          <li>✦ <strong>Pizarra Reactiva Sincronizada:</strong> Representación matemática visual dinámica formateada mediante librerías de alto rendimiento (KaTeX).</li>
          <li>✦ <strong>Panel de Diagnóstico Familiar:</strong> Radar de Lagunas Conceptuales que permite a los tutores identificar debilidades previas en el aprendizaje de sus hijos.</li>
        </ul>
      </section>

      {/* 3. Cuentas */}
      <section id="cuentas-tutores" className="bg-white border-2 border-[#E2E8F0] rounded-2xl p-6 sm:p-8 space-y-4 shadow-sm print:border-none print:p-0">
        <h2 className="text-xl sm:text-2xl font-black font-quicksand text-[#1E293B] flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-[#2B5B84]" />
          3. Registro, Cuentas y Responsabilidad Parental
        </h2>
        <p className="text-sm text-[#475569] leading-relaxed">
          La contratación de SokraKids está restringida de forma taxativa a personas físicas mayores de edad legalmente capaces (padres, madres o tutores legales, en adelante "Usuario Tutor") o a personas jurídicas legalmente constituidas (centros escolares).
        </p>
        <div className="bg-[#FFF3EB] border border-[#FF8C42] rounded-xl p-4 text-xs sm:text-sm text-[#1E293B] space-y-1.5 print:bg-white print:border-black">
          <h4 className="font-black text-[#D96016]">Obligaciones del Usuario Tutor:</h4>
          <p>✦ Custodiar de manera confidencial las credenciales maestras de acceso a la cuenta.</p>
          <p>✦ Supervisar las sesiones de estudio y configurar perfiles infantiles usando alias que no revelen la identidad real completa de los menores.</p>
          <p>✦ Responder de la veracidad de los datos de pago facilitados en el proceso de alta.</p>
        </div>
      </section>

      {/* 4. Desistimiento */}
      <section id="desistimiento-14dias" className="bg-white border-2 border-[#E2E8F0] rounded-2xl p-6 sm:p-8 space-y-4 shadow-sm print:border-none print:p-0">
        <h2 className="text-xl sm:text-2xl font-black font-quicksand text-[#1E293B] flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-[#2B5B84]" />
          4. Derecho Legal de Desistimiento: Garantía de Reembolso de 14 Días
        </h2>
        <p className="text-sm text-[#475569] leading-relaxed">
          De conformidad con los Artículos 68 a 79 del Texto Refundido de la Ley General para la Defensa de los Consumidores y Usuarios (Real Decreto Legislativo 1/2007 - TRLGDCU) y la Directiva 2011/83/UE:
        </p>
        <div className="p-5 bg-[#EBF8E6] border-2 border-[#38B000] rounded-2xl space-y-3 print:bg-white print:border-black">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-[#38B000]" />
            <h4 className="text-sm sm:text-base font-black font-quicksand text-[#1E293B]">
              Garantía de Satisfacción Total SokraKids (Sin Preguntas):
            </h4>
          </div>
          <p className="text-xs sm:text-sm text-[#334155] leading-relaxed font-medium">
            El Usuario Tutor dispone de un plazo de <strong>14 días naturales</strong> a contar desde el momento de la contratación de cualquier plan de pago para desistir del contrato sin necesidad de indicar motivo alguno y sin incurrir en penalizaciones.
          </p>
          <p className="text-xs sm:text-sm text-[#334155] leading-relaxed font-medium">
            ✦ <strong>Reembolso del 100%:</strong> SokraKids devolverá todos los importes percibidos en un plazo máximo de 14 días naturales utilizando la misma vía de pago original.<br />
            ✦ <strong>Cómo solicitarlo:</strong> Basta con enviar un correo a <a href="mailto:soporte@sokrakids.com" className="text-[#2B5B84] underline font-bold">soporte@sokrakids.com</a> con el asunto "Desistimiento 14 días" o pulsar el botón de reembolso en el panel de facturación.
          </p>
        </div>
      </section>

      {/* 5. Suscripciones y Cancelación */}
      <section id="suscripciones-cancelacion" className="bg-white border-2 border-[#E2E8F0] rounded-2xl p-6 sm:p-8 space-y-4 shadow-sm print:border-none print:p-0">
        <h2 className="text-xl sm:text-2xl font-black font-quicksand text-[#1E293B] flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-[#2B5B84]" />
          5. Suscripciones, Facturación y Cancelación en 1 Clic
        </h2>
        <p className="text-sm text-[#475569] leading-relaxed">
          SokraKids se comercializa bajo modalidades de suscripción periódica recurrente (mensual o anual):
        </p>
        <ul className="space-y-2 text-xs sm:text-sm text-[#475569] pl-2 font-medium">
          <li>✦ <strong>Precios Transparentes:</strong> Todos los precios mostrados incluyen el Impuesto sobre el Valor Añadido (IVA) legalmente aplicable según la legislación española y europea.</li>
          <li>✦ <strong>Sin Periodos de Permanencia:</strong> No exigimos compromisos forzosos de permanencia ni cobramos costes de desinstalación o penalización.</li>
          <li>✦ <strong>Cancelación en 1 Clic:</strong> El Usuario Tutor puede cancelar la renovación automática en cualquier momento desde los ajustes de su cuenta ("Cancelar Suscripción"). El servicio se mantendrá operativo hasta finalizar el ciclo mensual o anual ya abonado.</li>
          <li>✦ <strong>Cero Compras Ocultas para Menores:</strong> La plataforma nunca ofrece cajas de recompensa de pago, microtransacciones ni compras por impulso dentro del aula de los niños.</li>
        </ul>
      </section>

      {/* 6. Propiedad Intelectual */}
      <section id="propiedad-intelectual" className="bg-white border-2 border-[#E2E8F0] rounded-2xl p-6 sm:p-8 space-y-4 shadow-sm print:border-none print:p-0">
        <h2 className="text-xl sm:text-2xl font-black font-quicksand text-[#1E293B] flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-[#2B5B84]" />
          6. Propiedad Intelectual y Licencia Limitada de Uso
        </h2>
        <p className="text-sm text-[#475569] leading-relaxed">
          Todos los elementos de la plataforma SokraKids —incluyendo el código fuente, la arquitectura de andamiaje socrático, las ilustraciones del personaje Sócrates el Búho, la tipografía gráfica, sonidos, enunciados curriculares y visualizaciones en KaTeX— son propiedad exclusiva de <strong>SokraKids Educational Technologies S.L.</strong> o de sus licenciantes, bajo la protección de la Ley de Propiedad Intelectual española y convenios internacionales (Convenio de Berna).
        </p>
        <p className="text-sm text-[#475569] leading-relaxed">
          Se otorga al usuario una licencia mundial, personal, no exclusiva, intransferible y revocable para el acceso no comercial con fines de aprendizaje doméstico o escolar autorizado.
        </p>
      </section>

      {/* 7. Uso Aceptable */}
      <section id="uso-aceptable" className="bg-white border-2 border-[#E2E8F0] rounded-2xl p-6 sm:p-8 space-y-4 shadow-sm print:border-none print:p-0">
        <h2 className="text-xl sm:text-2xl font-black font-quicksand text-[#1E293B] flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-[#2B5B84]" />
          7. Uso Aceptable y Conductas Estrictamente Prohibidas
        </h2>
        <p className="text-sm text-[#475569] leading-relaxed">
          Queda expresamente prohibido al Usuario Tutor o al estudiante:
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm text-[#334155]">
          <div className="p-3 bg-red-50 border border-red-200 rounded-xl">
            <strong className="text-red-700">Ingeniería Inversa:</strong> Intentar descompilar, extraer el código fuente o robar los prompts del motor socrático.
          </div>
          <div className="p-3 bg-red-50 border border-red-200 rounded-xl">
            <strong className="text-red-700">Reventa Comercial:</strong> Revender, sublicenciar o ceder accesos de cuentas familiares a terceros ajenos al hogar.
          </div>
          <div className="p-3 bg-red-50 border border-red-200 rounded-xl">
            <strong className="text-red-700">Ataques Informáticos:</strong> Inyectar código malicioso, saturar la API con bots o eludir filtros de moderación.
          </div>
          <div className="p-3 bg-red-50 border border-red-200 rounded-xl">
            <strong className="text-red-700">Contenido Ilícito:</strong> Introducir expresiones discriminatorias, vejatorias o contrarias a la infancia.
          </div>
        </div>
      </section>

      {/* 8. Escuelas */}
      <section id="licencias-escolares" className="bg-white border-2 border-[#E2E8F0] rounded-2xl p-6 sm:p-8 space-y-4 shadow-sm print:border-none print:p-0">
        <h2 className="text-xl sm:text-2xl font-black font-quicksand text-[#1E293B] flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-[#2B5B84]" />
          8. Licencias para Colegios (Modo Aula, DPA y Cumplimiento FERPA)
        </h2>
        <p className="text-sm text-[#475569] leading-relaxed">
          Para centros educativos que integran SokraKids en sus aulas:
        </p>
        <ul className="space-y-1.5 text-xs sm:text-sm text-[#475569] pl-2 font-medium">
          <li>✦ <strong>Acuerdo de Encargo de Tratamiento (Art. 28 RGPD):</strong> El colegio actúa como Responsable del Tratamiento y SokraKids como Encargado, tratando únicamente identificadores desprovistos de nombres reales.</li>
          <li>✦ <strong>Conformidad con FERPA (EE. UU.):</strong> Cumplimiento estricto de la Family Educational Rights and Privacy Act (34 CFR Part 99) respecto a registros educativos de estudiantes.</li>
          <li>✦ <strong>Control Docente:</strong> Los profesores pueden programar temas específicos y consultar analíticas grupales sin acceso a datos de carácter personal externo.</li>
        </ul>
      </section>

      {/* 9. Límite de Responsabilidad */}
      <section id="alcance-pedagogico" className="bg-white border-2 border-[#E2E8F0] rounded-2xl p-6 sm:p-8 space-y-4 shadow-sm print:border-none print:p-0">
        <h2 className="text-xl sm:text-2xl font-black font-quicksand text-[#1E293B] flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-[#2B5B84]" />
          9. Alcance Pedagógico y Limitación Razonable de Responsabilidad
        </h2>
        <p className="text-sm text-[#475569] leading-relaxed">
          SokraKids es una herramienta auxiliar de refuerzo cognitivo diseñada con el mayor rigor pedagógico, pero <strong>no sustituye la labor esencial de los maestros y profesores ni la escolarización obligatoria</strong>.
        </p>
        <p className="text-sm text-[#475569] leading-relaxed">
          SokraKids no garantiza la obtención de calificaciones académicas específicas en exámenes oficiales, ya que el rendimiento escolar depende de variables multifactoriales que escapan al control de la plataforma (madurez biológica, contexto emocional, hábitos de descanso y estudio del estudiante).
        </p>
      </section>

      {/* 10. Jurisdicción */}
      <section id="ley-jurisdiccion" className="bg-white border-2 border-[#E2E8F0] rounded-2xl p-6 sm:p-8 space-y-4 shadow-sm print:border-none print:p-0">
        <h2 className="text-xl sm:text-2xl font-black font-quicksand text-[#1E293B] flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-[#2B5B84]" />
          10. Legislación Aplicable y Resolución de Litigios
        </h2>
        <p className="text-sm text-[#475569] leading-relaxed">
          Estos Términos de Servicio se rigen por la legislación española y la normativa comunitaria europea en materia de defensa de los consumidores.
        </p>
        <p className="text-sm text-[#475569] leading-relaxed">
          En cumplimiento del Artículo 14.1 del Reglamento (UE) 524/2013, la Comisión Europea facilita una plataforma de resolución de litigios en línea para consumidores accesible en: <a href="https://ec.europa.eu/consumers/odr" target="_blank" rel="noopener noreferrer" className="text-[#2B5B84] underline font-bold">https://ec.europa.eu/consumers/odr</a>. Cualquier controversia judicial se someterá a los juzgados y tribunales del domicilio del consumidor.
        </p>
      </section>

    </LegalPageLayout>
  );
};
