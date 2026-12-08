# Runbook for prospective real participant sessions

**This document contains no participant data.** It is an expert review by the project team with AI assistance, not user research. All instructions below are prospective. No participant responses, quotations, scores or study findings are supplied.

The requested recruitment increment is five real sessions toward a target of ten. Five existing real sessions are **UNKNOWN**, not established: `PRODUCT.md:28` states that only synthetic participant data exist and no participant study has run; `docs/EXPERIMENTAL_PLAN.md:26` also states that no study has been conducted. Do not describe this work as extending an existing sample until a separate audit verifies actual consented records. If none exist, five prospective sessions cannot be reported as ten. Synthetic rehearsals must never fill the gap.

## Scope, evidence and decisions required before recruitment

This is a practical operating procedure for the current local app, not ethics approval or a completed protocol. App-specific statements cite repository paths and line numbers. Recruitment and analysis instructions are proposed procedures, not empirical findings. Code was inspected at revision `24299ed16a9aa3d3404f8f94a36680d3773ced3d` on 8 December 2026. A read-only installed-Chrome check of `http://127.0.0.1:3000/session` confirmed the setup heading, notices, labels and available films; it did not create a session, collect data, test complete playback or establish accessibility for DHH participants.

The study lead must resolve and record these items in a dated protocol outside this public repository before approaching participants:

| Decision | Current status | Required action |
| --- | --- | --- |
| Institutional ethics approval and applicable instructor review | UNKNOWN | Confirm the institutional route, approval or documented determination, protocol version and permitted recruitment/consent process before real sessions. |
| Existing real sessions, consent scope and original protocol | UNKNOWN | Audit originals and recruitment/consent records; establish the actual eligible starting sample. |
| Recruiter, recruitment channels and compensation | UNKNOWN | Approve accessible invitation, eligibility screening, compensation and withdrawal arrangements. |
| Controlled storage, authorized access, retention/deletion and withdrawal deadline | UNKNOWN | Assign responsible people and exact approved locations and dates. |
| Study design, stimulus, practice material and instruments | Proposed below; not approved | Freeze these before recruitment; use a versioned amendment if a verified earlier protocol differs. |
| Caption/content review and accommodations | UNKNOWN | Review the exact material with DHH collaborators, confirm rights and accommodations, and resolve material faults before participants see it. |

These open decisions follow the existing requirement to agree eligibility, compensation and ethics before recruitment (`docs/EXPERIMENTAL_PLAN.md:42`) and to freeze materials, app and annotation versions (`docs/EXPERIMENTAL_PLAN.md:96`). Do not resolve unknowns by copying defaults and calling them approved.

## Recruitment and inclusion

Proposed inclusion criteria are adults able to give the approved informed consent, who self-identify as Deaf or hard of hearing, use or wish to use captions for film, and can undertake the approved English-caption task with their preferred communication accommodations. The app locks the study caption track to English (`src/lib/viewer-caption-track.ts:6`–`src/lib/viewer-caption-track.ts:9`). Describe this language constraint transparently; do not frame English literacy as a universal DHH characteristic. Do not require audiograms, medical records, speech or use of hearing technology. Do not enroll children under this adult protocol merely because the setup has a Child option.

Recruit through approved DHH community organizations, accessibility groups or participant networks using accessible written invitations and, where appropriate and approved, a sign-language version. Ask permission before using a group's recruitment channel. State the activity, film/content information, recording scope, compensation, voluntary nature, available communication formats, breaks and contact method. Avoid promises of benefit. Keep an actual recruitment log in controlled storage: channel, dates, eligibility decisions, consent, attendance, completion and reasons voluntarily provided for withdrawal. Report actual counts later; none are known here.

Ask each participant how they prefer to communicate and whether they want an interpreter, written instructions, larger text, lighting adjustments or breaks. Ask caption-use frequency using the frozen definitions for frequent, occasional and rare; these are the app's strata (`src/lib/allocation.ts:1`), but thresholds are not defined by that code and must be set before screening. Record only necessary self-described background with consent, as proposed in `docs/EXPERIMENTAL_PLAN.md:42`. Do not infer hearing status or communication preference from appearance or speech.

## Ethics and consent checklist: stop gate

Complete each item before opening a real participant's saved viewer:

- Confirm institutional ethics approval or the institution's documented determination that applies to this exact study; confirm any instructor review. Record the reference, approved version and restrictions in controlled protocol records. Current approval status is UNKNOWN.
- Provide the approved accessible information sheet and consent form. Explain purpose, tasks, foreseeable burdens, film content, voluntary participation, breaks, withdrawal, compensation, data fields, access, retention and withdrawal deadline. Check understanding in the participant's preferred format without testing or pressuring them.
- Obtain consent through the institutionally approved process before collecting study data. Keep signed consent and contact information separate from pseudonymous exports. Obtain any separate permission required for audio, video, screen capture or verbatim quotations; none is implied by this runbook.
- Explain that the app's “I am preparing a local technical rehearsal; study consent is handled separately.” checkbox is a technical acknowledgement, **NOT formal research consent** (`src/components/session-setup.tsx:22`). Setup explicitly says it is not an approved participant study (`src/components/session-setup.tsx:17`). The recorder repeats this limitation (`src/components/study-rehearsal.tsx:6`); the JSON purpose field remains `technical-rehearsal-not-formal-research-consent` (`src/lib/telemetry-storage.ts:31`). Do not change that field to manufacture evidence of consent.
- Explain that loading a saved study viewer starts local recording automatically, or resumes its recording state; consent must therefore precede opening it (`src/components/hooks/use-rehearsal.ts:16`; `src/lib/telemetry-storage.ts:15`; `src/lib/telemetry-storage.ts:17`).
- Confirm the agreed controlled storage and backup are usable. Do not place participant exports, identity keys, consent forms or interview recordings in Git, `public/`, model services or this runbook (`docs/EXPERIMENTAL_PLAN.md:88`; `docs/EXPERIMENTAL_PLAN.md:90`).

