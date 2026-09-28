import React from 'react';
import { MethodologyPageLayout, TocItem } from '../components/MethodologyPageLayout';
import { 
  PenTool, 
  Eye, 
  Zap, 
  Activity,
  Cpu
} from 'lucide-react';

const TOC: TocItem[] = [
  { id: 'pizarra-viva-concepto', title: 'La Pizarra Viva: De Símbolos Estáticos a Objetos Dinámicos' },
  { id: 'sincronizacion-voz-visual', title: 'Sincronización Audio-Visual en Tiempo Real' },
  { id: 'katex-gpu-animaciones', title: 'Motor Técnico: KaTeX + GPU Keyframes' },
  { id: 'metamorfosis-algebraicas', title: 'Metamorfosis Algebraicas: Ejemplo Paso a Paso' },
  { id: 'memoria-visual-activa', title: 'Alivio de la Memoria de Trabajo del Estudiante' },
  { id: 'accesibilidad-visual', title: 'Diseño Táctil y Accesibilidad Visual para Todos' },
];

export const PizarraReactiva: React.FC = () => {
  return (
    <MethodologyPageLayout
      title="Pizarra Matemática Viva y Reactiva"
      subtitle="La tecnología de renderizado matemático que transforma ecuaciones en tiempo real al compás de la voz del alumno: cancelaciones dinámicas, balanzas interactivas y resaltado nemotécnico."
      badge="Visualización Dinámica"
      badgeColor="#2B5B84"
      pillarTag="KaTeX + Animaciones GPU"
      targetAge="6 a 14 Años"
      readTime="5 min"
      summary="Las matemáticas no son estáticas; son transformaciones continuas. La pizarra reactiva de SokraKids anima visualmente cada operación deductiva en el instante exacto en que el niño la pronuncia, convirtiendo el álgebra abstracta en una coreografía visual intuitiva."
      toc={TOC}
      prevPage={{ path: '/curriculum-edades', label: 'Currículum por Edades' }}
      nextPage={{ path: '/metodologia', label: 'Volver a la Visión Metodológica' }}
    >
      {/* 1. Concepto */}
      <section id="pizarra-viva-concepto" className="space-y-4">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-[#EAF0F6] border border-[#2B5B84] flex items-center justify-center text-[#2B5B84]">
            <PenTool className="w-4 h-4" />
          </div>
          <h2 className="text-2xl font-black font-quicksand text-[#1E293B]">
            1. La Pizarra Viva: De Símbolos Estáticos a Objetos Dinámicos
          </h2>
        </div>

        <p className="text-sm sm:text-base font-medium text-[#475569] leading-relaxed">
          En un libro de texto tradicional o en una pizarra de tiza estática, resolver una ecuación requiere escribir renglón tras renglón. Muchos niños se pierden entre líneas porque no ven el <strong>movimiento físico</strong> del cambio: dónde fue a parar el número 4 o por qué el signo cambió de positivo a negativo.
        </p>

        <p className="text-sm sm:text-base font-medium text-[#475569] leading-relaxed">
          La <strong>Pizarra Reactiva</strong> de SokraKids trata cada término matemático como un bloque visual físico dotado de propiedades: masa, signo y posición.
        </p>

        {/* Tarjeta de Demostración Visual */}
        <div className="crayon-card p-6 bg-white space-y-4">
          <div className="text-xs font-black uppercase tracking-wider text-[#2B5B84]">
            Transformación Reactiva en Directo
          </div>

          <div className="p-4 bg-[#F8F9FA] border-2 border-dashed border-[#2B5B84] rounded-2xl text-center space-y-2">
            <div className="text-xs font-bold text-[#64748B] uppercase">Ecuación en Estado Activo</div>
            <div className="text-3xl sm:text-4xl font-black font-quicksand text-[#2B5B84] tracking-wider">
              2x <span className="bg-[#FFF3EB] text-[#E06F26] px-2 py-0.5 rounded-lg border-2 border-[#FF8C42] inline-block animate-pulse">+ 4</span> = 12
            </div>
            <div className="text-xs font-bold text-[#38B000]">
              ✨ El término resaltado responde a la pregunta de Sócrates: "¿Qué número debemos quitar primero?"
            </div>
          </div>
        </div>
      </section>

      {/* 2. Sincronización Voz-Visual */}
      <section id="sincronizacion-voz-visual" className="space-y-4 pt-6 border-t-2 border-[#D0DBE5]">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-[#FFF3EB] border border-[#FF8C42] flex items-center justify-center text-[#E06F26]">
            <Activity className="w-4 h-4" />
          </div>
          <h2 className="text-2xl font-black font-quicksand text-[#1E293B]">
            2. Sincronización Audio-Visual en Tiempo Real
          </h2>
        </div>

        <p className="text-sm sm:text-base font-medium text-[#475569] leading-relaxed">
          El verdadero salto cualitativo de SokraKids reside en el acoplamiento multimodal:
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="p-4 bg-white border-2 border-[#2B5B84] rounded-2xl shadow-[0_2px_0_#1E3A56]">
            <h4 className="text-sm font-black font-quicksand text-[#1E293B] mb-1">
              El Alumno Habla
            </h4>
            <p className="text-xs text-[#64748B] leading-relaxed">
              <em>"Restamos 4 a los dos lados para dejar sola a la x."</em>
            </p>
          </div>

          <div className="p-4 bg-[#EBF8E6] border-2 border-[#38B000] rounded-2xl shadow-[0_2px_0_#2D8C00]">
            <h4 className="text-sm font-black font-quicksand text-[#2D8C00] mb-1">
              La Pizarra Responde (&lt;200 ms)
            </h4>
            <p className="text-xs font-bold text-[#1E293B] leading-relaxed">
              El <span className="text-[#E06F26]">+4</span> se desvanece suavemente a la izquierda y aparece como <span className="text-[#38B000]">-4</span> junto al 12 en el lado derecho.
            </p>
          </div>
        </div>
      </section>

      {/* 3. Motor KaTeX + GPU */}
      <section id="katex-gpu-animaciones" className="space-y-4 pt-6 border-t-2 border-[#D0DBE5]">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-[#EAF0F6] border border-[#2B5B84] flex items-center justify-center text-[#2B5B84]">
            <Cpu className="w-4 h-4" />
          </div>
          <h2 className="text-2xl font-black font-quicksand text-[#1E293B]">
            3. Motor Técnico: KaTeX + GPU Keyframes
          </h2>
        </div>

        <p className="text-sm sm:text-base font-medium text-[#475569] leading-relaxed">
          La mayoría de las plataformas educativas usan renderizadores pesados que recalculan el DOM completo con cada cambio, provocando tirones visuales.
        </p>

        <p className="text-sm sm:text-base font-medium text-[#475569] leading-relaxed">
          SokraKids utiliza una arquitectura híbrida de <strong className="text-[#1E293B]">KaTeX ultraligero</strong> combinado con capas CSS aceleradas por hardware (<code>transform: translate3d</code>). Esto permite transiciones fluidas a 60 fotogramas por segundo incluso en tabletas escolares de gama baja o Chromebooks antiguos.
        </p>
      </section>

      {/* 4. Metamorfosis */}
      <section id="metamorfosis-algebraicas" className="space-y-4 pt-6 border-t-2 border-[#D0DBE5]">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-[#FFF3EB] border border-[#FF8C42] flex items-center justify-center text-[#E06F26]">
            <Zap className="w-4 h-4" />
          </div>
          <h2 className="text-2xl font-black font-quicksand text-[#1E293B]">
            4. Metamorfosis Algebraicas: Ejemplo Paso a Paso
          </h2>
        </div>

        <p className="text-sm sm:text-base font-medium text-[#475569] leading-relaxed">
          Sigue el rastro de una sesión completa en la pizarra reactiva:
        </p>

        <div className="space-y-3">
          <div className="p-3.5 bg-white border-2 border-[#D0DBE5] rounded-xl flex items-center justify-between">
            <span className="text-xs font-bold text-[#64748B]">Estado Inicial:</span>
            <span className="text-lg font-black font-quicksand text-[#2B5B84]">2x + 4 = 12</span>
          </div>

          <div className="p-3.5 bg-white border-2 border-[#D0DBE5] rounded-xl flex items-center justify-between">
            <span className="text-xs font-bold text-[#64748B]">Aplicación de la Balanza:</span>
            <span className="text-lg font-black font-quicksand text-[#2B5B84]">2x = 12 - 4</span>
          </div>

          <div className="p-3.5 bg-white border-2 border-[#D0DBE5] rounded-xl flex items-center justify-between">
            <span className="text-xs font-bold text-[#64748B]">Simplificación:</span>
            <span className="text-lg font-black font-quicksand text-[#2B5B84]">2x = 8</span>
          </div>

          <div className="p-3.5 bg-[#EBF8E6] border-2 border-[#38B000] rounded-xl flex items-center justify-between shadow-[0_2px_0_#2D8C00]">
            <span className="text-xs font-black text-[#2D8C00]">Resultado Deducido:</span>
            <span className="text-xl font-black font-quicksand text-[#2D8C00]">x = 4</span>
          </div>
        </div>
      </section>

      {/* 5. Memoria de Trabajo */}
      <section id="memoria-visual-activa" className="space-y-4 pt-6 border-t-2 border-[#D0DBE5]">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-[#EBF8E6] border border-[#38B000] flex items-center justify-center text-[#2D8C00]">
            <Eye className="w-4 h-4" />
          </div>
          <h2 className="text-2xl font-black font-quicksand text-[#1E293B]">
            5. Alivio de la Memoria de Trabajo del Estudiante
          </h2>
        </div>

        <p className="text-sm sm:text-base font-medium text-[#475569] leading-relaxed">
          Muchos niños se bloquean en matemáticas no porque no entiendan el concepto, sino porque <strong>olvidan lo que calcularon hace 30 segundos</strong> mientras intentan recordar el siguiente paso.
        </p>

        <p className="text-sm sm:text-base font-medium text-[#475569] leading-relaxed">
          La pizarra reactiva actúa como un disco duro auxiliar para la mente del niño: mantiene a la vista el rastro claro de sus deducciones anteriores, liberando su corteza prefrontal para concentrarse al 100% en el reto actual.
        </p>
      </section>
    </MethodologyPageLayout>
  );
};
export default PizarraReactiva;
