// An ornamental elevation per era. Repeated bays borrow period details,
// not the measurements or identity of any particular building.
const bays:Record<string,string>={
  renaissance:'M0 182V86a56 56 0 0 1 112 0v96h-8V86a48 48 0 0 0-96 0v96ZM-6 86H16v6H-6m102 0v-6h22M0 26h112M49 30l3 12h8l3-12M3 100v74m96 0V95',
  baroque:'M2 178V74L56 26l54 48v104H98V87H14v91ZM26 172v-55a30 30 0 0 1 60 0v55ZM2 76h108M0 72C56 72 17 29 56 23c39 6 0 49 56 49M50 57a6 6 0 1 1 12 0a6 6 0 1 1-12 0',
  romanticism:'M0 178V114Q0 60 56 8q56 52 56 106v64h-8v-64Q104 62 56 19Q8 62 8 114v64ZM12 178v-59q0-33 18-46q19 13 19 46v59h14v-59q0-33 19-46q18 13 18 46v59ZM38 58a18 18 0 1 0 36 0a18 18 0 1 0-36 0M56 40v36M38 58h36',
  impressionism:'M0 178V100Q0 73 56 37q56 36 56 63v78h-6v-78H6v78ZM0 110L56 45l56 65M0 52l112 50M112 52L0 102M3 152l20-52h66l20 52M56 37V3M2 178H110',
  'post-impressionism':'M0 178V93Q5 34 28 49T56 26q5 38 28 23t28 44v85h-8V93Q88 56 56 71Q24 56 8 93v85ZM0 126Q28 48 56 122q28-74 56 4M56 74v102M18 176q4-83 33-48V176m10 0v-48q29-35 33 48',
  abstraction:'M2 178V40H40V10h66v168h-9V70H10v108ZM11 97h86v8H11ZM72 46a20 20 0 1 1 40 0a20 20 0 1 1-40 0M2 172L97 77M40 40V178H24V40ZM47 138h60v20H47Z',
};
export default function EraFacade({era}:{era:string}) {
  return <svg className="era-facade" aria-hidden="true" viewBox="0 0 540 200" stroke="currentColor" strokeWidth=".85" fill="none">
    <defs><path id="era-bay" d={bays[era]}/></defs>
    <path d="M0 178H540M28 182H540M5 190H530M28 36H520M198 0V200M422 0V200" opacity=".5"/>
    {[0,1,2,3,4].map(i=><g key={i} transform={`translate(${-26+i*112} 0)`}>
      <use href="#era-bay" fill="currentColor" fillOpacity=".18"/>
      <use href="#era-bay" x="2" y="-2" opacity=".42"/>
    </g>)}
  </svg>;
}
