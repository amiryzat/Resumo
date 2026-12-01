# Job application workflow (repeat for every employer)

Run this when I give a company email and a role. `CLAUDE.md` still applies. If this file and
my latest message disagree, my latest message wins.

**Which path (my rule, 28 Nov 2026):**
- **Email and role only:** use the quick path below. Do not tailor anything.
- **Only when I give a job description and detailed information:** tailor the resume and cover
  letter (Steps 2 to 5) before drafting.

## Quick path (the usual one)
Example: `malaysia.staffing@intel.com  intel software dev` means email, company Intel, role
Software Developer.
1. Check the Google Sheet and Gmail (drafts, sent, `in:scheduled`) for the same company or
   email. If found, tell me first.
2. Pick the files for the role (table below).
3. Edit the role's **current** cover letter .docx: change only the company name, the company
   address (up to 3 lines) and the date (today, written like `1 December 2026`). The build
   script has `COMPANY`, `ADDRESS_LINES` and `DATE` lines. Change them there and rebuild with
   `NODE_PATH="../../project-files/node_modules" node build_cover_letter.js` in that folder.
   If I have not given an address, leave `[Company Address]` and tell me the letter still
   needs one. Check the build did not change anything else (compare the text with the old
   letter). Do not run a build that would overwrite my hand edits.
4. Export over that letter's existing PDF ("PDF export" in `CLAUDE.md`) and check it.
5. Save the Gmail draft (Step 6 and `EMAIL_GUIDE.md`).
6. Add the Sheet row (Step 7), then report (Step 8).

| Role I give | Resume PDF and current cover letter |
|---|---|
| Software Developer | `Role/software-developer/`. Current letter: the plain file name, no date in it (renamed 29 Nov) |
| AI Engineer, or AI-related engineer | `Role/ai-engineer/` |
| AI Developer | `Role/ai-developer/` |
| Software Engineer | `Role/software-engineer-intern/`. One current letter (the older `_30Nov` one is in `old/backup/`) |

If the role fits none of these, ask me.

**Cover letter (my rule, 28 Nov 2026, extended 29 Nov and 1 Dec):** change the company name,
the company address and the date to today's date. Edit only the current cover letter. Do not
make a new cover letter or another PDF. The PDF must use real Times New Roman, stay on one
page, and show the new company, address and date. AI Developer and AI Engineer letters now use
the same content as the Software Engineer letter.

If there is no resume or cover letter for the role, ask me. If a file names another role, tell
me in one line.

**Never use a browser unless I tell you to.**

**Result of one run:** one Gmail draft with all attachments and one new row in the Google Sheet. **Never send.** Schedule an email only when
I ask for that specific email.

## What I give you

    Company name:      (required, for the letter and the email)
    Company email:     (required)
    Company address:   (required, up to 3 lines, for the cover letter)
    Role:              (required)
    Job description:   (optional, text or link)
    Why this company:  (optional)
    Send date:         (optional)

The standard new-application input is company name, company email, company address and role.
Start only when all four are given. If one is missing, ask for it. Do not guess an address.

## Step 1: Check the inputs
1. Check the Google Sheet and Gmail for the same company or email. If it is already there,
   tell me before doing anything else.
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
- Follow "Facts to respect" and "Check before sending" in `Role/Resume MIT Guide.md`, and
  "Do not add back" in `project-files/memory.md`.
- Pick the base:

| Role is closest to | Base folder | Resume build option |
|---|---|---|
| Software Developer | `Role/software-developer/` | `mit` |
| AI Engineer | `Role/ai-engineer/` | none |

  If neither fits well, tell me and ask before continuing.

## Step 3: Tailor the resume
1. Read `Role/Resume MIT Guide.md`.
2. Before copying the base, build it into a scratch folder and compare `word/document.xml`
   (ignore `r:id`) with the saved .docx. If they differ, I edited it by hand: stop and ask.
3. Make a new folder `Role/<company>-<role>/` (lowercase, hyphens). Copy the base build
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
3. Date it with today's date.
4. Save as `Mohamad_Amir_Izzat_Cover_Letter_<Company>.docx` in the same new folder, and
   change the output filename in the script to match. Use the layout of the current role
   letter (see `CLAUDE.md`, Format). Keep the company address to up to 3 lines so the letter
   stays on one page.

## Step 5: Export and check
Export both files with the "PDF export" rules in `CLAUDE.md` (the export script).

- The font must be **TimesNewRoman**. Never attach a substitute-font PDF.
- Render and look at every page. Resume: 2 pages, no project split. Cover letter: 1 page.
- Email, LinkedIn and GitHub must be clickable links in both PDFs.
- No em dashes. No claim without evidence.

## Step 6: Create the Gmail draft
Attach these six files:

