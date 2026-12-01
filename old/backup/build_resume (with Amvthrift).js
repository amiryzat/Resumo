const fs=require('fs'),d=require('docx');
const {Document,Packer,Paragraph,TextRun,ExternalHyperlink,AlignmentType,LevelFormat,BorderStyle}=d;
const T=(t,o={})=>new TextRun({text:t,...o});
const P=(children,o={})=>new Paragraph({children:Array.isArray(children)?children:[children],...o});
// `node build_resume.js mit` is the short content in the MIT CAPD sample layout
const MIT=process.argv[2]==='mit';
const sec=t=>P(T(t,MIT?{}:{bold:true}),MIT?{style:'Heading1',border:{bottom:{style:BorderStyle.SINGLE,size:6,color:'000000',space:1}}}:{style:'Heading1'});
const out=[];
const link=(t,u)=>new ExternalHyperlink({link:u,children:[T(t)]});
if(MIT){
 out.push(P(T('Mohamad Amir Izzat Bin Rosdi',{bold:true,size:36,smallCaps:true}),{alignment:AlignmentType.CENTER}));
 const sep=()=>T(' | ',{size:23});
 out.push(P([T('Manjung, Perak',{size:23}),sep(),T('+6011-3165-2074',{size:23}),...[['amirmzat@gmail.com','mailto:amirmzat@gmail.com'],['linkedin.com/in/amiryzat','https://linkedin.com/in/amiryzat'],['github.com/amiryzat','https://github.com/amiryzat']].flatMap(([t,u])=>[sep(),new ExternalHyperlink({link:u,children:[T(t,{size:23})]})])],{alignment:AlignmentType.CENTER}));
}else{
out.push(P(T('MOHAMAD AMIR IZZAT BIN ROSDI',{bold:true,size:48}),{alignment:AlignmentType.CENTER,spacing:{after:0,line:240,lineRule:'auto'}}));
out.push(P([T('Manjung, Perak | +6011-3165-2074 | '),link('amirmzat@gmail.com','mailto:amirmzat@gmail.com'),T(' | '),link('linkedin.com/in/amiryzat','https://linkedin.com/in/amiryzat'),T(' | '),link('github.com/amiryzat','https://github.com/amiryzat')],
 {alignment:AlignmentType.CENTER,spacing:{after:60},border:{bottom:{style:BorderStyle.SINGLE,size:18,color:'1A1A1A',space:6}}}));
}
const bl=(runs,o={})=>P(typeof runs==='string'?T(runs):runs,{numbering:{reference:'b',level:0},keepLines:true,...o});
// entry: keeps heading and bullets together on one page
// MIT rows: left text, then right-aligned italic location or date
const RIGHT=11906-2*680;
const row=(left,right,o={})=>P(right?[...left,T('\t'),T(right,{italics:true})]:left,{keepNext:true,tabStops:[{type:'right',position:RIGHT}],...o});
const mitTitle=t=>{const [a,...r]=t.split(' | ');return r.length?[T(a,{bold:true}),T('; '+r.join(' | '))]:[T(a,{bold:true})];};
let first=true; // no blank gap straight under a section heading
const gap=()=>{const g=first?0:253;first=false;return {spacing:{before:g}};};
const entry=(title,sub,items)=>{
 if(MIT){out.push(row(mitTitle(title),'',gap()));if(sub) out.push(row([T(sub,{italics:true})],''));}
 else{out.push(P(T(title,{bold:true}),{keepNext:true,spacing:{before:100}}));
 if(sub) out.push(P(T(sub),{keepNext:true}));}
 items.forEach((x,i)=>out.push(bl(x,{keepNext:i<items.length-1})));};
// `node build_resume.js short` builds the short tech stack version
const SHORT=['short','mit'].includes(process.argv[2]);
const stack=(full,short)=>'Tech Stack: '+(SHORT?short:full);

out.push(sec('PROFESSIONAL PROFILE'));
out.push(P(T('Final-year Computer Science student (CGPA 3.92) at UiTM Tapah, seeking a Software Developer internship from 15 March to 18 June 2027. Builds web, mobile and computer vision systems using React, TypeScript, Python, Kotlin and Supabase. Placed 2nd in the Lindy AI Track at the Cursor x Anthropic Hackathon, and completed a six-month enterprise IT internship.')));

out.push(sec('EDUCATION'));
if(MIT){
 out.push(row([T('Universiti Teknologi MARA (UiTM) Tapah',{bold:true})],'Perak, Malaysia'));
 out.push(row([T('Bachelor of Computer Science (Hons.); CGPA: 3.92',{italics:true})],'Mar 2025 – Present'));
 out.push(row([T('Diploma in Computer Science; CGPA: 3.23',{italics:true})],'Oct 2022 – Feb 2025',{keepNext:false}));
}else{
entry('Universiti Teknologi MARA (UiTM) Tapah | Perak, Malaysia','Bachelor of Computer Science (Hons.) (Mar 2025 – Present) | CGPA: 3.92',[]);
entry('Universiti Teknologi MARA (UiTM) Tapah | Perak, Malaysia','Diploma in Computer Science (Oct 2022 – Feb 2025) | CGPA: 3.23',[]);
}

