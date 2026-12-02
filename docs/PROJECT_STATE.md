# Settings sheet on phones and tablets: same spacing system — 2 December 2026

At the user's request the caption settings sheet below 1100px (opened from the Caption settings bar; fullscreen uses the same sheet) now matches the desktop panel's clarity: 24px padding, one divider between groups, 18px section titles, 48px controls, legends as block titles (no line through them), readable disabled states, a Done bar that matches the sheet surface, and side-by-side language selects from 600px. Scoped to the sheet only; the player, control bar and settings bar are unchanged. Also fixed on both layouts: main's own preview-section bottom border doubled the divider. Same eight older Chrome runners fail as on plain main (A1, A2, B2, C2, C4, C5, C6, old fold script); nothing new fails.

# Desktop caption settings panel: outside Hide control, spacious layout — 2 December 2026

Desktop only (1100px and up; everything is inside one media query, mobile and tablet verified pixel-equivalent to main). The Hide / Open control moved out of the panel into the title row, aligned with the panel's right edge, and now reads "Hide caption settings" (English and Urdu) with a matching accessible name; it no longer covers the panel subtitle. The panel is wider (436px), has a stronger surface and edge, a larger heading, 28px padding, divider-separated groups, 48px controls, readable disabled states and side-by-side language selects. Fieldset legends no longer have the divider drawn through them. New runner scripts/verification/zone-record/docked-settings.mjs asserts the control is outside the panel, does not overlap the heading, keeps one position in both states, collapse is remembered, keyboard C focuses the panel, and phones show the settings bar and no docked panel. Known and not caused by this change: nine older Chrome runners (A1, A2, C2, C4, C5, C6, B2, the old fold-geometry script) fail on plain main since its viewer-accessibility commits renamed or restructured controls they look for; the 1366x657 and 1536x730 first-screen fit (controls just below the fold) is the same on main.

# Docked caption settings, calmer research tools, mobile-first sheet — 20 November 2026

Caption settings, the project's core, now sit beside the player from 1100px up as an always-open, sticky, collapsible panel (the choice is remembered on this device) with a live preview and Sound captions first, then Appearance, then Accessibility. Below 1100px (phones and tablets) the same content opens as a sheet directly under the picture from a full-width "Caption settings" bar that shows the current choices; fullscreen keeps the in-frame sheet. It never covers the picture except in fullscreen. The header is a slim top bar (Watch, Lab and Experimental plan links and the Original captions control were removed at the user's request). Research tools are grouped into Recording, Caption condition, Sound timeline and Saved rehearsals, with a visible recording indicator. Other changes: playback speeds 0.5×–2× (7 options); film switching keeps the layout and cross-fades instead of snapping; the timeline's sound markers are a clean density strip (per-cue ticks removed as visual noise); "Research prototype · No AI calls during viewing" removed from the footer; a fixed stacking bug that hid the panel's Hide button. Settings-open telemetry in docked mode records panel focus. Runners: those testing the in-frame sheet now run at 1000px; new zone-record/docked-settings.mjs covers the docked panel; C4 expects sound-first order; the fold script measures against the player area. Checks: types, 120 tests, build, 53 hashes, all Chrome runners and fold geometry pass. Not done: Safari/Firefox/devices/screen readers; no participant testing. Known: Big Buck Bunny only plays where DEMO_VIDEO_URL (or public/media/big-buck-bunny.mp4) is provided.

# Zone Record refinement after comparing with the deployed site — 20 November 2026

Compared https://scene-captions.vercel.app (which is `origin/main`: the dark ui-redesign-2026 work plus later product commits; it does NOT contain the dhh-ux-fixes audit work or this branch) against the local Zone Record reskin. The deployed UI was stronger in: poster film chooser (recognition over recall), real caption text shown on each detail level, a labelled "Caption settings" button, a Done button and a dark theater canvas. Adopted here: compact poster film cards (radio group, "Now watching" text marker, sound-caption/dialogue-only tag; one scrolling row on phones), a sample caption on every Essential/Balanced/Rich option, an icon+text "Caption settings" button (text hidden on phones, accessible name unchanged), one consistent control-bar button family at 44px, a sticky Done button in the settings card, and a dark canvas on the watch page only. Kept from this branch: left rail, hatch-density cue, upright sound captions and all audit fixes. Not adopted from main: removal of the Original button, auto-hide controls, click-to-play, read-aloud removal (product decisions outside this task; main and this branch have diverged and are not merged). Checks: types, 120 tests, build, 53 hashes; all dhh-fixes Chrome runners and the fold-geometry check (all seven sizes) pass; B6 runner updated for the film radio cards. Heuristic evaluation only; no DHH participant testing; captions over real film footage were not re-inspected locally because the MP4s are not in the repo.

# Zone Record UI redesign — 20 November 2026

Branch `ui-zone-record` (from `dhh-ux-fixes`, not merged, not pushed) applies the approved "Zone Record" direction chosen from three Impeccable previews (`.impeccable/previews/`). It is a presentation layer: `src/app/zone-record.css` re-themes the existing colour tokens to an eleven-step neutral ramp with one magenta for current selection; the header becomes a left rail from 1100px and a compact top bar below; controls and radio choices are at least 44px; amount of detail shows hatch density (sparser = Essential, denser = Rich) alongside its text; reading pace is three visible radio choices (15 · Slower / 17 · Standard / 20 · Faster, session default marked) instead of a dropdown inside "More sound options"; the timeline's sound-density bins render as hatching; caption-settings Appearance rows share a line with their labels; legacy 11px control text is raised to 14–15px. One behaviour fix: opening caption settings no longer scrolls the panel to the checked amount radio, so the heading and Size stay visible. Phone fold space is reclaimed from the film-library helper text and banner padding, not from targets. No logic, data, telemetry or condition behaviour changed. Checks: types, 120 tests, build and 53 protected hashes pass; all dhh-fixes Chrome runners and the fold-geometry check pass (C4 runner updated for the pace radios). Not done: Safari/Firefox, physical devices, screen readers, user testing with DHH participants; study and creator pages are re-themed by tokens only, not individually redesigned; the active rail item is "Watch" on pages without their own entry (existing behaviour).

# Second-round DHH audit follow-ups — 15 November 2026

