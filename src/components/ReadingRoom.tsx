'use client';
import {useEffect,useRef,useState,useSyncExternalStore} from 'react';
import Link from 'next/link';
import {readingBooks,readingStatuses} from '@/lib/study-reading';
import {readingEditions,readingMatches,readingCollections,estimateLength,unexpectedBook,type BookId} from '@/lib/reading/library';
import {BROWSE_KEY,initialBrowse,readBrowse,inLibraryCategory,onPersonalShelf,bookPage,libraryCategories,type BrowseState,type LibraryRoom} from '@/lib/reading/browse';
import {useReadingLibrary} from './ReadingLibraryState';
import ReadingBackup from './ReadingBackup';
import {readingJourneys,inJourney,continuingBooks,resumeSummary} from '@/lib/reading/discovery';
import ReadingFinder from './ReadingFinder';
import ReadingFinished from './ReadingFinished';
import ReadingIntroduction from './ReadingIntroduction';
import ReadingCollections,{BookCollections} from './ReadingCollections';
import ReadingNotebook from './ReadingNotebook';
import ReadingCompare from './ReadingCompare';
import {inReadingTime,sortedShelf,BOOK_REASON,VISIT_KEY,readReturn} from '@/lib/reading/comfort';
import {LibraryDisplay,ReadingStorage} from './ReadingV3Settings';
import ReadingBookJournal from './ReadingBookJournal';
import ReadingBulkCollections from './ReadingBulkCollections';
import {readingStyles,stylesFor} from '@/lib/reading/v30';
import ReadingWelcome from './ReadingWelcome';
import ReadingBookContext from './ReadingBookContext';
import ReadingQueue,{QueueThisBook} from './ReadingQueue';
import ReadingPersonal from './ReadingPersonal';
import {PassagePeek,SavedPassage,LibrarianTable,BookReason,ReadingEntrance} from './ReadingComfort';
import ReadingBookplate from './ReadingBookplate';
import {collectionOrder} from '@/lib/reading/smoother';
import {pinnedNext,pinNext} from '@/lib/reading/returning';
import {ownBookMatches} from '@/lib/reading/refinements';
import {ReadingDialog} from './ReadingDialog';
type Book=typeof readingBooks[number];
const subscribe=()=>()=>{};
const bindingColors=['#612c36','#154a52','#294231','#36314d','#173d64','#553646','#63422c','#1c4854','#43323c','#24514b','#324630','#594031'];
function binding(book:Book){
 const index=readingBooks.indexOf(book);
 return {style:{backgroundColor:bindingColors[index%bindingColors.length]},'data-material':['cloth','leather','paper'][index%3]};
}
// Keep phrases intact on narrow bindings. The spaces preserve the full title in reader tools.
const coverPhrases: Partial<Record<BookId, string[]>> = {
  '1661': ['The Adventures of', 'Sherlock Holmes'],
  '11': ['Alice’s', 'Adventures', 'in Wonderland'],
  '36': ['The War', 'of the Worlds'],
  '45': ['Anne of', 'Green Gables'],
  '174': ['The Picture', 'of Dorian Gray'],
  '43': ['The Strange', 'Case of', 'Dr. Jekyll', 'and Mr. Hyde'],
};
function CoverTitle({id,title}:{id:BookId;title:string}) {
  const phrases=coverPhrases[id];
  if(!phrases || phrases.join(' ')!==title) return title;
  return phrases.map((part,i)=><span key={part} className="rr-title-phrase">{i>0?' ':''}{part}</span>);
}

