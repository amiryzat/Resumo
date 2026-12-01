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
  P('Application for an AI Developer Internship (15 March to 18 June 2027)', {}, { bold: true }),
  P('Dear Hiring Manager,'),
  body("I am writing to apply for an AI Developer internship with your company from 15 March to 18 June 2027. I am a final-year Computer Science student at UiTM Tapah, with a CGPA of 3.86. I have built applications around computer vision models and LLM APIs, and I have tested how models behave."),
  body("While building Awaero, a vision-based smart power system, I found in live testing that 2D pose estimation could not reliably classify posture in the test room. I switched to a hybrid design: pose estimation checks whether someone is there, and a vision-language model judges their posture. To choose the model, I compared Moondream and Qwen3-VL 4B through Ollama on the same frames. I labelled the frames and checked the wrong predictions and scores. I picked Moondream, which was much faster offline. The test only covered one person in one room, so it cannot show which model is better in general. I would test models for your team just as carefully."),
  body("I have also built features with the Gemini API. In a team project, I built the frontend and backend of an assignment planner. Students often get assignment details as informal messages in class chats. The planner’s chatbot turns a pasted message into a record with the task and due date, and the app can create quiz questions from uploaded study materials. I could use this experience on LLM features at your company."),
  body("ProxyGuard is a face recognition attendance system that uses pretrained models. After it matched the wrong person, I made the face matching stricter. A small test then showed fewer wrong matches, but the right person was rejected slightly more often. At your company, I would check what a change makes worse as well as what it improves."),
  body("I would be glad to talk about how I could help with your AI work. I have attached my resume. Thank you for your time, and I look forward to hearing from you."),
  line('Yours sincerely,'),
  P('', { spacing: { after: 240 } }),
  line('Mohamad Amir Izzat Bin Rosdi'),
];

const doc = new Document({
  styles: { default: { document: { run: { font: 'Times New Roman', size: 24, color: '000000' } } } },
  sections: [{ properties: { page: { size: { width: 11906, height: 16838 }, margin: { top: 1000, bottom: 1000, left: 1134, right: 1134 } } }, children }],
});
Packer.toBuffer(doc).then((b) => fs.writeFileSync('Mohamad_Amir_Izzat_Cover_Letter_AI_Developer_Intern.docx', b));
