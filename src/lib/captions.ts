import { characterCount, readingBoundedDetail, readingRate } from "./reading-rate.ts";
import { z } from "zod";
import { retainRecurrenceLabel } from "./caption-recurrence.ts";

const LEVELS = [1, 2, 3] as const;
export type Level = (typeof LEVELS)[number];
export type Condition = "personalized" | "baseline";
const gridKeys = LEVELS.flatMap((detail) => LEVELS.map((expression) => `${detail}-${expression}`));
const gridSchema = z.record(z.string(), z.string().trim().min(1).max(280)).refine(
  (grid) => gridKeys.every((key) => key in grid) && Object.keys(grid).length === 9,
  "Provide exactly the nine detail-expression variants (1-1 through 3-3).",
);
const cueSchema = z.object({
  cue_id: z.string().min(1).max(80), start_s: z.number().finite().nonnegative(),
  end_s: z.number().finite().positive(), original_text: z.string().trim().min(1).max(280),
  reference_text: z.string().trim().min(1).max(280).optional(),
  scene_context: z.string().max(500), sound_key: z.string().min(1).max(80),
  scene_load: z.enum(["quiet", "balanced", "dense"]), grid: gridSchema,
  scene_load_basis: z.enum(["manual", "cue-density"]).optional(),
  representations: z.object({ plain: z.string().min(1).max(280), onomatopoeic: z.string().min(1).max(280).optional() }),
}).refine((cue) => cue.end_s > cue.start_s, "Cue end must follow its start.");
const dialogueCueSchema = z.object({
  cue_id: z.string().min(1).max(80), start_s: z.number().finite().nonnegative(),
  end_s: z.number().finite().positive(), text: z.string().trim().min(1).max(1000),
}).refine((cue) => cue.end_s > cue.start_s, "Dialogue end must follow its start.");
export const videoSchema = z.object({
  schema_version: z.literal(1), video_id: z.string().regex(/^[a-z0-9-]+$/).max(80),
  title: z.string().min(1).max(160), source_url: z.string().url(),
  license: z.string().min(1).max(240), attribution: z.string().min(1).max(500),
  duration_seconds: z.number().finite().positive().max(14400),
  annotation_status: z.enum(["draft", "reviewed"]),
  generated_with: z.object({
    method: z.string().min(1), prompt_version: z.string().min(1),
    kind: z.enum(["illustrative", "audio-derived", "audio-video-derived", "human", "sourced", "source-assisted"]).optional(),
    model: z.string().optional(), source_sha256: z.string().regex(/^[a-f0-9]{64}$/).optional(),
    model_revision: z.string().regex(/^[a-f0-9]{40}$/).optional(),
    generation_record_sha256: z.string().regex(/^[a-f0-9]{64}$/).optional(),
    expression_method: z.literal("punctuation-only").optional(),
    expressiveness: z.enum(["conservative", "reviewed", "source-anchored"]).optional(),
    scene_load_method: z.enum(["unreviewed", "reviewed", "cue-density"]).optional(),
    caption_source: z.object({ url: z.string().url().regex(/^https?:\/\//), revision: z.string(), license: z.string(), author: z.string(), sha256: z.string().regex(/^[a-f0-9]{64}$/) }).optional(),
    quality_gate: z.enum(["failed", "unverified", "passed"]).optional(),
    experimental: z.literal(true).optional(),
    acoustic_validation: z.literal("failed").optional(),
    input_basis: z.literal("media-only").optional(),
    wording_style: z.literal("simple-source-richness").optional(),
    export_basename: z.string().regex(/^[a-z0-9-]+$/).max(100).optional(),
    non_speech_status: z.literal("not-prepared").optional(),
  }),
  dialogue: z.array(dialogueCueSchema).max(5000).optional(),
  dialogue_source: z.object({ url: z.string().url().regex(/^https?:\/\//), author: z.string(), license: z.string(), sha256: z.string().regex(/^[a-f0-9]{64}$/) }).optional(),
  cues: z.array(cueSchema).max(5000),
}).superRefine((video, ctx) => {
  if (video.generated_with.wording_style && (video.generated_with.kind !== "source-assisted" || video.generated_with.experimental || video.annotation_status !== "draft" || video.generated_with.quality_gate !== "unverified")) ctx.addIssue({ code: "custom", path: ["generated_with"], message: "Simple source-guided wording must stay a separate, unverified source-assisted draft." });
  if (video.generated_with.experimental && (video.annotation_status !== "draft" || video.generated_with.quality_gate !== "unverified" || video.generated_with.acoustic_validation !== "failed" || video.generated_with.input_basis !== "media-only" || video.generated_with.kind !== "audio-derived" || video.generated_with.caption_source || video.dialogue_source || video.cues.some(cue => cue.reference_text))) ctx.addIssue({ code: "custom", path: ["generated_with"], message: "Experimental media-only tracks must disclose failed acoustic validation, remain unverified drafts and contain no sourced captions." });
  if (!video.generated_with.experimental && (video.generated_with.acoustic_validation || video.generated_with.input_basis)) ctx.addIssue({ code: "custom", path: ["generated_with"], message: "Media-only experimental metadata needs an explicit experimental flag." });
  if (video.generated_with.kind === "source-assisted" && (!video.generated_with.model || !video.generated_with.caption_source || video.cues.some(cue => !cue.reference_text))) ctx.addIssue({ code: "custom", path: ["generated_with"], message: "Source-assisted generation needs a model, source credit and separate reference text for every cue." });
  if (!video.cues.length && !video.generated_with.experimental && video.generated_with.quality_gate !== "failed" && video.generated_with.non_speech_status !== "not-prepared") ctx.addIssue({ code: "custom", path: ["cues"], message: "Provide caption cues, or explicitly mark failed generation or sound captions not prepared." });
  if (video.cues.length && video.generated_with.non_speech_status === "not-prepared") ctx.addIssue({ code: "custom", path: ["cues"], message: "A not-prepared sound track cannot contain playback sound cues." });
  if (video.generated_with.quality_gate === "failed" && video.cues.length) ctx.addIssue({ code: "custom", path: ["cues"], message: "Failed generation candidates cannot be used for playback. Review and correct the captions first." });
  const ids = new Set<string>();
  video.cues.forEach((cue, index) => {
    if (ids.has(cue.cue_id)) ctx.addIssue({ code: "custom", path: ["cues", index, "cue_id"], message: "Cue IDs must be unique." });
    ids.add(cue.cue_id);
    if (cue.end_s > video.duration_seconds) ctx.addIssue({ code: "custom", path: ["cues", index], message: "Cue exceeds the video duration." });
    if (index && cue.start_s < video.cues[index - 1].start_s) ctx.addIssue({ code: "custom", path: ["cues", index], message: "Cues must be ordered by start time." });
  });
  const dialogueIds = new Set<string>();
  video.dialogue?.forEach((cue, index) => {
    if (dialogueIds.has(cue.cue_id)) ctx.addIssue({ code: "custom", path: ["dialogue", index, "cue_id"], message: "Dialogue IDs must be unique." });
    dialogueIds.add(cue.cue_id);
    if (cue.end_s > video.duration_seconds || (index > 0 && cue.start_s < video.dialogue![index - 1].start_s)) ctx.addIssue({ code: "custom", path: ["dialogue", index], message: "Dialogue must be ordered and within the film duration." });
  });
});
export type CaptionCue = z.infer<typeof cueSchema>;
export type CaptionVideo = z.infer<typeof videoSchema>;
export const profileSchema = z.object({
  detail: z.union([z.literal(1), z.literal(2), z.literal(3)]),
  expression: z.union([z.literal(1), z.literal(2), z.literal(3)]),
  adaptive: z.boolean().default(false),
  musicWording: z.enum(["source", "descriptive", "mood"]).default("source"),
  dialoguePosition: z.enum(["together", "top", "bottom"]).default("together"),
  urduFont: z.enum(["nastaliq", "naskh"]).default("nastaliq"),
  speakerLabels: z.boolean().default(true),
  captionLanguage: z.enum(["en", "ur"]).default("en"),
  width: z.union([z.literal(70), z.literal(80), z.literal(90), z.literal(96)]).default(90),
  positionX: z.number().min(0).max(1).default(0.5),
  positionY: z.number().min(0).max(1).default(0.9),
  dialoguePositionX: z.number().min(0).max(1).default(0.5),
  dialoguePositionY: z.number().min(0).max(1).default(0.1),
  representation: z.enum(["descriptive", "plain", "onomatopoeic"]),
  announceCaptions:z.boolean().default(false),
  markShortened:z.boolean().default(false),
  shortcuts:z.boolean().default(true),pageWideShortcuts:z.boolean().default(false),
  backdrop:z.enum(["solid","translucent","outline"]).default("solid"),textColor:z.enum(["white","yellow"]).default("white"),
  typeStyling:z.boolean().default(true),italicSound:z.boolean().default(false),
  readingSpeed: z.union([z.literal(15),z.literal(17),z.literal(20)]).default(17),
  size: z.enum(["standard", "large", "extra-large"]), position: z.enum(["bottom", "top"]),
});
export type CaptionProfile = z.infer<typeof profileSchema>;
export const DEFAULT_PROFILE: CaptionProfile = { musicWording: "source", dialoguePosition: "together", urduFont: "nastaliq", speakerLabels: true, detail: 2, expression: 2, adaptive: false, captionLanguage:"en", width:90, positionX:0.5, positionY:0.9, dialoguePositionX:0.5, dialoguePositionY:0.1, representation: "descriptive", size: "large", position: "bottom", readingSpeed:17,typeStyling:true,italicSound:false,backdrop:"solid",textColor:"white",shortcuts:true,pageWideShortcuts:false,announceCaptions:false,markShortened:false };

export function activeCues(cues: CaptionCue[], seconds: number): CaptionCue[] {
  return cues.filter((cue) => cue.start_s <= seconds && seconds < cue.end_s);
}

export function resolveCaption(cue: CaptionCue, profile: CaptionProfile, condition: Condition, showOriginal = false, displayDuration = cue.end_s-cue.start_s, recurrenceLabel?: string, requireShorter = false) {
  const duration=displayDuration,cap=profile.readingSpeed;
  const textAt=(detail:Level)=>retainRecurrenceLabel(profile.representation==='plain'?cue.representations.plain:profile.representation==='onomatopoeic'&&cue.representations.onomatopoeic?cue.representations.onomatopoeic:cue.grid[`${detail}-${profile.expression}`], recurrenceLabel);
  if(condition==='baseline'||showOriginal){const text=cue.reference_text??cue.original_text;return {text,reason:'Original captions',adapted:false,detail:profile.detail,rule:'none',overLimit:readingRate(text,duration)>cap,cps:readingRate(text,duration)};}
  const bounded=readingBoundedDetail(profile.detail,duration,cap,textAt);
  const density=profile.adaptive&&cue.scene_load==='dense';
  const proposed = profile.adaptive ? Math.min(bounded.detail, density ? 1 : profile.detail) : profile.detail;
  const selected = textAt(profile.detail);
  const detail = (requireShorter && proposed < profile.detail
    ? LEVELS.find(level => level >= proposed && level < profile.detail
      && characterCount(textAt(level)) < characterCount(selected)) ?? profile.detail
    : proposed) as Level;
  const text = textAt(detail);
  const read = profile.adaptive && bounded.detail < profile.detail;
  const adapted = detail < profile.detail && text !== selected;
  const rule=!adapted?'none':read&&density?'reading-rate+density':read?'reading-rate':density&&detail<profile.detail?'density':'none';
  const reason=adapted?(read&&density?'Shorter to fit the available time and closely spaced sounds':read?'Shorter to fit the available time':'Shorter because several sounds occur close together'):'Your sound settings';
  return {text,reason,adapted,detail,rule,overLimit:readingRate(text,duration)>cap,cps:readingRate(text,duration)};
}

export type CaptionWindow = {
  cue: CaptionCue; caption: ReturnType<typeof resolveCaption>;
  start_s: number; source_end_s: number; display_end_s: number; extended: boolean;
};

/** Derived viewing windows only; source cues and baseline/Original timings stay immutable. */
export function resolveCaptionWindows(data: CaptionVideo, profile: CaptionProfile, condition: Condition, showOriginal = false, extendDisplay = false, recurrenceLabels?: ReadonlyMap<string, string>, requireShorter = false, minDisplaySeconds = 0, mediaDuration?: number): CaptionWindow[] {
  const intervals = [...data.cues,...(data.dialogue || [])];
  const effectiveDuration = mediaDuration !== undefined && mediaDuration > 0 ? Math.min(data.duration_seconds, mediaDuration) : data.duration_seconds;
  return data.cues.map(cue => {
    let ceiling = cue.end_s;
    if (extendDisplay && condition !== "baseline" && !showOriginal) {
      // A sound still active at this source end blocks any added display time.
      const occupied = intervals.some(other => other !== cue && other.start_s < cue.end_s && other.end_s >= cue.end_s);
      const nextStart = intervals.reduce((next,other)=>other !== cue && other.start_s >= cue.end_s ? Math.min(next,other.start_s) : next,Infinity);
      if (!occupied) {
        const maxExtension = minDisplaySeconds > 0 ? Infinity : cue.end_s + 1;
        const nextBoundary = minDisplaySeconds > 0 ? nextStart : nextStart - 0.1;
        ceiling = Math.max(cue.end_s, Math.min(maxExtension, effectiveDuration, nextBoundary));
      }
    }
    const caption = resolveCaption(cue, profile, condition, showOriginal, ceiling - cue.start_s, recurrenceLabels?.get(cue.cue_id), requireShorter);
    const targetDuration = Math.max(minDisplaySeconds, characterCount(caption.text) / profile.readingSpeed);
    const display_end_s = Math.max(cue.end_s, Math.min(ceiling, cue.start_s + targetDuration));
    // Recalculate rate against the actual selected-text window, not the available gap.
    const selected = ceiling === cue.end_s ? caption : {...caption, cps: readingRate(caption.text, display_end_s - cue.start_s), overLimit: readingRate(caption.text, display_end_s - cue.start_s) > profile.readingSpeed + 1e-9};
    return {cue, caption:selected, start_s:cue.start_s, source_end_s:cue.end_s, display_end_s, extended:display_end_s > cue.end_s};
  });
}

/** Counts use the same resolver and settings as playback, including density reductions. */
export function captionExpectations(data: CaptionVideo, profile: CaptionProfile, condition: Condition, showOriginal = false, extendDisplay = false) {
  const windows = resolveCaptionWindows(data, profile, condition, showOriginal, extendDisplay);
  const balanced = resolveCaptionWindows(data, {...profile,detail:2}, condition, showOriginal, extendDisplay);
  return {
    total:windows.length,
    shortened:windows.filter(w => w.caption.adapted).length,
    paceShortened:windows.filter(w => w.caption.adapted && w.caption.rule.includes('reading-rate')).length,
    densityShortened:windows.filter(w => w.caption.adapted && w.caption.rule.includes('density')).length,
    overLimit:windows.filter(w => w.caption.overLimit).length,
    extended:windows.filter(w => w.extended).length,
    differentFromBalanced:windows.filter((w,i) => w.caption.text !== balanced[i].caption.text).length,
  };
}

export function formatTime(seconds: number): string {
  const safe = Number.isFinite(seconds) ? Math.max(0, Math.floor(seconds)) : 0;
  return `${Math.floor(safe / 60)}:${String(safe % 60).padStart(2, "0")}`;
}

/** Where a caption sits for a "top" or "bottom" preset. Choosing a preset must also reset the stored coordinates,
 *  otherwise the old coordinate is read as a custom dragged position and the caption does not move. */
export function presetCoordinates(position: "top" | "bottom") {
  return { x: 0.5, y: position === "bottom" ? 0.9 : 0.1 };
}