out.push(sec('TECHNICAL SKILLS'));
[['Languages: ','TypeScript, JavaScript, Python, Kotlin, C++, SQL, HTML, CSS'],
['Frontend & Mobile: ','React, React Native, Expo, Vite, Tailwind CSS, Android Studio'],
['Backend, Databases & Cloud: ','Flask, Supabase (PostgreSQL, Auth, Row Level Security, Edge Functions), Firebase (Authentication, Realtime Database), REST APIs, JSON, Vercel'],
['AI & Computer Vision: ','OpenCV, MediaPipe, face_recognition, Ollama (Moondream, Qwen3-VL), NumPy, Pandas, Gemini API'],
['Developer Tools & Hardware: ','Git, GitHub, Arduino Uno'],
['Spoken Languages: ','Malay (native), English (proficient), Chinese (basic)']].forEach(([a,b])=>out.push(bl([T(a,{bold:true,italics:!MIT}),T(b)])));

out.push(sec('SOFTWARE & TECHNICAL PROJECTS'));
first=true;
entry('Awaero | Context-Aware Vision-Based Smart Power System','Sole Developer (Final-Year Project)',[
'Built a locally run system that detects room activity through a camera and switches Arduino-based simulated appliances, with a Python API server, React web dashboard and React Native iOS app.',
'Designed a hybrid approach in which pose estimation detects presence and a vision-language model judges posture, after live testing showed 2D pose could not classify posture reliably.',
'Compared Moondream and Qwen3-VL 4B for room-activity recognition on 40 frames from one room; selected Moondream, which scored similarly (39/40 vs 37/40) and was about 7x faster offline with a shared prompt.',
'Cut the configured empty-room delay from 68 s to 18 s by shortening the person-confirmation window, after prompt tuning improved person detection.',
'Ran model inference on a background thread with downscaled frames, and added hand-gesture controls for manual override.',
'Built a ground-truth trial recorder to score live decisions; fixed a metric bug that would have inflated activation-reduction results, and added a test.',
stack('Python, TypeScript, C++ (Arduino), React, React Native, Expo, OpenCV, MediaPipe, Ollama.','Python, TypeScript, C++ (Arduino), React, React Native, OpenCV, MediaPipe, Ollama.')]);

entry('ProxyGuard | Liveness-Aware Face Recognition Attendance System','Sole Developer for a 3-Member University Group Project',[
'Built Flask student check-in and lecturer dashboard applications sharing one face recognition and liveness engine, using pretrained models.',
'Implemented blink detection, randomized head-movement challenges, identity continuity checks and multi-face detection to deter proxy attendance.',
'In a leave-one-out test on 41 photos of 4 people, stricter matching thresholds cut false accepts from 13/41 to 1/41 trials, while false rejects rose from 1/40 to 2/40.',
'Developed a lecturer review workflow with verification snapshots, search, filtering, CSV export and rule-based recommendations.',
stack('Python, Flask, OpenCV, face_recognition, dlib, MediaPipe, Pandas, JavaScript, HTML, CSS.','Python, Flask, OpenCV, face_recognition, dlib, MediaPipe.')]);

entry('PS Tapah | Personal-Shopper Ordering Web App','Full-Stack Developer (Personal Project)',[
'Built and deployed an ordering web app on Vercel, designed for a personal-shopper delivery workflow, with phone validation, searchable shop selection, database-backed service fees and real-time open/close control.',
'Restricted reading and updating of order records to the operator using Supabase Auth and PostgreSQL Row Level Security.',
'Built an operator dashboard with controlled order-status progression, a food-payment check before pickup, pre-filled WhatsApp customer updates and non-blocking Telegram alerts via Supabase Edge Functions.',
stack('React, Vite, JavaScript/TypeScript, Tailwind CSS, Supabase, Vercel.','React, Vite, Tailwind CSS, Supabase, Vercel.')]);

entry('Amvthrift | Inventory & Sales Management Web App','Full-Stack Developer (Personal Project)',[
'Built a web app to track inventory for personal use in AMVTHRIFT, with features for timed sales drops, sales logging and profit-and-loss analytics.',
'Implemented per-user data isolation using user_id ownership, SQL migrations and PostgreSQL Row Level Security policies.',
'Refactored about 1,400 lines of vanilla JavaScript into modular React components and reusable hooks using feature-branch Git workflows.',
stack('JavaScript, React, Vite, Supabase (PostgreSQL, Auth, RLS), SQL, Git/GitHub.','JavaScript, React, Vite, Supabase, SQL.')]);

entry('CampusGO | Student Job Marketplace Android App','Backend Developer & UI Enhancement (4-Member Team)',[
'Developed backend logic for job creation, acceptance, progress tracking and completion in an app connecting UiTM students for small jobs.',
'Implemented Firebase Authentication, Realtime Database synchronization and in-app messaging between job posters and workers.',
'Built a simulated wallet with transaction records, integrated Google Maps job markers and contributed UI improvements.',
stack('Kotlin, Android Studio, Firebase (Auth, Realtime Database), XML, ViewBinding, Google Maps API.','Kotlin, Android Studio, Firebase, Google Maps API.')]);

