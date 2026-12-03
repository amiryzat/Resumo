# Resume writing guide (based on the MIT version)

Use this to write a resume for another role. Part A is how to write it, Part B is the layout,
Part C is the current Software Developer resume to start from (text as of 28 Nov 2026).

**Facts come from `../profile.md`** (Part 2 wins over Part 1). This guide is not a source of
new facts. This file has contact details. Do not share it publicly.

## A. How to tailor for a new role

### Steps
1. Get the job description. List its required skills and main duties.
2. Match each one to real evidence in `profile.md`. If there is none, leave it out or ask me.
3. Work in a new `Role/<role>/` folder. Do not change a saved role unless I ask.
   `Role/ai-engineer/` is a worked example.
4. Adjust, in this order: profile, skills order, project choice and order, bullets,
   hackathons, certifications.
5. Export to PDF, check every page, and recheck any manual line breaks.

### What to change per section
| Section | How to tailor |
|---|---|
| Profile | About 3 lines: degree and CGPA, what I build, main tools for this role, strongest result, role and internship dates (15 March to 18 June 2027). Do not retell projects. |
| Technical Skills | Put the most relevant group and tools first. List only tools I can explain. |
| Projects | Most relevant first. Drop one that overlaps or adds little. Other facts and unused projects are in `profile.md`. |
| Project line | My role, then about 4 to 8 main tools: `Role \| Tools`. No project team labels. |
| Bullets | Start with an action verb. What I built, how, and why it mattered. |
| Work Experience | Current job first. Within each job, lead with duties closest to the role. |
| Hackathons | Newest first. Short entries. Keep team size and my own part. |
| Certifications | No entry that repeats the Hackathons section. |

### Writing rules
- Never invent experience, users, technologies, results or team roles. Ask me.
- Never use em dashes. No first person in bullets. Plain wording.
- No empty claims such as "passionate" or "strong data integrity".
- Use numbers only if I can explain how they were measured. State the test size.
- Say "Software Developer", not "Software Engineer", for the role I want.
- Replies to me should be short and plain.

### Facts to respect
- **PS Tapah:** never used, no orders. No claims of live users or replacing WhatsApp ordering.
  The project is dropped.
- **Amvthrift app:** only I use it. Claim no benefit. Currently one line under AMVTHRIFT.
- **ProxyGuard:** 3-person group, I did the development alone. Say it was a group project
  in interviews.
- **CampusGO:** 4-person team, my part was backend and UI. Realtime Database, not Firestore.
- **Awaero:** appliances are simulated. Do not add back the 68 s to 18 s bullet.
- **Lindy track:** 2nd place, written as "1st Runner-Up". Team of 3.
- **Jaguh:** team project; I did all of the frontend and backend.
- **Vibeathon:** I built it; a friend helped a little. Lovable was an organiser requirement.
- **PHP and MySQL:** basic fundamentals. The car rental project stays off the resume.
- **Beyond2U:** do not show the laptop counts.
- **AI work:** pretrained and existing models only. No evidence of model training or
  fine-tuning, PyTorch, TensorFlow or RAG.

### Check before sending
- The PS Tapah access-restriction bullet is **untested**. I asked to keep it. A safer
  wording is "Configured Supabase Auth and PostgreSQL Row Level Security policies for
  operator access to order records."
- The ProxyGuard numbers come from a small still-photo test with no separate test set.
  Keep them only if I can explain them.
- **OpenAI API** is in the skills at my request, but no project using it has been named.
  Be ready to explain it, or remove it.
- No References section. Dr. Zaaba has not been asked yet; ask permission before sharing
  their contact details.
- No expected graduation date is shown.

## B. Layout

| Item | Setting |
|---|---|
| Page | A4, 2 pages, no project split across pages |
| Margins | Left and right 34 pt, top 34 pt, bottom 31 pt |
| Font | Times New Roman, black, single line spacing |
| Name | 22 pt, bold, small capitals, centered |
| Contact line | 11.5 pt, centered, `\|` separators. Always clickable: email as `mailto:`, LinkedIn and GitHub as `https://` links. Check the links in the exported PDF |
| Section heading | 12 pt, capitals, not bold, thin 0.75 pt line below, 14 pt before, 3 pt after |
| Body | 11 pt, left-aligned |
| Between entries | About one blank line (12.7 pt), none directly under a heading |
| Bullets | Round, flush with the left margin, text indented 14 pt, no extra gap |
| Education and work | Bold organisation left, italic location right. Next line italic degree or role left, dates right |
| Project title | Bold name, then `\|` and a regular description. Role and tools line in italic |
| Skills | Bulleted groups with bold labels |

