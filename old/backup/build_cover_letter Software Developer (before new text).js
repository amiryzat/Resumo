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
  P('30 November 2026'),
  P('Application for a Software Developer Internship (15 March to 18 June 2027)', {}, { bold: true }),
  P('Dear Hiring Manager,'),
  body("I am writing to apply for a software developer internship with your company from 15 March to 18 June 2027. I am a final-year Computer Science student at UiTM Tapah, with a CGPA of 3.86. I build web and mobile apps, mainly with Python, TypeScript, React and Kotlin. In December 2025, my team of three was 1st Runner-Up in the Lindy AI Track at the Cursor x Anthropic Hackathon."),
  body("As a personal project, I used React and Supabase to build an app designed for a personal-shopper delivery workflow. It has a customer order form and a separate operator dashboard. A Telegram bot reports new orders, and a status button opens WhatsApp so the operator can update the customer. When I tested it, a submitted order showed up on the dashboard, and the bot sent its details to the operator. This gave me practice connecting a web app to other services, which I can use in your development work."),
  body("I was the sole developer of Awaero, a vision-based smart power system. It has a Python API server, a React web dashboard and a React Native app, which I installed on an iPhone to show the system’s live state and camera feed. Live testing showed that 2D pose estimation could not reliably classify posture in the test room, so I switched to a hybrid design: pose estimation detects whether someone is there, and a vision-language model judges posture. I also fixed a metric bug that would have made one result look better than it was, and added a test. I would test and debug your software with the same care."),
  body("CampusGO, an Android job marketplace for students, was a four-person project. My part was the backend and UI improvements. I managed user profiles, job listings, chat messages and wallet records in Firebase Realtime Database. I also set up data syncing so that new jobs and application updates appeared for users right away. The wallet was simulated and did not handle real money. I can bring this backend experience to your team."),
  body("I would be glad to talk about how I could help your development team. I have attached my resume. Thank you for your time, and I look forward to hearing from you."),
  line('Yours sincerely,'),
  P('', { spacing: { after: 240 } }),
  line('Mohamad Amir Izzat Bin Rosdi'),
];

const doc = new Document({
  styles: { default: { document: { run: { font: 'Times New Roman', size: 24, color: '000000' } } } },
  sections: [{ properties: { page: { size: { width: 11906, height: 16838 }, margin: { top: 1000, bottom: 1000, left: 1134, right: 1134 } } }, children }],
});
Packer.toBuffer(doc).then((b) => fs.writeFileSync('Mohamad_Amir_Izzat_Cover_Letter_Software_Developer_Intern.docx', b));
