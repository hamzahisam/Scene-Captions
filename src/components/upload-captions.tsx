"use client";
import {useId,useRef,useState} from "react";
import Link from "next/link";
const steps=[["Upload","Choose a film or clip"],["Caption","Our model describes the sounds"],["Review","Check and edit the wording"],["Watch","Adjust the captions to suit you"]];
const size=(b:number)=>b>=1e9?`${(b/1e9).toFixed(1)} GB`:`${Math.max(1,Math.round(b/1e6))} MB`;
export function UploadCaptions(){
  const id=useId(),input=useRef<HTMLInputElement>(null);
  const [file,setFile]=useState<File|null>(null),[over,setOver]=useState(false),[lang,setLang]=useState("en"),[detail,setDetail]=useState("2"),[sent,setSent]=useState(false),[error,setError]=useState("");
  const pick=(f?:File|null)=>{setSent(false);if(!f)return;if(!f.type.startsWith("video/")){setFile(null);setError("Please choose a video file (MP4, MOV or WebM).");return}setError("");setFile(f)};
  return <main id="main" className="upload-page">
    <div className="upload-intro"><div className="eyebrow">Caption your own video</div><h1>Upload a video. Get sound captions.</h1><p>Our model listens to the film and writes captions for music, effects and ambience. You then adjust the wording, size and position to suit you.</p></div>
    <ol className="upload-steps" aria-label="How it works">{steps.map(([a,b],i)=><li key={a}><span>{i+1}</span><b>{a}</b><small>{b}</small></li>)}</ol>
    <form className="upload-card" onSubmit={e=>{e.preventDefault();if(!file){setError("Choose a video first.");return}setSent(true)}}>
      <div className={`upload-drop${over?" over":""}${file?" has-file":""}`} onDragOver={e=>{e.preventDefault();setOver(true)}} onDragLeave={()=>setOver(false)} onDrop={e=>{e.preventDefault();setOver(false);pick(e.dataTransfer.files?.[0])}}>
        <input ref={input} id={`${id}-file`} type="file" accept="video/*" className="upload-input" onChange={e=>pick(e.target.files?.[0])} aria-describedby={`${id}-hint`}/>
        {file?<div className="upload-file"><b>{file.name}</b><span>{size(file.size)}</span><button type="button" className="secondary-button" onClick={()=>{setFile(null);setSent(false);if(input.current)input.current.value=""}}>Remove</button></div>
        :<><label htmlFor={`${id}-file`} className="primary-button upload-choose">Choose a video</label><p id={`${id}-hint`}>or drag it here · MP4, MOV or WebM</p></>}
      </div>
      {error&&<p role="alert" className="upload-error">{error}</p>}
      <div className="upload-options">
        <label htmlFor={`${id}-lang`}>Caption language</label>
        <select id={`${id}-lang`} value={lang} onChange={e=>setLang(e.target.value)}><option value="en">English</option><option value="ur">Urdu — اردو</option></select>
        <label htmlFor={`${id}-detail`}>Amount of detail</label>
        <select id={`${id}-detail`} value={detail} onChange={e=>setDetail(e.target.value)}><option value="1">Short</option><option value="2">Medium</option><option value="3">Detailed</option></select>
      </div>
      <button type="submit" className="primary-button upload-submit" disabled={!file}>Request captions</button>
      {sent&&<div className="upload-status" role="status"><b>Preview only.</b> Captioning is not connected in this version, so your video stayed on this device and nothing was uploaded or captioned. <Link href="/">Try the captioned films →</Link></div>}
    </form>
  </main>;
}
