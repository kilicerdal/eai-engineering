'use client';

import { usePathname, useSelectedLayoutSegment } from 'next/navigation';
import Link from 'next/link';
import { siteRoom } from '@/lib/site-rooms';
import { roomOrientation } from '@/lib/learning-comfort';

/** Shared orientation for rooms that use the global Studio navigation. */
export default function RoomWayfinding({studio=false}:{studio?:boolean}) {
  const path = usePathname();
  const segment = useSelectedLayoutSegment();
  if (segment === '/_not-found' || segment === '_not-found') return null;
  const room = siteRoom(path);
  const facts = roomOrientation(path);

  // These rooms provide a purpose-built collection header and navigation.
  if (
    studio !== path.startsWith('/study/') ||
    !room || path === '/engineering' ||
    path === '/engineering/release-intelligence' ||
    ['/engineering/order-once','/engineering/claim-twice','/engineering/settlementlab',
     '/engineering/projects','/engineering/tour','/engineering/field-notes','/engineering/lab',
     '/engineering/agent-reliability-lab','/engineering/private-lab','/engineering/problem'].includes(path) ||
    path === '/study' ||
    path === '/study/nobel' || path.startsWith('/study/nobel/') ||
    path === '/study/curiosity/discoveries' || path.startsWith('/study/curiosity/discoveries/') ||
    path === '/study/art' || path.startsWith('/study/art/') ||
    path.startsWith('/recruiters')
  ) return null;

  // The compact rail shares a single masthead with StudyNavigation.
  const studioHome = studio && room.prefix==='/study';
  return (
    <aside className="room-wayfinding" data-explore={room.prefix==='/explore'||undefined} aria-label="Room orientation">
      <nav aria-label="Your location">
        <Link className="room-back-link" href={studioHome?"/study":room.parent}>{room.prefix==='/explore'?<span>← <span className="room-home-brand">eAI</span> home</span>:<>← {studioHome?"Learning Studio":room.parentName}</>}</Link>
        {!studioHome&&<span className="room-wayfinding-current" aria-current="page">{room.name}</span>}
        <Link className="room-saved-link" href="/your-space">Saved work</Link>
      </nav>
      <details>
        <summary>{studio ? "Room guide" : "About this room & what to do next"}</summary>
        <div className="room-wayfinding-guide">
          <p className="room-guide-purpose">{room.purpose}</p>
          <p><strong>Start with</strong><br /><Link className="room-guide-start" href={room.start}>{room.action} →</Link></p>
          <p><strong>AI use</strong><br />{facts.ai}</p>
          <p><strong>Your work</strong><br />{facts.saving}</p>
          <p className="room-guide-links">
            <Link href="/your-space#saving">Saving &amp; backup help →</Link>
            <Link href={room.next}>Next · {room.nextLabel} →</Link>
          </p>
        </div>
      </details>
    </aside>
  );
}