Three follow-up commits landed after the Phase C report, out of task order and without amending history: B4 audit (session creation reads the fresh registry so a stale tab cannot reuse or overwrite a between-participants slot; selected films are canonicalized to catalogue order so checkbox order cannot change the rotation; legend now "Films to include"), a Chrome-runner update for that order, and C2 audit (italic sound captions are a common appearance setting available and preserved in all five conditions and cleared by Reset appearance). C4 acceptance was re-verified with no change. Checks: types, 120 tests, build and 53 protected hashes. Details in the [verification report](verification/dhh-fixes-2026-11-15/README.md). Manual device, screen-reader and review checks are unchanged.

# Second-round DHH fixes Phase C and final verification — 15 November 2026

C1–C7 are committed: sound-bar/chevron navigation icons; upright sound captions with a symmetric ring and an opt-in italic setting; per-line sound kinds, word-boundary vocal heuristics, regenerated draft sidecars, per-film review CSVs and a strict all-or-nothing CSV apply script that never certifies dialogue speakers (`dialogue_status` stays draft); Appearance-first settings with an Accessibility group, "Reset appearance", marked session pace default and a described keep-up switch; video no longer a tab stop with the help button in the control bar; the research timeline following the clock only while open; and a single typed researcher `condition` event. Contrast over a white frame is 19.7/16.1:1 (solid) and 5.7/4.7:1 (translucent); outline mode is an explicit limitation.

Final installed-Chrome checks (synthetic media clock, browser-local data, no uploads) pass for real session creation, reload resume, researcher unlock, keyboard use, the 10-answer survey, end of film and next film at 1280×800 and 390×844, plus fold geometry at four laptop viewports and all earlier task runners. 118 Node tests, build and 53 protected hashes pass. The reading audit off/on across all films reproduces earlier counts. Sidecars remain drafts; speaker chips need human review. Safari, Firefox, physical iPhone, VoiceOver/NVDA, DHH/team review and the 20–30 minute soak remain manual. See the [verification report](verification/dhh-fixes-2026-11-15/README.md).

# Second-round DHH fixes Phase B — 15 November 2026

B1–B6 are committed on `dhh-ux-fixes`: separate rehearsal logs with explicit resume, survey Escape inertness with one 1→5 negative-to-positive face scale and exported scale metadata, exact Raw NASA-TLX wording with 21 unselected native 0–100 radio steps (scoring unchanged), an 18-slot Williams × cyclic-film pilot with automatic unused-slot assignment, reasoned duplicates and stratum film rotation, a first-screen player fit that derives width from the measured fold height (fixes the 859 px bottom on 1366×657, 1536×730 and 1280×800 while leaving fullscreen/mobile unchanged), and reviewed-only speaker chips whose accessible, native-track and telemetry text read "Name: text" (`dialogue_status ?? status` gate; all current sidecars remain drafts, so no chip shows yet).

Every task passes typecheck, build, 53 protected hashes and the Node suite (110 tests at B5); installed-Chrome checks use synthetic media time and browser-local synthetic data. The generated public experimental-plan copy is protected and deliberately not regenerated, so it lags `docs/EXPERIMENTAL_PLAN.md`. No push/deploy, caption generation, model/API call, runtime dependency or hook. Safari, Firefox, physical iPhone, VoiceOver/NVDA, DHH/team review of the instruments and the 20–30 minute soak remain manual. C1–C7 follow; details in the [verification report](verification/dhh-fixes-2026-11-15/README.md).

# Second-round DHH fixes Phase A — 15 November 2026

On `dhh-ux-fixes` from `main` `bafdfb5`, A1–A3 fix reading expectations/default-off markers and display extension, equal appearance/accessibility controls in all five conditions, and code-gated researcher controls after the footer. Derived display windows leave source timing immutable; overlay/native/exposure share source/display end telemetry. Researcher codes store only salted SubtleCrypto SHA-256 hashes. This deters casual access; it is not a security boundary. Legacy sessions without a code fail closed. Study procedure and all supplied decision defaults are recorded in the [verification report](verification/dhh-fixes-2026-11-15/README.md).

BBB Rich baseline counts reproduced exactly: 62/87 shortened and 24/87 different from Balanced at 17 cps; 55 and 31 at 20 cps. Extension on yields 70/87 pace fits at 17 cps, with 64/87 actual unchanged wording after the retained density rule. Hair Love actual unchanged Rich improves 6→13/15; Soar stays 35/49 because windows touch. Extension remains off everywhere by default. All 53 protected hashes match. Every task passes types/tests/build; Phase A ends with 88 passing tests. Chrome checks cover shared windows/native cues/exposure, all-five-condition appearance/persistence/telemetry and actual session setup/unlock/relock/reload/export/note/leave. Detailed evidence and limitations are in the report. Frame-based A1/A2 checks use synthetic media time; no physical-device or acoustic validation is claimed.

B1–B6 and C1–C7 remain. Isolated Orca workers prepare changes; integration/commits remain ordered. No push/deploy, caption generation, model/API integration, new runtime dependency or hook. Participant test data stays browser-local and synthetic. Historical maps remain stale. Safari, Firefox, physical iPhone, VoiceOver/NVDA and 20–30 minute recording soak remain manual.

# DHH upgrade Phase 3 and handoff — 13 November 2026

Tasks 3.1–3.4 add local researcher session setup, seeded stratified permuted-block allocation, four crossed two-condition pilot sequences and Williams sequences for three conditions; assignments do not re-randomize on reload. Study mode locks film/condition, hides research/navigation controls and isolates profiles by participant/session. Both viewers share typed v2 telemetry with assignment/build/source/time, seek method and displayed caption exposure; chunked browser storage, resume/recovery warnings and JSON/CSV/summary exports replace memory-only caps. Samples are distinguished from story exposure. Optional fixed narrative checkpoints and configurable adult/child instruments support missing responses and local sign-language paths; example comprehension data is never shown.

All task checks pass; final test count and evidence are in [the upgrade report](verification/dhh-ux-2026-11-13/README.md). Browser checks cover desktop/mobile settings, original comparison, workspace render isolation, fullscreen/native text tracks, study locking/reload/export, two-film continuity and checkpoint pause/resume/missing responses. One short-cue timing check is within a 24 fps frame. No protected caption data changed. No push/deploy, inference, API integration, runtime dependency/font or worker. Maps remain stale. Physical iPhone, Safari/Firefox, VoiceOver/NVDA, the long playback soak and participant/material approval remain manual/open; no research validation is claimed.

# DHH upgrade Phase 2 — 13 November 2026

