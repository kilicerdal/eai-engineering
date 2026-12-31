import {readingBooks} from '@/lib/study-reading';
import {artPaintings} from '@/lib/art/collection';
import {artArtists} from '@/lib/art/artists';
import {picassoStudies} from '@/lib/art/picasso-paper';
import {stories,storyHref,collectionTitle} from '@/lib/knowledge/stories';
import acquisition from '../../../../data/art/research/on-paper-acquisition.json';
import {facts} from '../curiosity/facts';
import {topics,type CatalogueItem} from '@/lib/studio-topics';

// A static public catalogue. No query, user identity or browser records enter the handler.
export function GET() {
  const items:CatalogueItem[]=[];
  function add(room:string,title:string,href:string,by:string,detail:string,image?:string) {
    const themes=topics.filter(t=>t.items.includes(href)).map(t=>t.name);
    items.push({room,image,title,href,by,terms:[...themes,detail].join(' ')});
  }
  for(const s of stories) add(collectionTitle(s.collection),s.name,storyHref(s),s.topic+' · '+s.period,
    [s.title,s.dek,...s.people.map(p=>p.name)].join(' '));
  for(const a of artArtists) add('Artists',a.name,'/study/art/painter/'+a.id,a.life,a.tagline+' '+a.place);
  for(const p of artPaintings) add('Paintings',p.title,'/study/art/painting/'+p.id,
    (artArtists.find(a=>a.id===p.artist)?.name??p.artist)+' · '+p.date,[p.era,p.medium,p.location,p.alt].join(' '),p.contentNote?undefined:p.thumbnail||undefined);
  for(const s of acquisition.records) add('Works on paper',s.title,'/study/art/on-paper#'+s.id,s.maker,s.medium+' '+s.date);
  for(const s of picassoStudies) add('Works on paper',s.title,'/study/art/on-paper/picasso/'+s.slug,'Pablo Picasso · '+s.date,s.medium+' '+s.subtitle);
  for(const b of readingBooks) add('Books',b.title,'/study/reading/'+b.id,b.author,b.genre+' '+b.note);
  for(const f of facts) add('Quick discoveries',f.title,'/study/curiosity?fact='+encodeURIComponent(f.id),f.category,'');
  return Response.json(items);
}
