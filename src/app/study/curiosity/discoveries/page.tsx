import KnowledgeFrame from '@/components/knowledge/KnowledgeFrame';
import CollectionEntrance from '@/components/knowledge/CollectionEntrance';
import {publicPageMetadata} from '@/lib/public-metadata';
export const metadata=publicPageMetadata('/study/curiosity/discoveries','Great Discoveries | dAI Learning Studio','Explore five interactive diagrams and illustrated stories about penicillin, the photoelectric effect, plate tectonics, the Antikythera mechanism and the cosmic microwave background.','/social/discovery-card');
export default function Page(){return <KnowledgeFrame collection="discoveries"><CollectionEntrance collection="discoveries"/></KnowledgeFrame>}
