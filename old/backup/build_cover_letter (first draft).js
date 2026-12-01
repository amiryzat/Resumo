// Run in this folder: NODE_PATH="../../project-files/node_modules" node build_cover_letter.js
const fs = require('fs');
const { Document, Packer, Paragraph, TextRun, AlignmentType } = require('docx');

const P = (text, o = {}, run = {}) => new Paragraph({ children: [new TextRun({ text, ...run })], spacing: { after: 160 }, ...o });
const line = (text, run) => P(text, { spacing: { after: 0 } }, run);
const body = (text) => P(text);

const children = [
  P('Mohamad Amir Izzat Bin Rosdi', { alignment: AlignmentType.CENTER, spacing: { after: 0 } }, { bold: true, size: 44, smallCaps: true }),
  P('Manjung, Perak | +6011-3165-2074 | amirmzat@gmail.com | linkedin.com/in/amiryzat | github.com/amiryzat',
    { alignment: AlignmentType.CENTER, spacing: { after: 320 } }),
  P('28 November 2026'),
  line('Hiring Manager'),
  line('SNS Network'),
  P('Ipoh, Perak'),
  P('Application for a Software Engineering Internship (15 March to 18 June 2027)', {}, { bold: true }),
  P('Dear Hiring Manager,'),
  body('I am writing to ask whether SNS Network would consider me for a software engineering internship from 15 March to 18 June 2027. I saw your Software Engineer opening in Ipoh. I understand it is advertised as a full-time role, and I hope you will also consider an intern. I am a final-year Computer Science student at UiTM Tapah with a CGPA of 3.92. The work in your advert, including building web applications, connecting third-party services and debugging, is work I want to do. I can bring experience with JavaScript, TypeScript and React, API integration and troubleshooting.'),
  body('I learned PHP and MySQL in semester 3 and built a car rental website as a final semester project. My recent projects mainly use other tools, so I would need to build on that foundation, and I am ready to do so with your team.'),
  body('My recent web work includes a personal-shopper ordering app, a personal project built with React and Supabase. In my tests, an order submitted through the customer form appeared on a separate operator dashboard, and a Telegram bot alerted the operator with the order details. From the dashboard, the operator can update each order’s status and open WhatsApp to tell the customer about its progress. This is relevant to your work on integrating third-party services.'),
  body('In my final year project, Awaero, live testing showed that 2D pose estimation could not classify posture reliably. I changed to a hybrid approach: pose estimation detects whether someone is present, and a vision-language model judges posture. I built a tool to score the system’s live decisions. I also fixed a metric bug that would have made the results look better than they were, and added a test. I would bring the same care to debugging and testing your applications.'),
  body('As a System Engineer Intern at Beyond2U from September 2024 to February 2025, I deployed laptops at client sites and troubleshot problems such as a corrupted Outlook file and an undetected RAM module. I worked with users, client IT teams and my team lead, and documented every job.'),
  body('I would welcome the chance to discuss an internship and how I could support your development team. My resume is attached. Thank you for your time and consideration.'),
  line('Yours sincerely,'),
  P('', { spacing: { after: 240 } }),
  line('Mohamad Amir Izzat Bin Rosdi'),
];

const doc = new Document({
  styles: { default: { document: { run: { font: 'Times New Roman', size: 22, color: '000000' } } } },
  sections: [{ properties: { page: { size: { width: 11906, height: 16838 }, margin: { top: 1000, bottom: 1000, left: 1134, right: 1134 } } }, children }],
});
Packer.toBuffer(doc).then((b) => fs.writeFileSync('Cover Letter SNS Network.docx', b));