Tasks 2.1–2.7 add configurable 15/17/20 cps adaptation (timings unchanged), heuristic cue-type sidecars and speaker chip, shape/glyph styling, contrast-tested white/yellow solid/translucent backdrops plus explicitly limited outline mode, decorative sound markers/navigation, scoped switchable shortcuts/help, isolated frame clock and opt-in caption announcements. No new font/dependency was added. Sidecars remain heuristic drafts; no off-screen claims were inferred. Existing provenance guards and hash-bound datasets are unchanged.

Reading-rate results for BBB: before adaptation at 17 cps, Essential/Balanced/Rich exceed the cap on 12/27/60 of 87 cues; after, 12/12/12. At 20 cps: 5/20/53 before, 5/5/5 after. These residual cases are unavoidable with the existing Essential wording. Four cues remain shorter than 0.83 s and are flagged, not extended. Every task passed types/tests/build. Desktop/mobile checks and the frame-clock render-isolation test are under `artifacts/dhh-ux-browser`; physical iPhone, screen readers and the soak remain manual. Maps stay stale; no push/deploy/model calls.

# DHH upgrade Phase 1 — 13 November 2026

Tasks 1.1–1.5 implemented on `dhh-ux-upgrade`: independent amount/punctuation profile, responsive in-frame CC dialog with focus management, in-place past-cue sample, original click/hold comparison, shortening marker, collapsed mounted research drawer, single-column viewer, labelled dialogue-only films, scalable captions and native-fullscreen text-track fallback shared with the lab player. Removed preview seeking/timers, dead viewer imports and redundant participant-facing controls. Full stop/grid/always-visible controls defaults retained; Lab groups creator/anchored navigation. Protected caption files unchanged.

Every task passed typecheck, tests and build. Requested headless Playwright used installed Chrome (bundled Playwright browser missing) and passed desktop 1280×800/mobile 390×844 focus/Escape, profile independence/persistence, original click/hold, baseline locks, sample and layout checks. Evidence: `artifacts/dhh-ux-browser/phase1.json`, screenshots and per-task logs under `artifacts/dhh-ux-checks`. Physical iPhone native fullscreen, VoiceOver/NVDA and the playback soak remain manual checks. Maps remain stale. No push/deploy/model calls. Details continue in the upgrade verification note.

# DHH upgrade Phase 0 baseline — 13 November 2026

Working only on `dhh-ux-upgrade`; no push/deployment, inference or participant uploads. Baseline `npm ci`, typecheck, 53 Node tests and production build pass. Reading-rate counts for every prepared source-assisted track and protected-data hashes are saved under `docs/verification/dhh-ux-2026-11-13/reports/`. Existing structural maps are stale for this upgrade. Defaults selected from the request: Full stop, retained lab grid, always-visible controls, labelled dialogue-only films, study ticks on, no dependency/font/data changes. Skills and agents are not activated.

# Hair Love replaces Brain Divided — 12 November 2026

User approved **Hair Love (about 6:48)** as the second additional film. It plays directly from the existing media store through the native player. Brain Divided is removed from the catalogue. Hair Love includes 15 prepared sound cues (14 original non-speech intervals plus a singing summary) and 26 fixed dialogue cues. Sound/dialogue retain original millisecond VTT timings; song lyrics are omitted. Essential/Balanced/Rich wording, punctuation-only expression, density adaptation and preview are available. A single bounded NVIDIA wording request used 987 reported tokens; no viewing-time calls. Listening/readability review remains incomplete.

Validation: 53 tests and production build pass; browser playback, three presets, dialogue, preview and absence of iframes/upload inputs verified. See [Hair Love evidence](verification/hair-love-2026-11-12/README.md). The earlier Brain Divided catalogue accounts below are historical and superseded. Historical source maps remain stale for the new catalogue/datasets; no graph/audit regeneration was performed.

# Direct video playback correction — 12 November 2026

The user rejected YouTube streaming. Both new films now play as native MP4s from the existing Vercel Blob store, using the same player as the original catalogue. The YouTube embed component, API loader and embed styles were removed. Public videos total 40,378,566 bytes, with H.264 1280×720 picture, original English AAC audio, retained credits and faststart metadata; no cropping or timing edits. Decoded durations are 374.352109 and 301.395011 seconds. Sound-caption wording/preferences remain prepared offline. Brain Divided retains 57 original dialogue cues from its downloaded English VTT; Soar's vocalizations remain in its existing sound track, avoiding duplicate overlays.

See [direct media verification](verification/youtube-films-2026-11-12/direct-media.json). Both URLs return HTTP 206 with video/mp4 and matching local byte prefixes. Browser verification confirmed both native players advance, no iframe exists, and Brain Divided's original dialogue and generated sound caption display together at 0:50. Sound-caption display intervals remain the earlier approximate transcript reconstruction; full listening/fine timing review remains incomplete. The prior embed release below is historical and superseded.

# Viewer catalogue update — 12 November 2026

The main viewer now includes complete publisher-hosted YouTube story films **Soar (6:15)** and **Brain Divided (5:02)**, alongside the three existing titles. Their exported English captions supply 49 and 18 non-speech intervals respectively, with Essential, Balanced and Rich generated wording. Dialogue stays available through YouTube captions. No movie reuploads were made.

The main viewer no longer exposes local video/annotation import. Detail, expressiveness, cue-density adaptation, representation, readability and temporary preview are available for BBB and the two new sound tracks. Expressiveness is explicitly punctuation-only; density is a proxy. Existing dialogue-only titles retain their honest coverage limits. Generation remains offline; no model calls occur during viewing.

Verification: 52 Node tests and production build passed; browser checks covered both embedded films, advancing playback, paused seeking, film switching, three presets, expression changes, preview, adaptation, top positioning and extra-large text. Whole-second YouTube transcript starts and derived display ends are approximate, not original subtitle intervals or listening-reviewed timing. See [update evidence](verification/youtube-films-2026-11-12/README.md).

The historical code map and audit reports below predate the new YouTube player, catalogue, generated datasets and removal of main-viewer imports; they are stale for those changes. Historical research conclusions remain unchanged.

# Research follow-up: recurrence, overlap and predictable controls — 3 November 2026

Read all 402 lines of the newly supplied `SceneCaptions-research-review.md`.
Selected primary-source checks confirm episode-level sound wording inconsistency,
mixed preferences for AI-condensed TV captions, text bias under audio/text
conflict, and prior 20-minute movie-viewing research. These do not demonstrate
our app's DHH benefit. The current implementation differs from the report's old
brief: complete edited matrix coverage, a 10×10 anchored grid, no verified motif
links, no scene-only override expiry and no per-caption exposure log. BBB is
about 9:56 in this exact edit, rather than the report's cited 10:34 encode.

