> **How to use this file**
> - **Part 1** is an exact copy of the wording in `additional Info.pdf` (the certificates table is reformatted). It is left unedited, so some of it is outdated.
> - **Part 2** has newer information and corrections. **Where the two conflict, Part 2 wins.** This affects PS Tapah (never used), the Awaero 68 s claim, and the "Winner of the Lindy track" wording.
> - This file contains phone numbers and referee contact details. Do not share it publicly.

---

# Part 1: Copy of `additional Info.pdf`

# Mohamad Amir Izzat Bin Rosdi

Profile, Projects and Achievements

Phone: +6011-3165-2074 | Email: amirmzat@gmail.com

LinkedIn: www.linkedin.com/in/amiryzat | GitHub: https://github.com/amiryzat

Bachelor of Computer Science (Hons.) student at Universiti Teknologi MARA (UiTM) Tapah.

## Education

### Universiti Teknologi MARA (UiTM) Tapah

Bachelor of Computer Science (Hons.), March 2025 – Present

CGPA: 3.92

GPA (latest semester): 3.86

### Universiti Teknologi MARA (UiTM) Tapah

Diploma in Computer Science, October 2022 – February 2025

CGPA: 3.23

GPA (final semester): 3.37

## Work Experience

### 1. Founder and Owner, AMVTHRIFT (January 2024 – Present)

Self-employed | Instagram thrift store | 2 years 11 months

- Founded and managed a thrift store page on Instagram, overseeing end-to-end operations including inventory procurement, sales and logistics.
- Handled nationwide shipping and logistics, ensuring that all packages were packed correctly and delivered to customers on time.

### 2. Sandwich Artist, Subway (October 2026)

1 month

- Prepared made-to-order sandwiches and delivered attentive customer service.
- Supported back-of-house kitchen operations, including raw material preparation.

### 3. System Engineer Intern, Beyond2U Sdn Bhd (September 2024 – February 2025)

Cheras, Selangor | 6 months of industrial training | Clients: AmBank, RHB Bank, TNB

- Part of the on-site deployment team of an IT services company, travelling daily to client sites including AmBank head office buildings and branches, RHB Bangi and TNB Platinum.
- Deployed and configured enterprise-grade PCs and laptops for new and existing employees. Each device was set up with BIOS security (Secure Boot, security chip, admin password), network whitelisting, security software (CrowdStrike, BitLocker, Forcepoint), required applications, domain join, Ethernet and Wi-Fi configuration, user account, email, mapped network drives and printers.
- Migrated user profiles, local files, Outlook PST files and settings from old machines to new ones using network sharing, WinPE with external SSDs and hard drives, with zero data loss.
- Reimaged laptops in bulk with company-standard images: 100 laptops with the AmBank SOE and 300 laptops with the TNB SOE.
- Replaced 11 user laptops in a single AmBank deployment, and set up 10 desktop PCs for one department.
- Carried out desktop RAM upgrades and Windows 11 reimaging, verifying each upgrade before user sign-off.
- Formatted and wiped old PCs and laptops following client procedures, including a PC disposal job at RHB Bangi where hard disks were removed and the machines handed back to the client’s IT team.
- Troubleshot problems on site, including a data transfer that crashed on a very large user profile, a corrupted Outlook file after an SSD fault, an undetected RAM module, and application installation errors.
- Worked with users, client IT teams and the deployment team lead, and documented every job. Each task was closed with the user’s sign-off on the Customer Service Report (CSR) and checklist.

Tools used: Windows 11 SOE imaging, Ventoy, WinPE, BitLocker, CrowdStrike, Forcepoint, Citrix, Outlook, domain and OU configuration.

### 4. Kitchen Crew, McDonald’s (June 2023 – October 2023)

5 months

- Prepared and served food and beverages according to company standards and customer requests.
- Worked with team members to keep operations running smoothly and service on time during peak hours.
- Assisted with inventory management, restocking supplies and monitoring food quality.

## Projects

### 1. Awaero: Context-Aware Vision-Based Smart Power Management System (Final Year Project, Computer Science, UiTM)

Role: Sole Developer and System Architect (individual project, no group) | Supervisor: Ts Dr. Zaaba

Tech stack:

Languages: Python 3.12, TypeScript, C++ (Arduino)

Computer vision and AI: MediaPipe (pose and hands), OpenCV, NumPy, Ollama running Moondream and Qwen3-VL