| # | File | Format |
|---|---|---|
| 1 | Resume for the role (tailored only on the detailed path) | PDF |
| 2 | Cover letter for the role (tailored only on the detailed path) | PDF |
| 3 | `Application-documents/MOHAMAD AMIR IZZAT BIN ROSDI.pdf` (SLI-01) | PDF |
| 4 | `Application-documents/SLI-02 Surat Permohonan Penempatan Pelajar.pdf` (signed) | PDF |
| 5 | `Application-documents/BLI-02 (Borang Jawapan dari Organisasi).docx` | Word |
| 6 | `Application-documents/Mohamad_Amir_Izzat_Mini_Transkrip_Degree.pdf` | PDF |

- Do not edit anything in `Application-documents/` unless I ask.
- Attach the SLI-02 **PDF**, not the Word file. The Word file grew to about 3 MB after it was
  saved with embedded fonts, and the Gmail connector takes only about 3.1 MB per request.
  If SLI-02 changes, export a new PDF from the Word file.
- Before drafting, tell me if SLI-02 is unsigned or still has no company address or date.
  BLI-02 has my home address and the transcript has my IC number and address, so point that
  out for a general inbox.
- Use the latest saved files. If a file changes after drafting, make a new draft.

**Attachment names in the email** (do not rename the files on disk):
- Resume: its own file name.
- Cover letter: its file name, without any `_30Nov` ending.
- `Mohamad_Amir_Izzat_SLI-01.pdf`, `Mohamad_Amir_Izzat_SLI-02.pdf`,
  `Mohamad_Amir_Izzat_BLI-02.docx`, `Mohamad_Amir_Izzat_Mini_Transkrip_Degree.pdf`

**Subject and body:** use the fixed template in `EMAIL_GUIDE.md`. Change only the role and
company name. Send both `htmlBody` and a plain-text `body`. Then check bold dates, links,
attachment names and proofreading.

How to attach: follow the Gmail tool's own description in your session. In the Claude app it
took a file reference (`sha256:<hash>:<absolute path>`); that may differ in Claude Code. If it
cannot attach local files, stop and tell me. Never type base64 by hand, and never call a draft
done when files are missing.

Gmail connector notes (seen 28 Nov 2026, recheck if tools change):
- The draft view may not list attachments. Ask me to check them in Gmail. Do not say "no
  attachments" from that view alone. For scheduled emails, `get_thread` did list them.
- Updating a draft removes its files. Make a new draft instead.
- Put the LinkedIn and GitHub links in the HTML body. If the connector turns them into Google
  redirect links, tell me in one line.
- Do not delete a draft without my yes.
- There was no schedule option. I schedule emails myself. A saved draft is **not** scheduled.

## Step 7: Update the tracker (Google Sheet)
"Internship Application Tracker":
https://docs.google.com/spreadsheets/d/1Maibz8DBv6Fz5XPOM_NKGCo5b9-A0On_SKtWNUfu6sI/edit
Tabs: **Applications** and **Summary** (formulas; leave it alone).

- I edit the Sheet live. Read it right before writing, check the headers, use the first empty
  row, and read it again afterwards. Do not overwrite or "fix" my cells without asking.
- Writes are read like typing in the Sheet. In the connector, `null` skips a cell.
- **Column J "Follow up on" is a formula, filled down to row 101. Never write to it.**

| Column | When a draft is made |
|---|---|
| A Company, B Role | As applied. Add "(cold email)" only if it is one |
| C Applied via | Email, Indeed, JobStreet, LinkedIn, Hiredly, Glints, MyFutureJobs, Company website, Referral, Other |
| D Status | `Draft`. Other values: Scheduled, Not sent, Sent, Reviewing, Replied, Interview, Accepted, Rejected |
| E Location, F Contact email, G Job link | Blank if not given |
| H Planned send date | Date I gave, else blank (dates look like `30 Nov 2026`) |
| I Date sent | Blank until sent |
| J Follow up on | `null` (formula) |
| K Resume sent | `Software Developer`, `Software Engineer` or `AI Engineer` |
| L Cover letter sent | For example `Software Developer (names Intel, dated 29 Nov)` |
| M SLI-01, N SLI-02 signed, O BLI-02 | `Yes` if attached to the draft or email, else `No` |
| P Reply date | Blank |
| Q Notes | Short: draft or scheduled state, file count, anything to check |

- Set `Scheduled` only when Gmail `in:scheduled` shows it or I say so. Set `Sent` and column I
  only when Gmail Sent shows it, a platform confirmation email shows it, or I tell you.
- For applications I made elsewhere, use only what I said or the confirmation email shows. Put
  "not given" in Notes for unknown files.
- "Update the sheet" means: check Gmail (scheduled, drafts, sent, confirmations, replies) with
  the connector and update the rows.

## Step 8: Report back (keep it short)
- Where the new files are, and the draft link.
- What changed in the resume, in a few lines.
- Job requirements with no evidence.
- What I must check before sending.
- Draft status: saved, scheduled (date and time) or sent. Sheet row updated or not.

Then add anything new to `project-files/memory.md` (and `profile.md` if I gave new facts).

## Batches
For several companies, finish and check one before starting the next. Each gets its own
folder (tailored path only), draft and Sheet row. The quick path reuses the same letter
file, so finish one company's PDF and draft before editing it for the next. Never put more than one company on one email.
