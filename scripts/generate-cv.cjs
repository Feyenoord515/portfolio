// Genera un PDF profesional del CV en /public usando PDFKit
// Ejecutar: npm run cv:build

const fs = require('fs');
const path = require('path');
const PDFDocument = require('pdfkit');

const outDir = path.join(__dirname, '..', 'public');
const outPath = path.join(outDir, 'Nahuel-Enrique-Molinari-CV.pdf');

if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });

const COLORS = {
  primary: '#1e3a8a',
  accent: '#1d4ed8',
  text: '#1f2937',
  muted: '#4b5563',
  line: '#cbd5e1',
};

const cv = {
  name: 'Nahuel Enrique Molinari',
  title: 'Full Stack & Integrations Developer | SAP B1 (Service Layer & HANA) | Middleware & E-commerce',
  contact: 'n.enriquemolinari@gmail.com  |  +54 11 5220-1322  |  Buenos Aires, Argentina',
  links: [
    { label: 'LinkedIn', display: 'linkedin.com/in/nahuel-enrique-molinari', url: 'https://www.linkedin.com/in/nahuel-enrique-molinari' },
    { label: 'GitHub', display: 'github.com/Feyenoord515', url: 'https://github.com/Feyenoord515' },
    { label: 'Portfolio', display: 'nahuelenriqueportfolio.netlify.app', url: 'https://nahuelenriqueportfolio.netlify.app/' },
  ],
  profile:
    'Desarrollador Full Stack orientado a Backend, Middleware e Integraciones, con sólida trayectoria automatizando procesos de negocio, sincronizando sistemas empresariales e infraestructura e-commerce. Especializado en Node.js (TypeScript, NestJS, Express), React y ecosistemas SAP Business One (Service Layer OData y acceso SQL directo a SAP HANA DB). Experiencia en operación de microservicios en producción sobre VPS Linux (Nginx, PM2, MongoDB), Google Cloud Functions y tableros de observabilidad.',
  stack: [
    { label: 'Backend & Arquitectura', value: 'Node.js, TypeScript, NestJS, Express, REST APIs, Webhooks, Crons' },
    { label: 'Integraciones Empresariales', value: 'SAP Business One (Service Layer OData), SAP HANA DB (@sap/hana-client), Shopify API, MercadoLibre API, Facturante API' },
    { label: 'Frontend', value: 'React, Vite, Tailwind CSS, JavaScript (ES6+), Redux, HTML5, CSS3' },
    { label: 'Bases de Datos', value: 'MongoDB, PostgreSQL, MySQL, Mongoose, Sequelize' },
    { label: 'Infraestructura & Cloud', value: 'Linux VPS (Nginx, PM2), Google Cloud Functions, Docker, IIS / iisnode, Netlify, Vercel' },
    { label: 'Herramientas & Prácticas', value: 'Git, GitHub, Postman, ExcelJS, SQL Parser, Scrum' },
  ],
  experience: [
    {
      role: 'Middleware & Full Stack Developer - Distrinando',
      period: 'Agosto 2023 - Presente  |  Buenos Aires, Argentina (Híbrido)',
      bullets: [
        {
          lead: 'Arquitectura de Integraciones:',
          text: 'Diseño y operación de middleware con Node.js, NestJS/Express y SAP Service Layer conectando Shopify, MercadoLibre, VTEX y Magento con SAP HANA.',
        },
        {
          lead: 'Consultas Asíncronas SAP HANA:',
          text: 'Motor híbrido con UserQueries vía Service Layer (session locks y ROUTEID) + ejecución SQL directa en SAP HANA (@sap/hana-client con connection pooling, paginación, schedules en MongoDB y exportación masiva ExcelJS/gzip).',
        },
        {
          lead: 'Analítica Multi-Tienda & VPS:',
          text: 'APIs de analítica para Shopify y MercadoLibre en VPS Linux (Node.js v22, MongoDB, PM2, Nginx) con sync incremental, renovación persistente de OAuth y seguimiento de claims/cancelaciones.',
        },
        {
          lead: 'Tableros Operativos & Observabilidad:',
          text: 'Desarrollo de herramientas internas en React + Tailwind: Abastecer 500 (reposición y curvas de stock SAP), Monitor de Procesamiento E-commerce, Monitor Facturante y Dashboard iisnode.',
        },
        {
          lead: 'Facturación Fiscal & Cloud:',
          text: 'Emisión electrónica vía Facturante API + webhooks para foliado automático, facturación dinámica por disponibilidad de stock y conciliaciones automatizadas en Google Cloud Functions.',
        },
      ],
    },
    {
      role: 'Full Stack Developer - IemData',
      period: 'Febrero 2023 - Octubre 2023  |  Buenos Aires, Argentina (Remoto)',
      bullets: [
        {
          lead: 'Desarrollo Web:',
          text: 'Creación de módulos escalables y optimización frontend para tiendas virtuales con React (Vite) y Redux.',
        },
        {
          lead: 'APIs & Bases de Datos:',
          text: 'Implementación de servicios backend con Node.js (NestJS y Express) integrados con MySQL, PostgreSQL y MongoDB bajo metodología Scrum.',
        },
      ],
    },
    {
      role: 'Full Stack Developer (Ad honorem) - ONG Grupo Barrial',
      period: 'Agosto 2022 - Enero 2023  |  Buenos Aires, Argentina',
      bullets: [
        {
          lead: 'Software Educativo:',
          text: 'Aplicaciones web interactivas con React, Ant Design, Firebase y estandarización de entornos con Docker.',
        },
      ],
    },
  ],
  projects: [
    {
      lead: 'Plataforma de Analítica & Alertas Cross-Channel:',
      text: 'Cruce automático de stock entre SAP Almacén 500 y canales Shopify/MercadoLibre para detección temprana de quiebres.',
    },
    {
      lead: 'Winery E-commerce & ChatApp:',
      text: 'Plataforma e-commerce PERN con panel administrativo y aplicación corporativa en tiempo real con Firebase Firestore/Auth.',
    },
  ],
  education: [
    'Desarrollador Full Stack Web - Henry Bootcamp (700 horas de código)  |  2022',
    'Curso especializado en SAP Business One - Prime Institute  |  2023',
    'Especialización en Docker & Metodología Scrum - Udemy  |  2022',
  ],
  languages: 'Español: Nativo  |  Inglés: Nivel Intermedio (B1)',
};