Stop or reschedule for a participant request, distress, unreadable captions, major timing drift or playback failure. Record the reason factually without inventing a response or replacing missing data. These stopping conditions are specified in `docs/EXPERIMENTAL_PLAN.md:92`.

## Freeze the protocol and equipment

Proposed executable configuration for a new adult feasibility study: **Between participants**, **Soar only**, baseline versus personalized as allocated, four exploratory items and Raw NASA-TLX enabled, comprehension disabled, checkpoint fields blank, reading pace 20 characters per second, extra reading time off and sound-position setting on. These are preparation choices for review, not evidence of optimal reading speed. Setup currently initializes Soar, adult, between-participants, these instruments, pace and ticks, with extension/comprehension off (`src/components/session-setup.tsx:10`–`src/components/session-setup.tsx:12`). This configuration evaluates the available short film; it does not establish the plan's continuous 20–30 minute hypothesis (`docs/EXPERIMENTAL_PLAN.md:18`; `docs/EXPERIMENTAL_PLAN.md:46`).

If five authentic earlier sessions are later supplied, use their approved, compatible frozen configuration for an extension, or document a new cohort/amendment and analyze separately. Do not silently adopt the proposed configuration above and pool incompatible studies. Do not switch to a within-participant pilot midway to obtain preferred results.

Before recruitment, store a frozen protocol manifest containing exact app Git revision, dirty-file state, caption/media/question file paths and SHA-256 hashes, browser/OS/device versions, film edit/source and actual duration, practice material, condition definitions, seed and allocation CSV hash, instrument flags, checkpoint lists, sign-language assets, pace, extension, tick setting, environment/volume policy, facilitator script version, exclusions, missing-data/scoring rules and analysis plan. A build field alone is insufficient: the app uses `NEXT_PUBLIC_APP_VERSION` or falls back to `local` (`src/components/hooks/use-rehearsal.ts:4`). Do not report `local` as a verified commit SHA.

Before each visit:

- Use the designated study laptop, installed browser and persistent study browser profile. Use the same origin, `http://127.0.0.1:3000`, throughout. Avoid private browsing and concurrent study tabs. Reserve an accessible quiet room with participant-approved lighting, seating, screen distance, power and unobstructed communication/interpreter sight lines.
- Check `http://127.0.0.1:3000/session`. If the dev server is down, run `npm run dev` from `/Users/zuhairmerchant/Scene-Captions`; wait until the page loads. Do not reinstall packages or regenerate captions as part of a participant visit. Startup is documented in `README.md:82`–`README.md:87`.
- In a separate technical rehearsal browser profile, play the exact selected film from start to end beforehand, check actual captions and timing, seek both ways, test pause, settings, surveys, reload and downloads. Do not synthesize playback or responses and call that a participant session. Use approved practice material distinct from the measured story (`docs/EXPERIMENTAL_PLAN.md:64`). Practice material remains UNKNOWN until selected and reviewed.
- Check display zoom, caption readability, keyboard focus, input device, network/media availability, storage availability and download destination. Agree an audio policy and participant accommodations before the study; apply it consistently and document necessary deviations without asking participants to remove hearing devices.
- Confirm no storage/recovery warning is present, that controlled storage and backup are reachable, and that prior raw exports and allocation list have been backed up. Browser storage may be lost; it is not a backup (`docs/EXPERIMENTAL_PLAN.md:90`).

## Prepare the fixed allocation before recruitment

1. Open `/session` in the designated study browser. Choose **Between participants** in **Design**. Use a single, agreed **Allocation seed** for a new approved study, then select **Generate allocation list** and **Export allocation CSV** before recruitment. Archive the file and its hash with the frozen protocol. If continuing a verified study in a fresh browser, import its full authoritative allocation CSV rather than generate a new one. The setup exposes these controls and disables seed changes, generation and import once local assignments exist (`src/components/session-setup.tsx:20`).
2. The list is seeded separately for frequent, occasional and rare caption-use backgrounds. Each block has two baseline and two personalized rows, shuffled within the block; the generator defaults to twenty rows per stratum (`src/lib/allocation.ts:1`; `src/lib/allocation.ts:5`). These are allocation rows, not recruited participants. The CSV fields are `slot,stratum,condition,participant_id` (`src/lib/allocation.ts:10`).
3. Each new participant claims the first unused row in their selected stratum, not a researcher-chosen condition (`src/lib/study-session.ts:27`–`src/lib/study-session.ts:30`; `src/components/session-setup.tsx:15`). Slot labels use the stratum and a one-based row number (`src/lib/allocation.ts:5`). The condition is baseline or personalized and remains the same for every selected film (`src/lib/allocation.ts:8`; `src/lib/study-session.ts:7`). Keep a single authoritative list across devices; browser-local allocation cannot coordinate multiple computers automatically (`docs/EXPERIMENTAL_PLAN.md:90`).
4. Re-export and securely archive the updated allocation CSV after each assignment. Do not regenerate it to improve group balance. Do not reuse a withdrawn participant's slot or ID silently; retain allocation history and document the predeclared rule for replacements. Allocation import is not a session/telemetry restore: its parser accepts allocation rows only (`src/lib/allocation.ts:12`), whereas saved-session lookup requires a local registry entry (`src/components/study-context.tsx:6`).

