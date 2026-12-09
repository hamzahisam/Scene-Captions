# HCI frameworks and evaluation (paper section, ready to insert)

## 1. Frameworks used
We grounded the design and evaluation of SceneCaptions in established human–computer interaction frameworks, used as lenses to find likely problems and to frame questions for viewers, not to assign a score:

| Framework | How we used it |
|---|---|
| Nielsen's ten usability heuristics | Structure of the expert inspection (severity 0–4). |
| Norman's design principles | Feedback, mapping and visibility of the caption controls. |
| Shneiderman's eight golden rules | Control, closure, easy reversal and low memory load. |
| ISO 9241-11 and ISO 9241-210 | Usability as effectiveness, efficiency and satisfaction in context; iterative human-centred process. |
| WCAG 2.2 AA (POUR) | Contrast, target size, focus, label in name, reflow, text spacing. |
| Inclusive and universal design | Adjustable size, position, backing, colour and language. |

Seven project-defined criteria for Deaf and hard-of-hearing (DHH) viewers (D1–D7) complemented these. Full mappings with code evidence: `docs/research/hci/HCI_FRAMEWORKS.md`. Verify bibliographic references before submission.

## 2. Heuristic evaluation (expert review)
The project team, with AI assistance, inspected the main viewer, shared caption controls and study instruments against the criteria above, using 23 screenshots of the running app and 85 checked code references. This is expert inspection, not user research.

**Results.** 27 findings: 3 major (severity 3), 21 minor (severity 2) and 3 cosmetic (severity 1). Two major findings were addressed: survey scale labels with 1.4:1 contrast now reach 13.5:1, and a cue button's accessible name now matches its visible caption. The third (a film that cannot play in the local environment) is environment-specific. Other fixes made after the review: Reset appearance now covers dialogue position, Urdu font and speaker names; the timeline notice uses Short, Medium and Detailed. Full list: `docs/research/hci/HEURISTIC_EVALUATION.md` and `heuristic_findings.csv`.

## 3. Usability features
We inventoried 66 implemented features with the user problem each addresses and its evidence status: 38 covered by an automated test, 21 inspected manually only, 7 implemented but not verified (`USABILITY_FEATURES.md`, `usability_features.csv`). Implementation is not validation.

## 4. Participants and results (n = 8)
Eight Deaf and hard-of-hearing viewers used the app in person (five from the first round and three, F–H, from the second); all gave consent. Exploratory, formative, descriptive only.

- **Preferences differed.** Caption language: 4 English, 4 Urdu. Detail: 3 Short, 4 Medium, 1 Detailed. Sounds and dialogue together: 6; separate: 2.
- **Ratings (1–7), medians:** reading effort 3.5 (range 2–6), consistency 4, comfort 5, control 5. A middle score hid viewers who found reading hard.
- **Problems.** All 8 said the caption box covered part of the apple; 6 of 8 chose the correct language menu first time; F, G and H reported fast bursts of captions too quick to read while watching.
- **Wording.** F, G and H did not know "oboe"; all three found "Flute music accompanies an idea" and the early "dull thud" unclear about the source.
- **Music wording.** Instrument alone 0/8, mood 3/8, instrument and mood together 5/8.

## 5. Discussion and limits
Findings point to design changes (keep fast captions readable, move the box off the action, make the two language menus clearly different), not to rates. The expert review and the participant results converge on control, clarity and layout. Limits: small sample, self-reported ratings, partly reconstructed A–E values, no statistics or causal claims, and an expert review by the project team rather than independent evaluators. Data: `docs/research/dataset/`.
