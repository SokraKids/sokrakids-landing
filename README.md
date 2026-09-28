# SokraKids Landing Page — Sitio Oficial de Marketing & Demostración

> **Aprender a pensar, no a copiar.**  
> Repositorio oficial del sitio web de presentación y captación de **SokraKids**: el tutor socrático de matemáticas por voz para niños impulsado por IA.

---

## 🎨 Identidad Visual & Sistema de Diseño (Crayon Toy & Classroom)

Este sitio web replica con exactitud milimétrica el sistema de diseño del producto core de SokraKids:

* **Paleta Oficial:**
  * **Azul Cerúleo:** `#2B5B84` (sombra táctil `#1E3A56`)
  * **Naranja Mandarina:** `#FF8C42` (sombra táctil `#D96016`)
  * **Verde Primavera:** `#38B000` (sombra táctil `#2D8C00`)
  * **Blanco Tiza:** `#F8F9FA` (cuadrícula de puntos escolares de 24px)
  * **Tinta de Pizarra:** `#1E293B`
* **Estilo Táctil 3D:** Tarjetas con bordes de 3px, radios suaves (24px–28px) y sombras sólidas inferiores que simulan bloques de madera o teclas de juguete que se hunden físicamente al pulsarlos.
* **Mascota Oficial:** Sokra el Búho Sabio con birrete de graduado y pajarita, animado en SVG vectorial puro.
* **Animaciones Diagonales Continuas (Inspiración [Wispr Flow](https://wisprflow.ai/)):** Cintas infinitas inclinadas en ángulo diagonal con micro-preguntas socráticas y transformaciones algebraicas fluidas en tiempo real.
* **Simulador de Voz Interactivo:** Demostración con Web Speech Synthesis nativo y visualizador de andamiaje cognitivo.

---

## 🚀 Tecnologías

* **Frontend:** React 18, TypeScript, Vite
* **Estilos:** Tailwind CSS, PostCSS, Autoprefixer
* **Animaciones:** Framer Motion, keyframes GPU con `translate3d`
* **Efectos:** Canvas Confetti, Lucide React
* **Matemáticas:** KaTeX CSS

---

## 🛠️ Puesta en Marcha Local

```bash
# 1. Instalar dependencias
npm install

# 2. Iniciar servidor de desarrollo local
npm run dev

# 3. Compilar para producción (SSR / SSG / Static Deploy)
npm run build
```

El sitio estará disponible por defecto en `http://localhost:3000`.

---

## 🌐 Despliegue Recomendado

Este proyecto está desacoplado del core (`sokrakids/app`) para garantizar despliegues en segundos, tiempos de carga mínimos y máxima puntuación en Core Web Vitals (SEO):

* **Plataforma sugerida:** Vercel o Cloudflare Pages
* **Dominio sugerido:** `sokrakids.com` (o `www.sokrakids.com`)
* **Core App:** Apuntando a `app.sokrakids.com`

---

## 📄 Licencia

MIT © 2026 SokraKids.
