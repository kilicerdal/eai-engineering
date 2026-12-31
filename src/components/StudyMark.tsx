import Image from 'next/image';
import {bookplates} from '@/lib/reading/bookplates';
import './study-mark.css';

// Only local, cleared thumbnails supplied by the public catalogue reach this view.
export default function StudyMark({href='',image}:{href?:string;image?:string}){
 const book=bookplates[href.match(/^\/study\/reading\/(\d+)/)?.[1]??''];
 const seal=href.includes('nobel')?'prize':href.includes('curiosity')?'sky':href.includes('art')?'art':href.includes('reading')?'book':'note';
 const mark=book?.[0]??({prize:'fountain',sky:'tripod',art:'frame',book:'quill',note:'quill'}[seal]);
 return <span className="study-mini" data-seal={seal} aria-hidden="true">
   {image?<Image src={image} alt="" width={68} height={84} unoptimized/>:
    <svg viewBox="-16 -16 128 112" stroke="currentColor" strokeWidth="2" fill="none">
      {seal==='prize'&&<circle cx="48" cy="40" r="54"/>}
      {seal==='art'?<path d="M0 5H96V75H0ZM7 12H89V68H7ZM7 54L34 28L60 60L72 47L89 62M62 22a7 7 0 1 0 0 14a7 7 0 1 0 0-14"/>:<use href={'/collection/bookplates.svg#'+mark}/>}
    </svg>}
 </span>
}
