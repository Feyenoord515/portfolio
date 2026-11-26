// Genera un DOCX profesional del CV en /public usando la librería 'docx'
// Ejecutar: node scripts/generate-cv-docx.cjs

const fs = require('fs');
const path = require('path');
const {
  Document,
  Packer,
  Paragraph,
  TextRun,
  HeadingLevel,
  AlignmentType,
  BorderStyle,
} = require('docx');

const outDir = path.join(__dirname, '..', 'public');
const outPath = path.join(outDir, 'Nahuel-Enrique-Molinari-CV.docx');
if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });

const cv = {
  name: 'Nahuel Enrique Molinari',
  title: 'Full Stack & Integrations Developer | SAP B1 (Service Layer & HANA) | Middleware & E-commerce',
  contact: 'n.enriquemolinari@gmail.com  |  +54 11 5220-1322  |  Buenos Aires, Argentina',
  links: 'LinkedIn: linkedin.com/in/nahuel-enrique-molinari  |  GitHub: github.com/Feyenoord515  |  Portfolio: nahuelenriqueportfolio.netlify.app',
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

const heading = (text) =>
  new Paragraph({
    children: [new TextRun({ text, bold: true, size: 24, color: '1E3A8A' })],
    heading: HeadingLevel.HEADING_2,
    border: {
      bottom: { color: 'CBD5E1', space: 4, style: BorderStyle.SINGLE, size: 6 },
    },
    spacing: { before: 180, after: 80 },
  });

const paragraph = (text) =>
  new Paragraph({
    children: [new TextRun({ text, size: 20, color: '1F2937' })],
    spacing: { after: 80 },
  });

const leadBullet = (lead, text) =>
  new Paragraph({
    children: [
      new TextRun({ text: `${lead} `, bold: true, size: 20, color: '1F2937' }),
      new TextRun({ text, size: 20, color: '1F2937' }),
    ],
    bullet: { level: 0 },
    spacing: { after: 60 },
  });

const plainBullet = (text) =>
  new Paragraph({
    children: [new TextRun({ text, size: 20, color: '1F2937' })],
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
            alignment: AlignmentType.CENTER,
            children: [new TextRun({ text: cv.name, bold: true, size: 36, color: '1E3A8A' })],
            spacing: { after: 60 },
          }),
          new Paragraph({
            alignment: AlignmentType.CENTER,
            children: [new TextRun({ text: cv.title, bold: true, size: 20, color: '1F2937' })],
            spacing: { after: 40 },
          }),
          new Paragraph({
            alignment: AlignmentType.CENTER,
            children: [new TextRun({ text: cv.contact, size: 18, color: '4B5563' })],
            spacing: { after: 40 },
          }),
          new Paragraph({
            alignment: AlignmentType.CENTER,
            children: [new TextRun({ text: cv.links, size: 18, color: '1D4ED8' })],
            spacing: { after: 140 },
          }),

          heading('Perfil Profesional'),
          paragraph(cv.profile),

          heading('Stack Tecnológico'),
          ...cv.stack.map((s) => leadBullet(`${s.label}:`, s.value)),

          heading('Experiencia Profesional'),
          ...cv.experience.flatMap((e) => [
            new Paragraph({
              children: [new TextRun({ text: e.role, bold: true, size: 22, color: '1F2937' })],
              spacing: { before: 100, after: 20 },
            }),
            new Paragraph({
              children: [new TextRun({ text: e.period, italics: true, size: 18, color: '4B5563' })],
              spacing: { after: 60 },
            }),
            ...e.bullets.map((b) => leadBullet(b.lead, b.text)),
          ]),

          heading('Soluciones & Proyectos Destacados'),
          ...cv.projects.map((p) => leadBullet(p.lead, p.text)),

          heading('Formación Académica'),
          ...cv.education.map((ed) => plainBullet(ed)),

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

build();
