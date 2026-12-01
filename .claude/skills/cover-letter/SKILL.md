---
name: cover-letter
description: Write or review a one-page cover letter for a specific job or internship, based on the MIT cover letter guide and the facts in this project's profile.md. Use whenever the user mentions a cover letter, application letter or motivation letter, asks to apply to a company or job advert, pastes a job description and wants application material, or asks for feedback on a letter draft, even if they do not say "cover letter".
---

# Cover letter

A cover letter goes with the resume and asks for an interview. It works when it is aimed at
one role at one company and backs its claims with real examples. Paths below are from the
project root.

**Application with only an email and a role:** do not write or redraft a letter. Follow the
quick path in `APPLICATION_WORKFLOW.md` (change only the company name and today's date in the
current letter). The rest of this skill is for new or tailored letters.

## 1. Collect inputs first

Needed:
- **Job advert** (duties and required skills), company name and job title.
- **Why this company or role.** Ask the user. A made-up reason is easy to spot, and the user
  has to defend it in an interview. If they are unsure, offer facts from the advert or the
  company website for them to react to. Do not put personal details in any web search.

Use if available: hiring manager's name, job reference code (usually in the advert), and
anyone the user really spoke to at the company.

Ask for what is missing, one short question at a time. Ask before drafting. If the user says
to just write it, write it, but do not make up a reason or interest for them; tell them the
reason is missing and add it when they give one.

**Cold email or reply to an advert?** Ask if it is unclear. In a cold email, do not mention
any advert. If an advert is full-time and the user wants an internship, point that out in
chat; mention it in the letter only if the user wants it mentioned. A general letter with no
company is fine as a base, with a warning to tailor it before sending.

## 2. Get the facts

- Read `profile.md`. Part 2 wins over Part 1. The user's latest message wins over both.
- Read "Facts to respect" and "Check before sending" in `Role/Resume MIT Guide.md`. Those
  limits apply to letters too, and a letter's story style makes overclaiming easier.
- Never invent experience, users, results, team roles, contacts, conversations or feelings
  about the company. Ask.
- Match each main requirement in the advert to real evidence. Tell the user about important
  requirements with no evidence. Do not hide the gap with vague wording.

## 3. Structure

**Header:** user's name and contact details (match the resume), date, "Hiring Manager", company
name and company address (up to 3 lines). Address the hiring manager by name, or "Dear Hiring
Manager". Include the reference code if there is one.

**Introduction (1 paragraph):**
- First sentence: why the letter is being written (the exact role and company) and a short
  professional introduction.
- Why this role and this company.
- The two or three main strengths the user brings, chosen to fit the advert.

**Body (2 to 3 paragraphs):**
- A couple of examples that show the user can do this job, told as short stories: the
  problem, what the user did, what happened.
- Add detail the resume does not have, such as why a decision was made or what failed first.
  Do not turn resume bullets into paragraphs.
- End each example by linking the skill to the role.

**Closing (1 short paragraph):** restate interest and fit in brief, thank the reader, and
say the user looks forward to talking further. Then sign off with the user's name.

For this internship, state the dates in `CLAUDE.md`. Call the role what the user calls it
("Software Developer", not "Software Engineer", unless they say otherwise).

## 4. Special cases

- **Role outside the user's studies:** say plainly why this field and what value they bring.
- **Little directly related experience:** use transferable skills (leadership,
  communication, problem-solving, project management), each tied to a real example.

## 5. Style

- First person is normal in a letter. The "no first person" rule is only for resume bullets.
- Never use em dashes. Plain, direct wording. The letter is also a sample of how the user
  communicates.
- Do not say a skill was learned in a certain semester or came from coursework or a class
  project. The user finds that weak. State the skill level plainly and honestly, for example
  "I understand the basic fundamentals of PHP and MySQL."
- Keep test results plain: what changed and what happened, including any downside. Leave
  exact counts and test limitations for the resume or the interview. The user found a full
  test report in a letter too specific. A plain summary must still not overstate the result.
- Do not invent a reason for a design choice, a lesson learned or an order of events to make
  a story flow.
- Skip empty claims ("passionate", "hardworking", "perfect fit"). Show them with an example.
- Do not copy phrases from the samples in `references/mit-samples.md`. They show the shape
  only, and their facts belong to someone else. Read them if the shape is unclear.

## 6. Output

- One page. The approved layout (1 Dec 2026, from the writer's PDF): Times New Roman 11 pt body,
  justified, single line spacing, 12 pt after paragraphs, bold-label project bullets, and a
  company address of up to 3 lines. If it runs over, cut words; do not shrink below 10 pt.
- Template: `Role/software-engineer-intern/build_cover_letter.js` (the current layout and content).
  `Role/sample-writer-style/build_cover_letter.js` is a placeholder-only sample.
- In the header, make the email (mailto:), LinkedIn and GitHub clickable links, as on the
  resume, and check that the PDF has the link annotations.
- Use the same font as the resume being sent (Times New Roman for MIT and Times, Inter for
  the Inter versions).
- Save as `Role/<role-or-company>/Mohamad_Amir_Izzat_Cover_Letter_<Company or Role>.docx`
  and `.pdf`, with the build script beside them. Keep the underscores. Do not change saved
  resumes. Build with the `docx` package in `project-files/node_modules`.
- Export with the "PDF export" rules in `CLAUDE.md` (the export script).
- Render the PDF and check it is one page with the right font.

## 7. Reply and review

Keep the reply short: where the files are, which claims the user should check, and any
requirement with no evidence. Never send the letter anywhere. If asked for the email itself,
give a short subject line and two or three sentences, and say which files to attach.

When reviewing an existing draft, check it against sections 2 to 6 and list the most
important problems first. Rewrite only if asked.
