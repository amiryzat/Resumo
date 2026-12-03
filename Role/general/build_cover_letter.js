// General cover letter in the approved writer-style layout (1 Dec 2026). Used when no company is named yet.
// Replace COMPANY and ADDRESS_LINES with the company's details when applying, then rebuild.
// Run in this folder: NODE_PATH="../../project-files/node_modules" node build_cover_letter.js
const COMPANY = "IJM Corporation Berhad";
// Address slot: up to 3 lines (the build stops if more). Keeps the letter on one page.
const ADDRESS_LINES = ['Wisma IJM, Jalan Yong Shook Lin', '46050 Petaling Jaya', 'Selangor, Malaysia'];
if (ADDRESS_LINES.length > 3) throw new Error('Company address is more than 3 lines; shorten it so the letter stays on 1 page');
const DATE = '1 December 2026';
const TITLE = "an Internship";
const fs = require('fs');
const { Document, Packer, Paragraph, TextRun, AlignmentType, ExternalHyperlink } = require('docx');

const P = (text, o = {}, run = {}) => new Paragraph({ children: [new TextRun({ text, ...run })], spacing: { after: 200, line: 240 }, ...o });
const J = (text, o = {}, run = {}) => P(text, { alignment: AlignmentType.JUSTIFIED, ...o }, run);
const line = (text, run) => P(text, { spacing: { after: 0 } }, run);
const bullet = (label, text) => new Paragraph({
  bullet: { level: 0 }, alignment: AlignmentType.JUSTIFIED, spacing: { after: 80, line: 240 },
  children: [new TextRun({ text: label, bold: true }), new TextRun({ text: ' ' + text })],
});

const children = [
  P('Mohamad Amir Izzat Bin Rosdi', { alignment: AlignmentType.CENTER, spacing: { after: 0 } }, { bold: true, size: 44, smallCaps: true }),
  new Paragraph({
    alignment: AlignmentType.CENTER, spacing: { after: 320 },
    children: [new TextRun({ text: 'Manjung, Perak | +6011-3165-2074', size: 22 }),
      ...[['amirmzat@gmail.com', 'mailto:amirmzat@gmail.com'], ['linkedin.com/in/amiryzat', 'https://linkedin.com/in/amiryzat'], ['github.com/amiryzat', 'https://github.com/amiryzat']]
        .flatMap(([text, link]) => [new TextRun({ text: ' | ', size: 22 }), new ExternalHyperlink({ link, children: [new TextRun({ text, size: 22 })] })])],
  }),
  P(DATE),
  line('Hiring Manager', { bold: true }),
  line(COMPANY),
  ...ADDRESS_LINES.map((l, i) => (i === ADDRESS_LINES.length - 1 ? P(l) : line(l))),
  P(`Application for ${TITLE} (15 March to 18 June 2027)`, {}, { bold: true }),
  P('Dear Hiring Manager,'),
  J(`I am writing to apply for an internship at ${COMPANY} from 15 March to 18 June 2027. I am a final-year Bachelor of Computer Science (Hons.) student at Universiti Teknologi MARA (UiTM) Tapah with a CGPA of 3.86. I build full-stack web and mobile applications using Python, TypeScript, React and Kotlin. In December 2025, my three-member team placed 1st Runner-Up in the Lindy AI Track at the Cursor x Anthropic Hackathon in Kuala Lumpur.`),
  J("Through my academic work, personal projects and hackathons, I have focused on:", { spacing: { after: 120 } }),
  bullet("Full-Stack Web Development:", "I built PS Tapah, a personal-shopper ordering web application using React and Supabase, with a customer order form and an operator dashboard. I configured Supabase Auth and PostgreSQL Row Level Security policies for operator access to order records, and a Telegram bot sends the operator order alerts through a Supabase Edge Function. At the Vibeathon by Lovable, I built an AI patient triage web app entirely on Lovable, as the organiser required. It uses a Gemini API chatbot to assess pain and give advice, and the Google Maps API to show the nearest hospitals and clinics based on the user's location when the pain seems serious."),
  bullet("AI & Computer Vision:", "I was the sole developer of Awaero, a vision-based smart power system with a Python API server, a React web dashboard and a React Native iOS app. When live testing showed that 2D pose estimation could not reliably classify posture, I changed the design so pose estimation detects presence and a vision-language model judges posture. I also found and fixed a metric bug that would have inflated the activation-reduction results, and added a test for it."),
  bullet("Backend & Mobile Development:", "In a four-person team, I was responsible for the backend and UI improvements of CampusGO, an Android job marketplace for UiTM students. Using Kotlin, Firebase Authentication and Firebase Realtime Database, I built the logic for job creation, acceptance, progress tracking and completion, and set up real-time syncing for user profiles, in-app chat and wallet records."),
  bullet("Enterprise IT & Security Awareness:", "During my industrial training as a System Engineer Intern at Beyond2U Sdn Bhd, I deployed and configured enterprise PCs and laptops for clients including AmBank and TNB. Each device was set up with BIOS security, BitLocker, CrowdStrike and network configuration, and I migrated user profiles and files to new machines with zero data loss. Backed by TryHackMe certifications in AI Security and Agentic AI Security, I approach software development with a focus on reliability and data protection."),
  J(`I would welcome the chance to bring this web, AI, backend and IT experience to the development team at ${COMPANY}. I have attached my resume and would be glad to discuss how my skills could help your team. Thank you for your time and consideration and I look forward to hearing from you.`),
  line('Yours sincerely,'),
  line('Mohamad Amir Izzat Bin Rosdi'),
];

const doc = new Document({
  styles: { default: { document: { run: { font: 'Times New Roman', size: 22, color: '000000' } } } },
  numbering: { config: [] },
  sections: [{ properties: { page: { size: { width: 11906, height: 16838 }, margin: { top: 1000, bottom: 1000, left: 1134, right: 1134 } } }, children }],
});
Packer.toBuffer(doc).then((b) => fs.writeFileSync('Mohamad_Amir_Izzat_Cover_Letter.docx', b));