Saved [prioritized research questions and concrete app proposals](research/RESEARCH_ANGLES_AND_APP_IMPROVEMENTS_2026-11-03.md).
Primary candidate: delayed recognition of recurring sounds with false-match
foils and spoiler-safe labels. Secondary candidates protect simultaneous clues
and clarify temporary-control expiry. Three relevant primary PDFs were added
with hashes/source URLs. This follow-up changes documentation/research assets
only: no new app behavior, model calls, logging activation, named skill, agent,
study, push or deployment. Earlier verification results below are historical,
not newly rerun tests for this documentation-only work.

# Complete configuration coverage; semantic/listening limits remain — 3 November 2026

After the user replaced the key, NVIDIA generation succeeded. `/creator` and
`/captune` now load a hash-bound compact BBB matrix: 800 settings × 87 intervals,
69,513 generated-and-edited cue/settings plus 87 original-baseline combinations,
zero missing. NIM assessed baseline detail 5 / expression 4. All 67 atomic labels
have model phrase/selection drafts and recorded main-session source-text review.
44,373 of 53,600 atomic assignments/wordings changed editorially, including
remapping into three detail and three expression bands. Adjacent cells repeat;
expression mainly changes wording/punctuation. This is not 800 distinct
semantic styles or exact reproduction of the paper's model behavior.

All 87 audiovisual contexts were attempted: 86 completions and one HTTP422.
Unsupported claims keep every context draft unverified. Full listening,
original-creator approval, independent human review and DHH evaluation remain
pending; the failed acoustic gate is unchanged. The 1,317-group source-text
receipt is complete, with 10,568 repeated reading-rate flags from an unvalidated
heuristic. The earlier `/` three-level viewer remains available and unchanged.

49 Node / 48 offline Python tests, types, production build and new/legacy browser
regressions pass. All actual cue/settings resolve; overlays, modes, exports,
creator locks, source-edit invalidation, sample restore, narrow bounds, mixed
dialogue, quota errors and mobile layout pass. No model call occurs during
viewing. No deployment or push occurred. See [generation evidence](verification/captune-matrix-2026-11-03/README.md).

Read all four newly supplied reports. Three address SceneCaptions; the fourth
is an unrelated carbon-pricing/healthcare mock report. Primary-source checks
confirm Omni's non-speech scope limitation but correct the Chinese reading-speed
study attribution, universal cap/placement claims and unsupported novelty claims.
Proposed next work: consistent plain wording, explainable adaptation and a
transparent generator-error audit. No new report recommendation was automatically
implemented or used to authorize cloud inference/logging.
See [research directions review](research/RESEARCH_DIRECTIONS_REVIEW_2026-11-03.md).

# Historical initial attempt: NVIDIA authorization blocked — 3 November 2026

The user explicitly requested generating/reviewing the remaining matrix, retaining
NVIDIA-only and offline playback. Two actual NIM requests (Ultra baseline task and
small Super VL text-only authorization control) both returned HTTP 403 with
“Authorization failed.” There is one configured NVIDIA_API_KEY in .env, no process
environment override, correct nvapi prefix and no whitespace. No new captions or
model context were generated. A replacement active key was requested privately;
no paid fallback, automatic authorization retry, installation, agent or deployment.

Prepared all 87 ±5s audiovisual context clips from the exact-hash local film.
Every derived file matches its manifest hash and retains video/audio; requested
windows match the paper's cue-start rule. Largest container-duration difference
is 36.655 ms from encoding. This is file/timing verification, not listening review.
Added a source/context/text-group review packet and strict completeness checker:
it exposes 69,252 missing cue/style combinations and never promotes pending
checks into acoustic, original-creator or DHH approval. Two new receipt tests bring
the Node suite to 42 passing tests; types pass. Existing playback data is unchanged.
See [full preparation/authentication evidence](verification/captune-matrix-2026-11-03/README.md).
Resume the recorded baseline with `--retry-failed` only after the key is updated;
keep earlier failed request records intact. No running generation job is pending.

# Creator-anchored paper workflow — 3 November 2026

The user requested CapTune’s product/method, then explicitly retained NVIDIA-only
preparation and no viewing-time model calls. New `/creator` and `/captune`
workspaces independently implement its two-anchor model, Equations 1–3, calibrated
creator sliders, constrained 10×10 grid, edit/lock, dialogue preservation, three
sound representations plus default, genre, SRT/config/result import/export,
context/baseline and natural-language preference preparation. The existing `/`
three-level demonstration remains available and its removed buttons stay removed.

The full 18-page paper was read, including references/appendices; figures and
Equation 1 were inspected. The authors’ current README mentions GPT‑5 whereas
the paper uses GPT‑4o. No authors’ code was copied. Our NIM/offline runtime and
JSON schema are declared differences, not exact authors’ software compatibility.
The paper’s qualitative creator/DHH protocol is documented separately from the
older randomized long-form proposal, at `/captune/methodology` and in the
[replication materials](research/CAPTUNE_REPLICATION_PROTOCOL.md).

The sample has its original captions and three real prior detail drafts, not a
complete matrix, meaningful generated expressiveness/genre/sensory variants or
reviewed audiovisual context. Unprepared styles visibly retain originals and
cannot be exported as fully transformed SRT. Full-matrix preparation is a bounded,
explicit CLI operation; no new live cloud inference, new model/runtime install,
participant study, named skill, agent, push or deployment was performed. Model
transport was mocked in offline checks; current NIM entitlement/quality is not
verified by these checks. The failed audio-recognition gate is unchanged.

40 Node and 48 offline Python tests pass, along with types/build and browser
checks of both new workspaces and the existing viewer. Grid keyboard operation,
actual prepared overlays, narrow-bound project imports, locks, mixed dialogue,
metadata/context/export, 390 CSS-pixel layout and persistence were checked.
Context clipping was exercised on the exact-hash local BBB file. Manual review
fixed a bounds/import crash, hidden-input horizontal overflow and odd-dimension
encoding failure. These are technical tests, not acoustic/DHH validation. Maps
and Fallow snapshots remain stale; see [evidence](verification/captune-2026-11-03/README.md)
and [complete setup/traceability](CAPTUNE_REPRODUCTION.md).

# Richness applies immediately — 28 October 2026

Essential, Balanced, Rich and the detail slider now apply immediately through
shared preference saving and rehearsal event recording. The manual Apply button
and unsaved-draft state are removed; other enabled style controls also apply
immediately. Baseline and missing-track restrictions remain. Cue preview copy
and the Phase 1/experimental-plan descriptions match this interaction.

