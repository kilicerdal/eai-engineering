import Link from 'next/link';
import {StudyTools} from '@/components/StudioSearch';
import BrandWordmark from '@/components/BrandWordmark';
import {collectionHref,collectionTitle,type Collection} from '@/lib/knowledge/stories';
import {CollectionReturnContext} from './CollectionReturnContext';
import {PlateInks} from './Illustrations';
import './knowledge.css';
import './editions.css';
export default function KnowledgeFrame({collection,children}:{collection:Collection;children:React.ReactNode}){return <div className={`knowledge-room knowledge-${collection}`}><PlateInks/><CollectionReturnContext/><a className="kn-skip" href="#knowledge-content">Skip to the collection</a><header className="kn-header">
  <Link className="kn-brand" href="/study" aria-label="dAI Learning Studio home">
    <BrandWordmark name="dAI" descriptor="Learning Studio"/>
  </Link>
  <nav className="kn-navigation" aria-label="Discovery and Nobel collections">
    {(['discoveries','nobel'] as const).map(c =>
      <Link key={c} href={collectionHref(c)} aria-current={c===collection?'page':undefined}>{collectionTitle(c)}</Link>
    )}
    <Link href="/study/curiosity">Quick discoveries</Link>
  </nav>
  <details className="kn-other-rooms">
    <summary>Other rooms</summary>
    <div>
      <StudyTools/><Link href="/study/reading">Reading Room</Link>
      <Link href="/study/art">Art Room</Link>
      <Link href="/study/tutor">AI Tutor</Link>
      <Link href="/study/certifications">Certification Studio</Link>
      <Link href="/study/glossary">Key terms</Link>
      <Link href="/study">All learning rooms</Link>
    </div>
  </details>
</header><main id="knowledge-content">{children}</main><nav className="kn-footer" aria-label="Learning Studio footer links"><p><strong>dAI</strong> · Follow the question. Examine the evidence.</p><div><Link href="/study">Learning Studio</Link><Link href={collectionHref(collection==='discoveries'?'nobel':'discoveries')}>{collectionTitle(collection==='discoveries'?'nobel':'discoveries')} →</Link><Link href="/study/glossary">Key terms →</Link><a href="#knowledge-content">Back to the top ↑</a></div></nav></div>}
