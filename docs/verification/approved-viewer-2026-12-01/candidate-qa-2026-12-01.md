# Candidate follow-up QA — 2026-12-01

## Candidate state

Changes are based on prior candidate `c90cd64b488b6c3c3cbb4713205da01871b47764`, itself based on `origin/main` `09500a3363bf364a956e921830bbf708f6876233`. No remote changes or push. The existing browser scripts/logs under `/Users/hamza/runtimes/skill-setup/scenecaptions-viewer-browser` were retained; candidate-specific script `position-candidate.js` is available beside those artifacts and its output screenshot is `position-candidate-mobile.png`.

## Bilingual display

Removed the English-only gate from both custom overlay dialogue labels and native text track source formatting. Both use `reviewedSpeaker`, so production dialogue remains unnamed while `dialogue_status` is draft. Added a synthetic test-only reviewed-state fixture (`Speaker A`) that checks the same display/native formatting path for `en` and `ur`; draft fixture remains without a speaker in both paths. No production cue annotation or review status was changed.

## Browser/playback

Candidate-specific run uses Playwright Chromium headless with a 1280×800 viewport against local dev server `http://localhost:3000`. Hair Love media loaded from the app's configured URL; at 88.5 seconds, timed dialogue rendered in English and Urdu. Local media duration is 407.881723s. The reused prior script `verify-viewer-candidate.js` first failed an inherited expectation that Urdu interface sets root/document dir to RTL. Current product code intentionally keeps page structure LTR while setting interface `lang=ur`; I adjusted only the candidate copy of that assertion, not the source script/log. The rerun did not produce a completion result before timeout, so no broad pass is claimed from it.

Candidate `position-candidate.js` exercises mouse drag, keyboard arrow move, localStorage persistence/reload, Urdu dialogue at real timing, reset, and mobile viewport clamp. A separate focused run exposed and corrected the player shortcut listener consuming arrow keys from the caption position group; a subsequent focused storage run showed normalized custom position values saved in `scenecaptions.profile.v1` while the caption remained mounted. Full scripted suite not confirmed to completion. Touch was not tested on a physical device; prior artifacts only test touch emulation for opening settings, not caption dragging. Fullscreen interaction, split dialogue overlays, long wrapped Urdu after moving, video controls after movement, and touch-drag remain unverified in this follow-up.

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