Hardware: Arduino Uno, PySerial, I2C LCD and SH1106 OLED (U8g2, LiquidCrystal_I2C), arduino-cli, iPhone 12 as camera (Continuity Camera)

Backend: Python standard-library HTTP server with a JSON API, CSV logging, macOS launchd service

Frontend: React 19, Vite, TypeScript (web dashboard)

Mobile: React Native 0.88, Expo 58, Expo Router (iOS app)

Other: Blender Python scripting (3D room model), Git/GitHub

Overview: Developed, as the sole owner of an individual project, a locally run system that watches a room through a camera, classifies the occupant’s activity (sitting, standing, lying or room empty) and automatically switches simulated appliances to match. Hand gestures give the user manual override. The goal is to reduce unnecessary appliance activation without any cloud dependency. I made the architecture and technical decisions, built and wired the system, and ran all testing and evaluation.

Responsibilities and contributions:

- Designed a 5-layer pipeline: perception, pre-processing and mode selection, inference, decision, and hardware actuation.
- Compared pose estimation against vision-language models (VLMs) in live testing. Built a hybrid in which pose detects presence and the VLM judges posture, because 2D pose could not reliably classify posture in the test room.
- Ran a controlled comparison of Moondream and Qwen3-VL on 40 labelled frames: 97.5% vs 92.5% accuracy and 1.9 s vs 12.9 s mean latency. Selected Moondream.
- Tuned the VLM prompt, which raised detection of a person lying down from 1/12 to 12/12, with no false detections across 41 empty frames.
- Reduced leave-detection time from 68 s to 10–18 s and live VLM latency to about 1.9 s, using background-thread inference, frame downscaling and pose on every second frame.
- Implemented gesture-based mode switching, posture debouncing and sticky per-appliance overrides.
- Wired and debugged the Arduino hardware and wrote its firmware. Resolved an I2C library conflict by moving the OLED to software I2C.
- Wrote the Python API server, and built the React web dashboard and the React Native iOS app. Installed the app on a physical iPhone, where it shows live state, camera feed, statistics and trial results.
- Built a Trials recorder that scores the system’s live decisions against ground truth declared by the operator, and used it to measure accuracy before and after fixes.
- Found and fixed a metric bug that would have inflated the activation-reduction result, and added a test.

Key highlight: An evidence-driven fusion design (pose for presence, VLM for posture) with measured accuracy and latency. The system was validated through live trials, not just built.

### 2. ProxyGuard: Liveness-Aware Face Recognition System for Proxy Attendance Detection

Role: Full-Stack Developer

Tech stack: Python, Flask, OpenCV, face_recognition, dlib, MediaPipe Face Mesh, HTML, CSS, JavaScript, CSV

Overview: Developed a face recognition attendance system designed to detect proxy attendance by combining facial recognition with liveness detection. The system verifies student identities through face matching, eye-blink detection and randomized head movements before recording attendance. The system was tested, and the code is kept in a Git repository.

Responsibilities and contributions:

- Designed and developed the entire system, including backend logic and web interfaces.
- Implemented facial recognition using OpenCV, face_recognition and dlib.
- Developed liveness detection using MediaPipe Face Mesh, eye-blink detection and randomized head movement challenges.
- Built a Flask-based student attendance check-in interface and lecturer dashboard.
- Implemented attendance records, snapshot management, search, filtering and CSV export.
- Developed attendance analytics and a rule-based lecturer assistant for reviewing attendance results.

Key highlight: Combined facial recognition and multi-step liveness verification to reduce the risk of proxy attendance and improve attendance verification reliability.

### 3. CampusGO: Student Job Marketplace Android Application

Role: Backend Developer and UI Enhancement

Tools: Kotlin, Android Studio, Firebase Authentication, Firebase Realtime Database, XML, ViewBinding, Google Maps API

Overview: Developed a native Android application that connects UiTM students through a student-to-student job marketplace. Students can post small jobs, and other students can accept those tasks and earn money once the work is completed. Each job moves through a clear lifecycle of posting, acceptance, progress tracking and completion confirmation, supported by real-time data synchronization, in-app messaging between the job poster and the worker, a map of available jobs and a digital wallet for payments.

Responsibilities and contributions:

