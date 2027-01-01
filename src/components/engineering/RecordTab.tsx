import "./record-tab.css";

export default function RecordTab({href, label}:{href:string; label:string}) {
  return (
    <a className="record-tab" href={href} download>
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
        <path d="M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5"/>
      </svg>
      <span>{label}<small aria-hidden="true">{href.split("/").pop()}</small></span>
    </a>
  );
}
