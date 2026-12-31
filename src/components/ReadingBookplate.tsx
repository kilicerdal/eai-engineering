import {bookplates} from '@/lib/reading/bookplates';
import type {BookId} from '@/lib/reading/library';

export default function ReadingBookplate({id}:{id:BookId}) {
  const [subject, border] = bookplates[id] ?? ["quill", 0];
  const sprite = "/collection/bookplates.svg#";
  const edge = sprite + "edge" + border;
  return (
    <svg aria-hidden="true" viewBox="-14 -10 124 100" fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinejoin="round" strokeLinecap="round">
      <use href={sprite + subject}/>
      <g strokeWidth=".85">
        <use href={edge}/>
        <use href={edge} transform="translate(96) scale(-1 1)"/>
      </g>
    </svg>
  );
}
