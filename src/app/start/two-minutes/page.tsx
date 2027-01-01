import ProjectMasthead from '@/components/ProjectMasthead';
import TwoMinuteCase from '@/components/TwoMinuteCase';
export const metadata={title:'Try eAI in two minutes | eAI',description:'Try three short engineering experiences: retries, cloud delivery and boundary testing. Predict, compare and keep one insight.'};
function LostReply() {
  return <svg role="img" aria-label="The client sends a request. The server stores the order, but its reply is lost. The retry outcome is unknown." className="short-sequence" viewBox="0 0 328 212">
    <defs>
      <linearGradient id="lost-reply-fade">
        <stop stopColor="#e8ba80" stopOpacity="0"/>
        <stop offset="1" stopColor="#e8ba80"/>
      </linearGradient>
    </defs>
    <g stroke="#85adb5" strokeWidth="1.3" fill="none">
      <path d="M48 34V196M275 34V196" strokeDasharray="3 4"/>
      <path d="M48 60H275M265 54L275 60L265 66" stroke="#94dad5" strokeWidth="2"/>
      <path d="M275 68V94" stroke="#94dad5" strokeWidth="3"/>
      <path d="M275 134H88" stroke="url(#lost-reply-fade)" strokeWidth="3" strokeDasharray="6 3"/>
      <path d="M48 178H244" strokeDasharray="2 5"/>
      <circle cx="48" cy="60" r="4.5" fill="#94dad5"/>
      <circle cx="275" cy="92" r="11" fill="#123e44" stroke="#94dad5"/>
      <path d="M269 92L274 97L282 87" stroke="#94dad5" strokeWidth="2"/>
      <circle cx="48" cy="178" r="4.5" fill="#0d202d"/>
      <circle cx="258" cy="178" r="13" stroke="#e8ba80"/>
    </g>
    <g fill="currentColor" textAnchor="middle">
      <text x="48" y="23">Client</text>
      <text x="275" y="23">Server</text>
      <text x="160" y="51">Request</text>
      <text x="250" y="97" textAnchor="end" fill="#a4dfd9">Order stored</text>
      <text x="160" y="126" fill="#ffce90">Lost reply</text>
      <text x="70" y="170" textAnchor="start">Retry</text>
      <text x="258" y="183" fill="#ffce90">?</text>
    </g>
  </svg>;
}

export default function Page(){return <main className="signature-case"><ProjectMasthead/><TwoMinuteCase><LostReply/></TwoMinuteCase></main>;}