- Managed the Firebase Realtime Database, including user profiles, job listings, chat messages, wallet records and transaction records.
- Implemented Firebase Authentication and real-time data synchronization, so newly posted jobs and application updates appear instantly for users.
- Developed the backend logic for job creation, job acceptance, job progress tracking and completion confirmation.
- Implemented real-time in-app messaging between job posters and workers.
- Developed a simulated digital wallet system with top-ups, payment processing, transaction records and cash-outs.
- Integrated the Google Maps API to display available jobs as interactive map markers.
- Contributed to Android UI enhancements and to the frontend-backend integration.

Key highlight: Responsible primarily for backend development, Firebase database management, real-time application functionality and UI improvements.

Note: The payment functionality is simulated and does not involve actual bank verification or financial transactions.

### 4. PS Tapah: Personal-Shopper Ordering Web App (Live Production)

Role: Full-Stack Developer

Tech stack: React 19, Vite 8, React Router 7, Tailwind CSS 4, Supabase (PostgreSQL, real-time subscriptions, Auth, Deno Edge Functions), Vercel, Telegram notifications, WhatsApp links

Overview: Built for my own personal use, a live production web app for my personal-shopper (PS) delivery service at UiTM Tapah, where I ride a motorcycle to nearby shops and deliver food to students’ hostel rooms. The app replaces WhatsApp-based order taking: customers order without an account, and I manage every order from a PIN-protected operator dashboard.

Responsibilities and contributions:

- Built the customer order form with phone number validation, a searchable shop picker grouped by area, and a live service fee looked up from the database.
- Implemented real-time open/close control, so the order form switches to a closed screen as soon as the operator turns the service off.
- Added instant Telegram notifications for new orders through a Supabase Edge Function, without blocking the customer if a notification fails.
- Built the confirmation page with the TNG payment QR code, a copyable account number and a pre-filled WhatsApp button for sending the payment screenshot.
- Secured the operator dashboard with a server-side 4-digit PIN check that signs in through Supabase Auth, and used row-level security so that only the operator can read and update orders.
- Built the operator dashboard with a live order list and a one-way order status workflow (awaiting payment, confirmed, at shop, picked up, delivered), where each step opens a pre-filled WhatsApp message to the customer.
- Implemented a prepay flow where the operator enters the real food price and the order can only be marked picked up after the food payment is confirmed.

Key highlight: A live production app built for my own personal-shopper service, replacing WhatsApp-based order taking for real student customers, with real-time updates, server-side authentication and a controlled order and payment workflow.

### 5. Amvthrift: Inventory and Sales Management Web App for Thrift Resellers

Role: Full-Stack Developer (sole developer: frontend, database and authentication) | Personal project related to my thrift business, AMVTHRIFT

Tech stack: JavaScript, React 19, Vite 8, Supabase (PostgreSQL, Auth, Row Level Security, REST API), supabase-js, SQL migrations (Supabase CLI), CSS, Git/GitHub

Overview: Built a multi-user web application that helps thrift resellers track inventory, record sales and measure profit. Each seller signs in to their own account and sees only their own data. Sellers can also schedule timed “sales drops” (selling events), assign items to them and review profit and loss per drop.

Responsibilities and contributions:

- Built the React and Vite frontend with four main pages (Inventory, Sold, Sales and Sales Overview), plus sign-in, sign-up and profile pages.
- Implemented authentication with Supabase Auth, including email and password sign-in, session handling, protected app access and a sign-out confirmation.
- Designed the multi-user data model by adding per-user ownership (user_id) to the items, sales drops and sales items tables, and enforced Row Level Security policies so each user can only access their own records. Wrote and applied SQL migrations to move existing data into the new structure.
- Built inventory management with add, edit, delete, debounced search, sorting and mark-as-sold, and a Sold page with pagination, category tabs, sorting and revert-to-inventory.
- Built sales drop management: creating and scheduling drops with a custom time picker, adding and removing items, and viewing progress and profit and loss analytics for each drop.
- Converted the original vanilla JavaScript application (about 1,400 lines) to React, using component-based architecture, React Context for shared state and reusable hooks.
- Used a feature-branch Git workflow and maintained project documentation covering architecture, schema, decisions and changelog.

Key highlight: Per-user data isolation using Supabase Row Level Security, so every seller’s inventory and sales data stays private within a single shared application.

## Hackathons and Competitions

### 1. Vibeathon by Lovable, AWS Kuala Lumpur (24 May 2026)

Project: AI Patient Triage Web App

Tools: Lovable, Supabase (database and authentication), Gemini API (chatbot), Google Maps API, user location