29 Node tests, type checking and the production build pass. The updated browser
check confirms all three richness levels update the actual video overlay without
Apply, keyboard slider changes save immediately, and Rich is restored after
reload. Reference comparison, mobile layout, downloads and rehearsal locking
also pass with no page errors. The user subsequently requested deployment of
these changes through the connected Git/Vercel project. No caption generation,
skills or agents were used.

# Viewer caption options simplified — 28 October 2026

Removed **Use existing captions** and **Use media-only AI subtitles** from the
viewer, as requested. Big Buck Bunny now opens with the simple source-guided
track selected, including after restoring the sample. Its reference comparison
and three detail levels remain available. Sintel and Tears of Steel retain their
source dialogue captions without an empty source picker. Experimental datasets
and downloads are retained for research, but are no longer loaded into the
viewer. Earlier verification records below describe their historical UI.

29 Node tests, type checking, caption validation and the production build pass.
The updated source-richness browser check passes: both buttons absent across all
three films, source-guided default selected, three detail levels, reference
comparison, keyboard selection, playback position, mobile layout, downloads and
rehearsal locking. No caption generation was run; maps remain stale.

# Simple source-guided richness and prompt improvements — 28 October 2026

The user requested richer wording from existing captions in simple English, then
explicitly limited enhancement to verified/source-caption sounds and requested
more context/better prompting. A separate BBB source-guided option now uses
NVIDIA Ultra with the full licensed 87-cue timeline, precise occurrences,
simultaneous lines, a plain-word glossary, explicit unknown facts and targeted
correction feedback. No media-only sound guesses or plot are supplied. All 67
unique labels were generated and source-text reviewed; 88 fields across 48
labels were edited. 66 labels have distinct wording at all three levels; all
atomic text is at most eight words. This is AI-assisted editorial work, not
untouched model output or acoustic verification. Reading-time flags remain.

Use **Use source-guided captions** for BBB; original reference comparison stays
available. The other titles' fetched tracks have dialogue only and remain
unchanged under the source-only instruction. Existing default/media-only data
and the failed acoustic gate are unchanged. 29 Node / 46 offline Python tests,
types/schema/build and focused browser checks passed. Existing media-only mode
also passed on all three films. No listening/DHH study, named skills, agents,
installation, paid provider, push or deployment occurred. Maps remain stale.
See [complete prompt, reviews and evidence](verification/source-richness-2026-10-28/README.md).

# Experimental media-only full-film tracks — 28 October 2026

The user explicitly requested full generated subtitles for all three films and
an option to select them without existing captions or plot context. All 149
15-second audio windows were processed. Separate experimental outputs contain
40/59/49 sound-caption windows for BBB/Sintel/Tears of Steel and 0/71/68 generated
dialogue cues. These counts do not measure correctness or recall. Sound display
times are analysis windows, not detected event boundaries; 12 zero-duration
ASR groups were rejected and logged. No source-caption text/timestamps or plot
were supplied to generation. Text rendering uses our own unverified acoustic
observations and can propagate their errors. Three detail levels share fixed
expression; no expressive/visual-adaptation capability is claimed.

The viewer now offers **Use media-only AI subtitles**, keeps existing captions
as default, preserves playback position on switching and locks source after a
rehearsal starts. Track identity, source hash and duration are checked. Separate
three-level SRT and JSON downloads are served. Known failed acoustic controls
remain disclosed, and default caption files/global gate are byte-unchanged.
25 Node tests, 42 offline Python tests, all dataset validations, the production
build and Chrome checks of all three films passed. Mobile checks use a 390 CSS
pixel viewport, not a physical device. Source maps/health snapshots are stale
for these edits; no named skills, agents, package installation, paid provider,
push or deployment were used. See [complete evidence](verification/media-only-2026-10-28/README.md).

# Latest audio gate and late visual association tests — 27 October 2026

Fourteen NVIDIA requests tested fixed-category audio recognition, hosted-supported recommended reasoning parameters, and visual association as a separate constrained task. Twelve requests completed; two capacity errors were explicitly retried once without payload changes. The documented reasoning-budget field was accepted. Audio controls remain unaccepted: silence becomes a tone; a dog tag appears alongside a false tone; clean speech becomes silence; rain is only generic water. Visual association preserved IDs in all four cases, kept the empty ledger empty, and abstained on swapped/known-mismatched contexts. The one positive source suggestion remains only a hypothesis. This is improved separation of responsibilities, not a demonstrated caption-accuracy gain or an architecture-only causal comparison. See [full evidence](verification/nim-late-binding-2026-10-27/README.md). The 35 shared offline tests and focused guard checks passed. No source captions, plot, new model installation, named workflow, agents, track replacement, push or deployment were used for this batch. Acoustic grounding and timing remain the blocking requirement.

# Earlier event-triggered screenshot prototype — 27 October 2026

An offline prototype now finds audio-activity candidates, extracts exact-PTS current/nearby movie frames, and compares audio-only, single-frame and triplet-frame caption drafts. Eight NIM requests produced six HTTP-200 completions and two capacity errors. Frames add visible object/location claims, but a completed all-zero-audio control still claims a rabbit/apple thud, so caption accuracy is not accepted. RMS candidates are not semantic sound detection or validated event boundaries. The first 120 seconds selected candidates at 54.6 and 87.0 seconds without subtitle/plot input. Reference overlap was examined only after generation; it does not establish full accuracy. See [prototype and complete evidence](verification/nim-frame-pipeline-2026-10-27/README.md). Source-map code inputs, playback data and the failed gate remain unchanged; no push/deployment occurred.

# Earlier NVIDIA speech/sound/rendering pipeline test — 27 October 2026

An 18-request NVIDIA-only pilot used hosted Whisper, dedicated Parakeet ASR, Omni non-speech observations and Super VL three-level text rendering. Eleven gRPC requests and five chat requests completed; two chat requests hit capacity and were explicitly retried. Both ASR models recover the clean/mixed test phrase. Whisper returns no word offsets on those controls and hallucinates on raw silence; Parakeet supplies offset candidates with zero-duration words and endpoint drift, and produces unknown tokens on silence in both WAV/raw PCM. Local zero/markup guards protect tested cases. Sound grounding still fails: barks become metallic clinks and an unsupported tone appears. Rendering preserves words/IDs and three detail levels but propagates that wrong source label. No track or failed gate was replaced. See [the full pilot evidence](verification/nim-pipeline-2026-10-27/README.md). A small pinned Riva client runtime was installed under /Users/hamza/runtimes/scenecaptions-nim-asr; no local recognition model weights or new key were required. Thirty-five shared offline tests and focused guard checks passed. No agents, named workflow activation, push or deployment occurred.

