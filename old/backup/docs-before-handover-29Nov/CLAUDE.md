# Resume project: internship applications

@project-files/memory.md

## Goal
Keep improving my resumes and cover letters for an internship from 15 March to 18 June 2027.
Main target: **Software Developer** (say "Software Developer", not "Software Engineer").
Second version: **AI Engineer** intern.
Continue from the current state in memory.md. Do not restart the review.

## Job applications
When I give a company email and a role, or ask to apply somewhere, read and follow
`APPLICATION_WORKFLOW.md`.
When writing or editing any application or follow-up email, follow `EMAIL_GUIDE.md`.
- With only an email and a role, make the draft with the existing resume and cover letter for
  that role. Alter them only when I give a job description and detailed information.
  The one standing change: that role's cover letter gets the company name and date (next line).
- For each company, change the company name in the role's current cover letter and change its
  date to today's date (my rule, 28 Nov 2026, extended 29 Nov). Only edit the current files,
  do not make a new cover letter or another PDF. Change nothing else.
- Do not use any browser unless I tell you to.

## Files

### Current resumes (6)
**Use the MIT versions (Times New Roman)**: Software Developer and AI Engineer. Ignore the two
Inter versions (moved to `old/unused-versions/`): do not update, fix or send them unless I ask.

| Resume | File (.docx and .pdf) | Build |
|---|---|---|
| Software Developer, MIT (main) | `roles/software-developer/Mohamad_Amir_Izzat_Resume_Software_Developer_Intern` | role script, `mit` |
| AI Developer, MIT (general; title "AI Developer" at my request) | `roles/ai-developer/Mohamad_Amir_Izzat_Resume_AI_Developer_Intern` | `roles/ai-developer/build_resume.js`, no option |
| Software Engineer, MIT (general; title "Software Engineer" at my request) | `roles/software-engineer-intern/Mohamad_Amir_Izzat_Resume_Software_Engineer_Intern` | `roles/software-engineer-intern/build_resume.js`, `mit` |
| General, MIT (no role named; profile says "Seeking an internship") | `Role/general/Mohamad_Amir_Izzat_Resume` | `roles/general/build_resume.js`, `mit` |
| Software Developer, Times New Roman | `Resume Revised Shorten Times` (root) | project script, `times` |
| AI Engineer, MIT | `roles/ai-engineer/Mohamad_Amir_Izzat_Resume_AI_Engineer_Intern` | AI script, no option |

### Cover letters (5)
- `roles/ai-developer/Mohamad_Amir_Izzat_Cover_Letter_AI_Developer_Intern`
  (`build_cover_letter.js`, general, no company yet, says "AI Developer")
- `roles/software-engineer-intern/Mohamad_Amir_Izzat_Cover_Letter_Software_Engineer_Intern`
  (`build_cover_letter.js`, general, no company yet, says "Software Engineer")
- `roles/software-developer/Mohamad_Amir_Izzat_Cover_Letter_Software_Developer_Intern`
  (`build_cover_letter.js`, general Software Developer letter, no company yet)
- `roles/sns-network/Mohamad_Amir_Izzat_Cover_Letter_SNS_Network` (`build_cover_letter.js`)
- `roles/ai-engineer/Mohamad_Amir_Izzat_Cover_Letter_AI_Engineer_Intern`
  (`build_cover_letter.js`, general, no company yet)
- Use the `cover-letter` skill (`.claude/skills/cover-letter/`) for cover letters.

### Scripts
- `roles/software-developer/build_resume.js`: builds the saved Software Developer MIT resume (`mit`). Its
  `lines` and `short` options are for the unused Inter versions.
  Running it with no option writes a full tech stack copy; do not send that one.
- `project-files/build_resume.js`: builds the Times resume. Its other options write working
  copies to the root (`short`, `mit`, `lines`, or no option; the no-option file has the same
  name as the current main resume, so do not mix them up). Its Times body size is 10 pt;
  the role script's old `times` option is still 9 pt, so do not use that one.
- `roles/ai-engineer/build_resume.js`: AI resume (MIT layout).
- A content change for the resumes in use goes in the role script and the AI script (and the
  project script while the Times resume is still updated).

### Other
- `roles/Resume MIT Guide.md`: writing and layout guide. Read it before tailoring a resume,
  and update it when the Software Developer resume or MIT rules change.
- `project-files/`: Times and working-copy script, fonts.conf, npm files, memory.md.
- `profile.md`: my full information and the main source. Part 2 (updates and corrections)
  wins over Part 1 (copy of `additional Info.pdf`).
