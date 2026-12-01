// Run in this folder: NODE_PATH="../../project-files/node_modules" node build_cover_letter.js
// Change only COMPANY and DATE (today's date) for each application (same files, no new copy).
const COMPANY = 'Lavu Tech Solutions Sdn Bhd';
const DATE = '1 December 2026';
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
  P(DATE),
  P('Application for a Software Developer Internship (15 March to 18 June 2027)', {}, { bold: true }),
  P('Dear Hiring Manager,'),
  body(`I am writing to apply for a Software Developer Internship at ${COMPANY} from 15 March to 18 June 2027. I am a final-year Bachelor of Computer Science (Hons.) student at Universiti Teknologi MARA (UiTM) Tapah with a CGPA of 3.86. I build full-stack web and mobile applications using Python, TypeScript, React and Kotlin. In December 2025, my three-member team placed 1st Runner-Up in the Lindy AI Track at the Cursor x Anthropic Hackathon in Kuala Lumpur.`),
  body("As a personal project, I built PS Tapah, a personal-shopper ordering web application using React and Supabase. It has a customer order form and an operator dashboard. I configured Supabase Auth and PostgreSQL Row Level Security policies for operator access to order records. A Telegram bot sends the operator non-blocking order alerts through a Supabase Edge Function and a status workflow generates pre-filled WhatsApp updates for customers. In my tests, a submitted order appeared on the dashboard and the bot sent its details to the operator. This gave me practical experience connecting web applications to third-party messaging APIs and cloud backends."),
  body("I was also the sole developer of Awaero, a vision-based smart power system with a Python API server, a React web dashboard and a React Native iOS app. When live testing showed that 2D pose estimation could not reliably classify posture in the test room, I changed the design to a hybrid approach: pose estimation detects presence and a vision-language model judges posture. I also found and fixed a metric bug that would have inflated the activation-reduction results and I added a test for it. I would bring the same care with testing and debugging to your software."),
  body("In a four-person team, I was responsible for the backend and UI improvements of CampusGO, an Android job marketplace for UiTM students. Using Kotlin, Firebase Authentication and Firebase Realtime Database, I built the backend logic for job creation, acceptance, progress tracking and completion and I set up real-time syncing for user profiles, in-app chat and wallet records. I would welcome the chance to bring this backend and mobile experience to your development team."),
  body("I have attached my resume and would be glad to discuss how my full-stack and backend skills could help your team. Thank you for your time and consideration and I look forward to hearing from you."),
  line('Yours sincerely,'),
  line('Mohamad Amir Izzat Bin Rosdi'),
];

const doc = new Document({
  styles: { default: { document: { run: { font: 'Times New Roman', size: 24, color: '000000' } } } },
  sections: [{ properties: { page: { size: { width: 11906, height: 16838 }, margin: { top: 1000, bottom: 1000, left: 1134, right: 1134 } } }, children }],
});
Packer.toBuffer(doc).then((b) => fs.writeFileSync('Mohamad_Amir_Izzat_Cover_Letter_Software_Developer_Intern.docx', b));