For clarity, the alternative **Within-participant pilot** is a different design. Its two-condition mode needs two distinct films and crosses baseline/personalized and film order over four sequences; its three-condition mode needs three distinct films and uses Essential/Balanced/Rich over eighteen slots. Automatic unused pilot slots and reasoned overrides apply to that design, not the between-participant list (`src/components/session-setup.tsx:20`; `src/lib/allocation.ts:7`; `src/lib/study-session.ts:13`). Do not claim that five further participants complete those counterbalancing schedules.

## Create and open each session

Use this sequence after approved consent and practice. Record each selected setting and the actual saved assignment in the controlled session manifest.

1. Open `/session`. Enter an unused **Participant code** matching `P-` followed by three to six digits; do not enter a name. The app validates `^P-\d{3,6}$` (`src/lib/study-session.ts:6`). Assign codes from an external master pseudonym register so they remain unique across browsers and cohorts. The setup rejects a participant ID already saved locally; use its **resume session** link for an interruption (`src/components/session-setup.tsx:15`; `src/components/session-setup.tsx:24`). Do not assume that apparent local uniqueness proves global uniqueness.
2. Set a **Researcher code** of four to eight digits and store it in the approved restricted credential record, not in participant notes or filenames. Only a salted SHA-256 credential is stored; this deters casual access and is not a security boundary (`src/lib/researcher-code.ts:3`; `src/lib/researcher-code.ts:15`–`src/lib/researcher-code.ts:20`).
3. Set **Participant group** to **Adult**, **Caption-use background** to the screened stratum and **Design** to **Between participants**. Confirm an unused allocation remains in that stratum (`src/components/session-setup.tsx:17`; `src/components/session-setup.tsx:20`).
4. Under **Films to include**, use the frozen selection. For the proposed new configuration, keep **Soar** only. The offered sound-caption films are **Big Buck Bunny**, **Soar** and **Hair Love**; Sintel and Tears of Steel are hidden because they lack sound captions (`src/components/session-setup.tsx:6`–`src/components/session-setup.tsx:8`; `src/components/session-setup.tsx:19`). If an approved protocol selects multiple films, their canonical catalogue order is rotated by the allocation row's index within its stratum, and the resulting order is saved; checkbox click order does not define viewing order (`src/lib/study-session.ts:25`; `src/lib/allocation.ts:8`; `src/components/session-setup.tsx:15`).
5. Keep **Allow extra reading time for sound captions** at the frozen value. The proposed configuration leaves it unchecked. Setup describes the potential reading/timing tradeoff and baseline/Original source timing (`src/components/session-setup.tsx:18`). Do not change this option between conditions after collection starts.
6. Under **Checkpoints and instruments**, leave all **checkpoint seconds (comma separated)** fields blank for the proposed continuous-viewing configuration. If checkpoints are approved instead, prepare an exact per-film list in seconds at narrative boundaries before recruitment; enter unique, increasing, nonnegative times strictly before that film's end. Use identical lists for that film in every condition. Setup rejects mismatches with saved sessions and timestamps at/after the duration; the schema enforces ordered unique times (`src/components/session-setup.tsx:15`; `src/lib/study-session.ts:7`). A separate browser cannot enforce consistency with another browser: compare against the frozen manifest manually.
7. Leave **Include reviewed comprehension questions when available** unchecked for the proposed configuration. The current Soar question is marked `example: true` (`data/study/soar-questions.json:5`–`data/study/soar-questions.json:12`), and the question selector excludes examples (`src/lib/study-surveys.ts:36`). Checking the box does not produce validated comprehension questions. Only Soar has a question file wired into the home page (`src/app/page.tsx:1`; `src/app/page.tsx:47`). Adding reviewed questions or a study film is separate implementation/material approval work; it is not performed by this runbook.
8. Enable **Include four exploratory 7-point items** and **Include Raw NASA-TLX (six subscales)** if these match the frozen protocol (`src/components/session-setup.tsx:21`). Leave the optional sign-language map as `{}` unless approved local clips exist and have been checked. Paths must start `/study/`, end `.mp4` and contain no `..` (`src/lib/study-surveys.ts:2`; `src/components/session-setup.tsx:21`). A map field does not supply an interpreter or translate the study automatically.
9. Set **Reading pace** and **Show sound positions on the scrub bar** to the frozen values. The pace choices are 15, 17 and 20 characters per second; the setup explicitly says group defaults are preparation choices, not measures of individual reading ability (`src/components/session-setup.tsx:22`). The proposed configuration uses 20 and the checked sound-position setting.
10. Tick the technical-preparation acknowledgement only after separate formal consent has been handled, then select **Create session**. Verify the success message's saved slot and every `film: condition` entry. Stop on an error; do not repeatedly create replacement sessions. The registry stores the sequence and session settings before exposing **Open saved session** (`src/components/session-setup.tsx:15`; `src/components/session-setup.tsx:22`).
11. Record participant ID, generated session ID, allocation slot, stratum, sequence and protocol version in the controlled manifest. Select **Open saved session** only when the participant is ready, because the study recorder starts on load (`src/components/hooks/use-rehearsal.ts:16`). Links resolve only in the browser holding the saved registry (`src/components/study-context.tsx:6`).
12. Confirm the correct film and usable captions before beginning the measured task. Study mode maps baseline to the baseline viewer and the other assignments to the personalized renderer; only an assigned personalized session exposes sound-setting controls, while fixed assignments preserve their specified sound settings (`src/components/workspace.tsx:30`–`src/components/workspace.tsx:31`; `src/components/workspace.tsx:54`; `src/lib/study-session.ts:16`–`src/lib/study-session.ts:19`). Do not manually switch conditions to help a participant.

