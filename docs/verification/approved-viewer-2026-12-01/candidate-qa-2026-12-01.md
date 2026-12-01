# Candidate follow-up QA — 2026-12-01

## Candidate state

Changes are based on prior candidate `c90cd64b488b6c3c3cbb4713205da01871b47764`, itself based on `origin/main` `09500a3363bf364a956e921830bbf708f6876233`. No remote changes or push. The existing browser scripts/logs under `/Users/hamza/runtimes/skill-setup/scenecaptions-viewer-browser` were retained; candidate-specific script `position-candidate.js` is available beside those artifacts and its output screenshot is `position-candidate-mobile.png`.

## Bilingual display

Removed the English-only gate from both custom overlay dialogue labels and native text track source formatting. Both use `reviewedSpeaker`, so production dialogue remains unnamed while `dialogue_status` is draft. Added a synthetic test-only reviewed-state fixture (`Speaker A`) that checks the same display/native formatting path for `en` and `ur`; draft fixture remains without a speaker in both paths. No production cue annotation or review status was changed.

## Browser/playback

Candidate-specific Playwright run uses the already installed Chromium headless shell, with a 1280×800 desktop context and a separate 390×844 touch-emulated context against `http://127.0.0.1:3000`. Hair Love media duration is 407.881723s. The automated script is `position-candidate.js`; it writes reproducible per-check output to `/Users/hamza/runtimes/skill-setup/scenecaptions-viewer-browser/position-candidate-results.json` and screenshots beside it. Run with `NODE_PATH=/Users/hamza/runtimes/playwright/node_modules node docs/verification/approved-viewer-2026-12-01/position-candidate.js`.

The final run passed: English dialogue at 88.5s, desktop mouse drag from the default bottom preset, keyboard movement without seeking, saved position after reload with Hair Love explicitly reselected, reset button hit-testing, post-move play/pause controls, cue transition from cue 001 at 89.95s to cue 002 at 90.15s, Urdu rendering at 88.5s, long wrapped Urdu after movement at 261.5s, fullscreen bounds after keyboard movement, and touch-emulated drag/reset/mobile picture bounds. Reset button bounds were within the overlay. The `right` bounding-box defect is corrected to use `x + width` in containment checks. No physical phone or tablet was used.

The split-overlay playback test reports **blocked** rather than a pass: the three selected production films have zero overlapping timed sound/dialogue intervals. The Tears of Steel research file has 76 dialogue cues but zero sound cues, so there is no real mixed-cue sample. The product now has separate remembered normalized coordinates for sound and dialogue overlays, and the split check reports the exact data limitation. A mixed-cue browser fixture needs real supported media/cues supplied or selected by the owner.

## Project checks

- `npm run typecheck`: pass.
- `npm test`: pass, 128/128 (includes synthetic bilingual reviewed/draft speaker fixture).
- `git diff --check`: pass.
- `npm run build`: pass after retry. Next.js 16.4.2 prints a security vulnerability warning and initially aborts; retry continues and completes. No dependency upgrade performed.

## Remaining human media review list for AI manager/Hamza

Unresolved dialogue attribution is 26/26 Hair Love cues; Soar and Big Buck Bunny have 0 timed dialogue cues. Existing cited original English captions provide text and timing but no reliable voice identity evidence. Suggested manual review references:

1. Hair Love · [playable source](https://www.youtube.com/watch?v=kNw8V_Fkw28), 88.01–90.00s, `hair-love-dialogue-001`, “Angela: Just took a little bit of work.” Question: does the voice in this line identify a particular on-screen/known speaker, and who? Candidate Angela is present only as the transcript prefix; identity still needs a reviewer to confirm against the film.
2. Hair Love · same source, 229.20–234.20s, `hair-love-dialogue-013`, “my daughter Zuri, for helping me with today's vlog like always.” Question: is the speaking voice Angela? The text identifies Zuri as the daughter being discussed, not as the speaker.
3. Remaining Hair Love dialogue cues `002–012`, `014–026` (90.00–229.20s and 234.20–290.05s): no stable speaker names asserted in the cue text; label only if a reviewer can tie voices to characters through the scene/reference.

Sound recurrence remains unresolved. Candidate source captions show meows (`hair-love-sound-002`, 25.03–26.08s; `hair-love-sound-004`, 37.11–38.11s) separated by a yawn (`hair-love-sound-003`, 27.15–29.10s). Actual sound comparison is not certified. Human review should compare these intervals and identify at least one similar-but-distinct effect before English/Urdu labels are added. No recurrence annotations were promoted.

Physical devices tested: none. Review input needed: human voice-to-character confirmation and actual sound recurrence/difference judgment above.

## Follow-up fixes and checks — 2026-12-01

Manager-reproduced issues were fixed in the viewer styles and overlay handlers: caption overlays now receive pointer events, reset stays inside the picture hit area and stops propagation, and drag conversion handles a default anchored preset. Separate dialogue overlay positions are stored as `dialoguePositionX/Y`; the existing sound overlay continues to use `positionX/Y`.

The real-playback script above is a pass for all available checks and blocked only for real split playback. Its coordinates are relative to the browser viewport; desktop and touch-emulated runs are isolated contexts. Browser QA does not establish hardware touch behavior or human review. Existing test-only synthetic speaker data verifies reviewed versus draft formatting through English and Urdu helper paths; the browser app has no real reviewed speaker cue fixture, and production cues remain unreviewed/unattributed.
