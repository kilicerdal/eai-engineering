import {bookplates} from '@/lib/reading/bookplates';
import type {BookId} from '@/lib/reading/library';

// Fine secondary engravings behind the first twelve catalogue emblems.
// The original plate remains the foreground so all editions keep their motif.
const scenery: Record<string,string> = {
  fan: 'M16 25V10h13V4h38v6h13v15M30 13h36M5 51q10-6 18 8t16 14M91 51Q78 45 72 57M7 57l8 2-1 7-7-9M20 68l10 2-1 6z',
  watch: 'M9 51q-4 14 14 19l16 6M7 55l9-4 5 10-9 4zM72 38l9-3 4 10-8 3zM65 68l9-11 11 9-9 11zM72 65l5-1-1 6zM9 19l5-6 4 7-5 5z',
  glass: 'M4 47h11L8 35v12M53 31h9l6-7 6 7h10l4 8v9M55 37h22v11M66 37v9M79 26v12M74 21q-5-10 11-12M21 72h35M35 76h33',
  tower: 'M4 53l9-12 13 12M6 58l11-8M65 39l13-13 15 18M77 32l9 11M21 69l56 1M31 74h30M11 23q-3-9 6-8Q17 4 28 9l8 1M72 55l10-9 10 12',
  whale: 'M3 51h28l5-3-7 7H9ZM15 50V29M14 31Q13 42 5 48h9ZM17 35q9 5 9 12h-9ZM6 52h22M63 51h28M66 47q4-4 10-3M80 39l4-3 4 2',
  fountain: 'M6 24h6V12h8v8h7v-9h4V4h4v7h3v8M60 18V8h6v8h6V4h8v9h7v8M16 55l-3-2H4M78 53h14M7 71h14M75 71h14',
  palm: 'M5 46Q21 37 36 48M5 51h22M59 32h30M59 37h34M60 32a12 12 0 0 1 24 0M63 13l-3-4m11 1V5m10 10 4-5M77 43l10-3-6 5',
  time: 'M5 44C-1-1 77-9 88 18M87 10l2 10-10-1M92 46C79 81 39 89 9 62M9 70V61h9M17 21l5 4M32 8l2 6M63 69l2 6M80 60l3 3',
  tripod: 'M5 67V45h8v8h8v-4h5M73 61V43h8V26h4v17h5v20M12 38q6-12 17-9M9 34q4-12 19-12M12 74h72',
  gate: 'M12 56Q-4 25 20 10M12 44Q26 44 22 27M80 56q15-42-2-48M80 29q-11-3-10-14M33 12q15-11 28-1M35 71q13-5 26 0M24 75h48',
  gables: 'M5 60l6-7-5 1 6-13h-3l6-16 5 15M84 61l5-1-5-9h4l-8-17-4 9M9 68q33 11 74 1M7 17q5-7 12-3t13 1M61 10h18',
  candles: 'M9 55l5-43 4 43M6 58h13M72 58l7-46 7 46M74 24l11 2M18 7h58M23 74h53M30 78h33',
};

export default function ReadingBookplate({id}:{id:BookId}) {
  const [subject, border] = bookplates[id] ?? ["quill", 0];
  const sprite = "/collection/bookplates.svg#";
  const edge = sprite + "edge" + border;
  return (
    <svg aria-hidden="true" viewBox="-14 -10 124 100" fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinejoin="round" strokeLinecap="round">
      {scenery[subject] && <path d={scenery[subject]} opacity={subject === 'whale' ? .94 : .63} strokeWidth="1" />}
      <use href={sprite + subject}/>
      <g strokeWidth=".85">
        <use href={edge}/>
        <use href={edge} transform="translate(96) scale(-1 1)"/>
      </g>
    </svg>
  );
}
