import Link from 'next/link';
import './story-opening.css';
import {stories,references,storyHref,collectionHref,collectionTitle,storyReferences,readingMinutes,type Story} from '@/lib/knowledge/stories';
import {DiscoveryRule} from './Illustrations';
import {AwardChronology, FieldRecord, Watermark} from './Editions';
import FieldSeal from './FieldSeal';
import NobelPlate from './NobelPlate';
import PhotonComparison from './PhotonComparison';
import CopyCitation from './CopyCitation';
import NobelReadingTools from './NobelReadingTools';
import {CollectionReturnLink} from './CollectionReturnContext';
import audit from '../../../data/knowledge/source-link-audit.json';

const citationDate=(value:string)=>new Intl.DateTimeFormat('en',{day:'numeric',month:'long',year:'numeric',timeZone:'UTC'}).format(new Date(`${value}T00:00:00Z`));
// Anchor review labels to the checked-in audit timestamp so server and browser
// render identical markup during hydration.
const reviewAsOf=Date.parse(audit.checkedAt);
const reviewDue=(value:string)=>reviewAsOf-Date.parse(`${value}T00:00:00Z`)>180*24*60*60*1000;
const linkReview=(id:string)=>{const record=(audit.sources as Record<string,{ok:boolean;status?:number;needsManualReview?:boolean;manualVerified?:boolean;manualVerifiedAt?:string;automatedStatus?:number}>)[id];if(!record)return{label:'Link check not run',className:'kn-source-due'};if(record.manualVerified)return{label:`Manually verified${record.manualVerifiedAt?` ${citationDate(record.manualVerifiedAt)}`:''} · automated access blocked${record.automatedStatus?` (HTTP ${record.automatedStatus})`:''}`,className:'knowledge-source-current'};if(record.needsManualReview)return{label:`Automated access blocked${record.status?` · HTTP ${record.status}`:''}; verify manually`,className:'kn-source-due'};if(!record.ok)return{label:`Needs review${record.status?` · HTTP ${record.status}`:''}`,className:'kn-source-due'};return{label:`Link responded${record.status?` · HTTP ${record.status}`:''}`,className:'knowledge-source-current'};};
const personId=(name:string)=>'person-'+name.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const storyCitation=(s:Story)=>`${s.name}. “${s.title}” ${s.collection==='discoveries'?'Great Discoveries':'Nobel Stories'}, dAI Learning Studio, 2026. https://www.eai.engineering${storyHref(s)}`;
function sourceCitation(id:string){const r=references[id];return `${r.title}. ${r.kind}. ${r.url} Accessed ${citationDate(r.checked)}.`;}
function Citations({ids}:{ids:string[]}){
 return <div className="knowledge-citations">
   <span>Sources</span>
   <ol>{ids.map(id=><li key={id}>
     <a href={'#source-'+id}>{references[id].title.split(' · ')[0]}</a>
     <span className="kn-citation-kind">{references[id].kind}</span>
   </li>)}</ol>
 </div>;
}

const skyEvents: Record<string, [string, string]> = {
  '1948':['△','Prediction'], '1964':['◎','Observation'], '1965':['□','Publication'],
  '1978':['✧','Recognition'], '1989–1992':['◎','Observation'],
};

function TimelineDate({slug,date}:{slug:string;date:string}) {
  const event=slug==='cosmic-microwave-background' && skyEvents[date];
  return <p className="kn-timeline-date">{date}
    {event && <span className="kn-event"><span aria-hidden="true">{event[0]}</span>{event[1]}</span>}
  </p>;
}

// Repeat each material motif in the index and the corresponding biography.
function BatteryMark({slug,name}:{slug:string;name:string}) {
  if(slug!=='2019-lithium-ion-battery')return null;
  const motif=name==='M. Stanley Whittingham'
    ? <><path d="M3 5h26M3 16h26M3 27h26"/><circle cx="10" cy="10.5" r="2"/><circle cx="22" cy="21.5" r="2"/></>
    : name==='John B. Goodenough'
    ? <><path d="m4 8 12-5 12 5v16l-12 5-12-5ZM4 8l12 6 12-6M16 14v15M4 16l12 6 12-6"/><circle cx="16" cy="14" r="2" fill="currentColor"/></>
    : <path d="M10 5h12l6 11-6 11H10L4 16Zm0 0L7 1m15 4 3-4m3 15h4M4 16H0m10 11-3 4m15-4 3 4M12 9h8M9 16l4 7m10-7-4 7"/>;
  return <svg aria-hidden="true" className="kn-material" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.6">{motif}</svg>;
}

