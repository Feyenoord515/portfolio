// Genera un DOCX del CV en /public usando la librería 'docx'
// Ejecutar: npm run cv:docx

const fs = require('fs');
const path = require('path');
const {
  Document,
  Packer,
  Paragraph,
  TextRun,
  HeadingLevel,
  AlignmentType
} = require('docx');

const outDir = path.join(__dirname, '..', 'public');
const outPath = path.join(outDir, 'Nahuel-Enrique-Molinari-CV.docx');
if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });

const cv = {
  name: 'Nahuel Enrique Molinari',
  title: 'Full Stack Developer | Integración de Sistemas | SAP | E-commerce',
  contact: 'n.enriquemolinari@gmail.com · +54 11 5220-1322 · Buenos Aires, Argentina',
  links: ['GitHub: github.com/Feyenoord515', 'Portfolio: Netlify'],
  profile:
    'Desarrollador Full Stack & Middleware con experiencia en automatización de procesos, integración de sistemas empresariales y analítica e-commerce. Trabajo con Node.js, TypeScript, NestJS/Express, React, MongoDB, PostgreSQL, SAP Business One Service Layer y despliegue en VPS Linux (Nginx, PM2), Google Cloud, Vercel y Netlify.',
  stack: {
    frontend: 'React, TypeScript, JavaScript (ES6+), Tailwind CSS, HTML, CSS',
    backend: 'Node.js, NestJS, Express, Cloud Functions, Firebase',
    db: 'MongoDB, PostgreSQL, MySQL, Mongoose, Sequelize',
    devops: 'Linux VPS (Nginx, PM2), Docker, Google Cloud, Netlify, Vercel',
    integrations: 'SAP Business One (Service Layer / OData), SAP HANA DB (@sap/hana-client), Shopify API, MercadoLibre API, Facturante API, Webhooks',
    tools: 'Git, GitHub, Postman, ExcelJS / Automatización de reportes, APIs REST',
  },
  experience: [
    {
      role: 'Middleware & Full Stack Developer – Distrinando',
      period: 'Ago 2023 – Presente · Buenos Aires, Argentina',
      bullets: [
        'Integraciones e-commerce (Shopify, MercadoLibre, VTEX, Magento) ↔ SAP HANA con Node.js, NestJS/Express y SAP Service Layer.',
        'Consultas asíncronas híbridas: UserQueries via Service Layer (session locks) + ejecución SQL directa en SAP HANA DB con connection pooling, paginación y exportación masiva ExcelJS/gzip.',
        'Plataformas de analítica multi-tienda (Shopify y MercadoLibre) con sync incremental, OAuth persistente, MongoDB, Nginx y PM2.',
        'Alertador de stock cross-channel cruzando almacén SAP Service Layer contra APIs e-commerce.',
        'Automatización de órdenes: direcciones envío/facturación, lotes, descuentos, pagos diferenciados y facturación dinámica.',
        'Emisión fiscal con Facturante API + Webhooks para foliado automático y conciliaciones en Google Cloud Functions.',
      ],
    },
    {
      role: 'Full Stack Developer – IemData',
      period: 'Feb 2023 – Oct 2023 · Buenos Aires, Argentina',
      bullets: [
        'Funcionalidades para tiendas con React (Vite), Redux, Node.js, Nest, Express.',
        'Conexión con MySQL, PostgreSQL y MongoDB.',
        'Participación de punta a punta aplicando Scrum.',
      ],
    },
    {
      role: 'Full Stack Developer – ONG Grupo Barrial',
      period: 'Dic 2022 – Ene 2023 · Buenos Aires, Argentina',
      bullets: [
        'Herramientas educativas con Firebase, Docker y AntDesign.',
        'Apps: Ta-te-ti, reproductor de música, app del clima, entre otras.',
      ],
    },
  ],
  projects: [
    'ChatApp (2023): React, Redux, Firebase Firestore/Auth.',
    'Recipes App (2023): React, Redux, Node.js, Express, PostgreSQL.',
    'Wine E-commerce (2022): búsquedas, filtros y administración.',
  ],
  education: [
    'Desarrollador Full Stack Web – Henry Bootcamp (700 hs) · 2022',
    'Curso de SAP Business One – Prime Institute · 2023',
    'Curso de Firebase para Web – YouTube · 2023',
    'Curso de Docker – Udemy · 2022',
    'Curso de Metodología Scrum – Udemy · 2022',
  ],
  languages: 'Inglés: Nivel Intermedio (B1)',
};

const heading = (text) =>
  new Paragraph({
    text,
    heading: HeadingLevel.HEADING_2,
    spacing: { before: 140, after: 80 },
  });

const paragraph = (text) =>
  new Paragraph({
    children: [new TextRun({ text, size: 22 })],
    spacing: { after: 80 },
  });

const bullet = (text) =>
  new Paragraph({
    children: [new TextRun({ text, size: 22 })],
    bullet: { level: 0 },
    spacing: { after: 60 },
  });

async function build() {
  const doc = new Document({
    sections: [
      {
        properties: {},
        children: [
          new Paragraph({
            children: [
              new TextRun({ text: cv.name, bold: true, size: 36 }),
            ],
            spacing: { after: 80 },
          }),
          new Paragraph({
            children: [new TextRun({ text: cv.title, size: 22 })],
            spacing: { after: 40 },
          }),
          new Paragraph({
            children: [new TextRun({ text: cv.contact, size: 20, color: '666666' })],
            spacing: { after: 100 },
          }),
          paragraph(cv.links.join('  ·  ')),

          heading('Perfil Profesional'),
          paragraph(cv.profile),

          heading('Stack Tecnológico'),
          paragraph(`Frontend: ${cv.stack.frontend}`),
          paragraph(`Backend: ${cv.stack.backend}`),
          paragraph(`Bases de Datos: ${cv.stack.db}`),
          paragraph(`Infraestructura y DevOps: ${cv.stack.devops}`),
          paragraph(`Integraciones Empresariales: ${cv.stack.integrations}`),
          paragraph(`Herramientas adicionales: ${cv.stack.tools}`),

          heading('Experiencia Profesional'),
          ...cv.experience.flatMap((e) => [
            new Paragraph({ children: [new TextRun({ text: e.role, bold: true, size: 24 })], spacing: { after: 20 } }),
            new Paragraph({ children: [new TextRun({ text: e.period, italics: true, size: 20, color: '555555' })], spacing: { after: 40 } }),
            ...e.bullets.map((b) => bullet(b)),
          ]),

          heading('Proyectos Destacados'),
          ...cv.projects.map((p) => bullet(p)),

          heading('Formación Académica'),
          ...cv.education.map((ed) => bullet(ed)),

          heading('Idiomas'),
          paragraph(cv.languages),
        ],
      },
    ],
  });

  const buffer = await Packer.toBuffer(doc);
  fs.writeFileSync(outPath, buffer);
  console.log(`CV DOCX generado en: ${outPath}`);
}

build().catch((e) => {
  console.error(e);
  process.exit(1);
});
