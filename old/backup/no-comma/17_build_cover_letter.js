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
  line('Hiring Manager'),
  line('Dynamic Technology Lab Pte Ltd'),
  P('Kuala Lumpur'),
  P('Application for Software Engineer Intern (Systems, Data & Infrastructure)', {}, { bold: true }),
  P('Dear Hiring Manager,'),
  body("I am applying for the Software Engineer Intern role (Systems, Data & Infrastructure) at Dynamic Technology Lab, which I saw on Indeed. I am a final-year Computer Science student at UiTM Tapah, with a CGPA of 3.86, and I am available from 15 March to 18 June 2027. Python is the language I use most. I have used it for backend services, computer vision and data work, and I have used C++ for Arduino firmware."),
  body("I built Awaero, a camera-based smart power system, on my own. Its Python backend runs a five-layer pipeline from camera input to hardware control. To keep it responsive, I moved model inference to a background thread and downscaled the frames. I also built a trial recorder that compares the system’s live decisions with the correct answers. It helped me find a bug in one of my metrics that made the results look better than they were, and I fixed it and added a test. I would bring the same focus on reliability to your systems."),
  body("I have also worked on backend and data design in a team. For CampusGO, a four-person Android job marketplace, I managed user profiles, job listings, chat messages and wallet records in Firebase Realtime Database. I also set up syncing so that new jobs and updates reached users right away."),
  body("For LLM tools, I built an assignment planner with the Gemini API in a team project, and I have run vision-language models locally with Ollama. I took part in a university CTF competition with a team, and I hold two TryHackMe certificates in AI security. My hackathon team of three was 1st Runner-Up in the Lindy AI Track at the Cursor x Anthropic Hackathon. At Beyond2U, I recorded every task and had users sign off a Customer Service Report, so I am used to explaining technical work clearly."),
  body("I would be glad to talk about how I could help your engineering team. I have attached my resume. Thank you for your time, and I look forward to hearing from you."),
  line('Yours sincerely,'),
  P('', { spacing: { after: 240 } }),
  line('Mohamad Amir Izzat Bin Rosdi'),
];

const doc = new Document({
  styles: { default: { document: { run: { font: 'Times New Roman', size: 24, color: '000000' } } } },
  sections: [{ properties: { page: { size: { width: 11906, height: 16838 }, margin: { top: 1000, bottom: 1000, left: 1134, right: 1134 } } }, children }],
});
Packer.toBuffer(doc).then((b) => fs.writeFileSync('Mohamad_Amir_Izzat_Cover_Letter_Dynamic_Technology_Lab.docx', b));