- Section order: Profile, Education, Technical Skills, Projects, Work Experience,
  Hackathons & Competitions, Certifications.
- If it runs past 2 pages, cut words or an entry. Do not shrink the font or squeeze spacing.
- Keep hyphenated words from splitting across lines, so copied PDF text keeps the hyphen.
- Build the saved resume inside `Role/software-developer/` with
  `NODE_PATH="../../project-files/node_modules" node build_resume.js mit`, then export with
  the "PDF export" rules in `../CLAUDE.md` (the export script). Check every page.
- To keep a term on one line, use a non-breaking space (as in "OpenAI API").

## C. Current Software Developer resume

**Mohamad Amir Izzat Bin Rosdi** (small capitals)

Manjung, Perak \| +6011-3165-2074 \| <amirmzat@gmail.com> \| [linkedin.com/in/amiryzat](https://linkedin.com/in/amiryzat) \| [github.com/amiryzat](https://github.com/amiryzat)

### PROFESSIONAL PROFILE

Final-year Computer Science student (CGPA 3.86) at UiTM Tapah who builds full-stack web applications, mobile apps and computer vision systems using Python, TypeScript, React and Kotlin. 1st Runner-Up, Lindy AI Track at the Cursor x Anthropic Hackathon. Seeking a Software Developer internship from **15 March to 18 June 2027**.

### EDUCATION

**Universiti Teknologi MARA (UiTM) Tapah** *Perak, Malaysia*

*Bachelor of Computer Science (Hons.); CGPA: 3.86* *Mar 2025 – Present*

*Diploma in Computer Science; CGPA: 3.23* *Oct 2022 – Feb 2025*

### TECHNICAL SKILLS

- **Languages:** TypeScript, JavaScript, Python, PHP, Kotlin, C++, SQL, HTML, CSS
- **Frontend & Mobile:** React, React Native, Expo, Vite, Tailwind CSS, Android Studio
- **Backend, Databases & Cloud:** Flask, Supabase (PostgreSQL, Auth, Row Level Security, Edge Functions), Firebase (Authentication, Realtime Database), MySQL, REST APIs, JSON, Vercel
- **AI & Computer Vision:** OpenCV, MediaPipe, face_recognition, Ollama, NumPy, Pandas, Gemini API, OpenAI API
- **Tools & Hardware:** Git, GitHub, Excel, Lovable, Arduino Uno, BitLocker, CrowdStrike, WinPE
- **Spoken Languages:** Malay (native), English (proficient), Chinese (basic)

### SOFTWARE & TECHNICAL PROJECTS

**Awaero** \| Context-Aware Vision-Based Smart Power System

*Sole Developer \| Python, TypeScript, C++ (Arduino), React, React Native, OpenCV, MediaPipe, Ollama*

- Built a locally run system that detects room activity through a camera and switches Arduino-based simulated appliances, with a Python API server, React web dashboard and React Native iOS app.
- Designed a hybrid approach in which pose estimation detects presence and a vision-language model judges posture, after live testing showed 2D pose could not classify posture reliably.
- Compared Moondream and Qwen3-VL 4B for room-activity recognition and selected Moondream, which was much faster in offline tests.
- Ran model inference on a background thread with downscaled frames, and added hand-gesture controls for manual override.
- Built a ground-truth trial recorder to score live decisions; fixed a metric bug that would have inflated activation-reduction results, and added a test.

**ProxyGuard** \| Liveness-Aware Face Recognition Attendance System

*Full-Stack Developer \| Python, Flask, OpenCV, face_recognition, dlib, MediaPipe*

- Built Flask student check-in and lecturer dashboard applications sharing one face recognition and liveness engine, using pretrained models.
- Implemented blink detection, randomized head-movement challenges, identity continuity checks and multi-face detection to deter proxy attendance.
- In a leave-one-out test on 41 photos of 4 people, stricter matching thresholds cut false accepts from 13/41 to 1/41 trials, while false rejects rose from 1/40 to 2/40.
- Developed a lecturer review workflow with verification snapshots, search, filtering, CSV export and rule-based recommendations.

**PS Tapah** \| Personal-Shopper Ordering Web App

*Full-Stack Developer \| React, Vite, Tailwind CSS, Supabase, Telegram Bot API, Vercel*

- Built and deployed an ordering web app on Vercel, designed for a personal-shopper delivery workflow, with phone validation, searchable shop selection, database-backed service fees and real-time open/close control.
- Restricted reading and updating of order records to the operator using Supabase Auth and PostgreSQL Row Level Security.
- Built an operator dashboard with controlled order-status progression, manual payment confirmation, pre-filled WhatsApp customer updates and non-blocking Telegram alerts via Supabase Edge Functions.

**CampusGO** \| Student Job Marketplace Android App

*Backend Developer & UI Enhancement \| Kotlin, Android Studio, Firebase, Google Maps API*

- Developed backend logic for job creation, acceptance, progress tracking and completion in an app connecting UiTM students for small jobs.
- Implemented Firebase Authentication, Realtime Database synchronization and in-app messaging between job posters and workers.
- Built a simulated wallet with transaction records, integrated Google Maps job markers and contributed UI improvements.

### WORK EXPERIENCE

**AMVTHRIFT**

*Founder and Owner, Self-Employed* *Jan 2024 – Present*

- Manage end-to-end inventory tracking, order fulfillment and nationwide shipping for an online thrift store.
- Built a React and Supabase web app for personal inventory tracking, with sales and profit-and-loss features.

**Beyond2U Sdn Bhd** *Cheras, Selangor*

*System Engineer Intern* *Sep 2024 – Feb 2025*

- Supported enterprise endpoint deployments for AmBank, RHB Bank and TNB, including imaging AmBank and TNB laptops with standard operating environments (SOEs).
- Configured BIOS security, BitLocker, CrowdStrike, Forcepoint, domain joins, network drives, printers and user profiles, and migrated user data using WinPE and external storage.
- Resolved on-site hardware, OS and application faults, including failed large-profile transfers, corrupted Outlook data and undetected RAM, closing tickets with signed Customer Service Reports.

### HACKATHONS & COMPETITIONS

- **Vibeathon by Lovable, AWS Kuala Lumpur (May 2026):** Built a patient triage app on Lovable (organiser requirement) with Supabase login, a Gemini symptom chatbot and nearby clinic and hospital search.
- **Program Jaguh Keusahawanan Nasional Siri 4/2026, UiTM Seri Iskandar (May 2026):** In a team project, built the frontend and backend of a React assignment planner that uses Gemini to turn class chat messages into tasks and create quizzes.
- **TNG Digital FINHACK 2026, Kuala Lumpur (Apr 2026):** In a 4-member team, built a simplified Touch 'n Go concept for elderly and low-digital-literacy users. Designed the UI and workflow in Figma and coded the React web and React Native (Expo) versions.
- **TAMING iCTFF8, 8th UiTM Capture The Flag Competition (Jan 2026):** Solved cybersecurity challenges with teammates to find hidden flags.
- **Cursor x Anthropic Hackathon, Kuala Lumpur (Dec 2025):** 1st Runner-Up, Lindy AI Track. In a 3-member team, built a drag-and-drop 3D cargo-hold view in Lindy AI and a phone-camera prototype for AI-assisted luggage size estimates.

### CERTIFICATIONS

- **Jr Penetration Tester Certificate:** TryHackMe (Dec 2026 – Dec 2029 \| Credential ID: THM-D85J0AG0CY)
- **Agentic AI Security Certificate:** TryHackMe (Nov 2026 – Nov 2029 \| Credential ID: THM-ZBAZER0HSB)
- **AI Security Certificate:** TryHackMe (Nov 2026 – Nov 2029 \| Credential ID: THM-QZGD6DC5MI)