Overview: Built an AI-powered patient triage website entirely on Lovable, as required by the organiser. Users log in to a personal account and describe their pain to an AI chatbot. The chatbot asks about the pain, assesses how serious it is and gives advice and suggestions. When the pain seems serious enough to need medical care, the app uses the user’s location and the Google Maps API to show the nearest hospitals and clinics, so the user can get help quickly.

Responsibilities and contributions:

- Built the entire web app inside the Lovable platform, as required by the organiser.
- Implemented user login and authentication, and stored user information in Supabase.
- Integrated an AI pain assessment chatbot using the Gemini API, which takes in the user’s pain and responds with an assessment, advice and suggestions.
- Integrated the Google Maps API so that, when the pain seems to be quite bad, the app finds the user’s location and displays the nearest hospitals and clinics.

Key highlight: Combines AI-based symptom assessment with location-based hospital and clinic recommendations in a single app, built within the hackathon on the Lovable platform.

### 2. Program Jaguh Keusahawanan Nasional Siri 4/2026 (Protege), UiTM Seri Iskandar (16–17 May 2026)

Project: AI-Powered Student Assignment Tracker and Planner (web app)

Tools: React, JavaScript, HTML, CSS, Gemini API (LLM chatbot and quiz generation)

Overview: Developed, with a team, a React web application that helps students plan their time and manage assignments so that none are missed. Students often receive assignment details as informal messages in class group chats. The app uses a Gemini API chatbot to turn those messages into structured assignment records on a dashboard, then helps the student track, prioritise and prepare for them. The same dashboard includes an AI quiz generator for test revision. The team planned to expand the app to a wider range of age groups beyond university students.

Responsibilities and contributions:

- Developed the React web application as a team, covering the assignment tracker, the planner and the dashboard.
- Integrated an AI chatbot using the Gemini API. The student pastes a message from a class group, and the chatbot summarizes the conversation, extracts the assignment details, such as the task and its due date, and adds the assignment to the dashboard automatically.
- Built the interactive assignment dashboard with three tabs: Ongoing, Completed and Near Due Date. Assignments generated by the AI, or added manually by the student, can be dragged and dropped between tabs.
- Implemented an automated priority rule that checks each due date against the current date and moves any assignment that is on or near its due date to a priority list.
- Built an AI quiz generator that lets the student upload study materials and uses the Gemini API to generate objective questions from them, to help with an upcoming test.

Key highlight: Combines AI-powered assignment capture from group chat messages, automated deadline prioritisation and an AI quiz generator in a single student dashboard.

### 3. TNG Digital FINHACK 2026, Kuala Lumpur (25–26 April 2026)

Project: Simplified TNG app for elderly and low digital literacy users (iOS mobile app concept)

Team: 4 members | Role: Developer, UI Designer and App Workflow Designer

Tools: React Native with Expo (iOS app), Expo Go (live demo on an iPhone), React (web version), JavaScript, Figma (UI design and app workflow)

Overview: Built, with a four-member team, an iOS mobile app concept based on the TNG app, designed for elderly users and users with low digital literacy. The standard TNG app offers many features and menus, so the concept is an elderly mode that users can activate inside the TNG app. It strips the experience down to the main features that all users need, such as transferring money and topping up, behind a simplified UI and a reduced menu. The app was built in React and demonstrated live on a phone through Expo Go. Because it is built in React, a web version of the app also exists.

Responsibilities and contributions:

- Developed the web app version and coded the iPhone app version in React, so the same concept runs on both the web and a phone through Expo Go.
- Designed the UI of the app, with a simplified layout and menu focused on the core features of transferring and topping up.
- Designed the app workflow: the screens and steps a user follows to complete a task, planned to be easy to follow for users with low digital literacy.

Key highlight: Although the team did not make it to the top finalists, it was given the opportunity to pitch the idea.

### 4. 8th UiTM Capture The Flag Competition (TAMING iCTFF8), UiTM Melaka Jasin (8–17 January 2026)

Overview: Took part with a team in a Capture The Flag (CTF) competition, solving cybersecurity challenges. Worked with teammates to analyse each challenge and find the hidden flags, which built problem-solving and teamwork skills in a security setting.

### 5. Cursor x Anthropic Hackathon, Kuala Lumpur (6–7 December 2025)

Result: 2nd Place, Lindy AI Track

Project: 3D Aircraft Cargo Visualizer

Team: 3 members, with individual responsibilities across 3D visualization and AI workflows, dashboard development, and data-related development | Role: Developer and UI/UX Designer

