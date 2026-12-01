# Session memory (as of 26 Nov 2026)

## Done so far
1. Reviewed the writer's resume as a general Software Developer internship review
   (no job description given). Score as sent: 7/10. Role fit 8.5, technical credibility 7.5,
   project impact 6.5, clarity 6, ATS alignment 7.5 (judgement, not a real ATS).
2. Built a revised 2-page DOCX and PDF from build_resume.js. Estimate: about 8.5/10,
   if the open items below hold up. Layout checked in LibreOffice, not Microsoft Word.

## My corrections (these override older documents)
- PS Tapah: built for fun, never used, no orders, no traffic. Never claim live production,
  real users, a served delivery business, or replaced WhatsApp ordering.
- Amvthrift app: only I use it, to track my items. The refactor was for fun; claim no benefit.
- ProxyGuard: 3-person group, I did it all alone.
- CampusGO: 4-person team. My part: backend and UI enhancement.
- Cursor x Anthropic (Lindy track): the 3D work happened inside Lindy AI.
- Hackathons: I said "4 people" (see open item 2).
- Awaero: remove the lying-down point, or replace it with something more significant
  and not too technical.
- New certificate: Agentic AI Security Certificate, TryHackMe, Nov 2026 to Nov 2029,
  ID THM-ZBAZER0HSB.

## Decisions in the current version
- Header includes "Manjung, Perak".
- Project order: Awaero, ProxyGuard, PS Tapah, Amvthrift, CampusGO.
- PS Tapah and Amvthrift are labelled personal projects.
- Awaero lying-down point replaced by the hybrid pose + vision-language model design.
  Spare fact from my notes: lying-down detection went from 1/12 to 12/12, with no false
  detections across 41 empty frames. Keep it out unless I ask.
- Awaero appliances are simulated. Benchmark: Moondream 39/40, 1.9 s; Qwen3-VL 37/40, 12.9 s.
- ProxyGuard false-accept rate 31.7% to 2.4%, false-reject 5.0% after tuning. This is a
  reference-dataset recognition test, not an anti-spoofing accuracy test. Pretrained models,
  CSV storage, rule-based recommendations (no LLM).
- Removed: OpenAI APIs, CSV logging and CTF as skills, PIN check, "zero-data-loss",
  semester GPAs (3.86, 3.37), ProxyGuard 53 FPS, photography certificate, repeated
  competition certificates.
- BitLocker, CrowdStrike and Ventoy removed because internship use was not confirmed.
  Windows 11 SOE Imaging is no longer a listed skill (SOEs and WinPE remain in bullets).
- Internship says "Supported" deployments, to avoid implying I imaged all 400 laptops.

## Source change (26 Nov 2026)
- Use `additional Info.pdf`. Do not use `Resume Information.docx`. Older "my notes"
  references in this file mean the old document.
- It does not contain the ProxyGuard 31.7% / 2.4% / 5.0% results. Confirm before relying on them.
- It conflicts with the PS Tapah correction (says live production, real customers). The
  correction stays until I say otherwise.
- It answers: Cursor team 3, Jaguh stack (React, JavaScript, HTML, CSS, Gemini API),
  AmBank and TNB reimaging, BitLocker/CrowdStrike use, PS Tapah and Amvthrift features.
  The open items below are not yet rewritten to match.

- Vibeathon: I built everything myself, a friend helped only a little. Solo wording stays.
- Cursor Lindy track result is 2nd Place (confirmed).
- No references on the resume.

## Applied 26 Nov 2026 (replaces older decisions that conflict)
- I confirmed: ProxyGuard test results are real, pretrained face model used with reference
  photos of me and friends, multiple faces are rejected. PS Tapah never used (correction stands).
- Jaguh: team project, I did all frontend and backend.
- All certificates listed, grouped like the writer's version (includes photography).
- BitLocker, CrowdStrike, Forcepoint back in internship bullet. Added spoken languages.
  Removed "CSV" from ProxyGuard stack. Added details to PS Tapah, Cursor, FINHACK, Jaguh.
