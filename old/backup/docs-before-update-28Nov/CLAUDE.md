# Resume project: Software Developer internship

@project-files/memory.md

## Goal
Keep improving my resume for a Software Developer internship (15 March to 18 June 2027).
Continue from the current state in memory.md. Do not restart the review.

## Files
- Inter version without section lines: saved as
  `roles/software-engineer/Resume Inter No Lines Software Engineer - Dev.docx` / `.pdf`.
  Rebuild with that folder's script using the `short` option. `Resume Software Engineer - Dev`
  in the same folder is the Inter version with section lines (`lines` option).
  (`node project-files/build_resume.js short` writes a working copy,
  `Resume Revised Shorten.docx`, to the root.)
- MIT version: saved as
  `roles/software-engineer/Mohamad_Amir_Izzat_Resume_Software_Developer_Intern.docx` / `.pdf`. Rebuild with that folder's script using the `mit` option. The Format section below
  does not apply to it. (`node project-files/build_resume.js mit` writes a working copy,
  `Resume MITified.docx`, to the root.)
- `Resume Revised Shorten Times.docx` / `.pdf` (root): the short version in Times New Roman.
  Build with the `times` option. Rebuild it too when content changes.
- `roles/software-engineer/`: saved Software Engineer base resume (.docx, .pdf) and its own
  copy of `build_resume.js` (inline section lines). Build from inside that folder:
  `NODE_PATH="../../project-files/node_modules" node build_resume.js lines`.
  When tailoring for another role, make a new `roles/<role>/` copy from this one. Do not
  change a saved role unless I ask.
- `roles/ai-engineer/`: AI Engineer intern resume (MIT layout) and cover letter. Run
  `build_resume.js` or `build_cover_letter.js` inside that folder with
  `NODE_PATH="../../project-files/node_modules"`.
- `roles/sns-network/`: cover letter for SNS Network.
- Files sent to employers are named `Mohamad_Amir_Izzat_<Resume or Cover_Letter>_<Role>`.
- `roles/Resume MIT Guide.md`: writing and layout guide (MIT version). Read it before tailoring
  a resume for another role, and update it if the MIT rules change.
- `project-files/`: build script, fonts.conf, npm files and memory.md.
- `project-files/build_resume.js`: source of the resume. Edit this, then rebuild. Without `short` it writes
  the full tech stack .docx.
- `profile.md`: my full information and the main source. Part 2 (updates and corrections)
  wins over Part 1 (copy of `additional Info.pdf`).
- `sources/`: `additional Info.pdf` (original of Part 1, use `profile.md` instead),
  `Resume Information.docx` (old notes, do not use), `writer.pdf` (hired writer's original,
  format reference only; outdated claims and stray black marks).
- `old/`: outdated resume versions and `old/backup/`. Do not send or use as a source.

If a file is missing, ask me for it. If I edited the .docx by hand, compare it with
build_resume.js before rebuilding so my edits are not overwritten.

## Build
    npm install --prefix project-files    # first time only
    node project-files/build_resume.js short    # writes the .docx into the current folder

PDF (use LibreOffice, not Word: Word's export on this Mac replaces Inter):

    FONTCONFIG_FILE="$PWD/project-files/fonts.conf" soffice --headless --convert-to pdf "<file>.docx"

After any change, render the PDF and inspect every page.

## Format (keep the writer's layout)
- A4, Inter font, 9 pt body, side margins 700 DXA, top and bottom 620 DXA
- Centered bold name, centered contact line with clickable links, thick rule below
- Order: Profile, Education, Technical Skills, Projects, Work Experience,
  Hackathons & Competitions, Certifications
- Left-aligned text, 2 pages, no project split across pages
- Do not shrink the font to fit; cut words instead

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