Tools: Lindy AI, Gemini CLI, React (dashboard), web-based 3D rendering, browser camera access

Overview: Collaborated in a three-member team to develop, within the two days of the hackathon, a web-based 3D aircraft cargo visualization prototype. It helps airport cargo personnel visualise and optimise luggage placement within aircraft cargo holds. Luggage is measured, either by entering dimensions or by scanning the item with a phone camera, and each measured item appears as a 3D object that the user can drag and drop into a 3D model of the cargo hold to test how everything fits before loading.

Responsibilities and contributions:

- Developed the interactive 3D cargo hold visualization in the browser, with drag-and-drop luggage placement so users can test fit and use of space.
- Developed AI-assisted workflows for luggage dimension estimation, built with the track’s tools (Lindy AI and Gemini CLI).
- Prototyped a camera-based luggage scanning feature that lets users open their phone camera through the web application and estimate luggage dimensions.
- Designed the UI/UX elements and the interactive measurement interfaces that guide the user through measuring luggage.
- Implemented luggage measurement data logging, so each measurement is stored and feeds into the visualization workflow.

Key highlight: Secured 2nd Place in the Lindy AI Track.

## Events

### Webinar “AI and Art: Tools or Replacement?”, UiTM Tapah (2 July 2026)

Role: Head Photographer, Multimedia and Publicity Committee

Overview: Served as the head photographer of the Multimedia and Publicity Committee for the webinar “AI and Art: Tools or Replacement?” at UiTM Tapah. Led the photography coverage of the event and received a Certificate of Appreciation for the contribution.

## Certificates

| Date | Certificate | Issuer | Details |
|---|---|---|---|
| November 2026 | AI Security Certificate | TryHackMe | AI Security learning path. Expires November 2029. Credential ID: THM-QZGD6DC5MI |
| July 2026 | Certificate of Appreciation: Webinar “AI and Art: Tools or Replacement?” | Universiti Teknologi MARA | Held on 2 July 2026. Role: Head Photographer, Multimedia and Publicity Committee |
| May 2026 | Program Jaguh Keusahawanan Nasional Siri 4/2026 Certificate of Participation | Kementerian Pembangunan Usahawan dan Koperasi | Held at UiTM Seri Iskandar Campus, 16–17 May 2026 |
| April 2026 | TNG Digital FINHACK 2026 Certificate of Participation | TNG Digital | Organised by TNG Digital Sdn Bhd, 25–26 April 2026 |
| January 2026 | TAMiNG iCTFF8 Certificate of Participation | Universiti Teknologi MARA | 8th UiTM Capture The Flag Hacking Competition, 8–17 January 2026. Organised by the Networking Society Club |
| December 2025 | Cursor x Anthropic Hackathon Certificate | Cursor | Kuala Lumpur, 6–7 December 2025. Winner of the Lindy track |

## Technical Skills

Programming and web development: Python, TypeScript, JavaScript, Kotlin, C++ (Arduino), HTML, CSS, XML, React, React Native, Expo, Vite, Tailwind CSS, React Router, Flask, Android (Android Studio), Firebase (Authentication, Realtime Database), Supabase (PostgreSQL, Auth, Edge Functions), SQL, Vercel

AI and computer vision: OpenCV, NumPy, face_recognition, dlib, MediaPipe (pose, hands, Face Mesh), vision-language models (Moondream, Qwen3-VL) run locally with Ollama, LLM APIs (OpenAI, Gemini), multi-agent LLM pipelines

IT deployment and support: Windows 11 SOE reimaging, Ventoy, WinPE, BitLocker, CrowdStrike, Forcepoint, Citrix, domain and OU configuration, data migration, hardware upgrades

Hardware and embedded: Arduino Uno, PySerial, I2C LCD and OLED displays, arduino-cli

Tools: Git/GitHub, Blender (Python scripting)

Multimedia and design: Adobe Photoshop, Adobe Illustrator, Adobe Premiere Pro, CapCut

Languages: Malay (Native), English (Proficient), Chinese (Basic)

## References

Dr. Masurah Binti Mohamad

Academic Advisor, UiTM Tapah, Perak Campus

+6016-331-200

Dr. Zaaba Bin Ahmad

Final Year Project Supervisor, UiTM Kampus Tapah

zaaba.ahmad@uitm.edu.my

017-298 8287

---

# Part 2: Updates and corrections (as of 28 November 2026)

