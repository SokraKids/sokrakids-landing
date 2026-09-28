import http from 'http';
import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const distDir = path.join(__dirname, '../dist');

// Servidor estático con fallback a index.html (SPA)
const server = http.createServer((req, res) => {
  let filePath = path.join(distDir, req.url.split('?')[0]);
  if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
    filePath = path.join(distDir, 'index.html');
  }

  const ext = path.extname(filePath);
  const mimeTypes = {
    '.html': 'text/html',
    '.js': 'text/javascript',
    '.css': 'text/css',
    '.svg': 'image/svg+xml',
    '.pdf': 'application/pdf',
    '.png': 'image/png',
  };

  const contentType = mimeTypes[ext] || 'application/octet-stream';
  fs.readFile(filePath, (err, content) => {
    if (err) {
      res.writeHead(500);
      res.end('Error');
    } else {
      res.writeHead(200, { 'Content-Type': contentType });
      res.end(content, 'utf-8');
    }
  });
});

const PORT = 4199;
server.listen(PORT, async () => {
  console.log(`Servidor local de prueba iniciado en http://localhost:${PORT}`);

  const pages = [
    { name: 'Politica-Privacidad', path: '/politica-privacidad' },
    { name: 'Compromiso-Etico-Voz', path: '/compromiso-voz' },
    { name: 'Terminos-Servicio', path: '/terminos-servicio' },
    { name: 'Seguridad-Datos-COPPA', path: '/seguridad-coppa' },
    { name: 'Guia-Familias-Padres', path: '/guia-padres' },
  ];

  const outputDir = path.join(__dirname, '../public/docs/prints-test');
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }

  let allSuccess = true;

  for (const page of pages) {
    const pdfPath = path.join(outputDir, `${page.name}.pdf`);
    const targetUrl = `http://localhost:${PORT}${page.path}`;
    console.log(`\nImprimiendo: ${page.name} (${targetUrl})...`);

    try {
      execSync(`google-chrome --headless --disable-gpu --no-sandbox --run-all-compositor-stages-before-draw --virtual-time-budget=5000 --print-to-pdf="${pdfPath}" "${targetUrl}"`, {
        stdio: 'inherit'
      });

      const stats = fs.statSync(pdfPath);
      console.log(`✓ Impresión exitosa de [${page.name}]: ${(stats.size / 1024).toFixed(1)} KB`);
    } catch (e) {
      console.error(`✗ Error imprimiendo ${page.name}:`, e.message);
      allSuccess = false;
    }
  }

  server.close(() => {
    console.log('\n--- RESUMEN DE PRUEBA DE IMPRESIÓN ---');
    if (allSuccess) {
      console.log('✓ Todas las 5 páginas se imprimen correctamente y generan PDFs nítidos sin errores.');
    } else {
      console.log('✗ Hubo fallos en la prueba.');
    }
    process.exit(allSuccess ? 0 : 1);
  });
});