function AuthorName({author}:{author:string}) {
 const ending = author.match(/(?:^|\s)(?:(?:\p{L}\.\s)+|\S+\s)\S+$/u);
 if (!ending) return author;
 const last=ending[0].trim();
 return <>{author.slice(0,-last.length)}<span>{last}</span></>;
}
function shelfTime(words:number){
  if(words<15000)return estimateLength(words);
  const fast=Math.max(1,Math.round(words/15000)),slow=Math.round(words/12000);
  return fast===slow ? `About ${fast} ${fast===1?"hour":"hours"}` : `About ${fast}–${slow} hours`;
}
export default function ReadingRoom(){const ready=useSyncExternalStore(subscribe,()=>true,()=>false);return ready?<LibraryRooms/>:<div className="rr-welcome-loading" id="books">Your library is opening…</div>;}
function LibraryRooms(){
 const dedicationDirty=useRef(false),reasonDirty=useRef(false),journalDirty=useRef(false);
 const {shelf,library,shelfError,libraryError,setShelf,updateLibrary}=useReadingLibrary();
 const [browse,setBrowse]=useState<BrowseState>(()=>{try{return readBrowse(sessionStorage.getItem(BROWSE_KEY))||{...initialBrowse(continuingBooks(shelf,library.positions).length>0||Object.keys(shelf).length>0),...(library.preferences.startRoom&&library.preferences.startRoom!=='auto'?{room:library.preferences.startRoom}:{})};}catch{return initialBrowse(continuingBooks(shelf,library.positions).length>0);}});
 const [entry,setEntry]=useState<BookId|null>(null),[notice,setNotice]=useState(''),[preview,setPreview]=useState<Book|null>(()=>readingBooks.find(b=>b.id===new URLSearchParams(window.location.search).get('book'))||null),[backup,setBackup]=useState(false),[personal,setPersonal]=useState(false),[compare,setCompare]=useState<BookId[]>([]),[comparing,setComparing]=useState(false),[finder,setFinder]=useState(false),[finished,setFinished]=useState<Book|null>(null),[localView,setLocalView]=useState<'grid'|'list'|null>(null);
 const previewDirty=useRef(false),lastUnexpected=useRef(''),search=useRef<HTMLInputElement>(null),results=useRef<HTMLDivElement>(null),view=localView||library.preferences.shelfView||'grid';
 useEffect(()=>{try{sessionStorage.setItem(BROWSE_KEY,JSON.stringify(browse));}catch{/* Temporary browse state must never block reading or modify personal saves. */}},[browse]);
 function change(patch:Partial<BrowseState>,reset=true){setBrowse(state=>({...state,...patch,...(reset?{discoverPage:1,booksPage:1}:{})}));setNotice('');}
 function room(value:LibraryRoom){change({room:value},false);}
 function changeView(value:'grid'|'list'){setLocalView(value);try{updateLibrary(state=>({...state,preferences:{...state.preferences,shelfView:value}}));}catch{setNotice('This view applies for your visit. Browser saving is unavailable.');}}
 const signature=JSON.stringify(browse);
 function rememberVisit(){if(document.querySelector('dialog[open]'))return;try{sessionStorage.setItem(VISIT_KEY,JSON.stringify({signature,y:window.scrollY}));}catch{/* Browsing remains available without storage. */}}
 useEffect(()=>{let second=0;let first=0;try{const y=readReturn(sessionStorage.getItem(VISIT_KEY),signature);if(y!==null)first=requestAnimationFrame(()=>{second=requestAnimationFrame(()=>{window.scrollTo(0,y);sessionStorage.removeItem(VISIT_KEY);});});else sessionStorage.removeItem(VISIT_KEY);}catch{}return()=>{cancelAnimationFrame(first);cancelAnimationFrame(second);};},[signature]);
 const discover=readingBooks.filter(b=>(!browse.style||stylesFor(b.id).includes(browse.style))&&inReadingTime(b.id,browse.time||'all')&&inLibraryCategory(b.id,browse.category)&&readingMatches(b,browse.query,browse.genre,browse.mood,browse.collection)&&inJourney(b.id,browse.journey));
 const upNext=pinnedNext(library,shelf);
 function pin(id:BookId|null){try{updateLibrary(state=>pinNext(state,shelf,id));setNotice(id?'Up next saved.':'Up next cleared. Your book stays on its shelf.');}catch(e){setNotice(e instanceof Error?e.message:'Up next could not be saved.');}}
 const ownCandidates=readingBooks.filter(b=>ownBookMatches(b,browse.ownQuery||'')&&onPersonalShelf(b.id,browse.filter,shelf,library)&&(!browse.personalFilter||!!library.collections?.find(c=>c.id===browse.personalFilter)?.bookIds.includes(b.id)));
 const personalSort=browse.sort==='collection'&&!browse.personalFilter?'recent':browse.sort||'recent';
 const own=personalSort==='collection'?collectionOrder(ownCandidates,library.collections?.find(c=>c.id===browse.personalFilter)?.bookIds||[]):sortedShelf(ownCandidates,personalSort,library);
 const visible=browse.room==='books'?own:discover,pagination=bookPage(visible,browse.room==='books'?browse.booksPage:browse.discoverPage);
 const current=browse.room==='books'&&browse.filter==='Reading'&&pagination.page===1?pagination.items[0]:null,resume=current?resumeSummary(current.id,library.positions[current.id]):null;
 const tiles=pagination.items.filter(b=>b.id!==current?.id);
 const narrowed=browse.style||(browse.time&&browse.time!=='all')||browse.category!=='All books'||browse.query||browse.genre!=='All'||browse.mood!=='Any mood'||browse.collection!=='All books'||browse.journey;
 function toggleCompare(id:BookId){if(compare.includes(id))setCompare(compare.filter(x=>x!==id));else if(compare.length<3)setCompare([...compare,id]);else setNotice('Choose up to three books. Remove a selection to make room for another.');}
 function chooseJourney(id:string){change({category:'All books',journey:browse.journey===id?'':id,query:'',genre:'All',mood:'Any mood',collection:'All books'});}
 function clearDiscovery(){change({style:'',time:'all',category:'All books',journey:'',query:'',genre:'All',mood:'Any mood',collection:'All books'});}
 function save(book:Book,status:string){if(previewDirty.current){setNotice('Save or discard your private changes before changing your shelf.');return;}try{setShelf(book.id,status);if(status==='Finished'&&shelf[book.id]!=='Finished'){setPreview(null);setFinished(book);}setNotice(status?`${book.title} moved to ${status}.`:`${book.title} removed from your shelf.`);}catch(error){setNotice(error instanceof Error?error.message:'Your shelf could not be saved.');}}
 function guardReadingNavigation(event:React.MouseEvent<HTMLAnchorElement>){if(previewDirty.current){event.preventDefault();setNotice('Save or discard your private changes before opening the book.');return;}setPreview(null);}
 function surprise(){const n=window.crypto.getRandomValues(new Uint32Array(1))[0]/0x100000000,next=unexpectedBook(discover,shelf,n,lastUnexpected.current);if(next){lastUnexpected.current=next.id;setPreview(next);}else setNotice('Try another category or clear a filter to find an unexpected book.');}
 function readerLink(id:BookId,start=false){const info=readingEditions[id];return `/study/reading/${id}${start?`?section=${info.excerptSection}&paragraph=${info.excerptParagraph}`:''}`;}
 function showResults(){
   results.current?.focus({preventScroll:true});
   results.current?.scrollIntoView({block:'start'});
 }
 function turn(page:number){change(browse.room==='books'?{booksPage:page}:{discoverPage:page},false);requestAnimationFrame(showResults);}
 return <div className="rr-library rr-v23 rr-v24" id="books" data-library-view={library.preferences.libraryView||'simple'} data-narrowed={browse.room==='discover'?!!narrowed:!!browse.personalFilter||!!browse.ownQuery||!!(browse.sort&&browse.sort!=='recent')} data-just-browsing={browse.room==='discover'&&!!library.preferences.justBrowsing} onClickCapture={event=>{const target=event.target as Element;if(target.closest('a,button'))rememberVisit();}}>
 <nav className="rr-room-nav" aria-label="Reading Room destinations">{([['discover','Discover'],['books','My Books'],['notebook','My Notebook']] as const).map(([value,label])=><button key={value} data-reading-dialog-fallback={browse.room===value?'true':undefined} aria-current={browse.room===value?'page':undefined} onClick={()=>room(value)}>{label}</button>)}</nav>
 <div className="rr-room-bar"><details className="signature-library-options" name="library-controls"><summary>Browsing options</summary><div className="rr-view-choice"><button disabled={!!libraryError} aria-pressed={library.preferences.libraryView==='expanded'} onClick={()=>{try{updateLibrary(state=>({...state,preferences:{...state.preferences,libraryView:state.preferences.libraryView==='expanded'?'simple':'expanded'}}));}catch(e){setNotice(e instanceof Error?e.message:'Could not save the view.');}}}>{library.preferences.libraryView==='expanded'?'Return to simple view':'Show more library options'}</button>{browse.room==='discover'&&<button disabled={!!libraryError} aria-pressed={!!library.preferences.justBrowsing} onClick={()=>{try{updateLibrary(state=>({...state,preferences:{...state.preferences,justBrowsing:!state.preferences.justBrowsing}}));}catch(e){setNotice(e instanceof Error?e.message:'Could not save browsing mode.');}}}>{library.preferences.justBrowsing?'Show my reading details':'Just browsing'}</button>}<details className="rr-help-tip"><summary>About these choices</summary><p>Choose Show more library options for extra filters and sorting. Just browsing hides progress and reading times without changing your shelves or saved places.</p></details></div></details><details className="rr-library-settings" name="library-controls"><summary>Library settings</summary><div><button onClick={()=>setBackup(true)}>Backup & restore</button><LibraryDisplay onRoom={room}/><ReadingStorage onBackup={()=>setBackup(true)}/><button onClick={()=>setPersonal(true)}>Personal collections</button><p>Your shelves and thoughts stay in this browser. Keep a backup to take them with you.</p></div></details></div>
 {(shelfError||libraryError)&&<p role="alert" className="rr-warning">{shelfError} {libraryError} Your stored data is preserved.</p>}
 {browse.room==='discover'&&<section className="rr-discover" aria-label="Discover books"><header className="rr-room-heading"><div><h2>Find your next book.</h2></div><button className="rr-quiet-button" onClick={surprise}>Surprise me ✧</button></header>
 <form className="rr-title-finder" role="search" onSubmit={event=>{event.preventDefault();showResults();}}>
   <label><span className="sr-only">Find a book</span><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/></svg><input ref={search} type="search" maxLength={200} value={browse.query} placeholder="Title or author" onChange={e=>change({query:e.target.value})}/></label>
   <button type="submit"><span className="sr-only">Show </span><span role="status">{discover.length} {discover.length===1?'book':'books'}</span> ↓</button>
 </form>

 <div className="rr-category-nav" role="group" aria-label="Browse the library">{libraryCategories.map(c=><button key={c} aria-pressed={browse.category===c} onClick={()=>change({category:c,journey:'',genre:'All',mood:'Any mood',collection:'All books',query:''})}>{c}</button>)}</div>
 <div className="rr-browse-tools"><label className="rr-time-filter">Time for a book<select value={browse.time||'all'} onChange={e=>change({time:e.target.value as BrowseState['time']})}><option value="all">Any length</option><option value="minutes">A few minutes · up to 30 min</option><option value="evening">An evening · 30 min–4 hours</option><option value="long">A longer journey · over 4 hours</option></select></label><div className="rr-discovery-doors">
 <details className="rr-help-door"><summary>Help me choose</summary><label>Choose by reading style<select value={browse.style||''} onChange={e=>change({style:e.target.value})}><option value="">Any reading style</option>{readingStyles.map(style=><option key={style}>{style}</option>)}</select></label><div className="rr-choice-intro"><p>Follow a mood, try a journey, or let three small choices guide you.</p><button className="rr-primary" onClick={()=>setFinder(true)}>Find my next book →</button></div><label>Genre<select value={browse.genre} onChange={e=>change({genre:e.target.value})}><option>All</option>{[...new Set(readingBooks.map(b=>b.genre))].map(g=><option key={g}>{g}</option>)}</select></label><div className="rr-moods" role="group" aria-label="Choose a reading mood">{['Any mood','Curious','Adventurous','Reflective','Lighthearted','Hopeful','Unsettling'].map(m=><button key={m} aria-pressed={browse.mood===m} onClick={()=>change({mood:m})}>{m}</button>)}</div><div className="rr-collections" role="group" aria-label="Reading collections">{readingCollections.map(c=><button key={c} aria-pressed={browse.collection===c} onClick={()=>change({collection:c})}>{c}</button>)}</div><details className="rr-journeys"><summary>Reading journeys</summary><p>A starting point, not an assignment. Read in any order.</p><div>{readingJourneys.map(j=><button key={j.id} aria-pressed={browse.journey===j.id} onClick={()=>chooseJourney(j.id)}><strong>{j.title}</strong><span>{j.description}</span><small>{j.books.length} books →</small></button>)}</div></details></details></div></div>
 {narrowed&&<div className="rr-active-choices"><p>{[browse.style||'',browse.time&&browse.time!=='all'?({'minutes':'A few minutes','evening':'An evening','long':'A longer journey'}[browse.time]):'',browse.category!=='All books'?browse.category:'',browse.query?`“${browse.query}”`:'',browse.genre!=='All'?browse.genre:'',browse.mood!=='Any mood'?browse.mood:'',browse.collection!=='All books'?browse.collection:'',readingJourneys.find(j=>j.id===browse.journey)?.title].filter(Boolean).join(' · ')}</p><button onClick={clearDiscovery}>Clear choices</button></div>}
 </section>}
 {browse.room==='books'&&<section aria-label="My Books"><header className="rr-room-heading"><div className="rr-exlibris"><span aria-hidden="true">Ex libris</span><h2>My bookshelves</h2></div><button className="rr-quiet-button" onClick={()=>setPersonal(true)}>Manage collections</button></header>{upNext&&!current&&<aside className="rr-up-next" aria-label="Your next book"><span>UP NEXT</span><button className="rr-quiet-button" onClick={()=>setEntry(upNext.id)}>{upNext.title} →</button><button disabled={!!libraryError} onClick={()=>pin(null)}>Unpin</button></aside>}<div className="rr-shelf-nav" role="group" aria-label="My bookshelves">{[['Reading','Continue reading'],['Want to read','Waiting for you'],['Finished','Recently finished'],['Paused','Put aside'],['All books','All saved']].map(([value,label])=><button key={value} aria-pressed={browse.filter===value} disabled={!!shelfError&&value!=='All books'} onClick={()=>change({filter:value,...(value==='Finished'?{sort:'saved'}:{})})}>{label}</button>)}</div><details className="rr-own-search"><summary>Find something on my shelf{browse.ownQuery?' · search active':''}</summary><label>Search My Books<input type="search" maxLength={200} value={browse.ownQuery||''} placeholder="A saved title or author…" onChange={e=>change({ownQuery:e.target.value})}/></label>{browse.ownQuery&&<button onClick={()=>change({ownQuery:''})}>Clear shelf search</button>}<p className="rr-small">Searches your current shelf and collection.</p></details><label className="rr-shelf-sort">Arrange my shelf<select value={personalSort} onChange={e=>change({sort:e.target.value as BrowseState['sort']})}><option value="recent">Recently read</option><option value="saved">Recently saved</option><option value="title">Title · A–Z</option><option value="author">Author · A–Z</option>{browse.personalFilter&&<option value="collection">My collection order</option>}</select></label>{browse.sort==='saved'&&<p className="rr-small">Shelf dates are recorded from this update onward. Earlier saves follow alphabetically.</p>}{!!library.collections?.length&&<label className="rr-my-collection">Personal collection<select value={browse.personalFilter} disabled={!!libraryError} onChange={e=>change({personalFilter:e.target.value,filter:e.target.value?'All books':browse.filter,sort:e.target.value?'collection':'recent'})}><option value="">All my books</option>{library.collections.map(c=><option key={c.id} value={c.id}>{c.name}</option>)}</select></label>}
 {browse.personalFilter&&library.collections?.find(c=>c.id===browse.personalFilter)?.description&&<p className="rr-shelf-description">{library.collections.find(c=>c.id===browse.personalFilter)!.description}</p>}
 {current&&resume&&<section className="rr-return-row" aria-label="Continue reading"><span className="rr-silk" aria-hidden="true"/><div><p className="rr-eyebrow">YOUR PLACE IS WAITING</p><h3>{current.title}</h3><p>{resume.label}{resume.started?` · approx. ${resume.percent}% through this edition`:''}</p>{resume.started&&<progress aria-label="Saved place in this edition" value={resume.percent} max={100}/>}<SavedPassage id={current.id} place={library.positions[current.id]}/><small>{shelf[current.id]==='Reading'?'On your reading shelf':'Recently opened'} · position reflects your saved place</small></div><div><Link className="rr-primary" href={readerLink(current.id)} onClick={e=>{if(!e.metaKey&&!e.ctrlKey&&!e.shiftKey&&!e.altKey){e.preventDefault();setEntry(current.id);}}}>Continue reading →</Link><Link href={`/study/reading/${current.id}?session=10`}>Just ten minutes →</Link><button className="rr-text-button" onClick={()=>setPreview(current)}>Book details</button></div></section>}
 {browse.filter==='Reading'&&<div className="rr-shelf-invitations"><button onClick={()=>change({filter:'Want to read',personalFilter:''})}>Waiting for you · {readingBooks.filter(b=>shelf[b.id]==='Want to read').length} books →</button><button onClick={()=>change({filter:'Finished',personalFilter:'',sort:'saved'})}>Recently finished →</button></div>}
 </section>}
 <section hidden={browse.room!=='notebook'} aria-label="My Notebook"><ReadingNotebook embedded onClose={()=>room('books')}/></section>
 {browse.room!=='notebook'&&<>
 {compare.length>0&&<div className="rr-comparison-bar"><span>{compare.length} / 3 books to compare</span><button disabled={compare.length<2} onClick={()=>setComparing(true)}>Compare selected books</button><button onClick={()=>setCompare([])}>Clear comparison</button><div>{compare.map(id=><button key={id} onClick={()=>toggleCompare(id)} aria-label={`Remove ${readingBooks.find(b=>b.id===id)!.title} from comparison`}>{readingBooks.find(b=>b.id===id)!.title} ×</button>)}</div></div>}
 <div className="rr-shelf-heading" ref={results} tabIndex={-1} role="group" aria-label="Book results" aria-describedby={visible.length?undefined:"rr-empty-title"}>{visible.length>0&&<><p>{visible.length===1?'1 book':`${pagination.start}–${pagination.end} of ${visible.length} books`}</p><div role="group" aria-label="Bookshelf layout"><button aria-pressed={view==='grid'} onClick={()=>changeView('grid')}><svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" fill="currentColor"><path d="M1 0h6v7H1zM9 0h6v7H9zM1 9h6v7H1zM9 9h6v7H9z"/></svg>Tiles</button><button aria-pressed={view==='list'} onClick={()=>changeView('list')}><svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" stroke="currentColor" strokeWidth="1.5"><path d="M0 3h2m2 0h12M0 8h2m2 0h12M0 13h2m2 0h12"/></svg>List</button></div></>}</div>
 {!visible.length&&<div className="rr-v23-empty">
   <svg aria-hidden="true" viewBox="0 0 152 76" stroke="currentColor" strokeLinejoin="round" fill="none">
     <path d="M4 18Q37 9 76 24Q115 9 148 18V70Q109 62 76 74Q43 62 4 70Z" fill="#913e32"/>
     <path d="M9 14Q40 5 76 22Q112 5 143 14V66Q109 59 76 71Q43 59 9 66Z" fill="#9d784b"/>
     <path d="M13 8Q44 1 76 20Q108 1 139 8V62Q107 55 76 70Q45 55 13 62Z" fill="#f4dfb6"/>
     <path d="M76 20V69M23 19Q44 16 65 26M23 26Q44 23 65 33M23 33Q44 30 53 35M87 26Q108 16 129 19M87 33Q108 23 129 26M87 40Q108 30 129 33M87 47Q98 41 111 40" stroke="#97774f"/>
     <path fill="#973832" d="M114 6L123 5V28L118 23L114 29Z"/>
   </svg>
   <h3 id="rr-empty-title">{browse.room==='books'?(browse.ownQuery?'No match on this shelf.':'Your shelf begins with a book.'):'No books match these choices.'}</h3><p>{browse.room==='books'?(browse.ownQuery?'Try another title or author, clear your search, or choose All saved.':'Choose a cover in Discover, then pick a shelf in the book details. Return here to find your books.'):'Try a different category or clear your choices.'}</p><button className="rr-primary" onClick={()=>browse.room==='books'?room('discover'):clearDiscovery()}>{browse.room==='books'?'Discover a book →':'Show all books'}</button></div>}
 <div data-owned={browse.room==='books'||undefined} className={`rr-book-tiles rr-book-tiles-${view}`}>{tiles.map(book=>{const info=readingEditions[book.id],place=library.positions[book.id];
   const progress=place&&shelf[book.id]!=='Finished'&&!(browse.room==='discover'&&library.preferences.justBrowsing)?resumeSummary(book.id,place):null;
   return <article className="rr-book-tile" key={book.id} aria-label={book.title}>{view==='list'&&<span className="rr-mini-spine" {...binding(book)} aria-hidden="true">{info.motif}</span>}
   <div className="rr-binding" {...(view==='grid'&&binding(book))}>
    {progress&&view==='grid'&&<span className="rr-silk" aria-hidden="true"/>}<p className="rr-tile-author"><AuthorName author={book.author}/></p>
    {view==='grid'&&<ReadingBookplate id={book.id}/>}
    <h3><button onClick={()=>setPreview(book)}>{view==='grid'?<CoverTitle id={book.id} title={book.title}/>:book.title}</button></h3>
   </div>
   <div className="rr-tile-data">{progress&&<div className="rr-place-line"><progress value={progress.percent} max={100} aria-label={`Saved place in ${book.title}`}/>{progress.percent?progress.percent+'%':'Opening'}</div>}<p className="rr-tile-time">{shelfTime(info.words)}{library.bookExtras?.[book.id]?.paused?' · Put aside':browse.room==='discover'&&shelf[book.id]?` · ${shelf[book.id]}`:''}</p>{library.notes.find(n=>n.bookId===book.id&&n.text.startsWith(BOOK_REASON))&&<p className="rr-tile-reason">{library.notes.find(n=>n.bookId===book.id&&n.text.startsWith(BOOK_REASON))!.text.slice(BOOK_REASON.length)}</p>}</div><div className="rr-book-actions"><Link className="rr-tile-read" href={readerLink(book.id)} onClick={e=>{if(!e.metaKey&&!e.ctrlKey&&!e.shiftKey&&!e.altKey){e.preventDefault();setEntry(book.id);}}}><svg aria-hidden="true" viewBox="0 0 24 20" className="rr-read-icon" fill="none" stroke="currentColor" strokeWidth="1.45"><path d="M2 3Q7 1 12 5Q17 1 22 3V16Q17 14 12 18Q7 14 2 16ZM12 5V18M5 6L9 7M19 6L15 7"/></svg>{library.positions[book.id]?'Resume':'Read'} <span aria-hidden="true">→</span><span className="sr-only"> {book.title}</span></Link><PassagePeek id={book.id}/></div>{browse.room==='books'&&shelf[book.id]==='Want to read'&&<button className="rr-pin-next" aria-pressed={library.upNext===book.id} disabled={!!libraryError} onClick={()=>pin(library.upNext===book.id?null:book.id)}>{library.upNext===book.id?'Up next · unpin':'Make this Up next'}</button>}</article>;})}</div>
 {pagination.pages>1&&<nav className="rr-page-nav" aria-label="Book pages"><button disabled={pagination.page===1} onClick={()=>turn(pagination.page-1)}>← Previous</button><span>Page {pagination.page} of {pagination.pages}</span><button disabled={pagination.page===pagination.pages} onClick={()=>turn(pagination.page+1)}>Next →</button></nav>}
 {browse.room==='discover'&&<div className="rr-more-discovery">
  <ReadingWelcome onBook={id=>setPreview(readingBooks.find(b=>b.id===id)!)} onRead={setEntry} onMood={mood=>change({mood,category:'All books',query:'',genre:'All',collection:'All books',journey:''})}/><LibrarianTable onBook={id=>setPreview(readingBooks.find(b=>b.id===id)!)}/>
 </div>}
 {browse.room==='books'&&<><ReadingQueue onRead={setEntry}/><ReadingBulkCollections/></>}
 <details className="rr-reading-guidance"><summary>A note on reading times & saving</summary><p>Estimates use 200–250 words a minute and include introductory material and notes. They are a guide, never a target. Short reads are editions under 45,000 words.</p><p>Bookshelves, notes, bookmarks, collections, and positions stay in this browser. Backup & restore is in Library settings.</p></details>
 </>}
 {notice&&<p className="rr-room-notice" role="status">{notice}</p>}
 {preview&&<ReadingDialog title={preview.title} onClose={()=>{if(previewDirty.current){setNotice('Save or discard your private changes before closing book details.');return;}setPreview(null);}}>
   <div className="rr-book-brief">
     <span aria-hidden="true" {...binding(preview)}><ReadingBookplate id={preview.id}/></span>
     <div className="rr-open-leaf"><p className="rr-eyebrow">{preview.author} · {preview.genre}</p><p>{preview.note}</p><p className="rr-length">{shelfTime(readingEditions[preview.id].words)} · {readingEditions[preview.id].moods.join(' · ')}</p></div>
   </div>
   <div className="rr-book-actions"><Link className="rr-primary" href={readerLink(preview.id)} onClick={guardReadingNavigation}>{library.positions[preview.id]?'Resume reading':'Read here'} →</Link><Link href={`/study/reading/${preview.id}?session=10`} onClick={guardReadingNavigation}>Just ten minutes →</Link></div>
   <label>Shelf for {preview.title}<select value={shelf[preview.id]||''} disabled={!!shelfError} onChange={e=>save(preview,e.target.value)}><option value="">Not on my shelf</option>{readingStatuses.map(s=><option key={s}>{s}</option>)}</select></label>
   <details className="rr-why"><summary>{'excerptKind' in readingEditions[preview.id]?'Try a source passage':'Try the opening'}</summary><blockquote className="rr-opening">{readingEditions[preview.id].excerpt}</blockquote><p className="rr-small">An excerpt from the source text, linked to its exact place in this edition.</p><Link href={readerLink(preview.id,true)} onClick={guardReadingNavigation}>{'excerptKind' in readingEditions[preview.id]?'Open this passage →':'Start at this opening →'}</Link></details>
   <h3>Why read this?</h3><p>{readingEditions[preview.id].why}</p>
   <ReadingIntroduction id={preview.id}/><ReadingBookContext id={preview.id} onBeforeRead={guardReadingNavigation} onBook={id=>{if(previewDirty.current){setNotice('Save or discard your private changes before opening a companion book.');return;}setPreview(readingBooks.find(b=>b.id===id)!);}}/><QueueThisBook id={preview.id}/><BookReason key={preview.id} id={preview.id} onDirty={value=>{reasonDirty.current=value;previewDirty.current=value||dedicationDirty.current||journalDirty.current;if(!previewDirty.current)setNotice('');}}/><ReadingPersonal key={`personal-${preview.id}`} id={preview.id} onDirty={value=>{dedicationDirty.current=value;previewDirty.current=value||reasonDirty.current||journalDirty.current;if(!previewDirty.current)setNotice('');}}/><ReadingBookJournal key={`journal-${preview.id}`} id={preview.id} onBeforeRead={guardReadingNavigation} onDirty={value=>{journalDirty.current=value;previewDirty.current=value||reasonDirty.current||dedicationDirty.current;if(!previewDirty.current)setNotice('');}}/>{notice&&<p role="status">{notice}</p>}
   <BookCollections id={preview.id}/><button aria-pressed={compare.includes(preview.id)} onClick={()=>{if(previewDirty.current){setNotice('Save or discard your private changes before comparing.');return;}toggleCompare(preview.id);setPreview(null);}}>{compare.includes(preview.id)?'Remove from comparison':'Add to comparison'}</button>{shelf[preview.id]==='Finished'&&<button onClick={()=>{if(previewDirty.current){setNotice('Save or discard your private changes first.');return;}setFinished(preview);setPreview(null);}}>Keep a reflection on this book</button>}
   <p><a href={`https://www.gutenberg.org/ebooks/${preview.id}`} target="_blank" rel="noopener noreferrer">Source edition & other formats ↗</a></p></ReadingDialog>}
 {entry&&<ReadingEntrance id={entry} onClose={()=>setEntry(null)} onOpen={()=>{rememberVisit();setEntry(null);}}/>}
 {finder&&<ReadingFinder onClose={()=>setFinder(false)} onChoose={book=>{setFinder(false);setPreview(book);}}/>}
 {finished&&<ReadingFinished book={finished} onClose={message=>{setFinished(null);if(message)setNotice(message);}}/>}
 {personal&&<ReadingCollections onClose={()=>{setPersonal(false);if(browse.personalFilter&&!library.collections?.some(c=>c.id===browse.personalFilter))change({personalFilter:''});}}/>}
 {comparing&&<ReadingCompare ids={compare} onClose={()=>setComparing(false)} onChoose={book=>{setComparing(false);setPreview(book);}}/>}
 {backup&&<ReadingBackup onClose={()=>setBackup(false)}/>}
 </div>;
}
