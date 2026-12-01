# Manager follow-up: speaker/audio verification and position corrections

Candidate at this checkpoint: `3dc0fc57e661367f8d37972b3a9c3b23a9f18ca9`; based on `09500a3363bf364a956e921830bbf708f6876233`. No push was attempted.

## Dialogue speaker evidence

The source sidecar has 26 timed Hair Love dialogue lines, all from Sony Pictures Animation's original English captions, timed 88.01–290.05 s. The other supported sound-caption films in the main viewer (Big Buck Bunny and Soar) have 0 dialogue cues. Thus full cue count: 26. Names explicitly spoken within source text occur in `hair-love-dialogue-013` (229.20–234.20, line “my daughter Zuri…”) and the text prefix “Angela:” appears in `hair-love-dialogue-001` (88.01–90.00); neither alone identifies the voice on the cue. I sampled local source audio with `ffmpeg` to `/tmp/hair-dialogue-86.wav` (86–94 s) and `/tmp/hair-dialogue-227.wav` (227–235 s), played with macOS `afplay`. No independent voice-identification metadata or reliable speaker-specific source was found. **Verified speaker identities 0/26; unresolved 26/26; human review 0.** All remain unattributed. No speaker annotation was promoted. Existing `dialogue_status` stays `heuristic-draft`, preserving its reviewed/human-review semantics. Since there are no evidence-backed names, no English/Urdu speaker label was added; translating a name in the Urdu transcript would not itself establish voice identity.

## Sound samples

Local Hair Love samples were extracted from source media: meow-labeled intervals at 25–26 s and 37–38 s, and yawn-labeled interval at 27–29 s (`ffmpeg` WAVs in `/tmp/hair-meow-25.wav`, `/tmp/hair-meow-37.wav`, `/tmp/hair-yawn-27.wav`; playback attempted with `afplay`). The interface/tool available in this session did not provide an auditable listening result or audio waveform inspection; actual acoustic recurrence and similar-but-distinct classification therefore remain unverified. The source caption sidecar lists these as matching meow labels with a distinct yawn text, but that is not sufficient recurrence evidence. **Verified true recurrence 0; similar-distinct audio comparison 0; candidate recurrence cues 2 meow captions, one yawn caption.** No stable labels added in English or Urdu, no caption detail changed.

## Position correction

The first candidate's unconditional `top` style overrode preset CSS anchoring; the correction restores CSS `.top`/`.bottom` placement for default normalized coordinates. Non-default coordinates are relative to the viewer picture and clamped for overflow. Split sound/dialogue overlays now receive persistence and reset callbacks. Reset returns to the selected top/bottom preset. `fit` only invokes the overflow fallback when the caption rectangle overlaps the rendered video rectangle. Saved coordinates persist via the existing profile localStorage path. Mouse/touch, resize/fullscreen and keyboard browser interaction still need comprehensive browser QA; physical device coverage is none.

## Checks and open step

After the position correction, `npm run typecheck` passed; `npm test` passed 127/127; `git diff --check` passed before commit. The earlier production build passed after retry with Next.js security warning. Headless Chromium did load real Hair Love video metadata (407.881723 seconds), but interaction assertions were not completed reliably. Pending: robust browser reproduction for mouse/touch/keyboard, split overlay, preset/reset, stored position, resize/fullscreen, wrapping Urdu, controls and cue timing. `origin/main` remains untouched.
