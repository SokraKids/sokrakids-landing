import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const outputDir = path.join(__dirname, '../public/docs');
const tempHtmlPath = path.join(outputDir, 'temp-guia.html');
const outputPdfPath = path.join(outputDir, 'guia-padres-sokrakids.pdf');

if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

const htmlContent = `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Guía SokraKids para Familias - El Arte de Aprender a Pensar</title>
  <style>
    @import url('https://fonts.googleapis.com/css2?family=Quicksand:wght@500;600;700;800&family=Inter:wght@400;500;600;700&display=swap');

    @page {
      size: A4;
      margin: 18mm 15mm 20mm 15mm;
      @bottom-right {
        content: "Página " counter(page);
        font-family: 'Inter', sans-serif;
        font-size: 9pt;
        color: #64748b;
      }
    }

    * {
      box-sizing: border-box;
      -webkit-print-color-adjust: exact !important;
      print-color-adjust: exact !important;
    }

    body {
      font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
      color: #1e293b;
      background: #ffffff;
      line-height: 1.55;
      font-size: 10.5pt;
      margin: 0;
      padding: 0;
    }

    h1, h2, h3, h4 {
      font-family: 'Quicksand', sans-serif;
      color: #1e293b;
      margin-top: 0;
    }

    .cover-header {
      background: linear-gradient(135deg, #2B5B84 0%, #1e4160 100%);
      color: #ffffff;
      padding: 32px 30px;
      border-radius: 20px;
      margin-bottom: 28px;
      position: relative;
      border: 3px solid #14283c;
    }

    .badge-pill {
      display: inline-block;
      background: #FF8C42;
      color: #ffffff;
      font-family: 'Quicksand', sans-serif;
      font-weight: 800;
      font-size: 9pt;
      text-transform: uppercase;
      letter-spacing: 0.08em;
      padding: 4px 14px;
      border-radius: 999px;
      margin-bottom: 12px;
    }

    .brand-title {
      font-size: 28pt;
      font-weight: 800;
      color: #ffffff;
      margin: 0 0 6px 0;
      letter-spacing: -0.02em;
    }

    .brand-title span {
      color: #FF8C42;
    }

    .cover-subtitle {
      font-size: 13pt;
      font-weight: 500;
      color: #cbd5e1;
      max-width: 580px;
      margin: 0 0 16px 0;
    }

    .cover-meta {
      display: flex;
      gap: 20px;
      font-size: 8.5pt;
      font-weight: 600;
      color: #94a3b8;
      border-top: 1px solid rgba(255, 255, 255, 0.2);
      padding-top: 12px;
    }

    .chapter-card {
      background: #f8fafc;
      border: 2px solid #cbd5e1;
      border-left: 6px solid #2B5B84;
      border-radius: 14px;
      padding: 18px 22px;
      margin-bottom: 20px;
      page-break-inside: avoid;
    }

    .chapter-card.orange {
      border-left-color: #FF8C42;
      background: #fffaf6;
    }

    .chapter-card.green {
      border-left-color: #38B000;
      background: #f7fdf5;
    }

    .chapter-card h2 {
      font-size: 14pt;
      font-weight: 800;
      margin-bottom: 10px;
      color: #1e293b;
    }

    .chapter-card p {
      margin: 0 0 10px 0;
      color: #334155;
    }

    .chapter-card p:last-child {
      margin-bottom: 0;
    }

    ul {
      margin: 8px 0 12px 0;
      padding-left: 20px;
      color: #334155;
    }

    li {
      margin-bottom: 6px;
    }

    li strong {
      color: #1e293b;
    }

    .callout {
      background: #ffffff;
      border: 2px dashed #FF8C42;
      border-radius: 12px;
      padding: 14px 18px;
      margin: 12px 0;
      font-size: 10pt;
    }

    .callout-title {
      font-family: 'Quicksand', sans-serif;
      font-weight: 800;
      color: #d96016;
      font-size: 11pt;
      margin-bottom: 4px;
    }

    .decalogo-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 12px;
      margin-top: 14px;
    }

    .decalogo-item {
      background: #ffffff;
      border: 2px solid #2B5B84;
      border-radius: 10px;
      padding: 10px 14px;
      font-size: 9.5pt;
      font-weight: 600;
      color: #1e293b;
      display: flex;
      align-items: flex-start;
      gap: 8px;
    }

    .decalogo-num {
      background: #2B5B84;
      color: #ffffff;
      font-weight: 800;
      font-size: 8.5pt;
      width: 20px;
      height: 20px;
      border-radius: 50%;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }

    .footer-doc {
      margin-top: 30px;
      padding-top: 16px;
      border-top: 2px solid #e2e8f0;
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-size: 8.5pt;
      color: #64748b;
    }

    .page-break {
      page-break-after: always;
    }
  </style>
</head>
<body>

  <!-- PORTADA / ENCABEZADO -->
  <div class="cover-header">
    <div class="badge-pill">Documento Oficial para Familias · SokraKids</div>
    <h1 class="brand-title">Sokra<span>Kids</span></h1>
    <div class="cover-subtitle">El Arte de Aprender a Pensar sin Respuestas Hechas: Manual Práctico de Acompañamiento Socrático en el Hogar</div>
    <div class="cover-meta">
      <div>✦ Autoría: Equipo Pedagógico SokraKids</div>
      <div>✦ Destinatarios: Familias (6 a 14 años)</div>
      <div>✦ Conforme a COPPA y RGPD</div>
      <div>✦ Edición 2026-2027</div>
    </div>
  </div>

  <!-- INTRODUCCIÓN -->
  <div class="chapter-card">
    <h2>¿Por qué este manual?</h2>
    <p>
      Muchos niños temen a las matemáticas no porque carezcan de capacidad intelectual, sino porque se les ha enseñado a depender de respuestas inmediatas y métodos memorísticos sin sentido. Cuando se enfrentan a un problema nuevo, se bloquean y dicen: <em>"No puedo"</em>.
    </p>
    <p>
      SokraKids nació con una premisa socrática inspirada en los grandes pensadores: <strong>el cerebro no aprende cuando le dictan la solución, sino cuando descubre el camino por sí mismo mediante preguntas oportunas</strong>. Esta guía condensa las claves neuroeducativas para que en casa puedas ser el mejor apoyo para tus hijos.
    </p>
  </div>

  <!-- CAPÍTULO 1 -->
  <div class="chapter-card orange">
    <h2>Capítulo 1: La Trampa de la Respuesta Rápida</h2>
    <p>
      Cuando tu hijo te pide ayuda con un ejercicio, el impulso natural de un padre cansado tras una jornada de trabajo es dictarle el paso siguiente o resolver la mitad de la operación. Es un acto de cariño, pero tiene una consecuencia inesperada: desconecta la corteza prefrontal del niño.
    </p>
    <div class="callout">
      <div class="callout-title">💡 La Regla de los 10 Segundos de Silencio</div>
      <div>Cuando hagas una pregunta guía a tu hijo, espera 10 segundos enteros antes de volver a intervenir. Ese silencio incómodo es el momento exacto en el que su cerebro está buscando activamente conexiones neuronales.</div>
    </div>
    <p>
      <strong>Transformación de preguntas en la mesa:</strong>
    </p>
    <ul>
      <li>En lugar de decir: <em>"Ahí tienes que dividir por cuatro"</em>, di: <strong>"¿Qué pasaría si repartimos esto en cuatro partes iguales?"</strong>.</li>
      <li>En lugar de decir: <em>"Está mal, fíjate en el signo"</em>, di: <strong>"Revisa la balanza, ¿te parece que ambos lados pesan lo mismo?"</strong>.</li>
    </ul>
  </div>

  <!-- CAPÍTULO 2 -->
  <div class="chapter-card green">
    <h2>Capítulo 2: La Rutina Ideal de 15 Minutos al Día</h2>
    <p>
      La ciencia cognitiva ha desmontado el mito de los atracones de deberes el fin de semana. La neuroplasticidad infantil responde exponencialmente mejor a la <strong>micro-práctica deliberada diaria</strong>:
    </p>
    <ul>
      <li><strong>Minutos 1 a 3 (Activación Lúdica):</strong> Diálogo informal por voz con Sokra. Se despierta la memoria de trabajo con un reto verbal sencillo.</li>
      <li><strong>Minutos 4 a 12 (Andamiaje y Pizarra):</strong> Planteamiento de un problema conceptual. El niño habla, propone hipótesis y ve cómo la pizarra interactiva responde a su voz.</li>
      <li><strong>Minutos 13 a 15 (Cierre y Metacognición):</strong> El niño explica con sus propias palabras qué descubrió hoy. Verbalizar el aprendizaje fija el conocimiento a largo plazo.</li>
    </ul>
  </div>

  <div class="page-break"></div>

  <!-- CAPÍTULO 3 -->
  <div class="chapter-card">
    <h2>Capítulo 3: Cómo Interpretar el Radar de Lagunas Conceptuales</h2>
    <p>
      Las matemáticas no son temas aislados: son una pirámide de bloques. Si un estudiante se bloquea con las fracciones en 5º de primaria, en el 85% de los casos la causa no son las fracciones, sino una laguna previa en la relación de múltiplos y divisores o el concepto de escala.
    </p>
    <p>En el Panel de Padres de SokraKids dispones del Radar de 4 Cuadrantes:</p>
    <ul>
      <li><strong>Cuadrante Verde (Consolidado):</strong> Domina el concepto con fluidez verbal y autonomía.</li>
      <li><strong>Cuadrante Naranja (En Andamiaje):</strong> Resuelve el problema si recibe 1 o 2 preguntas orientadoras de Sokra.</li>
      <li><strong>Cuadrante Rojo (Laguna Raíz):</strong> Nodo fundamental no afianzado. Sokra propondrá retroceder un escalón de forma lúdica sin hacer sentir mal al niño.</li>
      <li><strong>Índice de Perseverancia:</strong> Mide cuántos intentos estratégicos realiza antes de pedir ayuda. ¡Este indicador es el mejor predictor de éxito futuro!</li>
    </ul>
  </div>

  <!-- CAPÍTULO 4 -->
  <div class="chapter-card orange">
    <h2>Capítulo 4: Gestión de la Frustración y Mentalidad de Crecimiento</h2>
    <p>
      Basándonos en las investigaciones de la Dra. Carol Dweck (Universidad de Stanford), el lenguaje que usamos en casa define la autopercepción matemática de los niños:
    </p>
    <ul>
      <li><strong>El poder del "TODAVÍA":</strong> Si dice <em>"No entiendo las potencias"</em>, responde: <em>"No las entiendes <strong>todavía</strong>. Tu cerebro está creando el camino"</em>.</li>
      <li><strong>Elogiar la estrategia, no la rapidez:</strong> Evita <em>"¡Qué listo eres!"</em>. Usa <em>"Me encanta cómo probaste con números pequeños cuando el problema parecía enorme"</em>.</li>
      <li><strong>El error es un dato valioso:</strong> En SokraKids los errores se celebran como la pista número uno del detective matemático.</li>
    </ul>
  </div>

  <!-- CAPÍTULO 5 -->
  <div class="chapter-card green">
    <h2>Capítulo 5: Recomendaciones por Rango de Edad</h2>
    <ul>
      <li><strong>6 a 8 años (1º a 3º Primaria):</strong> 10-15 min al día. Fomentar el uso de materiales manipulativos (lápices de colores, fichas) en paralelo a la voz.</li>
      <li><strong>9 a 11 años (4º a 6º Primaria):</strong> 15-20 min al día. Fomentar la verbalización de hipótesis ("¿Qué pasaría si...?").</li>
      <li><strong>12 a 14 años (1º y 2º ESO):</strong> 20-25 min al día. Énfasis en abstracción algebraica temprana y problemas aplicados al mundo real.</li>
    </ul>
  </div>

  <!-- CAPÍTULO 6: DECÁLOGO IMPRIMIBLE -->
  <div class="chapter-card" style="border-left-color: #2B5B84; background: #ffffff; border: 3px solid #2B5B84;">
    <h2 style="color: #2B5B84; text-align: center; margin-bottom: 4px;">✦ El Decálogo de la Familia Socrática ✦</h2>
    <div style="text-align: center; font-size: 9pt; color: #64748b; margin-bottom: 14px;">(Puedes recortar o colocar esta página en el frigorífico de tu cocina)</div>
    
    <div class="decalogo-grid">
      <div class="decalogo-item">
        <div class="decalogo-num">1</div>
        <div>Equivocarse es el primer paso para aprender algo fascinante.</div>
      </div>
      <div class="decalogo-item">
        <div class="decalogo-num">2</div>
        <div>Una buena pregunta vale más que diez respuestas aprendidas de memoria.</div>
      </div>
      <div class="decalogo-item">
        <div class="decalogo-num">3</div>
        <div>Si un problema parece un gigante, córtalo en tres trozos pequeños.</div>
      </div>
      <div class="decalogo-item">
        <div class="decalogo-num">4</div>
        <div>Pensar despacio es pensar como un verdadero matemático.</div>
      </div>
      <div class="decalogo-item">
        <div class="decalogo-num">5</div>
        <div>No hay cerebros de letras ni de números: todo cerebro crece con la práctica.</div>
      </div>
      <div class="decalogo-item">
        <div class="decalogo-num">6</div>
        <div>Cuando no sepas por dónde empezar, dibújalo o inventa un ejemplo fácil.</div>
      </div>
      <div class="decalogo-item">
        <div class="decalogo-num">7</div>
        <div>Respeta los silencios: cuando tu hijo calla, su mente está trabajando.</div>
      </div>
      <div class="decalogo-item">
        <div class="decalogo-num">8</div>
        <div>Las matemáticas no son para competir contra otros, sino para entender el mundo.</div>
      </div>
      <div class="decalogo-item">
        <div class="decalogo-num">9</div>
        <div>Celebra la perseverancia por encima del acierto rápido.</div>
      </div>
      <div class="decalogo-item">
        <div class="decalogo-num">10</div>
        <div>En esta casa no decimos "No puedo", decimos "¿Qué pista podemos buscar?".</div>
      </div>
    </div>
  </div>

  <!-- PIE DE PÁGINA FINAL -->
  <div class="footer-doc">
    <div><strong>SokraKids EdTech</strong> · Plataforma de Aprendizaje Socrático por Voz</div>
    <div>www.sokrakids.com · 100% Libre de Anuncios · Conforme a COPPA y RGPD</div>
  </div>

</body>
</html>`;

fs.writeFileSync(tempHtmlPath, htmlContent);

try {
  console.log('Generando PDF oficial para familias con Google Chrome headless...');
  execSync(`google-chrome --headless --disable-gpu --no-sandbox --print-to-pdf="${outputPdfPath}" "${tempHtmlPath}"`, {
    stdio: 'inherit'
  });
  console.log(`✓ PDF generado exitosamente en: ${outputPdfPath}`);
} catch (error) {
  console.error('Error generando PDF:', error);
} finally {
  if (fs.existsSync(tempHtmlPath)) {
    fs.unlinkSync(tempHtmlPath);
  }
}
