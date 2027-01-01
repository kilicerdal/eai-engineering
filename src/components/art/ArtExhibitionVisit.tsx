'use client';
import {useState,type ReactNode} from 'react';
import Link from 'next/link';
import {useArtPersonal} from './useArtPersonal';

type Station = {
  id:string; title:string; reading:ReactNode;
  image:ReactNode; caption:ReactNode;
};

export default function ArtExhibitionVisit({id,stations,introduction,conclusion}:{
  id:string; stations:Station[]; introduction:ReactNode; conclusion:ReactNode;
}){
  const {personal,ready,error,notice,update}=useArtPersonal();
  const [mode,setMode]=useState('20'),[current,setCurrent]=useState(0);
  const key='exhibition-'+id,entry=personal.reading?.[key];
  const route=mode==='5'?[0,stations.length-1]:stations.map((_,i)=>i);
  const step=Math.max(0,route.indexOf(current)),active=route[step],work=stations[active];
  const previous=step>0?stations[route[step-1]]:null;
  function keep(completed=false){
    update(p=>({...p,reading:{...p.reading,[key]:{section:'station-'+(active+1),completed}}}),completed?'Exhibition marked as visited.':'Exhibition stop saved for your next visit.');
  }

  return <>
    <header>
      {introduction}
      <div className="art-visit-controls">
        <label>Choose your visit
          <select value={mode} onChange={e=>{setMode(e.target.value);setCurrent(0);}}>
            <option value="5">Five minutes · two connected works</option>
            <option value="20">Twenty minutes · all {stations.length} works</option>
          </select>
        </label>
        <p className="art-small">Suggested time, not a countdown.</p>
        {entry&&!entry.completed&&<button disabled={!ready||!!error} onClick={()=>{setMode('20');setCurrent(Number(entry.section.split('-')[1])-1);}}>Resume my saved exhibition stop →</button>}
        <button disabled={!ready||!!error} onClick={()=>keep()}>Save this stop for later</button>
        {(error||notice)&&<p role={error?'alert':'status'}>{error||notice}</p>}
      </div>
    </header>
    <ol className="art-exhibition-stations">
      {stations.map((station,i)=><li hidden={i!==active} key={station.id}>{station.image}{station.caption}</li>)}
    </ol>
    <nav className="art-stop-navigation" aria-label="Exhibition stops">
      <button disabled={!previous} onClick={()=>setCurrent(route[step-1])}>← Previous work</button>
      <div className="art-stop-progress" aria-live="polite" aria-atomic="true">
        <span className="art-stop-marks" aria-hidden="true">{route.map((index,i)=>
          <span key={index} data-state={i===step?'current':i<step?'past':'future'}>{i+1}</span>
        )}</span>
        <span><span className="art-stop-sr">{work.title}. </span>{step+1} of {route.length} stops.</span>
      </div>
      <button disabled={step===route.length-1} onClick={()=>setCurrent(route[step+1])}>Next work →</button>
    </nav>
    <div className="art-stop-reading">
      {work.reading}
      {previous&&<Link href={`/study/art/compare?left=${previous.id}&right=${work.id}`}>Compare with the previous work ↗</Link>}
      {step===route.length-1&&<>{conclusion}<button disabled={!ready||!!error} onClick={()=>keep(true)}>Mark this exhibition as visited</button></>}
      <p className="art-small">Want to keep a response? Open a painting’s observation journal. <Link href="/study/art/notebook">Your study notebook →</Link></p>
    </div>
  </>;
}
