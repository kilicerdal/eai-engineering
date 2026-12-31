import "server-only";
import Image from "next/image";
import "./case-capture.css";

// The source is a full desktop capture. Keep text at its original pixel size
// for inspection, with an independent, keyboard-scrollable viewing area.
export default function CaseCapture({src, alt, height, eager=false}:{
  src:string; alt:string; height:number; eager?:boolean;
}) {
  return (
    <section className="study-capture">
      <div>
        <label><input type="checkbox" />Actual size</label>
        <a href={src}>Open full-size capture →</a>
      </div>
      <div role="region" aria-label={alt+" · scroll to inspect"} tabIndex={0}>
        <Image src={src} alt={alt} width={1440} height={height} unoptimized loading={eager?"eager":"lazy"} />
      </div>
    </section>
  );
}
