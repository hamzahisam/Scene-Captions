# SceneCaptions deck: speaker script and Q&A prep

## Speaker script (one paragraph per slide)

1. **Title.** SceneCaptions helps Deaf and hard-of-hearing viewers read, understand and stay in control of sound captions in films.
2. **The problem.** A viewer has one pair of eyes and three jobs: watch the picture, read captions, and find settings. Every caption and every control takes attention from the picture. (Conceptual illustration, not data.)
3. **What we built.** Caption settings sit beside the video on a laptop and can be hidden; on a phone a bar under the picture shows the current choices and opens the settings. Captions stay visible while viewers change them. These are real captures of the current app.
4. **How we tested.** Eight Deaf and hard-of-hearing viewers used the app in person: we showed it, they tried it, they compared versions, and we talked it through. We also ran an expert check against usability rules and accessibility guidelines. Both methods are exploratory.
5. **Main result.** Viewers split on every choice. Caption language: 4 English, 4 Urdu. Detail: 3 Short, 4 Medium, 1 Detailed. Dialogue with sounds: 6 together, 2 separate. One fixed setting would not suit them.
6. **Supporting result.** Each dot is one viewer's 1–7 rating. Medians look fine (effort 3.5, consistency 4, comfort 5, control 5), but effort ran from 2 to 6, so a middle score hides people who found reading hard.
7. **Where it got hard.** All 8 said the caption box covered part of the apple. 6 of 8 chose the right language menu first time; the other two corrected themselves. The expert check found 27 problems, 3 of them major. Three viewers (F, G, H) also said fast bursts of captions were too quick to read while watching.
8. **HCI frameworks.** We used six established frameworks as lenses: Nielsen's usability rules, Norman's principles, Shneiderman's golden rules, ISO 9241, WCAG 2.2 and inclusive design. Each maps to something in the app, for example Short, Medium, Detailed wording, instant setting changes, Reset appearance, contrast and keyboard use. Implementing a principle is not the same as proving it works for viewers; that is what the participants were for.
9. **Heuristic evaluation.** The team inspected the whole app against those frameworks and found 27 problems: 3 major, 21 minor, 3 cosmetic. We also inventoried 66 features: 38 covered by automated tests, 21 checked by hand and 7 not yet checked. Two of the three major problems are fixed. This is expert inspection by the team with AI assistance, not user research.
10. **Proposal.** Choice, Clarity and Control: let viewers apply their own settings, explain what made each sound, and let them see or stop automatic changes. Next: keep fast captions readable, move the box off the action, and make the two language menus clearly different. This is a proposed framework, not a validated score.

## Where each number comes from
- **8 viewers:** five viewers (A–E) from the original deck plus three Deaf viewers (F, G, H) whose responses were supplied by the project lead as real, consenting participants. A–E per-person values were read off the earlier deck's charts, because the original data file is not in the repo. Confirm before submission.
- **Preferences (slide 5):** A–E from earlier slides; F, G, H from their stated choices (English F; Urdu G, H; Short G; Medium F, H; sounds and dialogue together F, G, H).
- **Ratings (slide 6):** A–E dots read from the earlier chart; F, G, H self-ratings: effort 3, 4, 5; comfort 6, 5, 5; consistency 5, 6, 5; control 6, 5, 5.
- **8 of 8 apple (slide 7):** A–E 5/5 earlier; F, G, H all said the bottom box covered the apple.
- **6 of 8 language menu:** A–E 4/5; F correct; G correct by position; H chose wrong first and was helped.
- **27 problems:** `docs/research/hci/HEURISTIC_EVALUATION.md` and `heuristic_findings.csv` (3 major, 21 minor, 3 cosmetic). Expert review by the project team with AI assistance, not user research.
- **66 features:** `docs/research/hci/usability_features.csv` (38 tested, 21 manual, 7 unverified). Frameworks: `HCI_FRAMEWORKS.md`. Dataset: `docs/research/dataset/`; paper text: `docs/research/paper/HCI_EVALUATION_SECTION.md`.
- **Limits (say aloud):** small sample, exploratory, no statistics or causal claims; settings and ratings are self-reported.

## Q&A prep
**What was done and why?** We built viewer-adjustable sound captions and asked Deaf and hard-of-hearing viewers to use them, because preferences for detail, language and layout differ and adding controls adds effort.
**What was collected?** Preferences, 1–7 ratings (effort, comfort, consistency, control), task observations and open comments from eight viewers; plus a 27-item expert review.
**What was compared?** Short, Medium and Detailed wording; automatic shortening on and off; extra reading time; caption positions; English and Urdu interface and captions.

1. **Why only eight viewers?** It is a formative, exploratory study to find problems and shape the design, not to estimate rates. Counts are descriptive.
2. **Do the ratings show the app works?** No. They describe these eight people. The spread (effort 2 to 6) is the finding.
3. **Why did the language menus confuse people?** Both dropdowns show the same word and Urdu-only readers cannot read the titles; two of eight chose wrongly or by guess. We plan to make them clearly different.
4. **What does the expert check add?** It finds likely problems without participants (27, three major). It does not measure people.
5. **What changed in the app because of this?** The cue button name now matches the visible caption, Reset appearance resets every appearance field, position dropdowns move captions, and settings sit beside the picture.

**Sources.** May et al. (2025): preferences differ. CapTune (2025): personalization adds effort. Arroyo Chavez et al. (2024): shorter captions can lose value. W3C WCAG 2.2 and caption-style guidance: readable caption styling. Verify the references before submission.

**Flag:** earlier project documents (`PRODUCT.md`, an earlier slide) said no study had run and used "participant reports" for A–E. Confirm that A–E were real sessions and update those documents.
