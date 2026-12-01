// Run in this folder: NODE_PATH="../../project-files/node_modules" node build_cover_letter.js
const fs = require('fs');
const { Document, Packer, Paragraph, TextRun, AlignmentType, ExternalHyperlink } = require('docx');

const P = (text, o = {}, run = {}) => new Paragraph({ children: [new TextRun({ text, ...run })], spacing: { after: 160 }, ...o });
const line = (text, run) => P(text, { spacing: { after: 0 } }, run);
const body = (text) => P(text);

const children = [
  P('Mohamad Amir Izzat Bin Rosdi', { alignment: AlignmentType.CENTER, spacing: { after: 0 } }, { bold: true, size: 44, smallCaps: true }),
  new Paragraph({
    alignment: AlignmentType.CENTER, spacing: { after: 320 },
    children: [new TextRun({ text: 'Manjung, Perak | +6011-3165-2074', size: 22 }),
      ...[['amirmzat@gmail.com', 'mailto:amirmzat@gmail.com'], ['linkedin.com/in/amiryzat', 'https://linkedin.com/in/amiryzat'], ['github.com/amiryzat', 'https://github.com/amiryzat']]
        .flatMap(([text, link]) => [new TextRun({ text: ' | ', size: 22 }), new ExternalHyperlink({ link, children: [new TextRun({ text, size: 22 })] })])],
  }),
  P('28 November 2026'),
  P('Application for a Software Engineering or AI Internship (15 March to 18 June 2027)', {}, { bold: true }),
  P('Dear Hiring Manager,'),
  body("I am writing to apply for a Software Engineering or AI Internship at your company from 15 March to 18 June 2027. I am a final-year Bachelor of Computer Science (Hons.) student at Universiti Teknologi MARA (UiTM) Tapah with a CGPA of 3.86. My experience spans full-stack web and mobile application development using Python, TypeScript, React, Kotlin and Supabase, as well as computer vision and LLM systems using OpenCV, MediaPipe, Ollama and the Gemini API. In December 2025, my three-member team placed 1st Runner-Up in the Lindy AI Track at the Cursor x Anthropic Hackathon in Kuala Lumpur, and I hold two TryHackMe certificates, in AI Security and Agentic AI Security."),
  body("I was the sole developer of Awaero, a context-aware smart power system with a Python API server, a React web dashboard and a React Native iOS app for live monitoring. When live testing showed that 2D pose estimation could not reliably classify posture in the test room, I redesigned the pipeline as a hybrid architecture: pose estimation detects presence, and a vision-language model judges posture. After I benchmarked Moondream and Qwen3-VL 4B locally through Ollama on labelled frames, I chose Moondream for its faster offline inference. I also fixed a metric bug that would have inflated the activation-reduction results, and I added automated tests to check the fix."),
  body("I built and deployed PS Tapah, a personal-shopper ordering web app using React and Supabase. I configured Supabase Auth and PostgreSQL Row Level Security policies for operator access to order records, used a Telegram bot through Edge Functions for non-blocking order alerts, and built an operator dashboard with pre-filled WhatsApp customer updates. In a four-person team, I was responsible for the backend and UI improvements of CampusGO, an Android student job marketplace built with Kotlin, Firebase Authentication and Firebase Realtime Database. There I helped handle real-time syncing for job updates and in-app messaging."),
  body("I have also built LLM features in a team project. Our Gemini-powered assignment planner turns unstructured class chat messages into structured task deadlines and generates study quizzes. In ProxyGuard, a face recognition attendance system with liveness checks, I tuned the face-matching thresholds after a wrong match, which reduced false accepts. The trade-off was a small rise in genuine users being rejected, and I would bring the same habit of checking both effects to your team."),
  body("I have attached my resume and would welcome the opportunity to discuss how my software engineering and AI experience could help your team. Thank you for your time and consideration, and I look forward to hearing from you."),
  line('Yours sincerely,'),
  line('Mohamad Amir Izzat Bin Rosdi'),
];

const doc = new Document({
  styles: { default: { document: { run: { font: 'Times New Roman', size: 24, color: '000000' } } } },
  sections: [{ properties: { page: { size: { width: 11906, height: 16838 }, margin: { top: 1000, bottom: 1000, left: 1134, right: 1134 } } }, children }],
});
Packer.toBuffer(doc).then((b) => fs.writeFileSync('Mohamad_Amir_Izzat_Cover_Letter.docx', b));