## Participant tasks and facilitator script

Give these instructions verbatim in the agreed accessible communication format; translated delivery must preserve meaning and its approved version must be recorded. Text in brackets below is a facilitator instruction, not spoken wording. This script is proposed study material, not a participant quotation.

### Welcome and consent check

> Welcome. Thank you for considering this session. We are studying how people use sound captions while watching a film. We are evaluating the interface, not your ability. There is no preferred setting and no right answer about your experience. You may ask questions, take a break, skip a survey item or stop at any time under the arrangements in your information sheet. Before we begin, we will review the approved information and consent materials in your preferred format.

[Complete the approved consent process. Confirm communication and access needs; do not start the saved viewer yet. Use the approved information sheet for actual compensation, storage, withdrawal and contact details rather than inventing them in this script.]

### Practice task, excluded from outcome analysis

> We will first use a separate practice clip. Please start and pause it, find the caption settings, and choose an appearance you can read comfortably. You may use the keyboard or pointer. In a session that offers sound preferences, you may try them and keep whichever you prefer. You do not have to change a setting. Please tell me if the text, controls or instructions are difficult to use.

[Use the frozen distinct practice material. Demonstrate only common navigation needed for access; give equal procedural assistance across assignments. Practice completion and assistance belong in the procedural log, not scored comprehension. Common transport controls include play/pause, seeking, mute, speed, caption settings, help and fullscreen (`src/components/player-controls.tsx:22`–`src/components/player-controls.tsx:23`). The visible transport does not render an Original control in this revision; do not instruct participants to find one based solely on older documents (`src/components/player-controls.tsx:20`–`src/components/player-controls.tsx:25`).]

### Think-aloud rules

> During practice, you may describe what you are trying to do in your preferred communication mode. I will not ask you to think aloud during the measured film. Please watch as you normally would. You can pause to ask for help or a break. After the film, I will ask about your experience. You do not need to speak aloud or explain a choice while making it.

