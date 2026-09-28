import React from 'react';
import { LegalPageLayout, TocItem } from '../components/LegalPageLayout';
import { Shield, CheckCircle2 } from 'lucide-react';

const TOC: TocItem[] = [
  { id: 'responsable', title: 'Responsable del Tratamiento y DPO' },
  { id: 'marco-legal', title: 'Marco Regulatorio y Ámbito de Aplicación' },
  { id: 'consentimiento', title: 'Consentimiento Parental Verificable' },
  { id: 'inventario-datos', title: 'Inventario de Datos: Permitidos vs. Prohibidos' },
  { id: 'tratamiento-voz', title: 'Tratamiento Efímero del Flujo de Voz' },
  { id: 'cero-publicidad', title: 'Cero Publicidad y Ausencia de Trackers' },
  { id: 'derechos-arco', title: 'Derechos Parentales y Derecho al Olvido' },
  { id: 'subencargados', title: 'Proveedores e Infraestructura (Art. 28 RGPD)' },
  { id: 'conservacion', title: 'Plazos de Conservación y Purga Automática' },
  { id: 'reclamaciones', title: 'Contacto y Autoridades de Control' },
];

export const PoliticaPrivacidad: React.FC = () => {
  return (
    <LegalPageLayout
      title="Política de Privacidad Infantil"
      subtitle="Regulación estricta, minimización radical y protección integral de menores conforme a COPPA, RGPD-K y LOPDGDD."
      badge="COPPA & RGPD-K"
      badgeColor="#38B000"
      regulationTag="16 C.F.R. § 312 · RGPD Art. 8 · LOPDGDD Art. 7"
      lastUpdated="Septiembre 2026 · Versión 3.4"
      readTime="7 min de lectura"
      summary="En SokraKids la privacidad de los menores de 14 años es un derecho absoluto. Ningún niño puede ser rastreado, perfilado comercialmente ni sometido a almacenamiento permanente de su voz. Todo tratamiento requiere consentimiento parental verificable previo."
      toc={TOC}
    >
      
      {/* 1. Responsable */}
      <section id="responsable" className="bg-white border-2 border-[#E2E8F0] rounded-2xl p-6 sm:p-8 space-y-4 shadow-sm print:border-none print:p-0">
        <h2 className="text-xl sm:text-2xl font-black font-quicksand text-[#1E293B] flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-[#38B000]" />
          1. Responsable del Tratamiento y Delegado de Protección de Datos (DPO)
        </h2>
        <p className="text-sm text-[#475569] leading-relaxed">
          El presente documento regula el tratamiento de datos de carácter personal en la plataforma educativa <strong>SokraKids</strong>, desarrollada y operada por <strong>SokraKids Educational Technologies S.L.</strong> (en adelante, "SokraKids" o "el Responsable"), con NIF B-88749201 y domicilio social en Calle Gran Vía 42, 28013 Madrid, España.
        </p>
        <p className="text-sm text-[#475569] leading-relaxed">
          De conformidad con el Artículo 37 del Reglamento General de Protección de Datos (RGPD) y el Artículo 34 de la Ley Orgánica 3/2018 (LOPDGDD), SokraKids ha designado un <strong>Delegado de Protección de Datos (DPO)</strong> certificado, encargado de velar de forma proactiva e independiente por el estricto cumplimiento normativo en todos los tratamientos que involucren a menores de edad:
        </p>
        <div className="bg-[#F8FAFC] border-2 border-[#2B5B84] p-4 rounded-xl text-xs sm:text-sm font-semibold text-[#1E293B] space-y-1 print:bg-white print:border-black">
          <p>✦ <strong>Correo del DPO:</strong> <a href="mailto:privacidad@sokrakids.com" className="text-[#2B5B84] underline">privacidad@sokrakids.com</a> (Asunto preferente: "Atención DPO - Privacidad Infantil")</p>
          <p>✦ <strong>Canal Postal:</strong> Departamento de Privacidad Infantil, Calle Gran Vía 42, 28013 Madrid, España.</p>
        </div>
      </section>

      {/* 2. Marco Legal */}
      <section id="marco-legal" className="bg-white border-2 border-[#E2E8F0] rounded-2xl p-6 sm:p-8 space-y-4 shadow-sm print:border-none print:p-0">
        <h2 className="text-xl sm:text-2xl font-black font-quicksand text-[#1E293B] flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-[#38B000]" />
          2. Marco Regulatorio y Ámbito de Aplicación
        </h2>
        <p className="text-sm text-[#475569] leading-relaxed">
          SokraKids opera bajo el principio de <strong>"Privacidad desde el Diseño y por Defecto"</strong> (Privacy by Design and by Default, Art. 25 RGPD), sometiendo todos sus desarrollos pedagógicos y algoritmos conversacionales a las siguientes normas internacionales de tutela de la infancia:
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
          <div className="p-4 bg-[#F8FAFC] border border-[#CBD5E1] rounded-xl text-xs space-y-1.5 print:bg-white print:border-black">
            <h3 className="font-black text-[#2B5B84] text-sm flex items-center gap-1.5">
              <Shield className="w-4 h-4 text-[#38B000]" />
              Unión Europea y España
            </h3>
            <p className="text-[#475569]">✦ <strong>RGPD (UE 2016/679):</strong> Art. 8 (consentimiento de menores) y Considerando 38 (protección específica de datos de la infancia).</p>
            <p className="text-[#475569]">✦ <strong>LOPDGDD 3/2018:</strong> Art. 7 (fijación en 14 años del umbral de consentimiento autónomo en España) y Art. 84 (derechos digitales de los menores).</p>
            <p className="text-[#475569]">✦ <strong>Directiva 2002/58/CE (ePrivacy):</strong> Prohibición estricta de cookies de rastreo sin base legítima.</p>
          </div>
          <div className="p-4 bg-[#F8FAFC] border border-[#CBD5E1] rounded-xl text-xs space-y-1.5 print:bg-white print:border-black">
            <h3 className="font-black text-[#2B5B84] text-sm flex items-center gap-1.5">
              <Shield className="w-4 h-4 text-[#38B000]" />
              Estados Unidos e Internacional
            </h3>
            <p className="text-[#475569]">✦ <strong>COPPA (15 U.S.C. §§ 6501-6506):</strong> Children's Online Privacy Protection Act y FTC Rule 16 C.F.R. Part 312.</p>
            <p className="text-[#475569]">✦ <strong>FTC Policy Statement on Biometrics (2023):</strong> Directrices federales sobre captura y descarte de audio vocal infantil.</p>
            <p className="text-[#475569]">✦ <strong>UK Age Appropriate Design Code (ICO):</strong> Los 15 estándares del Children's Code británico para el interés superior del menor.</p>
          </div>
        </div>
      </section>

      {/* 3. Consentimiento */}
      <section id="consentimiento" className="bg-white border-2 border-[#E2E8F0] rounded-2xl p-6 sm:p-8 space-y-4 shadow-sm print:border-none print:p-0">
        <h2 className="text-xl sm:text-2xl font-black font-quicksand text-[#1E293B] flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-[#38B000]" />
          3. Mecanismo de Consentimiento Parental Previo y Verificable
        </h2>
        <p className="text-sm text-[#475569] leading-relaxed">
          En cumplimiento del Artículo 312.5 de la Regla COPPA de la FTC y del Artículo 8 del RGPD en relación con el Artículo 7 de la LOPDGDD, <strong>ningún menor de 14 años puede registrarse de forma autónoma en SokraKids</strong>. Todo acceso a las funciones interactivas por voz requiere la intervención directa de un adulto legalmente responsable.
        </p>
        <div className="bg-[#FFF3EB] border-2 border-[#FF8C42] rounded-xl p-4 text-xs sm:text-sm text-[#1E293B] space-y-2 print:border-black print:bg-white">
          <h4 className="font-black font-quicksand text-[#D96016] text-sm">Métodos de Verificación Parental Conformes a la FTC:</h4>
          <ul className="space-y-1.5 pl-2">
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#38B000] shrink-0 mt-0.5" />
              <span><strong>Verificación por Tarjeta Bancaria Nominal:</strong> Comprobación de una transacción mínima autorizada mediante pasarela certificada PCI-DSS Nivel 1 a nombre del adulto.</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#38B000] shrink-0 mt-0.5" />
              <span><strong>Doble Factor de Consentimiento por Email:</strong> Envío de notificación formal con enlace de confirmación criptográfico firmado antes de habilitar el perfil del estudiante.</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#38B000] shrink-0 mt-0.5" />
              <span><strong>Licencias Escolares (FERPA / School Consent):</strong> Para centros educativos, el consentimiento es tramitado por la dirección del centro bajo el acuerdo DPA docente.</span>
            </li>
          </ul>
        </div>
      </section>

      {/* 4. Inventario de Datos */}
      <section id="inventario-datos" className="bg-white border-2 border-[#E2E8F0] rounded-2xl p-6 sm:p-8 space-y-4 shadow-sm print:border-none print:p-0">
        <h2 className="text-xl sm:text-2xl font-black font-quicksand text-[#1E293B] flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-[#38B000]" />
          4. Inventario Exhaustivo de Datos: Permitidos vs. Estrictamente Prohibidos
        </h2>
        <p className="text-sm text-[#475569] leading-relaxed">
          Aplicamos la doctrina de <strong>Minimización de Datos</strong> (Art. 5.1.c RGPD). A continuación se desglosa la clasificación taxativa de datos dentro del ecosistema SokraKids:
        </p>

        {/* Tabla comparativa */}
        <div className="overflow-x-auto border-2 border-[#CBD5E1] rounded-xl print:border-black">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead className="bg-[#2B5B84] text-white print:bg-gray-200 print:text-black">
              <tr>
                <th className="p-3 font-black">Categoría</th>
                <th className="p-3 font-black">Dato Concreto</th>
                <th className="p-3 font-black">Finalidad Pedagógica</th>
                <th className="p-3 font-black">Estatus en SokraKids</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0]">
              <tr className="bg-red-50/50 print:bg-white">
                <td className="p-3 font-bold text-red-700">Identidad Real del Menor</td>
                <td className="p-3 text-[#334155]">Apellidos, DNI, dirección física, teléfono</td>
                <td className="p-3 text-[#64748B]">Ninguna. Totalmente innecesario</td>
                <td className="p-3 font-black text-red-600">PROHIBIDO / NUNCA SOLICITADO</td>
              </tr>
              <tr className="bg-red-50/50 print:bg-white">
                <td className="p-3 font-bold text-red-700">Imágenes y Vídeo</td>
                <td className="p-3 text-[#334155]">Fotografía del rostro, cámara web</td>
                <td className="p-3 text-[#64748B]">Ninguna. La plataforma no usa cámara</td>
                <td className="p-3 font-black text-red-600">PROHIBIDO / SIN ACCESO A CÁMARA</td>
              </tr>
              <tr className="bg-red-50/50 print:bg-white">
                <td className="p-3 font-bold text-red-700">Biometría Permanente</td>
                <td className="p-3 text-[#334155]">Huella acústica vocal, espectrograma de voz</td>
                <td className="p-3 text-[#64748B]">Incompatible con la bioética de SokraKids</td>
                <td className="p-3 font-black text-red-600">PROHIBIDO / CERO HUELLA VOCAL</td>
              </tr>
              <tr className="bg-red-50/50 print:bg-white">
                <td className="p-3 font-bold text-red-700">Rastreadores Comerciales</td>
                <td className="p-3 text-[#334155]">IDFA, Google Advertising ID, cookies de terceros</td>
                <td className="p-3 text-[#64748B]">Publicidad y monetización de datos</td>
                <td className="p-3 font-black text-red-600">PROHIBIDO / CERO PUBLICIDAD</td>
              </tr>
              <tr className="bg-green-50/50 print:bg-white">
                <td className="p-3 font-bold text-[#2B5B84]">Alias Lúdico</td>
                <td className="p-3 text-[#334155]">Pseudónimo elegido (ej. "Lucas" o "Mateo")</td>
                <td className="p-3 text-[#64748B]">Personalización del saludo del tutor</td>
                <td className="p-3 font-black text-[#38B000]">PERMITIDO (Desvinculado de DNI)</td>
              </tr>
              <tr className="bg-green-50/50 print:bg-white">
                <td className="p-3 font-bold text-[#2B5B84]">Rango de Edad</td>
                <td className="p-3 text-[#334155]">Franja escolar (ej. 8-9 años o 4º Primaria)</td>
                <td className="p-3 text-[#64748B]">Calibrar el nivel curricular y vocabulario</td>
                <td className="p-3 font-black text-[#38B000]">PERMITIDO (Dato de rango genérico)</td>
              </tr>
              <tr className="bg-green-50/50 print:bg-white">
                <td className="p-3 font-bold text-[#2B5B84]">Progreso Cognitivo</td>
                <td className="p-3 text-[#334155]">Grafo de nodos matemáticos y lagunas</td>
                <td className="p-3 text-[#64748B]">Alimentar el Radar de Lagunas para padres</td>
                <td className="p-3 font-black text-[#38B000]">PERMITIDO (Cifrado AES-256)</td>
              </tr>
              <tr className="bg-green-50/50 print:bg-white">
                <td className="p-3 font-bold text-[#2B5B84]">Audio en Tiempo Real</td>
                <td className="p-3 text-[#334155]">Stream de voz durante la sesión activa</td>
                <td className="p-3 text-[#64748B]">Transcripción acústica socrática en RAM</td>
                <td className="p-3 font-black text-[#FF8C42]">EFÍMERO (Destrucción inmediata)</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* 5. Audio Efímero */}
      <section id="tratamiento-voz" className="bg-white border-2 border-[#E2E8F0] rounded-2xl p-6 sm:p-8 space-y-4 shadow-sm print:border-none print:p-0">
        <h2 className="text-xl sm:text-2xl font-black font-quicksand text-[#1E293B] flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-[#38B000]" />
          5. Tratamiento Específico del Audio y la Voz: Inferencia Efímera en Memoria RAM
        </h2>
        <p className="text-sm text-[#475569] leading-relaxed">
          En virtud de la resolución de la FTC de 2023 sobre el tratamiento de grabaciones de voz de menores (<em>FTC Statement on Biometrics</em>), SokraKids aplica la política de <strong>Zero Voice Retention (ZVR)</strong>:
        </p>
        <div className="bg-[#EAF0F6] border-2 border-[#2B5B84] rounded-2xl p-5 space-y-3 print:bg-white print:border-black">
          <h4 className="text-sm font-black font-quicksand text-[#2B5B84]">Ciclo de Vida Técnico del Paquete de Voz:</h4>
          <ol className="list-decimal pl-5 space-y-2 text-xs sm:text-sm text-[#334155] font-medium">
            <li><strong>Transmisión Segura:</strong> Cuando el estudiante activa el micrófono, el stream de audio se encripta mediante TLS 1.3 con clave de sesión única y viaja directo al clúster de inferencia.</li>
            <li><strong>Carga en Memoria Volátil (RAM):</strong> El audio se almacena temporalmente de forma exclusiva en la memoria RAM del servidor de transcripción (Speech-to-Text). Nunca toca un disco duro mecánico ni una unidad SSD.</li>
            <li><strong>Conversión Fonética:</strong> El modelo traduce los fonemas acústicos a texto estructurado ("¿cuánto es dos cuartos?").</li>
            <li><strong>Destrucción Criptográfica Inmediata:</strong> En cuanto se obtiene el texto de la consulta, el buffer de audio crudo en RAM es sobreescrito mediante ceros binarios y destruido. No se genera copia de seguridad de la voz.</li>
          </ol>
        </div>
      </section>

      {/* 6. Cero Publicidad */}
      <section id="cero-publicidad" className="bg-white border-2 border-[#E2E8F0] rounded-2xl p-6 sm:p-8 space-y-4 shadow-sm print:border-none print:p-0">
        <h2 className="text-xl sm:text-2xl font-black font-quicksand text-[#1E293B] flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-[#38B000]" />
          6. Cero Publicidad y Ausencia Total de Trackers de Terceros
        </h2>
        <p className="text-sm text-[#475569] leading-relaxed">
          SokraKids se sostiene mediante un modelo ético de suscripción familiar y licencias colegiales. <strong>Rechazamos frontalmente la economía de la atención y la monetización de datos infantiles</strong>:
        </p>
        <ul className="space-y-2 text-xs sm:text-sm text-[#475569] pl-2 font-medium">
          <li className="flex items-start gap-2">
            <CheckCircle2 className="w-4 h-4 text-[#38B000] shrink-0 mt-0.5" />
            <span><strong>Sin Anuncios:</strong> Ni dentro de la aplicación, ni en las pizarras interactivas, ni en las comunicaciones por correo dirigidas a los padres.</span>
          </li>
          <li className="flex items-start gap-2">
            <CheckCircle2 className="w-4 h-4 text-[#38B000] shrink-0 mt-0.5" />
            <span><strong>Sin Píxeles de Remarketing:</strong> No utilizamos Meta Pixel, Google Conversion Tracking ni SDKs de redes sociales en el entorno del estudiante.</span>
          </li>
          <li className="flex items-start gap-2">
            <CheckCircle2 className="w-4 h-4 text-[#38B000] shrink-0 mt-0.5" />
            <span><strong>Cero Venta de Datos:</strong> SokraKids jamás ha vendido, licenciado ni cedido bases de datos de usuarios a corredores de datos (data brokers) o anunciantes.</span>
          </li>
        </ul>
      </section>

      {/* 7. Derechos ARCO-POL */}
      <section id="derechos-arco" className="bg-white border-2 border-[#E2E8F0] rounded-2xl p-6 sm:p-8 space-y-4 shadow-sm print:border-none print:p-0">
        <h2 className="text-xl sm:text-2xl font-black font-quicksand text-[#1E293B] flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-[#38B000]" />
          7. Derechos Parentales Inalienables y Derecho al Olvido
        </h2>
        <p className="text-sm text-[#475569] leading-relaxed">
          Conforme a los Artículos 15 a 22 del RGPD y al Artículo 312.6 de la regla COPPA, los padres o tutores legales ostentan en todo momento los siguientes derechos que pueden ejercer sin coste alguno:
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm">
          <div className="p-3.5 bg-[#F8FAFC] border border-[#CBD5E1] rounded-xl">
            <strong className="text-[#2B5B84]">Acceso e Información:</strong> Conocer en todo momento qué datos y progresos están vinculados al alias de su hijo desde el panel familiar.
          </div>
          <div className="p-3.5 bg-[#F8FAFC] border border-[#CBD5E1] rounded-xl">
            <strong className="text-[#2B5B84]">Rectificación:</strong> Modificar el alias, la edad configurada o cualquier preferencia pedagógica al instante.
          </div>
          <div className="p-3.5 bg-[#F8FAFC] border border-[#CBD5E1] rounded-xl">
            <strong className="text-[#2B5B84]">Revocación de Consentimiento:</strong> Retirar el permiso de procesamiento de voz en cualquier momento suspendiendo la cuenta.
          </div>
          <div className="p-3.5 bg-[#F8FAFC] border border-[#CBD5E1] rounded-xl">
            <strong className="text-[#2B5B84]">Derecho al Olvido (Purga):</strong> Solicitar el borrado irreversible de todo el historial. Se procesa en caliente y se purga de copias en 48 horas.
          </div>
        </div>
      </section>

      {/* 8. Subencargados */}
      <section id="subencargados" className="bg-white border-2 border-[#E2E8F0] rounded-2xl p-6 sm:p-8 space-y-4 shadow-sm print:border-none print:p-0">
        <h2 className="text-xl sm:text-2xl font-black font-quicksand text-[#1E293B] flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-[#38B000]" />
          8. Proveedores e Infraestructura de Servidores (Art. 28 RGPD)
        </h2>
        <p className="text-sm text-[#475569] leading-relaxed">
          Para garantizar la disponibilidad y ciberseguridad del servicio, SokraKids contrata infraestructura con proveedores cloud de primer nivel que operan bajo <strong>Acuerdos de Encargado de Tratamiento (DPA)</strong> con Cláusulas Contractuales Tipo (SCC) aprobadas por la Comisión Europea:
        </p>
        <ul className="space-y-1.5 text-xs sm:text-sm text-[#475569] pl-2 font-medium">
          <li>✦ <strong>Servidores Cloud y Bases de Datos:</strong> Nube con centros de datos ubicados en territorio de la Unión Europea (Frankfurt / Dublín / Madrid), certificados bajo ISO/IEC 27001, SOC 2 Tipo II y ENS Categoría Alta.</li>
          <li>✦ <strong>Pasarelas de Pago:</strong> Proveedores certificados PCI-DSS Nivel 1. SokraKids nunca almacena números completos de tarjeta de crédito en sus servidores.</li>
        </ul>
      </section>

      {/* 9. Conservación */}
      <section id="conservacion" className="bg-white border-2 border-[#E2E8F0] rounded-2xl p-6 sm:p-8 space-y-4 shadow-sm print:border-none print:p-0">
        <h2 className="text-xl sm:text-2xl font-black font-quicksand text-[#1E293B] flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-[#38B000]" />
          9. Plazos de Conservación y Purga Automática
        </h2>
        <p className="text-sm text-[#475569] leading-relaxed">
          En aplicación del principio de limitación del plazo de conservación (Art. 5.1.e RGPD):
        </p>
        <ul className="space-y-1.5 text-xs sm:text-sm text-[#475569] pl-2 font-medium">
          <li>✦ <strong>Flujos de audio crudo:</strong> 0 segundos (destruidos inmediatamente tras la inferencia en RAM).</li>
          <li>✦ <strong>Grafos de progreso matemático:</strong> Mantenidos mientras la suscripción esté activa para nutrir el Radar de Lagunas. Anonimizados tras 90 días de inactividad de la cuenta familiar.</li>
          <li>✦ <strong>Cuentas inactivas:</strong> Eliminación completa tras 12 meses consecutivos sin inicio de sesión por parte del Usuario Tutor.</li>
        </ul>
      </section>

      {/* 10. Reclamaciones */}
      <section id="reclamaciones" className="bg-white border-2 border-[#E2E8F0] rounded-2xl p-6 sm:p-8 space-y-4 shadow-sm print:border-none print:p-0">
        <h2 className="text-xl sm:text-2xl font-black font-quicksand text-[#1E293B] flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-[#38B000]" />
          10. Contacto y Vías de Reclamación ante Autoridades de Control
        </h2>
        <p className="text-sm text-[#475569] leading-relaxed">
          Si consideras que el tratamiento de los datos de tu hijo vulnera la normativa aplicable, tienes derecho a presentar una reclamación formal:
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm pt-2">
          <div className="p-4 bg-[#F8FAFC] border border-[#CBD5E1] rounded-xl space-y-1">
            <h4 className="font-black text-[#2B5B84]">En España y Unión Europea:</h4>
            <p className="text-[#475569]">Agencia Española de Protección de Datos (AEPD)</p>
            <p className="text-[#64748B]">C/ Jorge Juan, 6, 28001 Madrid · <a href="https://www.aepd.es" target="_blank" rel="noopener noreferrer" className="text-[#2B5B84] underline">www.aepd.es</a></p>
          </div>
          <div className="p-4 bg-[#F8FAFC] border border-[#CBD5E1] rounded-xl space-y-1">
            <h4 className="font-black text-[#2B5B84]">En Estados Unidos (COPPA):</h4>
            <p className="text-[#475569]">Federal Trade Commission (FTC)</p>
            <p className="text-[#64748B]">Consumer Response Center · <a href="https://www.ftc.gov" target="_blank" rel="noopener noreferrer" className="text-[#2B5B84] underline">www.ftc.gov</a></p>
          </div>
        </div>
      </section>

    </LegalPageLayout>
  );
};