- `sources/`: `additional Info.pdf` (original of Part 1, use `profile.md` instead),
  `Resume Information.docx` (old notes, do not use), `writer.pdf` (hired writer's original,
  format reference only; outdated claims and stray black marks).
- `sample-mit/`: MIT layout samples.
- `Internship Application Tracker.xlsx` (root): one row per application (Applications and
  Summary tabs). I edit it by hand, so edit it in place and never regenerate it. When I say an
  application was sent or answered, update its row. Do not send this file.
- `application-documents/`: **important, send with internship applications.**
  `MOHAMAD AMIR IZZAT BIN ROSDI.pdf` (UiTM letter SLI-01, not a resume),
  `SLI-02 Surat Permohonan Penempatan Pelajar.docx` (send the signed `.pdf` copy instead) and
  `BLI-02 (Borang Jawapan dari Organisasi).docx` (organisation reply form), and
  `Mohamad_Amir_Izzat_Mini_Transkrip_Degree.pdf` (mini transcript). Do not delete,
  rename or edit them unless I ask.
- `old/` and `old/backup/`: outdated versions and backups. Do not send or use as a source.
  `old/` has an outdated .docx with the **same name** as the current main resume.
- Name files sent to employers `Mohamad_Amir_Izzat_<Resume or Cover_Letter>_<Role or Company>`.
  I chose to keep the underscores.

When tailoring for another role, make a new `roles/<role>/` copy. Do not change a saved role
unless I ask.

If a file is missing, ask me for it.

## Making a change
1. Before rebuilding, build into a scratch folder and compare `word/document.xml` (ignore
   `r:id` values) with the saved .docx. If they differ, I edited it by hand: stop and compare.
2. Copy the current .docx and .pdf to `old/backup/` with a short note in the name.
3. Edit the script, rebuild, export to PDF.
4. Render the PDF and inspect every page.
5. Update `project-files/memory.md`, and `profile.md` or the guide if they are affected.

Content changes (skills, bullets, order) go to the resumes in use, not the ignored Inter ones. Size or layout
changes go only to the version I mean. If I do not say which version, ask.

## Build
    npm install --prefix project-files    # first time only

Role folders (run inside the folder):

    NODE_PATH="../../project-files/node_modules" node build_resume.js mit

Times resume (run from the root):

    node project-files/build_resume.js times

PDF (use LibreOffice, not Word: Word's export on this Mac replaces Inter). From the root:

    FONTCONFIG_FILE="$PWD/project-files/fonts.conf" soffice --headless --convert-to pdf --outdir "<folder>" "<file>.docx"

## Format
- All resumes: 2 pages, no project split across pages, left-aligned text. Do not shrink the
  font to fit; cut words instead.
- Order: Profile, Education, Technical Skills, Projects, Work Experience,
  Hackathons & Competitions, Certifications. No References section.
- Work Experience: current job first. Hackathons: newest first.
- Internship dates in the profile are bold.
- Inter versions (the writer's layout): A4, Inter 9 pt body, side margins 700 DXA, top and
  bottom 620 DXA, centered bold name at 24 pt, centered contact line with clickable links,
  thick rule below.
- Times version: same layout in Times New Roman, 10 pt body and headings.
- MIT versions: see `roles/Resume MIT Guide.md` (name 22 pt).

## Contact links (always)
Whenever a document shows contact details (resume, cover letter, or any new document), make
them clickable, not plain text:
- Email: `mailto:amirmzat@gmail.com`
- LinkedIn: `https://linkedin.com/in/amiryzat`
- GitHub: `https://github.com/amiryzat`

In the docx scripts use `ExternalHyperlink` (see `roles/sns-network/build_cover_letter.js`).
After exporting, check that the PDF really has the link annotations, not just the text.

## Writing rules
- Never use em dashes. Use commas, periods, parentheses, or `|` in headings.
- Never invent experience, users, technologies, results or team roles. Ask me.
- Give direct, honest pushback on inflated or vague claims.
- No first person in resume bullets. Keep wording plain and not overly technical.
- Source priority: my latest message, then profile.md Part 2, then memory.md corrections,
  then profile.md Part 1, then the writer's original PDF.

## Keeping profile.md updated
- When I give new or corrected information about a project (personal, university, work or
  hackathon), add it to `profile.md` in the same session without waiting to be asked.
- Edit Part 2 only. Never edit Part 1. If it replaces something in Part 2, change that entry
  instead of adding a conflicting one, and update the "as of" date.
- Record only what I said or the material I provided. Label anything unverified. If it
  conflicts with what is already there and it is unclear which is right, ask me.
- Tell me briefly what was updated.