## Goal and contact
- Applying for **Software Developer** roles (I want "Software Developer", not "Software Engineer"). Internship: 15 March to 18 June 2027.
- I also asked for a separate **AI Engineer** intern resume and cover letter (28 Nov 2026).
- UiTM letter SLI-01 (29 October 2026, in `application-documents/`) states industrial training is required in the final semester for 14 weeks, expected from 15 March to 18 June 2027. I send this letter, SLI-02 and BLI-02 with applications.
- Resume header location: Manjung, Perak.
- Home address (for application forms; keep the resume header as "Manjung, Perak"): No. 9, Lorong Manjung Baru 8, Taman Manjung Baru, 32040 Seri Manjung, Perak.
- The email `amirmzat@gmail.com` is confirmed correct.

## Source files
- Use `additional Info.pdf` (copied in Part 1). Do not use `Resume Information.docx`.
- The writer I hired made `writer.pdf`. The two generated resume files supplied for review (.docx and .pdf) were made by Claude.

## Grades (from the degree mini transcript, dated 23/11/2026)
- Final **CGPA is 3.86**. The latest semester GPA is **3.92** (Session 2 2025/2026). Part 1 has these two numbers swapped, so Part 1 is wrong here.
- Degree GPA by semester: 3.90 (Session 2 2024/2025), 3.78 (Session 1 2025/2026), 3.92 (Session 2 2025/2026). CGPA after each: 3.90, 3.84, 3.86.
- Session 1 2026/2027 (Part 6) is in progress; Industrial Training (CST688) is still to come.
- The transcript covers the degree only. The diploma CGPA of 3.23 (Part 1) is not on it and is unchecked.
- Resumes and cover letters showed "CGPA 3.92", which is the latest semester GPA, not the CGPA. Changed to 3.86 in all current resumes, cover letters, the guide and the workflow email template (28 Nov 2026). The two Inter resumes in `old/unused-versions/` still say 3.92.

## PHP and MySQL (coursework)
- I learned MySQL and PHP in semester 3 (I did not say whether this was the diploma or the degree).
- I built a car rental website as a final semester project. I do not think it needs to go on the resume.
- I asked to list PHP and MySQL in the resume Technical Skills (28 Nov 2026). The car rental project stays off the resume.
- In cover letters, do not mention the semester, coursework or this project; say I have the basic fundamentals of PHP and MySQL.
- Not yet stated: course name, solo or group, my part, features, and how well I remember PHP and MySQL.

## Excel
- I asked to list Excel in the Technical Skills of the resumes (28 Nov 2026). Not yet stated: how I use it. I made no spreadsheet myself; Claude built my application tracker.

## Lovable
- I asked to list Lovable in the Technical Skills of the resumes (28 Nov 2026). Used at Vibeathon by Lovable to build the patient triage app (organiser requirement).

## OpenAI API
- I asked to list OpenAI API in the Technical Skills of all resumes (28 Nov 2026). Part 1 lists "LLM APIs (OpenAI, Gemini)". Not yet stated: which project used it or what I did with it.

## PS Tapah
- Never used: no orders and no traffic. Built for fun.
- Tested by me: an order submitted through the customer form appears on the operator (admin) dashboard, a separate page. The operator manually clicks a status button on each order, which redirects to WhatsApp so the customer can be told the progress. A Telegram bot is used for this: Telegram notifies the operator of a new order and shows the order information, which also appears on the dashboard.
- Payment flow (as I described it): after ordering, a payment page shows my QR code and bank account; the user pays the fee, then a button opens my WhatsApp to send the receipt; the operator then clicks "payment received" on the dashboard, which updates the order status.
- Open/close (as I described it): the operator has a toggle on the dashboard to open or close ordering.
- **Not tested:** blocking others from reading or changing orders (Row Level Security / access restriction).
- Status: I said the project is "already dumped", so the access restriction will not be tested. I later asked to keep the access-restriction bullet on the resume anyway. Not stated: whether the code or the deployment still exists.
- Do **not** claim live production, real users, real student customers, a served delivery business, or that it replaced WhatsApp ordering.

## Amvthrift app
- Only I use it, to track my items. The refactor was for fun. Claim no benefit from it.

