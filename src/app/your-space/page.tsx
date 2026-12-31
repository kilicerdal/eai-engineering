import {artPaintings} from '@/lib/art/collection';
import YourSpace from '@/components/YourSpace';
export const metadata={title:'Your space | eAI',description:'Return to your saved reading, learning and explorations.'};
export default function Page(){return <YourSpace paintings={artPaintings.map(p=>({id:p.id,title:p.title,image:!p.contentNote&&p.thumbnail||undefined}))}/>;}
