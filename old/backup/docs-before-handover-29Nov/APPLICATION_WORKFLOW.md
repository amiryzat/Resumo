# Job application workflow (repeat for every employer)

Run this when I give a company email and a role. `CLAUDE.md` still applies. If this file and
my latest message disagree, my latest message wins.

**Which path (my rule, 28 Nov 2026):**
- **Email and role only:** go straight to the draft. Attach the existing resume and cover
  letter for that role. Do Step 1, then Steps 6 to 8. **Skip Steps 2 to 5.** The only edit is
  the company name and today's date in the cover letter (below).
- **Only when I give a job description and detailed information:** tailor the resume and cover
  letter (Steps 2 to 5) before drafting.

**Cover letter (my rule, 28 Nov 2026, extended 29 Nov):** before attaching it, edit the role's
current cover letter: change the company name and change the date to today's date. Only edit the
current cover letter. Do not make a new cover letter or another PDF. Replace the previous
company name and date (and in the build script's `COMPANY` and `DATE` lines where there are
any). The PDF must use real Times New Roman. The Claude workspaces do not have it, so ask me to
export it over the same PDF. Do not control apps on my Mac to export it (I objected on 29 Nov).
Never attach a substitute-font export or a PDF that names another company or has the old date.

If there is no resume or cover letter for the role, ask me. If a file names another role, tell
me in one line.

**Never use a browser unless I tell you to.**

**Result of one run:** one Gmail draft with all attachments and one updated row in the tracker. **Never send.** Schedule an email only when
I ask for that specific email.

## What I give you

    Company email:
    Role:
    Company name:      (optional)
    Job description:   (optional, text or link)
    Why this company:  (optional)
    Send date:         (optional)

Only the email and role are needed to start.

## Step 1: Check the inputs
1. Check `Internship Application Tracker.xlsx` for the same company or email. If it is
   already there, tell me before doing anything else.
2. Use the email I give. Do not check it on the web. If the company name is unclear, ask me.
3. Do not visit websites or search the web unless I ask. With no job description, go by the role
   title only. Do not invent requirements.
4. Work out whether this is a **cold email** or a **reply to an advert**. If unclear, ask.
   - Cold email: do not mention any advert.
   - If the advert is full-time and I want an internship, tell me. Mention it to the employer
     only if I say so.
5. Do not add a reason for choosing the company unless I give one. Never make one up.

Internship dates: **15 March to 18 June 2027**.

**Steps 2 to 5 apply only when I give a job description and detailed information.**

## Step 2: Match the job description
Before editing, make a short list:

| Requirement | My evidence (from `profile.md`) | Use it? |
|---|---|---|

- Facts come from `profile.md` (Part 2 wins) and my latest message.
- No evidence means a gap. Tell me. Do not add the skill or hide the gap with vague wording.
- Follow "Facts to respect" and "Check before sending" in `roles/Resume MIT Guide.md`, and
  "Do not add back" in `project-files/memory.md`.
- Pick the base:

| Role is closest to | Base folder | Resume build option |
|---|---|---|
| Software Developer | `roles/software-developer/` | `mit` |
| AI Engineer | `roles/ai-engineer/` | none |

  If neither fits well, tell me and ask before continuing.

## Step 3: Tailor the resume
1. Read `roles/Resume MIT Guide.md`.
2. Before copying the base, build it into a scratch folder and compare `word/document.xml`
   (ignore `r:id`) with the saved .docx. If they differ, I edited it by hand: stop and ask.
3. Make a new folder `roles/<company>-<role>/` (lowercase, hyphens). Copy the base build
   scripts there. **Do not change the base folders.**
4. Tailor in this order: profile, skills order, project choice and order, bullets,
   hackathons, certifications. Use "Software Developer", not "Software Engineer".
5. Change the output filename in the script to
   `Mohamad_Amir_Izzat_Resume_<Company>.docx`.
6. Build inside the new folder:

       NODE_PATH="../../project-files/node_modules" node build_resume.js <option from table>

## Step 4: Write the cover letter
1. Use the `cover-letter` skill (`.claude/skills/cover-letter/`).
2. Name the company in the letter. No "your company" left over from a general letter.
3. Date it with the planned send date.
4. Save as `Mohamad_Amir_Izzat_Cover_Letter_<Company>.docx` in the same new folder, and
   change the output filename in the script to match.

## Step 5: Export and check
Export both files to PDF with the LibreOffice command in `CLAUDE.md`. Never use Word.

