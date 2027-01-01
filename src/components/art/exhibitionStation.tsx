import Link from 'next/link';
import {artPaintings} from '@/lib/art/collection';
import {ArtThumbnail} from './ArtCollection';

// Both exhibition formats share one object, caption and reproduction policy.
export function exhibitionStation({id,question,transition}:{id:string;question:string;transition?:string}){
  const painting=artPaintings.find(p=>p.id===id)!;
  const url='/study/art/painting/'+id;
  return {
    id,title:painting.title,
    image:<Link className="art-stop-image" href={url}><ArtThumbnail large painting={painting}/></Link>,
    caption:<h2><Link href={url}>{painting.title} →</Link> <small>{painting.date}</small></h2>,
    reading:transition?<><p>{transition}</p><h3>{question}</h3><Link href={url+'#essay'}>Read the full study →</Link></>:<><p>{question}</p><p>{painting.story}</p></>,
  };
}