# Earlier audio-only recognition tests — 27 October 2026

Twelve NIM requests across nine cells produced nine HTTP 200 completions and three capacity errors. Cropping did not establish dog recognition; repeated bark samples produced repetition-related impact descriptions without a dog identification. Rain descriptions were broadly water-related. Short digital silence hallucinated a drum, while long silence passed. A fresh speech WAV transcribed exactly, but the identical WAV with only the instruction changed to general sound description was called silent. This is an observed task-dependent discrepancy, not proof of a unique model or backend mechanism. Recognition/absence prerequisites failed, so timing/video/full-film tests stayed paused. The failed gate and playback track are unchanged. See [results, exact requests and integrity checks](verification/nim-recognition-2026-10-27/README.md). Thirty-five offline tests passed. No push, deployment, model installation or named workflow activation was performed for this batch.

# Earlier caption-free tests and audit — 26 October 2026

Twelve additional NVIDIA-only requests tested natural-sound recognition, exact shifts and silence: six HTTP 200, five 503 capacity errors and one timeout. Speech works on the positive control; sound grounding remains unreliable, including a tone on digital silence. No independent NIM track passed acceptance. Completion and experiment-matching guards were tightened; 35 offline Python tests, 19 application tests, TypeScript checking and caption validation passed. The source map is refreshed with documented extraction gaps; Fallow reports application complexity concerns and does not cover Python. Read [the latest evidence](verification/nim-counterfactuals-2026-10-26/README.md), [current map](CODEBASE_MAP.md) and [research handoff prompt](research/RESEARCH_HANDOFF_PROMPT.md). Earlier investigation entries below are historical snapshots.

# NVIDIA-only continuation — 26 October 2026

The user explicitly declined the proposed paid pilot and selected “Keep everything on NVIDIA NIM.” The OpenRouter proposal is closed, not pending. Continue the BBB task using only NVIDIA NIM inference; do not read an OpenRouter key or make paid fallback calls. Independent audio grounding remains failed until a new control actually passes. Reference-assisted generation remains a separate capability and must be disclosed as such.

# Latest NIM investigation — 26 October 2026

The current user request authorizes NVIDIA inference for Big Buck Bunny only. This supersedes the historical local-only rule below for this task; paid generation and publication still need fresh requests. We made 42 bounded inference requests: 27 HTTP 200, nine 503, four 500, one timeout and one account-specific 404. Correct novel-speech transcription establishes some audio conditioning. Wrong tone/silence answers and sound claims on two verified muted clips leave the independent audio gate failed. Super VL generated some useful reference-plus-visible-context detail, but no full NIM track was accepted. Do not call the harness ideal or attribute everything solely to model weights.

The player still uses the earlier local Qwen/editorial draft for Personalized. Reference baseline and Show reference now select the actual fetched reference_text at identical timestamps. Both are drafts/references, not validated DHH study stimuli. [Current evidence and next-step proposal](verification/nim-phase1-2026-10-26/README.md) include exact inputs/results, paper links, documented API settings and an unexecuted capped paid pilot. No paid call, new model installation, push or deployment occurred. Existing maps remain stale. Browser/build verification is recorded with this investigation.

# Current local draft — 26 October 2026

Big Buck Bunny now uses 87 AI-assisted generated fixed captions and exports, replacing fetched text in playback. A local Qwen2.5-1.5B 4-bit model generated drafts from licensed reference labels. The main assistant then made extensive source-text corrections: 63 of 67 labels, 120 of 201 generated fields. All raw prompts/outputs and edits are saved. This is generated-and-edited source-assisted wording, not untouched model output or independent audio recognition.

The reference supplies event coverage and timestamps, with CC BY attribution retained. Each cue has separate reference_text. Three detail descriptions and three punctuation styles form nine cached combinations; they are not nine independent semantic generations. All 87 fixed captions differ from fetched wording. Full human listening review is pending; existing failed audio-model gates remain unchanged. A 20-character/second heuristic flags 7 baseline intervals versus 10 before; this is not a validated DHH measure or evidence of better accessibility.

See [demo/presentation notes](GENERATED_CAPTIONS_DEMO.md), [saved generation evidence](verification/generated-captions-2026-10-26/README.md) and [generated SRT](../public/research/big-buck-bunny.srt). Playback and rebuilding saved outputs need no model, cloud request or API key. The new draft is local until a fresh push/publish request.

# Vercel production deployment — 25 October 2026

The user selected Vercel and supplied a private account token. The demo is live at https://scene-captions.vercel.app with the experimental plan at /experiment. Three videos stream directly from public Vercel Blob storage (630,993,877 bytes total). Sintel picture was recompressed without changing its audio, frame count or full duration; frame timestamps differ by at most 0.334 ms. The Next.js cloud build, local 18-test suite and hosted Chrome playback/seek/caption checks passed. No model inference, paid plan upgrade, telemetry activation or agents were enabled. The user subsequently connected the transferred `hamzahisam/Scene-Captions` GitHub repository in Vercel; local `origin` matches it. See [deployment evidence](verification/deployment-2026-10-25/README.md) and [hosting guide](VERCEL_DEPLOYMENT.md). Full sound-caption limitations below remain unchanged. The codebase map is stale for the new media URL configuration. The deployment source edits and evidence are included in this Git follow-up.

# Local-only constraint confirmed — 24 October 2026

The user declined cloud generation and selected “Keep everything local.” No Gemini/cloud calls are authorized for this work; the earlier pending cloud proposal is closed. Continue only with local preparation and bounded local model controls. The pinned small Whisper sound-caption fine-tune has now also failed six controls, repeated with an explicit audio attention mask (12 local generations; identical descriptions). Both tested local candidates are rejected for full-film preparation. Full sound tracks remain unfinished until a local method passes recognition/timing checks and actual annotations are prepared.

# Sound-caption preparation follow-up — 24 October 2026

The user requested full sound-effect captions. A new isolated local Gemma 3n/MLX trial made 12 bounded generations and did not pass non-speech controls. Audio feature/embedding checks and partial speech transcription show some audio conditioning, but no reliable sound descriptions or event timings were obtained. No full-film caption inference, cloud call or playback change occurred. Audio input windows for both exact-hash films are prepared locally (55 target intervals total). The proposed Gemini trial was declined; no cloud work is pending or authorized. See [results and limits](verification/sound-captions-2026-10-24/README.md). Full reviewed sound tracks remain unfinished.