- Run `pdffonts` on each PDF. It must show **TimesNewRoman**. The Linux workspace used from
  the Claude app did not have it (28 Nov 2026) and substitutes Liberation Serif. In that
  case, do not attach that PDF. Export on the Mac, or ask me how to proceed.
- Render and look at every page. Resume: 2 pages, no project split. Cover letter: 1 page.
- Email, LinkedIn and GitHub must be clickable links in both PDFs.
- No em dashes. No claim without evidence.

## Step 6: Create the Gmail draft
Attach these six files:

| # | File | Format |
|---|---|---|
| 1 | Resume for the role (tailored only on the detailed path) | PDF |
| 2 | Cover letter for the role (tailored only on the detailed path) | PDF |
| 3 | `application-documents/MOHAMAD AMIR IZZAT BIN ROSDI.pdf` (SLI-01) | PDF |
| 4 | `application-documents/SLI-02 Surat Permohonan Penempatan Pelajar.pdf` (signed) | PDF |
| 5 | `application-documents/BLI-02 (Borang Jawapan dari Organisasi).docx` | Word |
| 6 | `application-documents/Mohamad_Amir_Izzat_Mini_Transkrip_Degree.pdf` | PDF |

- Do not edit anything in `application-documents/` unless I ask.
- Attach the SLI-02 **PDF**, not the Word file. The Word file grew to about 3 MB after it was
  saved with embedded fonts, and the Gmail connector takes only about 3.1 MB per request.
  If SLI-02 changes, export a new PDF from the Word file.
- Before drafting, tell me if SLI-02 is unsigned or still has no company address or date.
  BLI-02 has my home address and the transcript has my IC number and address, so point that
  out for a general inbox.
- Use the latest saved files. If a file changes after drafting, make a new draft.

**Subject and body:** use the fixed template in `EMAIL_GUIDE.md`. Change only the role and
company name, then check bold dates, links, attachment names and proofreading.

Gmail connector notes (seen 28 Nov 2026, recheck if tools change):
- The draft view may not list attachments. Ask me to check them in Gmail. Do not open a browser
  for this, and do not say "no attachments" from that view alone.
- Updating a draft removes its files. Make a new draft instead.
- Put the LinkedIn and GitHub links in the HTML body. If the connector turns them into Google
  redirect links, tell me. Do not open a browser unless I ask.
- Moving drafts to Trash was refused. Do not delete a draft permanently without my yes.
- There was no schedule option. I schedule it myself unless I tell you to use the browser.
  A saved draft is **not** scheduled.

## Step 7: Update the tracker
File: `Internship Application Tracker.xlsx`.

1. If `~$Internship Application Tracker.xlsx` exists, it may be open in Excel. Ask me to save
   and close it before writing.
2. Back it up to `old/backup/` first.
3. Edit it in place (openpyxl: load, change cells, save). **Never regenerate it.** Keep my
   edits, dropdowns, formatting and formulas. Reopen it afterwards to check them.
4. One row per application, in the first empty row of the **Applications** tab.

| Column | When the draft is made |
|---|---|
| A to D | Company, role (add "(cold email)" if so), location, contact email. Blank if unknown |
| E Job link | The advert used. Blank for none |
| F Status | `Not sent` |
| G Planned send date | The date I gave, else blank |
| H Date sent | Blank |
| I Follow up on | Do not touch (formula) |
| J Resume sent | Dropdown base: `Software Developer` or `AI Engineer` |
| K Cover letter sent | Company or letter name |
| L to N | `No` until sent |
| O Reply date | Blank |
| P Notes | Resume filename, gaps, anything left to do before sending |

**After sending:** only when I say it was sent, or Gmail Sent shows it, set F to `Sent`, fill
H, and set L, M and N to what was really attached (M is `Yes` only if SLI-02 was signed).
A scheduled email stays `Not sent` until it has gone; write the schedule time in Notes.
Update F and O when I report a reply. Do not attach or email the tracker.

## Step 8: Report back (keep it short)
- Where the new files are, and the draft link.
- What changed in the resume, in a few lines.
- Job requirements with no evidence.
- What I must check before sending.
- Draft status: saved, scheduled (date and time) or sent. Tracker row updated or not.

Then add anything new to `project-files/memory.md` (and `profile.md` if I gave new facts).

## Batches
For several companies, finish and check one before starting the next. Each gets its own
folder, draft and tracker row. Never put more than one company on one email.
