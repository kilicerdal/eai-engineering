import { publicPageMetadata } from "@/lib/public-metadata";
import Link from 'next/link';
import EntranceScene from '@/components/EntranceScene';
import {entrances} from '@/lib/welcome';
import WelcomeHome from '@/components/WelcomeHome';
import {facts} from '../study/curiosity/facts';
export const metadata={...publicPageMetadata('/start','Start with curiosity | eAI','Choose engineering projects, learning or interactive discoveries.'),title:'Start with curiosity | eAI',description:'Explore, read or practice. One welcoming starting point for your next small discovery.'};
export default function Page(){const f=facts.find(f=>f.id==='antikythera-gears')!;return <WelcomeHome discovery={{title:f.title,text:f.text,source:f.source,url:f.url}}>
<section aria-label="Choose a starting point" className="welcome-entrances">
  {entrances.map((e,i)=><article key={e.name}>
    <EntranceScene route={e.href}/>
    <span aria-hidden="true">0{i+1}</span>
    <h2><Link href={e.href}>{e.name} <span>→</span></Link></h2>
    <p className="welcome-line">{e.line}</p>
    <p>{e.detail}</p>
  </article>)}
</section>
</WelcomeHome>;}