# Current library integration — 24 October 2026

The latest user request explicitly authorized downloading and integrating Sintel and Tears of Steel. Both official full 720p sources are now local and selectable alongside Big Buck Bunny, with independent posters, credits and precomputed English dialogue (26 / 76 cues). Title switching clears the previous workspace; rehearsal locks title selection. Full non-speech tracks for the two new films remain unprepared, and their sound-personalization controls are disabled. No successful automatic sound-caption generation or human review is claimed. See [coverage](LIBRARY_CAPTIONS.md) and [current evidence](verification/library-2026-10-24/README.md).

Current library checks passed: 18 Node tests, 22 offline Python tests, types, all three dataset validations and production build; Chrome checked every new dialogue cue after seek/decode, the existing 87 sound cues, title isolation, transcript/readability behavior and rehearsal locking. These are implementation checks, not full listening approval.

The previously refreshed Graphify map and Fallow reports describe the earlier investigation snapshot and are now stale for the changed player/schema/catalogue files. Their scores and input hashes remain historical evidence; no skill activation or fresh scan was requested for this follow-up.

# Current project state

Last updated: 24 October 2026, after the bounded model investigation and focused component cleanup. Read [the current investigation](audits/2026-10-24-investigation.md) and [current evidence](verification/investigation-2026-10-24/README.md). Prior fixes/audits remain historical evidence, not fresh checks of the new modules.

## Start here

Read `README.md`, `architecture.txt` and `docs/SKILL_WORKFLOW.md` first. Then read this page and the latest linked audit. Use `GLOSSARY.md` for canonical domain meanings. Read the original proposal/idea when checking research intent. Follow links to the experimental plan, caption provenance and task-specific evidence rather than assuming the three entry documents contain every detail.

For structural work, inspect a fresh Graphify map first and relevant Fallow findings second. Use them to identify affected files. Inspect those source files and their tests before editing; static tools do not establish runtime behavior, caption correctness or research validity. Check snapshot inputs against changed files and report gaps. Do not automatically rerun a skill without current-task authorization.

## Product and research

- Research focus: personalized non-speech captions for DHH viewers during continuous longer storytelling, preserving consistency, understandability and viewer control.
- Intended product: a web player with persistent preferences, preview/apply, adaptation and original-caption override. Benefits are research hypotheses.
- Demo catalogue direction: a few curated local titles of roughly 10–30 minutes, none over 30 minutes, with a video selector. The existing sample is 9:56 and should display its true duration. Additional titles/selector are planned; only the current single title is bundled today.
- Phase 2 roadmap: investigate suitable APIs/free or open services for browser streaming, discovery, title metadata, thumbnails and available captions. No provider/integration is selected or authorized by this roadmap entry. Keep rights, caption provenance and exact-edit alignment separate from discovery.
- First submission: a running application and proposed experimental plan. The team also requested source-caption generation and audio corroboration. The tooling is implemented, but model quality checks have not passed; do not present automated generation/alignment as a finished capability.
- Team proposal sources are preserved unchanged in `docs/research/proposals/`: `SceneCaptions_Project_Proposal.pptx` (seven slides and seven speaker-note sections) and `SceneCaptions-Project-Idea.docx`. Their original root placement was superseded with the user's approval to organize them.

## Current implementation

- Working local Next.js prototype using 87 licensed Demuxed sound-caption intervals for Big Buck Bunny and locally authored variants.
- The sample is about ten minutes, not the planned 20–30 minute study stimulus. Timing/import checks do not replace a full listening/readability review.
- Cue-density adaptation is explicitly labelled as a proxy, not visual scene understanding or measured cognitive load.
- Preferences persist in browser storage. Local video/JSON import and opt-in rehearsal/export are implemented. Rehearsal is not an approved participant study.
- No model is called while watching. Formal participant infrastructure, approved study materials and reliable arbitrary-video sound recognition are not implemented.
- Existing audio-model failure evidence remains valid. Do not remove its gate to obtain apparent success.

## Decisions from the current audit interview

The user selected:

1. Include automated generation in the submission work.
2. Retain and clearly disclose the cue-density proxy.
3. Treat chosen detail as a maximum; adaptation must not increase it above the viewer's choice.

The user confirmed the implementation direction: start from existing captions, check corresponding audio, offer a temporary on-video preview and test free NVIDIA models. The detail maximum is now implemented and regression-tested. Preview pauses at a cue for five seconds, then returns to saved settings; manual return and original override remain available. It never persists the candidate profile.

Source-caption generation and corresponding-audio checks are now the agreed path. Bounded free NVIDIA calls have run without agents or participant material. The client supports both key names; values remain private. See [model candidates and results](integrations/NVIDIA_MODELS.md) and [offline tool usage](../scripts/generation/README.md). No generated track was accepted or installed. Known-speech transcription works, but a known tone is classified as silence. The tested setup does not yet provide reliable non-speech corroboration.

## Fresh verification and findings

See [the original audit](audits/2026-10-24.md), [fixes report](audits/2026-10-24-fixes.md), and [latest investigation](audits/2026-10-24-investigation.md) and [fresh evidence index](verification/investigation-2026-10-24/README.md).

- Earlier investigation verification: 14 Node tests and 22 offline Python tests passed, plus types, 87-cue validation, production build and Chrome checks in the macOS checkout. Retry/timeout tests are simulated. The earlier Windows/two-process pacing evidence remains historical; no new cross-process network test is claimed.
- Chrome regression checks passed for all 87 source intervals after actual seeks, play/pause, original/baseline, preference persistence, imports, rehearsal/export and the plan route. This does not establish continuous-play timing accuracy or sound truth.
- The prior checkpoint’s production dependency advisory check reported zero known vulnerabilities; it was not repeated during this investigation. This is not proof of supply-chain security.
- Fixed and browser-checked: draft preference loss/readability collapse, detail exceeding the maximum, missing starting original-override state, preview not actually trying the candidate, and elapsed export time increasing after recording stopped.
- Windows ZIP extraction now uses the installed PowerShell/.NET ZIP reader; the cached official archive extracted successfully and matched the expected video hash. Existing video files are also hash-checked before reuse.
- Seven verbose effect entries were shortened locally without adding facts or changing timing. The worst highlighted simultaneous-cue rich text fell from 68 to 28 characters in the same 0.541 seconds; it still needs reading review. The authoring heuristic flags 206 original/variant cases above 20 characters/second; this is not a validated DHH threshold.