out.push(sec('WORK EXPERIENCE'));
first=true;
const job=(title,sub,[org,place,role,dates],items)=>{
 if(!MIT) return entry(title,sub,items);
 out.push(row([T(org,{bold:true})],place,gap()));
 out.push(row([T(role,{italics:true})],dates));
 items.forEach((x,i)=>out.push(bl(x,{keepNext:i<items.length-1})));};
job('System Engineer Intern | Beyond2U Sdn Bhd | Cheras, Selangor','Sep 2024 – Feb 2025',['Beyond2U Sdn Bhd','Cheras, Selangor','System Engineer Intern','Sep 2024 – Feb 2025'],[
'Supported enterprise endpoint deployments for AmBank, RHB Bank and TNB, including imaging of 100 AmBank laptops and 300 TNB laptops with standard operating environments (SOEs).',
'Configured BIOS security, BitLocker, CrowdStrike, Forcepoint, domain joins, network drives, printers and user profiles, and migrated user data using WinPE and external storage.',
'Resolved on-site hardware, OS and application faults, including failed large-profile transfers, corrupted Outlook data and undetected RAM, closing tickets with signed Customer Service Reports.']);
job('Founder and Owner | AMVTHRIFT','Self-Employed | Jan 2024 – Present',['AMVTHRIFT','','Founder and Owner; Self-Employed','Jan 2024 – Present'],[
'Manage end-to-end inventory tracking, order fulfillment and nationwide shipping for an online thrift store.']);

out.push(sec('HACKATHONS & COMPETITIONS'));
const h=(a,b)=>[T(a,{bold:true}),T(b)];
const hk=[
h('Cursor x Anthropic Hackathon, Kuala Lumpur (Dec 2025): ','2nd Place, Lindy AI Track. In a 3-member team, built a drag-and-drop 3D cargo-hold view in Lindy AI and a phone-camera prototype for AI-assisted luggage size estimates.'),
h('TNG Digital FINHACK 2026, Kuala Lumpur (Apr 2026): ',"In a 4-member team, built a simplified Touch 'n Go concept for elderly and low-digital-literacy users. Designed the UI and workflow in Figma and coded the React web and React Native (Expo) versions."),
h('Vibeathon by Lovable, AWS Kuala Lumpur (May 2026): ','Built a patient triage app on Lovable (organiser requirement) with Supabase login, a Gemini symptom chatbot and nearby clinic and hospital search.'),
h('Program Jaguh Keusahawanan Nasional Siri 4/2026, UiTM Seri Iskandar (May 2026): ','In a team project, built the frontend and backend of a React assignment planner that uses Gemini to turn class chat messages into tasks and create quizzes.'),
h('TAMING iCTFF8, 8th UiTM Capture The Flag Competition (Jan 2026): ','Solved cybersecurity challenges with teammates to find hidden flags.')];
hk.forEach((x,i)=>out.push(bl(x,{keepNext:i<hk.length-1})));

out.push(sec('CERTIFICATIONS'));
const certs=[
h('Agentic AI Security Certificate: ','TryHackMe (Nov 2026 – Nov 2029 | Credential ID: THM-ZBAZER0HSB)'),
h('AI Security Certificate: ','TryHackMe (Nov 2026 – Nov 2029 | Credential ID: THM-QZGD6DC5MI)'),
h('Competition & Hackathon Certificates: ','Cursor x Anthropic (Dec 2025); participation in TAMING iCTFF8 (Jan 2026), TNG Digital FINHACK (Apr 2026) and Jaguh Keusahawanan Siri 4 (May 2026)')];
certs.forEach((x,i)=>out.push(bl(x,{keepNext:i<certs.length-1})));

const base=MIT?{run:{font:'Times New Roman',size:22,color:'000000'},paragraph:{spacing:{line:240,lineRule:'auto',after:0}}}
 :{run:{font:'Inter',size:18,color:'1A1A1A'},paragraph:{spacing:{line:264,lineRule:'auto',after:0}}};
const h1=MIT?{run:{font:'Times New Roman',size:26,color:'000000'},paragraph:{spacing:{before:280,after:60},keepNext:true}}
 :{run:{font:'Inter',size:18,bold:true,color:'1A1A1A'},paragraph:{spacing:{before:180,after:60},keepNext:true}};
const doc=new Document({
 styles:{default:{document:base,heading1:h1}},
 numbering:{config:[{reference:'b',levels:[{level:0,format:LevelFormat.BULLET,text:'•',alignment:AlignmentType.LEFT,style:{paragraph:{indent:MIT?{left:284,hanging:284}:{left:320,hanging:200}}}}]}]},
 sections:[{properties:{page:{size:{width:11906,height:16838},margin:MIT?{left:680,right:680,top:680,bottom:620}:{left:700,right:700,top:620,bottom:620}}},children:out}]});
Packer.toBuffer(doc).then(b=>fs.writeFileSync(MIT?'Resume MITified.docx':SHORT?'Resume Revised Shorten.docx':'Mohamad_Amir_Izzat_Resume_Software_Developer_Intern.docx',b));
