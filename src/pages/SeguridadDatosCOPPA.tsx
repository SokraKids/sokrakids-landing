import React from 'react';
import { LegalPageLayout, TocItem } from '../components/LegalPageLayout';
import { Lock, Server, CheckCircle2 } from 'lucide-react';

const TOC: TocItem[] = [
  { id: 'mandato-coppa', title: 'Mandato COPPA § 312.8: Seguridad e Integridad' },
  { id: 'cifrado-tls-aes', title: 'Cifrado Criptográfico: TLS 1.3 y AES-256' },
  { id: 'hsm-claves', title: 'Custodia de Claves en Módulos HSM (FIPS 140-2)' },
  { id: 'arquitectura-zero-trust', title: 'Arquitectura Zero-Trust y Aislamiento Multitenant' },
  { id: 'memoria-efimera', title: 'Inferencia en RAM Volátil (Zero Audio Persistence)' },
  { id: 'pentesting-owasp', title: 'Auditorías Continuas y Pentesting OWASP' },
  { id: 'controles-acceso', title: 'Control de Acceso Interno y Autenticación FIDO2' },
  { id: 'plan-respuesta-72h', title: 'Plan de Respuesta ante Incidentes en 72 Horas' },
];

export const SeguridadDatosCOPPA: React.FC = () => {
  return (
    <LegalPageLayout
      title="Seguridad de Datos y Cumplimiento Técnico COPPA"
      subtitle="Arquitectura de ciberseguridad defensiva, cifrado de grado bancario y controles técnicos conformes a la FTC y el NIST."
      badge="Ciberseguridad COPPA"
      badgeColor="#2B5B84"
      regulationTag="16 CFR § 312.8 · NIST CSF 2.0 · FIPS 140-2 · ISO 27001"
      lastUpdated="Septiembre 2026 · Versión 3.2"
      readTime="6 min de lectura"
      summary="La seguridad infantil no admite concesiones: cifrado TLS 1.3 con curvas elípticas en tránsito, AES-256 en reposo, claves maestras en módulos HSM de hardware y descarte absoluto de audio en memoria RAM."
      toc={TOC}
    >

      {/* 1. Mandato COPPA */}
      <section id="mandato-coppa" className="bg-white border-2 border-[#E2E8F0] rounded-2xl p-6 sm:p-8 space-y-4 shadow-sm print:border-none print:p-0">
        <h2 className="text-xl sm:text-2xl font-black font-quicksand text-[#1E293B] flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-[#2B5B84]" />
          1. Mandato COPPA § 312.8: Confidencialidad, Seguridad e Integridad
        </h2>
        <p className="text-sm text-[#475569] leading-relaxed">
          La <strong>Sección 312.8 de la Regla COPPA de la Federal Trade Commission (FTC)</strong> exige a los operadores de servicios digitales dirigidos a la infancia establecer y mantener procedimientos razonables para salvaguardar la confidencialidad, seguridad e integridad de cualquier información personal recopilada de los niños.
        </p>
        <p className="text-sm text-[#475569] leading-relaxed">
          En SokraKids consideramos que el estándar legal es el suelo, no el techo. Por ello, alineamos nuestra ingeniería de software con los estándares internacionales más exigentes: <strong>NIST CSF 2.0 (Cybersecurity Framework)</strong>, <strong>NIST SP 800-53 Rev. 5</strong>, el <strong>Esquema Nacional de Seguridad (ENS) de España (Real Decreto 311/2022)</strong> y la certificación <strong>ISO/IEC 27001:2022</strong>.
        </p>
        <div className="bg-[#EAF0F6] border-2 border-[#2B5B84] p-4 rounded-xl text-xs sm:text-sm text-[#1E293B] space-y-1 print:bg-white print:border-black">
          <p className="font-black text-[#2B5B84]">Pilares Técnicos COPPA de SokraKids:</p>
          <p>✦ <strong>Confidencialidad:</strong> Los datos matemáticos de un niño solo son accesibles por sus propios padres o tutores autorizados.</p>
          <p>✦ <strong>Integridad:</strong> Protección criptográfica frente a manipulaciones o inyecciones semánticas de voz.</p>
          <p>✦ <strong>Disponibilidad Resiliente:</strong> Clústeres redundantes con tolerancia a fallos en centros de datos europeos de alta disponibilidad.</p>
        </div>
      </section>

      {/* 2. Cifrado */}
      <section id="cifrado-tls-aes" className="bg-white border-2 border-[#E2E8F0] rounded-2xl p-6 sm:p-8 space-y-4 shadow-sm print:border-none print:p-0">
        <h2 className="text-xl sm:text-2xl font-black font-quicksand text-[#1E293B] flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-[#2B5B84]" />
          2. Cifrado Criptográfico Integral: TLS 1.3 y AES-256 Bits
        </h2>
        <p className="text-sm text-[#475569] leading-relaxed">
          Todos los canales de comunicación y almacenamiento de datos implementan criptografía de grado militar probada:
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
          <div className="p-4 bg-[#F8FAFC] border-2 border-[#CBD5E1] rounded-xl space-y-2 print:bg-white print:border-black">
            <h4 className="font-black text-[#2B5B84] text-sm flex items-center gap-2">
              <Lock className="w-4 h-4 text-[#38B000]" />
              Datos en Tránsito (Red)
            </h4>
            <p className="text-xs text-[#475569] leading-relaxed">
              ✦ <strong>TLS 1.3 Exclusivo (RFC 8446):</strong> Desactivadas todas las versiones obsoletas (SSLv3, TLS 1.0, 1.1 y 1.2 no seguro).<br />
              ✦ <strong>Perfect Forward Secrecy (PFS):</strong> Suites criptográficas ECDHE-ECDSA con curvas elípticas NIST P-384. Cada sesión genera una clave efímera que impide descifrados retroactivos.<br />
              ✦ <strong>HSTS Forzado:</strong> Preload en navegadores con directiva <code>max-age=63072000; includeSubDomains; preload</code>.
            </p>
          </div>
          <div className="p-4 bg-[#F8FAFC] border-2 border-[#CBD5E1] rounded-xl space-y-2 print:bg-white print:border-black">
            <h4 className="font-black text-[#2B5B84] text-sm flex items-center gap-2">
              <Server className="w-4 h-4 text-[#38B000]" />
              Datos en Reposo (Disco)
            </h4>
            <p className="text-xs text-[#475569] leading-relaxed">
              ✦ <strong>AES-256 (FIPS PUB 197):</strong> Cifrado simétrico de volumen completo en todas las bases de datos SQL y almacenes de grafos de conocimiento.<br />
              ✦ <strong>Cifrado a Nivel de Campo (FLE):</strong> Los correos electrónicos y alias de los tutores se cifran a nivel de columna con claves derivadas antes de escribirse en el motor de base de datos.
            </p>
          </div>
        </div>
      </section>

      {/* 3. HSM */}
      <section id="hsm-claves" className="bg-white border-2 border-[#E2E8F0] rounded-2xl p-6 sm:p-8 space-y-4 shadow-sm print:border-none print:p-0">
        <h2 className="text-xl sm:text-2xl font-black font-quicksand text-[#1E293B] flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-[#2B5B84]" />
          3. Custodia de Claves en Módulos de Hardware HSM (FIPS 140-2 Nivel 3)
        </h2>
        <p className="text-sm text-[#475569] leading-relaxed">
          El cifrado es tan seguro como la custodia de sus claves. En SokraKids, las claves maestras de cifrado (Key Encryption Keys - KEK) nunca se almacenan en código fuente ni en servidores web:
        </p>
        <ul className="space-y-2 text-xs sm:text-sm text-[#475569] pl-2 font-medium">
          <li className="flex items-start gap-2">
            <CheckCircle2 className="w-4 h-4 text-[#38B000] shrink-0 mt-0.5" />
            <span><strong>Módulos de Seguridad Hardware (Cloud HSM):</strong> Las claves residen dentro de procesadores criptográficos dedicados certificados bajo el estándar federal estadounidense <strong>FIPS 140-2 Nivel 3</strong>, inmunes a ataques físicos de canal lateral.</span>
          </li>
          <li className="flex items-start gap-2">
            <CheckCircle2 className="w-4 h-4 text-[#38B000] shrink-0 mt-0.5" />
            <span><strong>Rotación Automatizada de Claves:</strong> Las claves maestras se rotan de forma transparente cada 90 días, invalidando claves antiguas de forma programada.</span>
          </li>
        </ul>
      </section>

      {/* 4. Zero-Trust */}
      <section id="arquitectura-zero-trust" className="bg-white border-2 border-[#E2E8F0] rounded-2xl p-6 sm:p-8 space-y-4 shadow-sm print:border-none print:p-0">
        <h2 className="text-xl sm:text-2xl font-black font-quicksand text-[#1E293B] flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-[#2B5B84]" />
          4. Arquitectura Zero-Trust y Aislamiento Multitenant Hermético
        </h2>
        <p className="text-sm text-[#475569] leading-relaxed">
          Nuestra topología de red se rige por el modelo <strong>Zero-Trust</strong> (<em>"Nunca confiar, siempre verificar"</em>):
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm">
          <div className="p-3.5 bg-[#F8FAFC] border border-[#CBD5E1] rounded-xl space-y-1">
            <strong className="text-[#2B5B84]">Segmentación de Redes VPC:</strong>
            <p className="text-[#475569]">Los servidores que atienden las peticiones públicas de la web están físicamente aislados de las bases de datos de progreso cognitivo mediante cortafuegos perimetrales (WAF) y redes privadas sin IP pública.</p>
          </div>
          <div className="p-3.5 bg-[#F8FAFC] border border-[#CBD5E1] rounded-xl space-y-1">
            <strong className="text-[#2B5B84]">Aislamiento Lógico Multitenant:</strong>
            <p className="text-[#475569]">Cada familia o centro escolar cuenta con un espacio de nombres (*namespace*) hermético. Es técnicamente imposible que un alumno o familia consulte el grafo pedagógico de otro usuario.</p>
          </div>
        </div>
      </section>

      {/* 5. Inferencia en RAM */}
      <section id="memoria-efimera" className="bg-white border-2 border-[#E2E8F0] rounded-2xl p-6 sm:p-8 space-y-4 shadow-sm print:border-none print:p-0">
        <h2 className="text-xl sm:text-2xl font-black font-quicksand text-[#1E293B] flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-[#2B5B84]" />
          5. Inferencia en Memoria RAM Volátil (Zero Audio Persistence)
        </h2>
        <p className="text-sm text-[#475569] leading-relaxed">
          La principal preocupación de seguridad en asistentes de voz infantiles es el almacenamiento inadvertido de archivos de audio. En SokraKids hemos diseñado la canalización de voz para que funcione con <strong>persistencia cero en disco</strong>:
        </p>
        <div className="bg-[#FFF3EB] border-2 border-[#FF8C42] rounded-xl p-4 text-xs sm:text-sm text-[#1E293B] space-y-2 print:bg-white print:border-black">
          <p className="font-bold text-[#D96016]">Arquitectura del Pipeline de Audio Efímero:</p>
          <p className="text-[#334155] leading-relaxed">
            1. El navegador transmite fragmentos de audio codificados en formato Opus a través de WebSockets TLS 1.3.<br />
            2. El microservicio de Speech-to-Text procesa los paquetes en memoria RAM sin crear ningún archivo temporal en el sistema de ficheros del sistema operativo (tmpfs volátil).<br />
            3. Una vez extraído el texto del enunciado matemático, se invoca una función de limpieza de memoria que sobrescribe con ceros los punteros de memoria.<br />
            4. Ningún ingeniero ni auditor de sistemas tiene acceso a grabaciones de voz pasadas, garantizando una protección inviolable contra filtraciones de audio.
          </p>
        </div>
      </section>

      {/* 6. Pentesting */}
      <section id="pentesting-owasp" className="bg-white border-2 border-[#E2E8F0] rounded-2xl p-6 sm:p-8 space-y-4 shadow-sm print:border-none print:p-0">
        <h2 className="text-xl sm:text-2xl font-black font-quicksand text-[#1E293B] flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-[#2B5B84]" />
          6. Auditorías Continuas y Pruebas de Penetración OWASP
        </h2>
        <p className="text-sm text-[#475569] leading-relaxed">
          Sometemos de manera periódica nuestra plataforma a auditorías de ciberseguridad externas llevadas a cabo por firmas independientes de pentesting especializadas en entornos escolares y aplicaciones de voz:
        </p>
        <ul className="space-y-1.5 text-xs sm:text-sm text-[#475569] pl-2 font-medium">
          <li>✦ <strong>Evaluación OWASP Top 10 y API Security:</strong> Comprobación de ausencia de vulnerabilidades de inyección SQL, desbordamientos de búfer, autenticación defectuosa y fallos de autorización a nivel de objeto (BOLA/IDOR).</li>
          <li>✦ <strong>Pruebas de Inyección de Prompts por Voz:</strong> Simulaciones continuas de ataques adversarios para asegurar que el tutor mantenga en todo momento sus guardarraíles matemáticos sin desvíos.</li>
          <li>✦ <strong>Escaneo Diario de Dependencias:</strong> Monitorización automatizada del código fuente y dependencias de terceros para mitigar vulnerabilidades conocidas (CVE) en menos de 24 horas.</li>
        </ul>
      </section>

      {/* 7. Controles de Acceso */}
      <section id="controles-acceso" className="bg-white border-2 border-[#E2E8F0] rounded-2xl p-6 sm:p-8 space-y-4 shadow-sm print:border-none print:p-0">
        <h2 className="text-xl sm:text-2xl font-black font-quicksand text-[#1E293B] flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-[#2B5B84]" />
          7. Control de Acceso Interno y Autenticación FIDO2
        </h2>
        <p className="text-sm text-[#475569] leading-relaxed">
          Siguiendo el principio de mínimo privilegio (PoLP - Principle of Least Privilege):
        </p>
        <ul className="space-y-1.5 text-xs sm:text-sm text-[#475569] pl-2 font-medium">
          <li>✦ Los desarrolladores de SokraKids no tienen acceso por defecto a bases de datos de producción con perfiles de usuarios.</li>
          <li>✦ Cualquier acceso excepcional de diagnóstico técnico requiere autenticación multifactor física basada en llaves hardware <strong>FIDO2 / WebAuthn</strong> (resistentes a ataques de phishing).</li>
          <li>✦ Todo acceso genera un registro inmutable de auditoría (Audit Log) firmado criptográficamente y custodiado en almacenamiento WORM (Write Once, Read Many).</li>
        </ul>
      </section>

      {/* 8. Plan de Respuesta */}
      <section id="plan-respuesta-72h" className="bg-white border-2 border-[#E2E8F0] rounded-2xl p-6 sm:p-8 space-y-4 shadow-sm print:border-none print:p-0">
        <h2 className="text-xl sm:text-2xl font-black font-quicksand text-[#1E293B] flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-[#2B5B84]" />
          8. Plan de Notificación y Respuesta ante Incidentes en Menos de 72 Horas
        </h2>
        <p className="text-sm text-[#475569] leading-relaxed">
          En cumplimiento estricto de los Artículos 33 y 34 del RGPD y de las directrices de ciberseguridad de la FTC:
        </p>
        <div className="p-4 bg-[#F8FAFC] border-2 border-[#2B5B84] rounded-xl text-xs sm:text-sm space-y-2 print:bg-white print:border-black">
          <p className="text-[#1E293B] font-bold">Protocolo ante Brechas de Seguridad:</p>
          <p className="text-[#475569] leading-relaxed">
            En el caso hipotético de una incidencia de ciberseguridad que pueda entrañar un riesgo para los derechos y libertades de las familias o menores, SokraKids se compromete de forma vinculante a:
          </p>
          <ul className="list-disc pl-5 space-y-1 text-[#334155]">
            <li>Notificar a la Autoridad de Control competente (AEPD / FTC) en un plazo máximo de <strong>72 horas</strong> desde que se tenga constancia del incidente.</li>
            <li>Comunicar el evento por correo electrónico directo a todos los padres y tutores afectados sin dilación indebida, facilitando una descripción clara del incidente, las medidas de mitigación inmediatas adoptadas y las recomendaciones de seguridad para las familias.</li>
          </ul>
        </div>
      </section>

    </LegalPageLayout>
  );
};
