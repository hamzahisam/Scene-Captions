# Scene-Captions viewer feature evidence (2026-12-01)

## Scope and sources

The isolated checkout uses the local project media files by symlink from `/Users/hamza/Scene-Captions/public/media`; they are not copied or staged. Durations verified with `ffprobe -v error -show_entries format=duration -of default=nw=1:nk=1`: Big Buck Bunny 596.461678 s, Soar 374.352109 s, Hair Love 407.881723 s. The canonical main checkout’s Urdu JSON edits remain outside this worktree.

The only timed dialogue with attributed names in supported viewer data is Hair Love: 26 dialogue cues, sourced to Sony Pictures Animation’s original English captions (`https://www.youtube.com/watch?v=kNw8V_Fkw28`, source SHA-256 `622a5e55350b839ba5ab72d854d8a10e593125131ba8f20aa6c9ac02ce13ff24`). Text itself explicitly names Angela in cue `hair-love-dialogue-001` (88.01–90.00 s) and Zuri in cue `hair-love-dialogue-013` (229.20–234.20 s). Source attribution supports that these are original source captions; timing has not been independently frame-listened in this report. All other 24 dialogue cues have no supported named speaker. No human review occurred, so annotations remain draft and names remain unattributed in playback. This preserves the current reviewed-only speaker guard.

Soar has 0 dialogue cues and Big Buck Bunny has 0 dialogue cues. Thus scope is 26/26 timed Hair Love dialogue lines from the cited source plus none in those two other supported films; 24/26 have no name explicitly in cue text. There are no named attributions certified as reviewed.

## Sound recurrence candidate verification

Hair Love’s source caption data records repeated `meows` at 25.03–26.08 s (`hair-love-sound-002`) and 37.11–38.11 s (`hair-love-sound-004`), separated by a distinct `yawns` cue at 27.15–29.10 s (`hair-love-sound-003`). It also records two separate cheering intervals at 161.08–162.08 s and 174.00–175.00 s. These are matching source caption labels, but no frame-by-frame or listening review was conducted; captions themselves explicitly warn listening review is incomplete. They are not promoted to verified recurrence annotations in this change. Coverage inspected: 15 source sound cues in Hair Love; candidate recurrence has 2 matching meow intervals and one distinct yawn cue; all remain unverified pending actual audio review. No English/Urdu recurrence label is asserted.

## Limitations

The three media files are present in the original checkout and resolve through local symlinks in this isolated checkout, but their provenance is local checkout data. Source timed caption evidence was inspected, not independently audited against audio. This evidence does not certify speaker identities from audio or claim human review.