The working track remains licensed/source-anchored with locally edited wording. Failed model candidates were quarantined under ignored artifacts. The experimental-plan source and both exported copies now describe current behavior and the outstanding model limits. Existing decision history and original proposal documents are preserved.

## Maps and audit freshness

- `docs/codebase-map.json`, `docs/codebase-map.html` and `docs/codebase-map-inputs.json`: refreshed deterministic source map, with per-file hashes and scope. See [the map guide](CODEBASE_MAP.md) for unmodeled boundaries. Hashes, not just Git HEAD, establish freshness because changes are uncommitted.
- The current authorized refresh is the committed source map: 63 files, 334 nodes and 740 edges, with zero semantic/model tokens. Eight inventoried files yielded no symbols. Broad ignored graphify-out outputs from earlier tasks are historical and were not refreshed or used as current proof.
- Fresh Fallow results: `docs/verification/investigation-2026-10-24/reports/final-fallow*.json`. Six unused-file candidates are manually invoked/historical utilities, not deletion proof. Seven clone groups include overlapping historical browser scripts; review the report's scope before refactoring. No unused dependencies/exports or cycles were reported.
- There are currently no configured architecture boundary rules. A zero architecture finding count does not mean those boundaries were measured.
- Fallow 3.34.1 comparison: 62.6/C and 13 findings before, 63.2/C and 17 after cleanup. Main component cognitive complexity fell from 66/56/30/19 to 21/27/17/7 (player/workspace/preferences/rehearsal); branching is now distributed among cohesive owners, with residual cognitive/estimated-coverage findings. The health gate remains failed; no suppressions or invented coverage. Python helpers are verified separately. A newly reproduced preview/seek slider race is fixed by updating display time at both external and slider seek requests; native keyboard/pointer and Escape/play/slider cancellation checks pass.

After structural changes, refresh an authorized local map or mark it stale and state what changed. After a substantial audit/milestone, run an authorized targeted Fallow check when useful. Save source revision/input coverage, command, results and limitations; never install automatic hooks or watchers to satisfy freshness.

Historical audit scripts remain under `scripts/verification/audit-2026-10-24/`; current acceptance checks are under `scripts/verification/fixes-2026-10-24/` and `scripts/browser-smoke.mjs`. Earlier reports retain their execution-time paths. Temporary full-paper extracts and model/audio caches remain in ignored artifacts. Use the documentation index rather than moving established files for cosmetic consistency.

## Next work

User media preparation is now complete (24 October): both titles have H.264/AAC video, posters and English VTT files. Local hashes match the generated records. Sintel: 1280x544, 888.032 seconds; Tears of Steel: 1280x534, 734.167 seconds. See [verification](verification/fixes-2026-10-24/reports/local-media.json). Listening and subtitle-timing review are still pending. The model quality gates still have not passed. This follow-up performed ten single-attempt synthetic/text requests and measured focused component cleanup; the Fallow gate remains non-clean despite lower main-component complexity. A local contextual listening/review packet is now available; no human approval was fabricated.

720p follow-up: the user rejected the initial 480p preparation setting. The helper now preserves the official 720p-release picture dimensions, reuses completed source downloads, and rebuilds lower-resolution/incomplete browser copies. Replacements are checked before publication; posters regenerate when the video is rebuilt. PowerShell syntax and four simulated checks passed (matching dimensions accepted; 480p, missing audio and truncated duration rejected). The user completed film preparation; no film download or conversion was run by the agent.

Local-media preparation: the user explicitly requires agents to provide PowerShell commands instead of downloading films themselves. `scripts/media/prepare-library.ps1` prepares optional Sintel/Tears of Steel browser MP4s with audio, posters, available English subtitles and provenance records when the user runs it. See [the local media guide](LOCAL_MEDIA.md). The user completed the downloads/conversions; local output checks passed as recorded above. That preparation-only checkpoint preceded the new request above: title selection/dialogue playback are now implemented; reviewed per-title sound tracks remain pending.

Map freshness: the newly authorized source refresh includes the media-preparation helper, new component owners, diagnostics and review tools. Verify its per-file hashes before relying on it. PowerShell/media/runtime coverage remains limited. Current Fallow reports are distinct from preserved historical results.

For the prepared local catalogue, obtain and review corresponding sound-caption material, then implement selection without mixing tracks across titles. Keep downloads outside Git, show actual durations and label missing/unreviewed caption features honestly. Do not expand into Phase 2 streaming/services during this demo work.

Use the working source-caption demo for the submission. Further model work must be a bounded diagnostic or a justified replacement-method evaluation; do not resume full-film generation on the failed setup. Before research, complete listening/readability review, DHH feedback, final study video/questions, and instructor/ethics approval. A script/scene log can support annotation but must not be fed as the expected answer to an allegedly independent sound check. No benefit or participant result has been established.

## Current investigation outcomes

- Fixed reproduced guards: explicit non-stop model completions cannot become candidates merely because JSON parses; each atomic caption line must contain one nonempty bracket group. This does not validate its meaning.
- Ten synthetic/text endpoint requests: one HTTP 503 capacity error is inconclusive; sound controls and required English source fidelity did not pass. Correct speech transcription and one held-out noun control show partial capability; the precise hosted failure cause remains uncertain. No broad model sweep or full-film generation.
- `scripts/prepare-caption-review.py` generates contextual listening clips, a local HTML page and an all-pending receipt. Exact video/track/cue hashes and complete per-variant/check decisions are required for documented human-review completion. It never installs a track or substitutes for listening/DHH review. The generated three-cue packet is under ignored artifacts/caption-review/.
- Media lifecycle/transport, local imports/blob ownership, rehearsal capture, draft preview, style/readability, source-track presentation and rating/session export now have cohesive owners. Existing component interfaces and successful behavior are preserved by current browser checks.
- Current skill use: systematic-debugging, conditional Context7 React documentation, playwright-cli, Fallow and deterministic Graphify. No new package installation, agents, film downloads, paid service, persistent integration, commit or push.

Mapping limitation: the raw Graphify diagnostic flags 169 dangling endpoint references and 28 same-endpoint directed pairs under default diagnostic deduplication; the committed DiGraph has bound stored endpoints. The mapper’s dedup=False controls entity merging and does not prevent edge collapse. Treat this as an extraction/resolution warning and inspect source, not evidence of complete call coverage. Eight files yield no symbols. See the current map guide and diagnostic report.
