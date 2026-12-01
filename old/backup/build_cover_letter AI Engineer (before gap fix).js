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
  P('Application for an AI Engineer Internship (15 March to 18 June 2027)', {}, { bold: true }),
  P('Dear Hiring Manager,'),
  body("I am writing to apply for an AI Engineer internship with your company from 15 March to 18 June 2027. I am a final-year Bachelor of Computer Science (Hons.) student at Universiti Teknologi MARA (UiTM) Tapah with a CGPA of 3.86. My work focuses on building practical computer vision systems and LLM-powered applications, with careful model evaluation and error analysis. In December 2025, my three-member team placed 1st Runner-Up in the Lindy AI Track at the Cursor x Anthropic Hackathon in Kuala Lumpur, and I also hold two TryHackMe certificates, in AI Security and Agentic AI Security."),
  body("While building Awaero, a vision-based smart power system, I found in live testing that 2D pose estimation could not reliably classify posture in the test room. I redesigned the pipeline as a hybrid architecture: pose estimation detects whether someone is present, and a vision-language model judges their posture. To select the model, I benchmarked Moondream and Qwen3-VL 4B locally through Ollama on the same labelled frames, and I checked their misclassifications and latency. I chose Moondream for its much faster offline inference. My testing covered one person in one room, so it cannot show how either model performs in other environments. I would bring the same careful approach to model evaluation for your team."),
  body("I have also built LLM features with the Gemini API. In a team project, I developed the frontend and backend of an AI Assignment Planner. It turns unstructured assignment details from class group chats into structured task records with due dates, and it can generate objective quiz questions from uploaded study materials. I would like to apply this structured-output and LLM integration experience to your AI features."),
  body("In ProxyGuard, a liveness-aware face recognition attendance system built with pretrained models, my early testing produced false accepts between different people. By tightening the face-matching thresholds, a leave-one-out test on 41 photos of 4 people reduced false accepts from 13/41 to 1/41, with a slight increase in false rejects from 1/40 to 2/40. When I work on AI systems at your company, I would check both the performance gains and the trade-offs."),
  body("I have attached my resume and would welcome the opportunity to discuss how I can contribute to your AI engineering team. Thank you for your time and consideration, and I look forward to hearing from you."),
  line('Yours sincerely,'),
  P('', { spacing: { after: 240 } }),
  line('Mohamad Amir Izzat Bin Rosdi'),
];

const doc = new Document({
  styles: { default: { document: { run: { font: 'Times New Roman', size: 24, color: '000000' } } } },
  sections: [{ properties: { page: { size: { width: 11906, height: 16838 }, margin: { top: 1000, bottom: 1000, left: 1134, right: 1134 } } }, children }],
});
Packer.toBuffer(doc).then((b) => fs.writeFileSync('Mohamad_Amir_Izzat_Cover_Letter_AI_Engineer_Intern.docx', b));