- Previous files are in backup/.
- Inter installed with Homebrew on 26 Nov 2026. Word must be restarted before it sees it.
  The old PDF (from backup/) was renamed to "Resume Revised.pdf" at my request; it has the
  OLD content. The .docx is new.
  Re-export, check fonts and both pages, then delete preview_wrong_font.pdf if I agree.
- To ask: how many people and photos are in the ProxyGuard reference dataset?

- Trial: "Resume Revised Shorten.docx" (short tech stacks), built with
  `node build_resume.js short`. I have not chosen it over the full version yet.
  Its .pdf is NOT final: Word's PDF export replaces Inter with Calibri or Cambria, even after
  a restart and with TTF files (OTF files restored). The earlier Inter PDFs came from
  LibreOffice, which is not installed here (asked about installing it).

- Fixed: LibreOffice installed; exporting with fonts.conf (command in CLAUDE.md) gives Inter.
  "Resume Revised Shorten.pdf" is correct (checked both pages), replaces the "NOT final" note.
  In ~/Library/Fonts, Regular/Bold/Italic/BoldItalic are now TTF instead of OTF.

## Applied to short version (26 Nov 2026, latest)
- Target: software developer roles.
- ProxyGuard reference set: 5 people, 15 photos each (3 each front, left, right, up, down).
  Not yet known: how FAR/FRR were calculated, or if tuning and testing used the same photos.
- Awaero, from my log analysis: 68 s = 60 s confirmation window + 8 s wait; 18 s = 10 s + 8 s.
  The drop came from the shorter window, NOT background inference or frame work (the claim in
  `additional Info.pdf` is wrong). Logs: one matching exit before, three after; Run 14 gave
  8-18 s. Do not claim a measured "10-18 s".
- Photography certificate removed (I let the assistant decide). Hackathon entries shortened.
- These are in build_resume.js and "Resume Revised Shorten". The main .docx,
  "Resume Revised.pdf" and preview_wrong_font.pdf still have the wrong Awaero claim.

- Main source is now `profile.md` (replaces the "Use additional Info.pdf" note above). New
  project information goes into its Part 2; rules are in CLAUDE.md.

- ProxyGuard evaluation record received (see profile.md Part 2). The "5-person, 75-photo"
  wording was wrong. FIXED in "Resume Revised Shorten" with counts (41 photos, 4 people), and the
  Awaero benchmark bullet now states its test conditions. Other versions are still outdated.

- Folder organized: sources/ (originals), old/ (outdated versions, old/backup/). Latest resume,
  build files and notes stay in the root. Older file paths above have moved.

- build_resume.js, fonts.conf, npm files, node_modules and this file are now in project-files/.
  Run build commands from the root folder (see CLAUDE.md).

- Added "Resume MITified" (MIT sample layout, same content). I disliked the tight spacing, so
  it now uses the sample's spacing and runs to 3 pages (only Certifications on page 3).
  Fitting 2 pages needs about 4-5 lines cut from page 1; waiting for my OK.

## Latest resume change (replaces older project order and MIT page notes)
- Amvthrift removed as a project; one line added under the AMVTHRIFT business. PS Tapah kept.
- PS Tapah access-control bullet removed (never tested, project dropped). "Food-payment check
  before pickup" is now "manual payment confirmation".
- "Resume Revised Shorten" and "Resume MITified" both rebuilt: 2 pages, normal spacing.
  Previous copies: old/backup/ "(with Amvthrift)".

- Project role lines now include the tech stack (no "Tech Stack" bullet, no project team sizes;
  team projects still say so). Hackathon entries keep team sizes. Previous: old/backup/ "(with role lines)".