function ensureSpace(doc, neededHeight) {
  if (doc.y + neededHeight > doc.page.height - doc.page.margins.bottom) {
    doc.addPage();
  }
}

function drawSectionTitle(doc, title) {
  ensureSpace(doc, 40);
  doc.moveDown(0.5);
  doc.font('Helvetica-Bold').fontSize(12).fillColor(COLORS.primary).text(title);
  const y = doc.y + 2;
  doc
    .moveTo(doc.page.margins.left, y)
    .lineTo(doc.page.width - doc.page.margins.right, y)
    .lineWidth(0.8)
    .strokeColor(COLORS.line)
    .stroke();
  doc.moveDown(0.45);
  doc.fillColor(COLORS.text);
}

function writeLeadBullet(doc, lead, text) {
  ensureSpace(doc, 26);
  const left = doc.page.margins.left + 10;
  const width = doc.page.width - doc.page.margins.left - doc.page.margins.right - 10;
  doc
    .font('Helvetica-Bold')
    .fontSize(9.5)
    .fillColor(COLORS.text)
    .text(`- ${lead} `, left, doc.y, { width, continued: true, lineGap: 2 })
    .font('Helvetica')
    .text(text, { width, lineGap: 2 });
  doc.moveDown(0.2);
}

function createPdf() {
  const doc = new PDFDocument({ size: 'A4', margin: 44 });
  const stream = fs.createWriteStream(outPath);
  doc.pipe(stream);

  const pageWidth = doc.page.width - doc.page.margins.left - doc.page.margins.right;

  // Encabezado centrado
  doc.font('Helvetica-Bold').fontSize(20).fillColor(COLORS.primary).text(cv.name, { align: 'center' });
  doc.moveDown(0.15);
  doc.font('Helvetica-Bold').fontSize(10).fillColor(COLORS.text).text(cv.title, { align: 'center' });
  doc.moveDown(0.15);
  doc.font('Helvetica').fontSize(9).fillColor(COLORS.muted).text(cv.contact, { align: 'center' });
  doc.moveDown(0.2);

  // Links centrados y clicables
  doc.font('Helvetica').fontSize(8.8);
  const linkLine = cv.links.map((l) => l.display).join('   |   ');
  const lineW = doc.widthOfString(linkLine);
  const startX = doc.page.margins.left + Math.max(0, (pageWidth - lineW) / 2);
  const linkY = doc.y;
  let cursorX = startX;
  cv.links.forEach((l, i) => {
    const labelText = l.display;
    const w = doc.widthOfString(labelText);
    doc.fillColor(COLORS.accent).text(labelText, cursorX, linkY, {
      width: w + 4,
      underline: true,
    });
    doc.link(cursorX, linkY, w, 12, l.url);
    cursorX += w;
    if (i < cv.links.length - 1) {
      const sep = '   |   ';
      const sepW = doc.widthOfString(sep);
      doc.fillColor(COLORS.muted).text(sep, cursorX, linkY, { width: sepW + 4, underline: false });
      cursorX += sepW;
    }
  });
  doc.x = doc.page.margins.left;
  doc.y = linkY + 14;

  // Perfil Profesional
  drawSectionTitle(doc, 'Perfil Profesional');
  doc.font('Helvetica').fontSize(9.5).fillColor(COLORS.text).text(cv.profile, { lineGap: 2.5, align: 'left' });

  // Stack Tecnológico
  drawSectionTitle(doc, 'Stack Tecnológico');
  cv.stack.forEach((item) => writeLeadBullet(doc, `${item.label}:`, item.value));

  // Experiencia Profesional
  drawSectionTitle(doc, 'Experiencia Profesional');
  cv.experience.forEach((exp) => {
    ensureSpace(doc, 48);
    doc.font('Helvetica-Bold').fontSize(10.5).fillColor(COLORS.text).text(exp.role);
    doc.font('Helvetica-Oblique').fontSize(9).fillColor(COLORS.muted).text(exp.period);
    doc.moveDown(0.25);
    exp.bullets.forEach((b) => writeLeadBullet(doc, b.lead, b.text));
    doc.moveDown(0.3);
  });

  // Proyectos Destacados
  drawSectionTitle(doc, 'Soluciones & Proyectos Destacados');
  cv.projects.forEach((p) => writeLeadBullet(doc, p.lead, p.text));

  // Formación Académica
  drawSectionTitle(doc, 'Formación Académica');
  cv.education.forEach((ed) => {
    ensureSpace(doc, 18);
    doc.font('Helvetica').fontSize(9.5).fillColor(COLORS.text).text(`- ${ed}`, doc.page.margins.left + 10, doc.y, {
      lineGap: 2,
    });
  });

  // Idiomas
  drawSectionTitle(doc, 'Idiomas');
  doc.font('Helvetica').fontSize(9.5).fillColor(COLORS.text).text(cv.languages, doc.page.margins.left + 10, doc.y);

  doc.end();
  stream.on('finish', () => {
    console.log(`CV generado en: ${outPath}`);
  });
}

createPdf();
