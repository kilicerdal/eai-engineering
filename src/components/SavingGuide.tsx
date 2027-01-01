import {saveGuidance} from '@/lib/save-guidance';
const marks:Record<keyof typeof saveGuidance, React.ReactNode>={
  'Unsaved changes':<circle cx="12" cy="12" r="8"/>,
  'Saving needs attention':<path d="M12 3 2 21h20ZM12 9v5m0 3v.5"/>,
  'Saved in this browser':<path d="M4 3h13l4 4v14H4ZM8 3v6h8V3m-8 12 3 3 6-6"/>,
  'Browser saving · check the room’s status':<path d="M2 4h20v16H2ZM2 9h20M6 6.5h.1m3 0h.1"/>,
};
export default function SavingGuide(){return <section className="saving-message-guide" aria-labelledby="saving-messages"><h2 id="saving-messages">What the saving messages mean</h2><p>Reading an existing save is different from confirming a new write. A download is a separate copy you keep.</p><dl aria-label="Examples of saving messages">
  {(Object.keys(saveGuidance) as Array<keyof typeof saveGuidance>).map(label=>
    <div key={label}>
      <dt><svg width="22" height="22" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" fill="none" aria-hidden="true">{marks[label]}</svg>{label}</dt>
      <dd>{saveGuidance[label]}</dd>
    </div>
  )}
</dl><p>Browser saves belong to this website address, browser and device. Another browser or device has separate storage; optional account saving covers only the data listed in account settings.</p></section>;}