- I asked for project lines to show only my role plus tech stack (no "group/team/personal/
  final-year project" labels).

- Lindy AI Track result is written "1st Runner-Up" on the resume (same as 2nd place).

- MIT version has a 2 pt gap after bullets (I found the sample spacing too close). 2 pages,
  Since the delay bullet was removed, PS Tapah is back on page 1 and page 2 starts with
  CampusGO. Short version has no extra gap.

- I removed the Awaero "68 s to 18 s empty-room delay" bullet. Do not add it back.

- MIT version: section headings now 12 pt, name stays 18 pt (I want the name larger). 2 pt
  bullet gap removed at my request (replaces the gap note above). Spacing follows the sample.

- I removed the "Competition & Hackathon Certificates" line (duplicates the Hackathons section).
  Replaces the "all certificates listed" decision. Only the two TryHackMe certificates remain.

- References section added with Dr. Zaaba only (replaces "No references on the resume").

- MIT version name is now 20 pt (replaces "name stays 18 pt").

- I asked to restore the PS Tapah access-control bullet (replaces its removal). Still untested.

- I asked for the Awaero model comparison bullet without numbers (details stay in profile.md).

- Saved the "lines" version as the Software Engineer base in roles/software-engineer/ (26 Nov
  2026). Later: tailor copies for other roles. Its profile text still says "Software Developer
  internship"; asked whether to change it.

- Saved role files are named "Resume Software Engineer - Dev" (I prefer short names).

- MIT resume moved to roles/software-engineer/ as "Resume MIT Software Engineer - Dev".

- Times version body and headings are now 10 pt (9 pt looked too small to me).

- "Resume Revised Shorten" moved to roles/software-engineer/ as "Resume Inter No Lines
  Software Engineer - Dev".

- 27 Nov 2026: I asked to remove the laptop counts from the Beyond2U bullet on the resumes (all
  current versions updated). MIT AMVTHRIFT line now uses a comma, not a semicolon.

- 28 Nov 2026: Work Experience order is now AMVTHRIFT (current) first, then Beyond2U.

- 28 Nov 2026: Hackathons are listed newest first (Cursor x Anthropic is now last; its 1st
  Runner-Up stays in the profile).

- 28 Nov 2026: BitLocker, CrowdStrike, WinPE added to skills; the line is now "Tools & Hardware".

- 28 Nov 2026: References section removed from all current resumes (I have not asked Dr. Zaaba).
  Replaces the earlier "References section added" note.

- 28 Nov 2026: Internship dates in the profile are bold.

- 28 Nov 2026: Name made bigger in the MIT version only (22 pt). Inter and Times stay 24 pt.

- 28 Nov 2026: PHP and MySQL added to Technical Skills in all current resumes (learned in semester
  3; car rental final semester project stays off the resume).

- 28 Nov 2026: Cover letter for SNS Network (Ipoh) in roles/sns-network/. Their advert is a
  full-time Software Engineer role (PHP/MySQL). This is a cold email asking for an internship to
  online@sns.com.my: do not mention the advert or the full-time role. I email it myself.

- 28 Nov 2026: In cover letters, no semester, coursework or class-project framing. PHP/MySQL is
  stated as basic fundamentals.

- 28 Nov 2026: New roles/ai-engineer/ resume and general cover letter (no company yet). Files for
  employers use Mohamad_Amir_Izzat_... names; the SE MIT resume and SNS letter were renamed.

- 28 Nov 2026: OpenAI API added to skills in all current resumes at my request (replaces the
  earlier removal of OpenAI APIs). No project using it has been named yet.

- 28 Nov 2026: Lovable added to the Tools line in all current resumes at my request.

## Open items (ask me, do not guess)
1. ProxyGuard: confirm "Sole Developer" covers all the described work and testing.
   What was the false-reject rate before tuning?
2. Cursor team size: my notes say 3, my later message may mean 4. Left out of the resume.
3. Jaguh and Vibeathon: team size and my own contribution. The Vibeathon wording reads
   as solo. "4-member" is shown only for FINHACK. Jaguh tech stack is uncertain (my notes
   mention both React and only HTML/CSS/JavaScript), so it is left out.
4. PS Tapah and Amvthrift technical details come only from the writer's PDF. Verify the
   features and database access rules, and that PS Tapah is still deployed.
5. Internship: did I take part in both AmBank and TNB imaging? May I name the clients?
6. Expected graduation month and year (not yet on the resume).
7. Target job description, to tailor keywords.
8. Relevant coursework, testing or CI, and teamwork examples, only if real.
