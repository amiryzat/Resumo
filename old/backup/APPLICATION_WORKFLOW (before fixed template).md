# Job application workflow (repeat for every employer)

Run this when I give a company email and a role. `CLAUDE.md` still applies. If this file and
my latest message disagree, my latest message wins.

**Result of one run:** a tailored resume and cover letter, one Gmail draft with all
attachments, and one updated row in the tracker. **Never send.** Schedule an email only when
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
2. Confirm the company name and that the email belongs to it, using the company's own website
   if possible. Say if it is a general inbox or could not be confirmed. Do not guess a name
   from an unclear or free email domain; ask.
3. If there is no job description, search for the company's advert for this role. Search with
   the company and role only, never my personal details. Show me the link you used.
   If there is none, say so and tailor to the role title only. Do not invent requirements.
4. Work out whether this is a **cold email** or a **reply to an advert**. If unclear, ask.
   - Cold email: do not mention any advert.
   - If the advert is full-time and I want an internship, tell me. Mention it to the employer
     only if I say so.
5. Do not add a reason for choosing the company unless I give one. Never make one up.

Internship dates: **15 March to 18 June 2027**.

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
| 1 | Tailored resume | PDF |
| 2 | Tailored cover letter | PDF |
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

**Subject and body:** follow `EMAIL_GUIDE.md`. Generate a new email for every company and role
(see "Make it specific to each role and company"), then check structure, style, attachment
names and proofreading. Do not copy an earlier email.

Gmail connector notes (seen 28 Nov 2026, recheck if tools change):
- The draft view did not list attachments. Ask me to confirm all six in Gmail, or check
  them in the browser if it is signed in. Do not say "no attachments" from that view alone.
- Updating a draft removes its files. Make a new draft instead.
- Leave LinkedIn and GitHub links out of the body. They were rewritten into long Google
  links, and both PDFs already have them.
- Moving drafts to Trash was refused. Do not delete a draft permanently without my yes.
- There was no schedule option. Scheduling needs **Schedule send** in Gmail in a browser,
  with me signed in. I enter my own password. A saved draft is **not** scheduled.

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
