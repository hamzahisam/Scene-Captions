"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties, type PointerEvent as ReactPointerEvent, type KeyboardEvent as ReactKeyboardEvent } from "react";
import { dialogueParts, reviewedSpeaker, mapLinesToKinds } from "@/lib/cue-annotations";
import type { CueAnnotations } from "@/lib/cue-annotations";
import type { CaptionWindow, CaptionProfile } from "@/lib/captions";
import type { DialogueCue } from "@/lib/caption-sample";
import { viewerText } from "@/lib/viewer-language";
import type { ViewerLanguage } from "@/lib/viewer-language";
import { useViewerLanguage } from "./viewer-language";

export function CaptionOverlay({ sound, dialogue, profile, annotations, sample, language, onFitChange, onPositionChange, onSoundPositionChange, onDialoguePositionChange, positionX = profile.positionX, positionY = profile.positionY }: {
  sound: CaptionWindow[];
  dialogue: DialogueCue[];
  profile: CaptionProfile;
  annotations?: CueAnnotations;
  sample: boolean;
  language: ViewerLanguage;
  onFitChange?: (element: HTMLDivElement | null) => void | (() => void);
  onPositionChange?: (x: number, y: number) => void;
  onSoundPositionChange?: (x: number, y: number) => void;
  onDialoguePositionChange?: (x: number, y: number) => void;
  positionX?: number;
  positionY?: number;
}) {
  const { t, language: interfaceLanguage } = useViewerLanguage();
  const overlay = useRef<HTMLDivElement>(null);
  const fitCleanup = useRef<(() => void) | null>(null);
  const drag = useRef<{ pointerId: number; x: number; y: number; left: number; top: number } | null>(null);
  const pendingPoint = useRef<{ x: number; y: number } | null>(null);
  const [dragging, setDragging] = useState(false);
  const hasVisibleContent = sound.length > 0 || dialogue.length > 0 || dragging;
  const moved = useRef(false);
  const setOverlayRef = useCallback((node: HTMLDivElement | null) => {
    if (!node) {
      fitCleanup.current?.();
      fitCleanup.current = null;
      overlay.current = null;
      return;
    }
    if (overlay.current === node) return;
    fitCleanup.current?.();
    overlay.current = node;
    fitCleanup.current = onFitChange?.(node) ?? null;
  }, [onFitChange]);
  const place = useCallback((x: number, y: number, save = false) => {
    const element = overlay.current;
    const picture = element?.closest<HTMLElement>(".viewer-picture");
    if (!element || !picture) return;
    const rect = picture.getBoundingClientRect();
    const left = Math.max(0, Math.min(Math.max(0, rect.width - element.offsetWidth), x));
    const top = Math.max(0, Math.min(Math.max(0, rect.height - element.offsetHeight), y));
    element.style.left = `${left}px`;
    element.style.top = `${top}px`;
    element.style.right = "auto";
    element.style.bottom = "auto";
    element.style.margin = "0";
    if (save) {
      pendingPoint.current = { x: (left + element.offsetWidth / 2) / rect.width, y: (top + element.offsetHeight / 2) / rect.height };
      onPositionChange?.(pendingPoint.current.x, pendingPoint.current.y);
    }
  }, [onPositionChange]);
  useEffect(() => {
    const element = overlay.current;
    const picture = element?.closest<HTMLElement>(".viewer-picture");
    if (!element || !picture) return;
    const apply = () => {
      const rect = picture.getBoundingClientRect();
      if (drag.current) {
        const box = element.getBoundingClientRect();
        const left = Math.max(0, Math.min(Math.max(0, rect.width - box.width), box.left - rect.left));
        const top = Math.max(0, Math.min(Math.max(0, rect.height - box.height), box.top - rect.top));
        element.style.left = `${left}px`;
        element.style.top = `${top}px`;
        element.style.right = "auto";
        element.style.bottom = "auto";
        element.style.margin = "0";
        element.style.transform = "";
        drag.current.left = left;
        drag.current.top = top;
        return;
      }
      const isDefault = positionX === 0.5 && positionY === (profile.position === "bottom" ? 0.9 : 0.1);
      if (isDefault) {
        element.style.left = ""; element.style.top = ""; element.style.right = ""; element.style.bottom = ""; element.style.margin = ""; element.style.transform = "";
      } else {
        const left = Math.max(0, Math.min(Math.max(0, rect.width - element.offsetWidth), positionX * rect.width - element.offsetWidth / 2));
        const top = Math.max(0, Math.min(Math.max(0, rect.height - element.offsetHeight), positionY * rect.height - element.offsetHeight / 2));
        element.style.left = `${left}px`;
        element.style.top = `${top}px`;
        element.style.right = "auto";
        element.style.bottom = "auto";
        element.style.margin = "0";
        element.style.transform = "";
      }
    };
    apply();
    const observer = new ResizeObserver(apply);
    observer.observe(picture);
    observer.observe(element);
    return () => observer.disconnect();
  }, [positionX, positionY, profile.position, hasVisibleContent]);
  const moveFrom = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!drag.current || !overlay.current) return;
    const box = overlay.current.getBoundingClientRect();
    const picture = overlay.current.closest<HTMLElement>(".viewer-picture")?.getBoundingClientRect();
    if (!picture) return;
    const left = Math.max(0, Math.min(Math.max(0, picture.width - box.width), drag.current.left + event.clientX - drag.current.x));
    const top = Math.max(0, Math.min(Math.max(0, picture.height - box.height), drag.current.top + event.clientY - drag.current.y));
    moved.current ||= Math.abs(left - drag.current.left) > 1 || Math.abs(top - drag.current.top) > 1;
    place(left, top);
    drag.current.x = event.clientX;
    drag.current.y = event.clientY;
    drag.current.left = left;
    drag.current.top = top;
  };
  const onPointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.button !== 0 || !overlay.current) return;
    const rect = overlay.current.getBoundingClientRect();
    const picture = overlay.current.closest<HTMLElement>(".viewer-picture")?.getBoundingClientRect();
    if (!picture) return;
    drag.current = { pointerId: event.pointerId, x: event.clientX, y: event.clientY, left: rect.left - picture.left, top: rect.top - picture.top };
    moved.current = false;
    const style = getComputedStyle(event.currentTarget);
    if (style.left === "auto" || style.right === "auto") {
      event.currentTarget.style.left = `${rect.left - picture.left}px`;
      event.currentTarget.style.top = `${rect.top - picture.top}px`;
      event.currentTarget.style.right = "auto";
      event.currentTarget.style.bottom = "auto";
      event.currentTarget.style.margin = "0";
    }
    event.currentTarget.setPointerCapture(event.pointerId);
    setDragging(true);
    event.preventDefault();
  };
  const onPointerMove = (event: ReactPointerEvent<HTMLDivElement>) => { if (drag.current?.pointerId === event.pointerId) moveFrom(event); };
  const onPointerEnd = (event: ReactPointerEvent<HTMLDivElement>) => { if (drag.current?.pointerId === event.pointerId) { drag.current = null; setDragging(false); if (moved.current) persistCurrentPosition(); } };
  const persistCurrentPosition = () => {
    const element = overlay.current;
    const picture = element?.closest<HTMLElement>(".viewer-picture");
    if (!element || !picture) return;
    const box = element.getBoundingClientRect(), area = picture.getBoundingClientRect();
    const point = { x: (box.left - area.left + box.width / 2) / area.width, y: (box.top - area.top + box.height / 2) / area.height };
    pendingPoint.current = point;
    onPositionChange?.(point.x, point.y);
  };
  const onKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    if (event.target instanceof HTMLButtonElement) return;
    const delta = event.shiftKey ? 32 : 8;
    const moves: Record<string, [number, number]> = { ArrowLeft: [-delta, 0], ArrowRight: [delta, 0], ArrowUp: [0, -delta], ArrowDown: [0, delta] };
    const move = moves[event.key];
    if (!move) return;
    event.preventDefault();
    event.stopPropagation();
    if (!overlay.current) return;
    const rect = overlay.current.getBoundingClientRect();
    const picture = overlay.current.closest<HTMLElement>(".viewer-picture")?.getBoundingClientRect();
    if (!picture) return;
    place(rect.left - picture.left + move[0], rect.top - picture.top + move[1]);
    persistCurrentPosition();
  };
  const resetPosition = (event: React.MouseEvent<HTMLButtonElement>) => { event.preventDefault(); event.stopPropagation(); onPositionChange?.(0.5, profile.position === "bottom" ? 0.9 : 0.1); };
  const isDefaultPosition = positionX === 0.5 && positionY === (profile.position === "bottom" ? 0.9 : 0.1);
  const savedPositionStyle = isDefaultPosition ? {} : { left: "0px", top: "0px", right: "auto", bottom: "auto", margin: "0" };
  if (!sound.length && !dialogue.length && !dragging) return null;
  if (profile.dialoguePosition !== "together" && profile.dialoguePosition !== profile.position) {
    return <>
      <CaptionOverlay sound={sound} dialogue={[]} profile={{...profile, dialoguePosition: "together"}} annotations={annotations} sample={sample} language={language} onFitChange={onFitChange} onPositionChange={onSoundPositionChange ?? onPositionChange} positionX={profile.positionX} positionY={profile.positionY} />
      <CaptionOverlay sound={[]} dialogue={dialogue} profile={{...profile, position: profile.dialoguePosition, dialoguePosition: "together"}} annotations={annotations} sample={false} language={language} onFitChange={onFitChange} onPositionChange={onDialoguePositionChange ?? onPositionChange} positionX={profile.dialoguePositionX} positionY={profile.dialoguePositionY} />
    </>;
  }
  return <div ref={setOverlayRef} lang={language} dir={language === "ur" ? "rtl" : "ltr"}
    role="group" aria-hidden={!sound.length && !dialogue.length || undefined} aria-label={language === "ur" ? "کیپشن کی جگہ بدلیں" : "Caption position"} tabIndex={!sound.length && !dialogue.length ? -1 : 0}
    onPointerDown={event => { if ((event.target as HTMLElement).closest(".caption-reset")) return; onPointerDown(event); }} onPointerMove={onPointerMove} onPointerUp={onPointerEnd} onPointerCancel={onPointerEnd} onKeyDown={onKeyDown} onKeyUp={persistCurrentPosition}
    onBlur={event => { if (event.currentTarget.contains(event.relatedTarget as Node | null)) return; if (pendingPoint.current) { const point=pendingPoint.current; pendingPoint.current=null; onPositionChange?.(point.x,point.y); } }}
    style={{ "--caption-width": `${profile.width}%`, ...savedPositionStyle } as unknown as CSSProperties}
    className={`caption-overlay font-${profile.urduFont} ${profile.position} ${profile.size} backdrop-${profile.backdrop} color-${profile.textColor}${sample ? " caption-sample" : ""}`}>
    {(sound.length > 0 || dialogue.length > 0) && <button type="button" className="caption-reset" onPointerDown={event => {event.preventDefault();event.stopPropagation();}} onClick={resetPosition} aria-label={language === "ur" ? "کیپشن کی جگہ دوبارہ رکھیں" : "Reset caption position"}>↺</button>}
    {sample && <span className="sample-label" lang={interfaceLanguage} dir="auto">{t("sample")}</span>}
    {!!dialogue.length && <div className="dialogue-lines" role="group" aria-label={viewerText(language, "dialogue")}>
      {dialogue.map(cue => {
        const part = dialogueParts(cue.text, profile.speakerLabels ? reviewedSpeaker(annotations, cue.cue_id) : undefined);
        return <p key={cue.cue_id} dir="auto">
          {part.speaker && <><bdi className="speaker-chip">{part.speaker}</bdi><span className="sr-only">: </span></>}
          {part.text}
        </p>;
      })}
    </div>}
    {!!sound.length && <div className="caption-lines" role="group" aria-label={viewerText(language, "soundCaptions")}>
      {sound.map(({ cue, caption }) => {
        const annotation = annotations?.sounds[cue.cue_id];
        const lines = caption.text.split("\n");
        const kinds = mapLinesToKinds(lines, annotation);
        return <p key={cue.cue_id} className={profile.italicSound && language === "en" ? "sound-italic" : undefined}>
          {lines.map((line, index) => {
            const kind = profile.typeStyling ? kinds[index] : undefined;
            return <span key={index} className={kind ? `caption-line sound-type sound-${kind}` : "caption-line"}>
              {kind === "music" && <span aria-hidden="true">♪ </span>}<bdi>{line}</bdi>{kind === "music" && <span aria-hidden="true"> ♪</span>}
            </span>;
          })}
          {profile.typeStyling && annotation?.offscreen && <span className="offscreen-tag" lang={interfaceLanguage}>{t("offscreen")}</span>}
          {profile.markShortened && caption.adapted && <span className="shortened-marker"><span aria-hidden="true"> ▿</span>
            <span className="sr-only" lang={interfaceLanguage}> ({t("screenReaderShortened")})</span></span>}
        </p>;
      })}
    </div>}
  </div>;
}