// Set a sentence from each investigation in display type at its original location.
const passages: Record<string,string> = {
 penicillin: 'A successful result at one level did not remove the need to test the next.',
 light: 'A new measurement can constrain a theory without settling every question about its interpretation.',
 'plate-tectonics': 'No single measurement did the work alone.',
 antikythera: 'When one wheel drives another, their tooth counts can represent a ratio between cycles.',
 'cosmic-background': 'Removing obvious sources of interference did not make the signal disappear.',
};
function passage(text:string, visual:string) {
 const formula='Kₘₐₓ = hf − φ';
 if (visual==='light' && text.includes(formula)) {
   const [intro,definition]=text.split(formula);
   return <>{intro}<span className="kn-formula" role="math" aria-label="Maximum kinetic energy equals h times f minus phi">
     <span><i>K</i><sub>max</sub></span> = <span><i>hf</i> − <i>φ</i>.</span>
   </span>{definition.replace(/^\. /,'')}</>;
 }
 const selected=passages[visual];
 if(!selected || !text.includes(selected)) return text;
 const [before,after]=text.split(selected);
 return <>{before}<em className="kn-extract"><Watermark kind={visual}/>{selected}</em>{after}</>;
}

export default function StoryReader({story:s}:{story:Story}){
 const discovery=s.collection==='discoveries';
 const contents=[{id:'one-minute',title:'In one minute'},{id:'story-opening',title:'The central question'},...(s.award?[{id:'award-record',title:'The official award'}]:[]),...s.sections.map(section=>({id:section.id,title:section.title})),{id:'uncertainty',title:'What remains uncertain?'},...(s.scholarship?[{id:'scholarship',title:'Research notes'}]:[]),{id:'timeline',title:'Follow the timeline'},{id:'people',title:'The people behind the account'},{id:'evidence',title:'Evidence and limits'},{id:'discussion',title:'Questions for discussion'},{id:'references',title:'Sources and further reading'}];
 const pair=s.pair?stories.find(story=>story.slug===s.pair):undefined;
 const sameField=s.award?stories.filter(story=>story.collection===s.collection&&story.award?.field===s.award?.field).sort((a,b)=>Number(a.award?.year)-Number(b.award?.year)):[];
 const position=sameField.findIndex(story=>story.slug===s.slug);
 const previous=position>0?sameField[position-1]:undefined;
 const next=position>=0?(position<sameField.length-1?sameField[position+1]:undefined):stories.find(story=>story.collection===s.collection&&story.slug!==s.slug);
 return <>
  <nav className="knowledge-breadcrumb" aria-label="Story breadcrumb"><CollectionReturnLink fallback={collectionHref(s.collection)}>← {collectionTitle(s.collection)} · back to results</CollectionReturnLink>{pair&&<Link href={storyHref(pair)}>{discovery?'The Nobel companion':'The discovery companion'} →</Link>}<Link href="/study/glossary">Key terms →</Link></nav>
  <header className="knowledge-story-hero"><div>
   <p className="kn-kicker">
    {s.award&&<FieldSeal field={s.award.field}/>}
    {s.topic}
    {discovery&&<DiscoveryRule kind={s.visual}/>}
   </p>
   <h1>{discovery?s.name:s.title}</h1>{discovery&&<p className="story-subtitle">{s.title}</p>}<p className="kn-dek">{s.dek}</p>
   <div className="kn-story-details">
    <p className="kn-reading-meta">{!s.period.startsWith('Award year')&&<>{s.period} <span>•</span> </>}About {readingMinutes(s)} minutes</p>
    <CopyCitation label="Copy story citation" value={storyCitation(s)}/>
   </div>
   <div className="kn-story-actions">
    <a className="kn-primary" href="#story-opening">Start reading ↓</a>
    {discovery&&<a className="kn-text-link" href="#visual-journey">Explore the diagram ↓</a>}
    <a className="kn-text-link" href="#one-minute">One-minute summary ↓</a>
  </div></div><div><NobelPlate story={s}/></div></header>
  <NobelReadingTools slug={s.slug} title={s.title} href={storyHref(s)} collection={s.collection} sections={contents} year={s.award?.year}/>
  <div className="kn-reader-layout">
   <article className="kn-reading" aria-label={s.name+' detailed story'}>
    {discovery && <FieldRecord story={s}/>}
    <section className="kn-minute" id="one-minute"><p className="kn-kicker">IN ONE MINUTE</p><h2>{s.name}</h2><p>{s.summary}</p><Citations ids={s.summarySources}/></section>
    <section className="kn-opening-question" id="story-opening"><p className="kn-kicker">THE QUESTION TO KEEP IN VIEW</p><h2>{s.question}</h2>{s.lead.map(p=><p key={p}>{p}</p>)}</section>
    {s.award&&<section className="kn-award-record" id="award-record"><FieldSeal field={s.award.field}/><p className="kn-kicker">THE OFFICIAL AWARD</p><h2>{s.award.year} · {s.award.field}</h2><p className="kn-laureates">{s.award.recipients.join(' · ')}</p><blockquote><p>“{s.award.citation}”</p><cite><a href={references[s.award.sourceId].url} target="_blank" rel="noreferrer">Official award record ↗</a></cite></blockquote><AwardChronology story={s}/><p className="kn-small">{s.slug==='1921-einstein'?'Award year 1921; awarded in 1922. Einstein was the sole recipient.':s.slug==='1945-penicillin'?'A joint award to Fleming, Chain and Florey.':'The year shown is the official award year.'} The citation records the formal basis for recognition; it is not a complete history of the work or a full allocation of everyone’s contribution.</p></section>}
    {s.sections.map((section,i)=><section className="knowledge-essay-section" id={section.id} key={section.id}>
     <div className="kn-chapter">
      <span>Chapter {String(i+1).padStart(2,'0')} / {s.sections.length}{discovery&&<DiscoveryRule kind={s.visual}/>}</span>
      <h2>{section.title}</h2>
      {section.paragraphs.map(p=><p key={p}>{passage(p,s.visual)}</p>)}
     </div>
     <div className="kn-margin"><Citations ids={section.sourceIds}/><div className="kn-passage-actions"><a href={'#'+section.id}>Link to this section</a><CopyCitation label="Copy section citation" value={`${s.name}. “${s.title}” ${s.collection==='discoveries'?'Great Discoveries':'Nobel Stories'}, dAI Learning Studio, 2026. https://www.eai.engineering${storyHref(s)}#${section.id}\nSection: ${section.title}\nSources: ${section.sourceIds.map(id=>references[id].title).join('; ')}` }/></div></div>{s.slug==='photoelectric-effect'&&section.id==='threshold'&&<PhotonComparison/>}</section>)}
    <aside className="kn-uncertainty" id="uncertainty"><p className="kn-kicker">OPEN QUESTIONS / HISTORICAL INTERPRETATION</p><h2>What remains uncertain?</h2><p>{s.uncertainty}</p><p className="kn-small">Established findings and open interpretation are kept distinct; uncertainty does not mean that all explanations are equally supported.</p></aside>
    {s.scholarship&&<section className="kn-scholarship" id="scholarship"><p className="kn-kicker">OPTIONAL / FOR A CLOSER READING</p><h2>Research notes.</h2><p className="kn-scholarship-intro">Who gets credit? What happened later? Read about the debate and why we chose this story.</p><details><summary>Explore four research notes</summary><div className="kn-scholarship-grid">{([['contribution','Contribution and credit'],['afterward','What followed'],['debate','Debate and limits'],['editorial','Why this study is here']] as const).map(([key,title])=>{const note=s.scholarship![key];return <article key={key}><h3>{title}</h3><p>{note.text}</p><Citations ids={note.sourceIds}/></article>})}</div></details></section>}
    <section className="knowledge-timeline" id="timeline"><p className="kn-kicker">OBSERVATION / EVIDENCE / RECOGNITION</p><h2>Follow the timeline.</h2><ol>{s.timeline.map((t,index)=><li key={`${t.date}-${t.title}-${index}`}><TimelineDate slug={s.slug} date={t.date}/><div><h3>{t.title}</h3><p>{t.text}</p>{t.sourceIds.length===1
        ? <div className="knowledge-citations kn-event-source">Source · <a href={'#source-'+t.sourceIds[0]}>{references[t.sourceIds[0]].title.split(' · ')[0]}</a></div>
        : <Citations ids={t.sourceIds}/>}</div></li>)}</ol></section>
    <section className="knowledge-people" id="people"><h2>The people behind the account.</h2><p className="kn-small">Select a name to read about that person’s role. These are some of the contributors documented in our sources.</p><div className="kn-contributor-map" aria-label="Contribution roles in this account">{s.people.map(p=><a key={p.name} href={'#'+personId(p.name)}><BatteryMark slug={s.slug} name={p.name}/><span>{p.role}</span><strong>{p.name}</strong></a>)}</div>{s.people.map(p=><article id={personId(p.name)} key={p.name}><h3><BatteryMark slug={s.slug} name={p.name}/>{p.name}</h3><p className="kn-person-role">{p.role}</p><p>{p.text}</p><Citations ids={p.sourceIds}/></article>)}</section>
    <section className="kn-evidence" id="evidence"><p className="kn-kicker">READ WITH PRECISION</p><h2>What the evidence supports.</h2>{([['The observation or record',s.evidence.observed],['What was established',s.evidence.established],['The limits of this account',s.evidence.limit]] as const).map(([title,text])=><div key={title}><h3>{title}</h3><p>{text}</p></div>)}</section>
    <aside className="kn-reflection"><p className="kn-kicker">A QUESTION TO LEAVE WITH</p><p>{s.reflection}</p><span className="kn-small">An optional reflection. No score or required answer.</span></aside>
    <section className="knowledge-discussion" id="discussion"><p className="kn-kicker">OPTIONAL / FOR A GROUP OR A NOTEBOOK</p><h2>Questions for discussion.</h2><p>Choose a question and find a passage that supports your answer.</p><ol>{s.discussionPrompts.map((prompt,i)=><li key={prompt}><span>0{i+1}</span><p>{prompt}</p></li>)}</ol><p className="kn-small">Could another reader use the same passage to reach a different conclusion?</p></section>
    <section className="knowledge-references" id="references"><h2>Sources & further reading.</h2><p>Each note explains which part of the story its source supports. Open the original record to check the wording or compare accounts.</p><ol>{storyReferences(s).map(id=>{const reference=references[id],stale=reviewDue(reference.checked),link=linkReview(id);return <li id={'source-'+id} key={id}><p className="kn-kicker">{reference.kind}</p><h3><a href={reference.url} target="_blank" rel="noreferrer">{reference.title} ↗</a></h3><p>{reference.scope}</p><div className="kn-source-meta"><span>Content reviewed {citationDate(reference.checked)}</span><span className={stale?'kn-source-due':'knowledge-source-current'}>{stale?'Content review due':'Content review current'}</span></div><div className="kn-source-meta"><span className={link.className}>{link.label}</span></div><CopyCitation value={sourceCitation(id)} label="Copy source citation"/></li>})}</ol><p className="kn-small">Link audit {citationDate(audit.checkedAt.slice(0,10))}. Review dates track when each reference was consulted for this story. Link availability can change; automated access blocks and stale checks are flagged for manual follow-up.</p><p className="kn-correction-link">Found a source issue or a factual correction? <a href={`mailto:hello@eai.engineering?subject=${encodeURIComponent('Correction suggestion: '+s.title)}&body=${encodeURIComponent('Study: '+storyCitation(s)+'\n\nPassage or source: \n\nSuggested correction and supporting evidence: ')}`}>Suggest a correction ↗</a></p></section>
   </article>
  </div>
  <section className="kn-next" aria-labelledby="continue-title"><p className="kn-kicker">CONTINUE READING</p><h2 id="continue-title">{previous||next?'Choose your next step.':'Explore another story.'}</h2><div>{previous&&<article>{previous.award&&<FieldSeal field={previous.award.field}/>}<p className="kn-kicker">PREVIOUS {s.award?.field?.toUpperCase()} STORY</p><h3><Link href={storyHref(previous)}>← {previous.title}</Link></h3><p>{previous.dek}</p></article>}{next&&<article>{next.award&&<FieldSeal field={next.award.field}/>}<p className="kn-kicker">{s.award?.field===next.award?.field&&s.award?'NEXT STORY IN '+s.award.field.toUpperCase():`ANOTHER ${discovery?'DISCOVERY':'PRIZE STORY'}`}</p><h3><Link href={storyHref(next)}>{next.title} →</Link></h3><p>{next.dek}</p></article>}{pair&&<article>{pair.award&&<FieldSeal field={pair.award.field}/>}<p className="kn-kicker">{discovery?'THE NOBEL COMPANION':'THE DISCOVERY COMPANION'}</p><h3><Link href={storyHref(pair)}>{pair.title} →</Link></h3>{(s.pairingNote||pair.pairingNote)?<><p className="kn-kicker">WHY READ THEM TOGETHER</p><p>{s.pairingNote||pair.pairingNote}</p></>:<p>{pair.dek}</p>}</article>}<article className="kn-next-collection"><p className="kn-kicker">COLLECTION INDEX</p><h3><Link href={collectionHref(s.collection)}>All {collectionTitle(s.collection)} →</Link></h3><p>{discovery?'Choose another investigation and try its diagram.':'Search by name, year or prize field.'}</p></article></div></section>
 </>;
}