[Do not impose continuous spoken think-aloud on DHH participants or introduce concurrent tasks during measured viewing. This follows the plan's instruction to avoid researcher prompts during viewing (`docs/EXPERIMENTAL_PLAN.md:66`). Record unsolicited comments only with the approved permission and label any translation.]

### Measured viewing task

> Please watch the assigned film from the beginning to the end once, using the captions to follow the story and sounds. You may use the appearance controls to make the captions comfortable. If this session offers sound preferences, you may change them or leave them as they are. Please use pause or ask me if you need a break or encounter a problem. I will remain quiet while you watch.

[Open the saved study session after consent/practice. Record the boundary between preparation and measured viewing in the procedural log because recording starts on viewer load (`src/components/hooks/use-rehearsal.ts:16`). Do not require a quota of changes, seeks or toggles. Do not expose the future sound timeline or researcher panel during viewing; nonstudy research tools are excluded when a study session is active (`src/components/workspace.tsx:57`; `src/components/workspace.tsx:78`).]

### Checkpoints and end-of-film task

> If the film pauses for a question, please choose the answer that fits your experience and select Continue. You may select Skip this item to leave it unanswered. After the film, please answer or skip each experience question in the same way. There is no preferred rating.

[The proposed configuration has no checkpoints. If approved checkpoints are used, the app pauses for an effort item and optionally a non-example comprehension item; a seek that crosses a checkpoint can record system-missing responses (`src/components/study-surveys.tsx:10`–`src/components/study-surveys.tsx:13`). Continue requires a selected choice, Skip records null, and Escape is deliberately inert (`src/components/study-surveys.tsx:18`–`src/components/study-surveys.tsx:24`; `src/components/study-surveys.tsx:42`). Do not choose a response for the participant. Completion stops recording for that film and automatically advances if another sequence entry exists; there is no required “Next film” step (`src/components/study-surveys.tsx:15`). For an approved multi-film protocol, repeat the measured-viewing and survey tasks in saved order, offering the planned break.]

### Neutral prompts when help is requested or during practice/debrief

> What are you trying to do?
>
> What did you expect to happen?
>
> Please tell me more about that.
>
> Would you like to continue, take a break or stop?

[Use only when appropriate. Do not suggest that a particular caption is clearer, that personalization should help, or that a participant should change their rating. Give factual procedural help if necessary and log its timing and content.]

### Debrief task

> Which sounds were easy or difficult to understand?
>
> Did recurring sounds feel consistently described? Give an example.
>
> Did reading become more tiring as the video progressed? When?
>
> Did you feel able to control or ignore personalization?
>
> What would you change before using this for a full film?
>
> Is there anything else you want us to understand about your experience? Thank you. We will now follow the information sheet's arrangements for any questions, compensation and withdrawal.

The first five debrief prompts are copied from `docs/EXPERIMENTAL_PLAN.md:113`–`docs/EXPERIMENTAL_PLAN.md:117`. Ask about actual experience without assuming that recurring sounds, fatigue or personalization were noticed. Do not convert silence into agreement. Take pseudonymous notes; obtain the separately approved permission before recording or retaining quotations.

## Exact app instrument wording

These are instrument definitions, not observed answers. The adult end survey presents enabled custom items first and TLX items next (`src/lib/study-surveys.ts:44`–`src/lib/study-surveys.ts:46`). No SUS instrument is defined by this end-item function; do not label custom ratings as SUS or calculate a SUS score from them (`src/lib/study-surveys.ts:39`–`src/lib/study-surveys.ts:46`).

### Four adult exploratory items

All use choices 1–7 with endpoint text; intermediate numbers have no extra labels (`src/lib/study-surveys.ts:44`). Exact prompts and anchors are from `src/lib/experiment.ts:16`–`src/lib/experiment.ts:21`:

| Export key suffix | Exact prompt | 1 | 7 |
| --- | --- | --- | --- |
| effort | How much effort did reading the captions take? | Very little | Very much |
| consistency | How consistent did captions for recurring sounds feel? | Very inconsistent | Very consistent |
| control | How much control did you feel over the captions? | Very little | Very much |
| comfort | How comfortable were the captions to read? | Very uncomfortable | Very comfortable |

Higher effort is worse; higher consistency, control and comfort are more positive. Preserve item-specific polarity; these are exploratory items, not a validated cognitive-load scale (`src/lib/study-surveys.ts:44`; `docs/EXPERIMENTAL_PLAN.md:74`).

### Raw NASA-TLX

The exact task sentence is **“The task: watching the film with these captions.”** (`src/lib/study-surveys.ts:12`). Each item offers 0–100 in steps of 5, without an initially selected value (`src/lib/study-surveys.ts:13`; `src/lib/study-surveys.ts:45`; `src/components/study-surveys.tsx:27`). Copy the wording exactly:

| Export key suffix | Exact prompt | 0 | 100 |
| --- | --- | --- | --- |
| tlx-mental | How mentally demanding was the task? | Very low | Very high |
| tlx-physical | How physically demanding was the task? | Very low | Very high |
| tlx-temporal | How hurried or rushed was the pace of the task? | Very low | Very high |
| tlx-performance | How successful were you in accomplishing what you were asked to do? | Perfect | Failure |
| tlx-effort | How hard did you have to work to accomplish your level of performance? | Very low | Very high |
| tlx-frustration | How insecure, discouraged, irritated, stressed and annoyed were you? | Very low | Very high |

Prompts and order are from `src/lib/study-surveys.ts:14`–`src/lib/study-surveys.ts:22`; anchors are from `src/lib/study-surveys.ts:45`. The app computes the unweighted arithmetic mean only if all six values are finite numbers within 0–100; otherwise the score is null (`src/lib/study-surveys.ts:23`). Do not reverse performance a second time, weight subscales, impute skipped answers or call the score weighted NASA-TLX.

### Optional checkpoint and child items

The adult checkpoint asks **“How hard was it to follow the captions?”**, with 1 **“Very easy”** to 7 **“Very hard”** (`src/lib/study-surveys.ts:30`–`src/lib/study-surveys.ts:33`). It is not the same prompt as the end effort item. Reviewed comprehension prompts/choices depend on the approved question file and are currently unavailable as real instruments; **“Unsure”** is appended if an eligible question exists (`src/lib/study-surveys.ts:36`).

For completeness, the app's Child configuration has the following exact wording, but is outside this proposed adult protocol (`src/lib/study-surveys.ts:24`–`src/lib/study-surveys.ts:25`; `src/lib/study-surveys.ts:30`; `src/lib/study-surveys.ts:40`–`src/lib/study-surveys.ts:42`):

| Item | Exact prompt | Ordered choice labels, 1 through 5 |
| --- | --- | --- |
| checkpoint effort | How easy was it to follow the captions? | Very hard; Hard; In between; Easy; Very easy |
| child-readability | How easy were the captions to read? | Very hard; Hard; In between; Easy; Very easy |
| child-control | Could you make the captions work for you? | Not at all; A little; Some; Mostly; Yes |
| child-story | How easy was it to follow the story? | Very hard; Hard; In between; Easy; Very easy |

The child branch returns its configured items instead of the adult custom/TLX set (`src/lib/study-surveys.ts:40`–`src/lib/study-surveys.ts:44`). It must not be described as a validated Smileyometer (`docs/EXPERIMENTAL_PLAN.md:9`).

## Export after every session and handle interruptions

1. Wait for the final end survey to complete or record a withdrawal/technical interruption. Normal completion stops recording; do not press **Start rehearsal** afterwards to create additional measured activity (`src/components/study-surveys.tsx:15`; `src/components/study-rehearsal.tsx:6`). If stopping early while recording, use the unlocked **Stop recording** control and document the reason (`src/components/study-rehearsal.tsx:6`).
2. Below the film/footer select **Researcher**, enter that session's four-to-eight-digit code, and select **Unlock controls**. Closing the dialog clears the unlocked state and code (`src/components/workspace.tsx:89`; `src/components/researcher-dialog.tsx:14`–`src/components/researcher-dialog.tsx:17`; `src/components/researcher-dialog.tsx:37`–`src/components/researcher-dialog.tsx:43`). A saved session without a credential does not offer code unlock; follow its recovery message rather than bypassing the check (`src/components/researcher-dialog.tsx:44`).
3. Add a factual **Researcher note (no names or contact details)** only if authorized. Click outside the field to save the note-edit audit. Do not enter ratings in the researcher's **Exploratory end-of-video ratings** dropdowns as a substitute for participant survey responses: those edits are explicitly researcher-sourced, whereas the participant dialog emits participant-sourced events (`src/components/study-rehearsal.tsx:7`; `src/components/study-surveys.tsx:22`).
4. Select **Export full JSON**, **Export events CSV** and **Export summary CSV** (`src/components/study-rehearsal.tsx:8`). Default names are `scenecaptions-{participant_id}-{session_id}.json`, `scenecaptions-{participant_id}-{session_id}-events.csv` and `scenecaptions-{participant_id}-{session_id}-summary.csv` (`src/components/study-rehearsal.tsx:5`; `src/components/study-rehearsal.tsx:8`). Braces describe naming fields, not actual participant records.
5. In approved controlled storage, create an immutable capture directory named `{cohort}/{participant_id}/{session_id}/{capture_UTC}/raw/`; retain downloaded basenames and record any browser-added duplicate suffix. Keep pseudonymous session notes, the session configuration manifest and allocation snapshot alongside a provenance manifest outside `raw/`. Never overwrite an earlier capture. Record source filename, capture time, byte size, SHA-256, collector and reason for each export/re-export.
6. Verify that all files open. Check JSON `schema_version`, `context.participant_id`, `context.session_id`, event assignment/film/version fields, `answers`, `note`, `recording` and `storage_warning` against the actual manifest; these fields are exported by `src/lib/telemetry-storage.ts:31`, with context fields defined at `src/lib/telemetry.ts:24`. Do not treat a missing file, warning or missing answer as zero. Copy to the approved backup and verify matching hashes before ending the visit or clearing anything.
7. Export actions themselves append researcher audit events before each download (`src/components/study-rehearsal.tsx:4`; `src/components/study-rehearsal.tsx:8`). Therefore sequential JSON and CSV downloads can legitimately have different audit-event counts. Preserve each snapshot, use the full JSON as the canonical raw analysis source, and derive harmonized CSV tables from that snapshot during analysis. Do not hand-edit downloaded event rows to make counts agree. The app's event CSV uses the union of event keys rather than a guaranteed fixed header (`src/lib/telemetry.ts:29`).
8. After verifying exports, close/relock researcher controls; if leaving the session, use the unlocked **Leave study mode** control. It logs the action, stops recording and returns to setup (`src/components/workspace.tsx:89`; `src/components/study-context.tsx:8`). Export the updated allocation CSV from `/session` and back it up. Do not clear browser storage until authorized under the retention procedure.

For an interruption, record time, film position, reason, participant wishes and whether any data were lost. Resume via **Saved sessions** in the same browser; the registry resolves the session and the recorder restores saved events/position (`src/components/session-setup.tsx:24`; `src/components/study-context.tsx:6`; `src/lib/telemetry-storage.ts:13`–`src/lib/telemetry-storage.ts:17`; `src/components/workspace.tsx:40`). Treat a resumed session as the same participant, not another sample. If storage is full/unavailable, recording can continue only in memory and the warning instructs immediate export before reload (`src/lib/telemetry-storage.ts:30`). Pause the activity and export available data through Researcher controls; preserve the warning and do not promise full recovery. An unrecoverable record remains incomplete, with a documented reason.

## Data hygiene and provenance-preserving merge

The app keeps the study registry at `scenecaptions.study-registry.v1` and participant profiles in a session/participant-specific namespace (`src/lib/study-session.ts:9`; `src/lib/study-session.ts:21`). Telemetry manifests and chunks use `scenecaptions.telemetry.v2.{session_id}` and numbered chunk keys (`src/lib/telemetry-storage.ts:12`–`src/lib/telemetry-storage.ts:14`). This is browser-local storage, not a shared authenticated research database or automatic backup (`docs/EXPERIMENTAL_PLAN.md:90`). The exact approved export/backup location and retention date remain UNKNOWN until the study lead records them.

Keep names, contact details, signed consent and the identity-to-code key in separate restricted storage. Use only pseudonymous IDs in notes and analysis. Pseudonymization does not make free text or timestamped events anonymous; review notes and quotations for identifying content. Do not upload raw records, voices or faces to models (`docs/EXPERIMENTAL_PLAN.md:88`). Do not place private records in this repository or attach them to a public issue. Follow the institutionally approved retention, access, withdrawal and deletion procedure, including backup handling.

Merge procedure, performed on controlled copies with a reproducible local analysis workflow:

1. **Audit the claimed earlier cohort.** Obtain immutable originals, consent/eligibility verification, protocol/material versions and collection provenance. Classify every candidate record as verified real, synthetic technical rehearsal, duplicate export, ineligible, withdrawn, incomplete or UNKNOWN as supported by records. The JSON `purpose` label or a syntactically valid participant ID does not prove real participation or consent (`src/lib/telemetry-storage.ts:31`; `src/lib/study-session.ts:6`). Quarantine unknowns and rehearsals from participant analyses. Do not count five earlier participants without verified evidence.
2. **Register every capture.** Keep original cohort, original participant ID, session ID, source file path/hash, capture timestamp, protocol/app/material versions, recruitment channel, consent-verification reference (not the consent form), eligibility, completion, exclusion/withdrawal status and reviewer in a provenance table. Keep identity data out. Use a composite key of cohort, original participant ID and session ID; if codes collide across cohorts, create a separate stable analysis ID with a retained crosswalk. Never silently rewrite source IDs.
3. **Resolve repeated exports.** Compare session IDs, exact file hashes, event sequences, answers and warnings. Identical bytes are duplicate captures, not new sessions. A later partial/full capture of the same session needs a documented canonical-selection decision; preserve both. Different sessions for one real participant do not increase independent participant n. The telemetry schema has no event UUID (`src/lib/telemetry.ts:26`); do not deduplicate solely by identical timestamps or blindly append cumulative exports.
4. **Check compatibility before pooling.** Compare design, film/edit, caption versions, instructions, accommodations, item wording/anchors, checkpoint schedule, pace, extension, recruitment eligibility and allocation procedures. Retain cohort and version fields on every derived row. Material/protocol differences require separate strata/cohort reporting or an explicit documented harmonization rationale. Do not combine within-pilot observations with a between-participant comparison as if randomized under one protocol.
5. **Derive tables from one canonical JSON capture per session.** Preserve all raw fields and source hashes. Keep event order and source (`participant`, `system`, `researcher`), sequence index, film, assignment and timestamps (`src/lib/telemetry.ts:3`; `src/lib/telemetry.ts:24`–`src/lib/telemetry.ts:27`). Separate practice/preparation, measured viewing, samples and researcher actions using the procedural log and event flags. Never concatenate CSV files positionally: headers vary (`src/lib/telemetry.ts:29`).
6. **Extract responses carefully.** End items use keys `end:{film_id}:end:{item_key}`; checkpoint items use `checkpoint:{film_id}:{seconds}:{item_key}` (`src/components/study-surveys.tsx:10`; `src/components/study-surveys.tsx:22`). `answers` also contains pending/completion/shown-time bookkeeping, not just response values (`src/components/study-surveys.tsx:10`; `src/components/study-surveys.tsx:15`; `src/components/study-surveys.tsx:23`). Require item/scale/source agreement between canonical events and answer state; flag discrepancies rather than choose favorable values. Keep participant skips, system-missed checkpoints and unavailable records as distinct missing reasons (`src/components/study-surveys.tsx:13`; `src/components/study-surveys.tsx:22`).
7. **Reconcile and freeze a derived release.** Check unique real participants versus sessions, consented inclusion, allocations, completion, all expected films/items, missingness and raw-to-derived lineage with a second team reviewer where feasible. Record analysis code version, input hashes, exclusions and decisions. Retain a dated release manifest so every table/quotation can be traced to its source. Do not edit originals to repair conflicts; use documented transformations and preserve UNKNOWN where verification fails.

## Prespecified analysis and empty result templates

Freeze this analysis before examining new outcomes. The target is a feasibility sample, not an achieved n or a power calculation. Report the actual verified number recruited, consented, started, completed, analyzed and excluded by cohort and condition with reasons. Report n of participants separately from number of sessions, films, event rows and answered items. A target of ten and an increment of five are planning quantities only.

For compatible between-participant data, summarize each adult custom item separately with individual responses and condition-specific medians/ranges, denominators and missing counts; do not average opposite-polarity items into an invented usability score. Summarize the six TLX subscales and complete-case unweighted Raw TLX by film/condition, retaining the actual participant denominator. A skipped subscale leaves Raw TLX missing (`src/lib/study-surveys.ts:23`). If repeated films exist, retain participant nesting; do not treat each film as a new person. The app's summary CSV stores Raw TLX by film rather than one pooled score (`src/lib/telemetry.ts:30`).

Predeclare which behavioral counts are session-level and which are measured-viewing/film-level. Inspect event `source` and `sample` before counting participant settings changes, seeks, pauses or caption exposure; sample exposure and researcher export actions are separate constructs (`src/lib/telemetry.ts:4`; `src/lib/telemetry.ts:14`; `src/lib/telemetry.ts:30`). Caption exposure is a rendered-caption event count, not comprehension, attention or reading success. Do not interpret many toggles or seeks alone as confusion (`docs/EXPERIMENTAL_PLAN.md:76`). Response time is prompt-to-submission wall time and can include interruption/reload; use interruption flags and do not label it pure decision time (`src/components/study-surveys.tsx:22`–`src/components/study-surveys.tsx:23`; `docs/EXPERIMENTAL_PLAN.md:9`).

No validated comprehension outcome is available for the proposed configuration. If reviewed questions and a frozen answer key are added in a separately approved protocol, prespecify eligible questions, correctness, Unsure, skipped/system-missing handling and denominators before outcomes are inspected; report item difficulty and film/cohort differences. Do not fabricate question scores or present ratings as comprehension. The current example is excluded by code (`src/lib/study-surveys.ts:36`).

Use a documented qualitative codebook for debrief notes/transcripts; retain source note IDs, language/translation status, exact consented quotations and analyst decisions. A second reviewer may review codes and disagreements; do not call AI-assisted team review independent user research (`docs/EXPERIMENTAL_PLAN.md:84`). Report negative cases and uncertainty. Group contrasts are exploratory; no inferential test, interval or effect-size method has been approved here (UNKNOWN). Freeze any such method before inspecting outcomes; otherwise use transparent descriptive reporting and avoid efficacy or population-wide claims (`docs/EXPERIMENTAL_PLAN.md:80`–`docs/EXPERIMENTAL_PLAN.md:82`).

`results_templates.csv` is a **single rectangular CSV containing a header only, with zero data rows**. It deliberately contains no mock participants, examples, scores or placeholder-valued records. Make separate controlled copies for the following planned tables, retaining the shared schema and populating `table_type` only when real verified records exist:

| Planned table_type | Unit and relevant columns |
| --- | --- |
| participant_provenance | One participant/session/capture decision; IDs, provenance, protocol, recruitment/consent/eligibility, completion/exclusion and configuration columns. |
| item_response | One actual participant item per film/checkpoint; item ID, wording, scale, response, source, missing reason and timing columns. |
| participant_measure | One derived measure per participant/film; measure, value, unit, numerator/denominator and transformation columns. |
| group_summary | One cohort/condition/film/measure summary; participant/session/answer/missing counts, descriptive summary and any prespecified uncertainty fields. |
| qualitative_evidence | One code/evidence link; theme, note ID, consented quotation reference, language/translation and analyst/reviewer columns. |

Column names are analytic schema definitions, not app-export headers. `analysis_participant_id` is the cross-cohort pseudonym; `source_sha256` links a row to an immutable capture; `derived_release_id` and `transformation_version` link calculations to the frozen analysis. Use `value`/`response` only for actual verified values. Preserve raw null; in human-readable reports distinguish UNKNOWN (unverifiable provenance), missing (no response), and not applicable. Leave uncollected result cells empty; document reasons in status/missing fields. Never use zero to mean missing. No results are filled in either deliverable.

## Reporting checklist

- State that this document is a prospective runbook and expert review by the project team with AI assistance. Label actual participant research separately, with verified dates and approved protocol.
- State actual **n**, recruitment method/channels, inclusion criteria, self-described relevant background, consent/ethics route, accommodations, compensation, withdrawals/exclusions and item-specific missing denominators. Never substitute a target for achieved n.
- State how the alleged earlier cohort was verified, whether it actually exists, and which compatible records were pooled. If unverifiable, report UNKNOWN and omit it from participant results. Preserve cohort/participant provenance and distinguish participants from repeated sessions.
- State actual device/browser, exact film/edit, caption/app version, condition/allocation procedure, checkpoints, pace, extension, instrument wording/anchors, practice and interruption policy. Disclose deviations and technical failures.
- State explicitly: **No participant data were simulated, invented, extrapolated or estimated.** Make this statement only after auditing the actual analysis inputs; synthetic rehearsals are excluded and reported as technical checks, never participants.
- Report actual ordinal responses and complete-case Raw TLX with denominators and missingness. Do not report SUS without an actual approved SUS administration. Do not infer benefit, comprehension, low cognitive load or accessibility from app operation alone.
- Use only consented, traceable participant quotations and verified observations. State translation and coding procedures, analyst roles and limitations; do not fabricate representative quotes or prevalence counts.
- Describe the small exploratory sample and stimulus limits, including that a short-film feasibility session does not establish the proposed continuous 20–30 minute outcome. Report null/negative findings and uncertainty, not marketing claims (`docs/EXPERIMENTAL_PLAN.md:18`; `docs/EXPERIMENTAL_PLAN.md:80`–`docs/EXPERIMENTAL_PLAN.md:84`).

## Verification record and remaining limitations

Every cited source path and line was checked against the current repository; app steps were traced through setup, allocation/session schemas, researcher dialog, recorder/export code and survey rendering. Exact item wording was copied from `src/lib/experiment.ts:16`–`src/lib/experiment.ts:21` and `src/lib/study-surveys.ts:12`–`src/lib/study-surveys.ts:45`. Live Chrome inspection confirmed setup labels and notices only. No full real-media session, formal accessibility evaluation, recruitment, consent process, participant session, participant merge or outcome analysis occurred while preparing these documents. Institutional approval, authentic earlier records, approved materials, controlled storage and final protocol decisions remain UNKNOWN. Re-read both files before use, check that app references still match the frozen revision, and remove or mark any unsupported claim.
