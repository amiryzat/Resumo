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
  line('Hiring Manager'),
  line('SNS Network'),
  P('Ipoh, Perak'),
  P('Application for a Software Developer Internship (15 March to 18 June 2027)', {}, { bold: true }),
  P('Dear Hiring Manager,'),
  body("I am writing to ask whether SNS Network would consider me for a software developer internship from 15 March to 18 June 2027. I am a final-year Computer Science student at UiTM Tapah, with a CGPA of 3.86. I build web apps with JavaScript, TypeScript and React, and I have experience connecting them to third-party APIs and fixing problems."),
  body("As a personal project, I used React and Supabase to build an app designed for a personal-shopper delivery workflow. It has a customer order form and a separate operator dashboard. A Telegram bot reports new orders, and a status button opens WhatsApp so the operator can update the customer. When I tested it, a submitted order showed up on the dashboard, and the bot sent its details to the operator. The project gave me practice connecting a web app to other services. I also know the basic fundamentals of PHP and MySQL."),
  body("While building Awaero, a vision-based smart power system, I found in live testing that 2D pose estimation could not reliably classify posture in the test room. I switched to a hybrid design: pose estimation checks whether someone is there, and a vision-language model judges their posture. On the hardware side, I fixed an I2C library conflict by moving the OLED display to software I2C. I can use this testing and debugging experience on web applications too."),
  body("From September 2024 to February 2025, I was a System Engineer intern at Beyond2U. Part of my work was formatting and wiping old computers according to client procedures, including on a PC disposal job. I documented each task and got the user’s sign-off on a Customer Service Report and checklist. I would bring the same care with instructions and details to your development team."),
  body("I would be glad to talk about an internship where I could use my web development experience and improve my PHP. I have attached my resume. Thank you for your time, and I look forward to hearing from you."),
  line('Yours sincerely,'),
  P('', { spacing: { after: 240 } }),
  line('Mohamad Amir Izzat Bin Rosdi'),
];

const doc = new Document({
  styles: { default: { document: { run: { font: 'Times New Roman', size: 24, color: '000000' } } } },
  sections: [{ properties: { page: { size: { width: 11906, height: 16838 }, margin: { top: 1000, bottom: 1000, left: 1134, right: 1134 } } }, children }],
});
Packer.toBuffer(doc).then((b) => fs.writeFileSync('Mohamad_Amir_Izzat_Cover_Letter_SNS_Network.docx', b));