## ProxyGuard
- 3-person university group project. I did all of it alone.
- The test trials are real; testing was done.
- A pretrained face model was used with reference photos of me and other people, to recognise who is who.
- **Evaluation record** (from an assistant's reading of the ProxyGuard project files, which I pasted; not checked here against the project itself):
  - Photo set: 46 photos (15 each for the 3 group members, 1 for a fourth person). No face was found in 5, leaving 41 usable photos of 4 people. The fourth person's photo has since been deleted, so the current folder cannot reproduce the same test.
  - Method: leave-one-out on the registration photos (`data/known_faces/`). No separate test set. Real-user test: each photo against all other usable photos. Impostor test: all of that person's photos removed first.
  - Original thresholds (tolerance 0.5, margin 0.05): false accepts 13/41 (31.7%), false rejects 1/40 (2.5%).
  - Current thresholds (0.45, 0.1): false accepts 1/41 (2.4%), false rejects 2/40 (5.0%). **False rejects rose.**
  - 12 of the original 13 false accepts were between two group members (Adli and Izzuddin).
  - Thresholds were tightened after a false match involving one of the tested people. It cannot be ruled out that they were chosen using the scored photos, so results may be optimistic. Both settings changed together, so the effect of each is unknown.
  - Test used still photos at full size; project notes say live recognition shrinks frames to 25%. It does not test liveness or spoofing. Near-duplicate photos were not checked.
  - Liveness figures (24/30 passes, 6.57 s average excluding timeouts) are typed into a chart script, not checked against logs, and `report.md` says those trials are pending. Do not use them.
- **Conflicts to resolve:**
  - I earlier said the reference set was 5 people with 15 photos each (75 photos). The evaluation record says 4 people and 46 photos (41 usable). The 31.7% / 2.4% / 5.0% results belong to the 41-photo test, not a 75-photo set.
  - Per-person usable counts disagree: one summary gives Amir 13 and Adli 12; another says the 5 failures were 3 of Amir's and 2 of Adli's (which gives 12 and 13).
  - Project `CLAUDE.md` says 1 to 3 photos per student; `report.md` says 15 per group member.
- Other details from the earlier notes: pretrained models only (no custom training), CSV storage, rule-based recommendations (no LLM), identity continuity checks.

## Awaero
- Appliances are simulated.
- **40-frame benchmark record** (from an assistant's reading of the project, which I pasted; not checked here against the project itself):
  - Frames: 40 stills from one room, one person, mounted iPhone 12, one day. Frames with a person were taken over about 7 minutes. The 10 empty-room frames were retaken later within 36 seconds and look nearly identical. Many frames are similar, so they are not 40 independent tests.
  - Labels: 10 each of studying, resting, standing and empty, chosen at capture, with a review/delete screen. No record of a second labeller. I confirmed that I labelled all the frames. "Studying" mostly means sitting at the desk, often with a phone; one such frame shows sitting on the floor away from the desk. The first empty set wrongly included a person and was retaken.
  - Scoring: each model described the frame in text; the same keyword rules mapped the text to one label.
  - Setup: one script, same frames, models taking turns through local Ollama; both used "Describe the people in this image.", temperature 0, 512-token limit. Keyword rules were first developed on Moondream descriptions. Qwen ran with default thinking on, while the live Qwen setup turns thinking off and uses another prompt, so neither the comparison nor the speed gap reflects each model's best setup.
  - Tuning on test frames: the shared prompt and scoring rules were changed after seeing results, then scored on the same frames (empty ones retaken). No unseen test set. The earlier prompt gave Moondream 0/10 on empty frames. A token limit that left Qwen's answers empty was fixed. The last rule change moved Qwen from 36/40 to 37/40; Moondream stayed 39/40.
  - AI help: AI helped build the test (my pasted draft named Claude; no other tool named). My part: I decided what to compare and benchmark, and I ran the test. I personally checked the labels, model answers, wrong predictions, score totals and scoring rules.
  - Results: Moondream 39/40, Qwen3-VL 4B 37/40; mean offline time 1.9 s vs 12.9 s. They disagreed on 4 frames (Moondream right on 3, Qwen on 1), too few to show Moondream is more accurate in general. Do not quote 97.5% without these conditions (this also applies to the 97.5% vs 92.5% in Part 1).
- Log analysis I provided (replaces the cause given in Part 1):

It wasn't a stopwatch test from the moment someone left the room. The notes don't record the original method, but when I compare timestamps in the saved logs, I get the same figures:

delay = time of the next "room empty" (C) entry − time of the last logged AI answer that found a person (T, A or B)

| Log in archive/ | Last person answer → empty | Delay | Matches |
|---|---|---|---|
| moondream_run4 | 19:22:43 → 19:23:51 | 68 s | the "before" figure |
| moondream_run5_final | 19:40:21 → 19:40:39 | 18 s | Run 13 |
| moondream_run5_final | 19:48:45 → 19:49:03 | 18 s | Run 13 |
| moondream_run5_final | 19:49:29 → 19:49:39 | 10 s | Run 13 |

The log files are numbered differently from the runs in the write-up.

What this doesn't support:
- **Actual time since leaving:** these logs don't show when you left. If the AI last saw you before you walked out, the real delay would be shorter. If it logged no person while you were still there, the same applies. If you stayed visible in the hallway, timing from the door would give a longer delay. The timestamps are also only to the nearest second.
- **Sample size:** I found one matching exit before the change and three after. That's too few to claim a typical delay.
- **Range:** the next run, Run 14, recorded 18, 10 and 8 s, and its log gives the same values. So "10-18 s" describes only Run 13; across both runs it's 8-18 s.
- **Stopwatch:** the notes only say "Amir's stopwatch read ~10 s". I found no start point or per-exit readings for it.

The cause also needs correcting. `docs/VLM_vs_Pose.md` says it "was 68 s with the scene prompt", which suggests the new prompt made it faster. The evaluation notes show the waiting time was also cut:
- Before: 60 s person-confirmation window + 8 s empty-room wait = 68 s
- After: 10 s window + 8 s wait = 18 s

So the drop from the 68 s design figure to 18 s comes from shortening the window by 50 s. The new prompt found people much better in the saved-frame test (lying: 1/12 to 12/12), which supports using a shorter window. The shorter results, 8-10 s, are explained in the notes by pose detection also losing the person, but this hasn't been verified for each exit.

## CampusGO
- 4-member team. My part: backend and UI enhancement.
- Database: Firebase Realtime Database only. It did not use Firestore.

## Hackathons
- **Cursor x Anthropic:** 2nd Place, Lindy AI Track (confirmed). On the resume, write it as "1st Runner-Up" (my choice). 3-member team. The 3D work was done inside Lindy AI. (An earlier message of mine mentioned "4 people"; `additional Info.pdf` says 3.)
- **TNG Digital FINHACK:** 4-member team.
- **Vibeathon:** I built everything myself. A friend came and helped a little.
- **Jaguh:** team project. I did all of the backend and frontend.

## Certificates
- Additional certificate not in Part 1: **Agentic AI Security Certificate**, TryHackMe, November 2026 to November 2029, Credential ID: THM-ZBAZER0HSB.
- Additional certificate (added 3 Dec 2026): **Jr Penetration Tester Certificate**, TryHackMe, issued December 2026, expires December 2029, Credential ID: THM-D85J0AG0CY (pasted by me from the certificate page; the file itself not seen).
- Check the Cursor certificate: the table in Part 1 says "Winner of the Lindy track", while the result is 2nd Place.

## References
- No References section on the resume (as of 28 Nov 2026; replaces the earlier decision to include Dr. Zaaba Bin Ahmad). I listed Dr. Zaaba only because other students include references; I have not asked for permission. Ask before sharing their contact details. Do not include Dr. Masurah.
- Check Dr. Masurah's phone number in Part 1: it looks like a digit is missing.

## Resume decisions
- 2 pages, no project split. Five current versions: Software Developer in MIT, Inter with lines, Inter without lines and Times New Roman, plus an AI Engineer MIT version.
- No References section and no expected graduation date.
- Certifications: the two TryHackMe certificates only. The photography certificate and repeated competition certificates are not listed.
- The Awaero "68 s to 18 s" delay bullet is removed. Do not add it back.
- Beyond2U laptop counts (100 AmBank, 300 TNB) are not shown on the resume.
- Work Experience lists the current job (AMVTHRIFT) first. Hackathons are newest first.
- Older files in `old/` still contain outdated claims, including the wrong delay claim, and some show referee details.

## Review score I shared (from another Claude session)

| Area | Score | Reason |
|---|---|---|
| Role fit | 8/10 | Good web, mobile and database evidence. The breadth leaves your main direction unclear. |
| Technical credibility | 8/10 | Trade-offs and debugging are convincing. Evaluation methods and some contributions need clarity. |
| Project impact | 7/10 | Awaero and ProxyGuard are strong. Others mostly list features. |
| Clarity | 6.5/10 | Too many long bullets, especially under hackathons. |
| ATS keywords | 7/10 | Good technology coverage. This is provisional without a job description. |
