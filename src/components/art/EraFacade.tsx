// An ornamental elevation per era. Repeated bays borrow period details,
// not the measurements or identity of any particular building.
const bays:Record<string,string>={
  renaissance:'M0 182V86a56 56 0 0 1 112 0v96h-8V86a48 48 0 0 0-96 0v96ZM-6 86H16v6H-6m102 0v-6h22M0 26h112M49 30l3 12h8l3-12M3 100v74m96 0V95',
  romanticism:'M0 178V114Q0 60 56 8q56 52 56 106v64h-8v-64Q104 62 56 19Q8 62 8 114v64ZM12 178v-59q0-33 18-46q19 13 19 46v59h14v-59q0-33 19-46q18 13 18 46v59ZM38 58a18 18 0 1 0 36 0a18 18 0 1 0-36 0M56 40v36M38 58h36',
  impressionism:'M0 178V100Q0 73 56 37q56 36 56 63v78h-6v-78H6v78ZM0 110L56 45l56 65M0 52l112 50M112 52L0 102M3 152l20-52h66l20 52M56 37V3M2 178H110',
  'post-impressionism':'M0 178V93Q5 34 28 49T56 26q5 38 28 23t28 44v85h-8V93Q88 56 56 71Q24 56 8 93v85ZM0 126Q28 48 56 122q28-74 56 4M56 74v102M18 176q4-83 33-48V176m10 0v-48q29-35 33 48',
  abstraction:'M2 178V40H40V10h66v168h-9V70H10v108ZM11 97h86v8H11ZM72 46a20 20 0 1 1 40 0a20 20 0 1 1-40 0M2 172L97 77M40 40V178H24V40ZM47 138h60v20H47Z',
};
function BaroqueFacades(){
  return <svg className="era-facade era-baroque" aria-hidden="true" viewBox="0 0 540 200" stroke="currentColor" strokeWidth=".95" fill="none" strokeLinejoin="round">
    <defs>
      <g id="era-window">
        <path d="M0 0h18v28H0ZM-2-3h22v3H-2ZM-2 28h22v2H-2ZM9 0v28M0 10h18"/>
        <path d="M2 26V2h14" strokeWidth="2" opacity=".32"/>
      </g>
      <g id="era-scroll">
        <path d="M-2 172V96H-14v-5h8C43 87 21 38 66 37V30Q124-8 182 30v7H68C27 38 50 96 0 96M67 30h114M58 84V40h12v44M62 84V40M73 40v44h-25M64 90H32M43 93h-14"/>
        <path d="M56 53q-16 2-18 23q17-1 12-11q-3-4-5 1M10 108V174M15 108V174M20 108V174M7 102h17v6H7ZM5 173h21v5H5ZM62 109V172M67 109V172M72 109V172M58 102h17v6H58ZM56 173h21v5H56ZM29 170v-38a12 12 0 0 1 24 0v38ZM33 168v-35a8 8 0 0 1 16 0v35"/>
      </g>
    </defs>
    <path opacity=".42" d="M0 178H540M16 183H526M104 190H492M26 96H512M154 4v190M406 5v190M8 38H533M278 19v181M346 3v194"/>
    <g transform="translate(40 0)">
      <use href="#era-scroll"/><use href="#era-scroll" transform="translate(248 0) scale(-1 1)"/>
      <path d="M0 96C88 98 64 75 124 75S160 98 248 96v6C160 105 181 83 124 83S88 105 0 102ZM82 170V92M89 170V90M159 170V90M166 170V92M78 173H170M78 177H170M95 170v-43a29 29 0 0 1 58 0v43ZM101 170v-43a23 23 0 0 1 46 0v43M101 127h46M124 127v43M120 102l4 15 4-15M72 43H176" />
      <ellipse cx="124" cy="58" rx="23" ry="13"/><ellipse cx="124" cy="58" rx="18" ry="10"/>
      <path opacity=".36" strokeWidth="3" d="M4 99C88 99 67 79 124 79s36 20 120 20M98 169v-43q4-28 30-25"/>
    </g>
    <g transform="translate(330 0)">
      <path d="M0 178V86H15V70H30V54H45V38H60V22H75V9H93V22H108V38H123V54H138V70H153V86H168V178ZM0 99H168M0 103H168M0 139H168M0 143H168M69 178V146H99V178M73 178V150H95V178M73 158H95M84 158V178"/>
      {[0,1,2,3,4].map(i=><g key={i} transform={`translate(${15+i*30})`}>
        <use href="#era-window" y="108"/>
        {i!==2&&<use href="#era-window" y="148"/>}
        {i>0&&i<4&&<use href="#era-window" y="65"/>}
        {i<4&&<path d={`M${-3} ${70-i*16}h20M${120-i*60-3} ${70-i*16}h20`} strokeWidth="2"/>}
      </g>)}
      <use href="#era-window" transform="translate(78 34) scale(.68)"/>
    </g>
  </svg>;
}

export default function EraFacade({era}:{era:string}) {
  if(era==='baroque')return <BaroqueFacades/>;
  return <svg className="era-facade" aria-hidden="true" viewBox="0 0 540 200" stroke="currentColor" strokeWidth=".85" fill="none">
    <defs><path id="era-bay" d={bays[era]}/></defs>
    <path d="M0 178H540M28 182H540M5 190H530M28 36H520M198 0V200M422 0V200" opacity=".5"/>
    {[0,1,2,3,4].map(i=><g key={i} transform={`translate(${-26+i*112} 0)`}>
      <use href="#era-bay" fill="currentColor" fillOpacity=".18"/>
      <use href="#era-bay" x="2" y="-2" opacity=".42"/>
    </g>)}
  </svg>;
}
