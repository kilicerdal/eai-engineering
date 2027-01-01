import type { EngineeringPlate } from '@/lib/engineering-art';

// Each contour follows a small region of the adjoining plate. Coordinates refer
// to a 635 × 317.5 reference image (428 × 330 for the balance).
const details = {
  balance: {
    box: '42 135 134 100',
    line: 'M48 204Q109 200 167 205Q164 228 109 224Q54 226 48 204ZM80 178 88 171 102 187 127 153 136 157 103 203ZM49 200 74 142M164 201 140 146',
  },
  studio: {
    box: '385 4 155 116',
    line: 'M388 111Q400 58 465 45Q510 58 536 113M396 80Q459 40 519 82M427 106Q434 58 465 45Q492 64 503 106M458 103 465 45M389 111Q458 88 537 112M420 48Q456 28 499 43L499 32Q463 17 420 35ZM462 41V12M442 41V29M484 41V29',
  },
  settlement: {
    box: '233 48 170 127',
    line: 'M237 71 303 75V82Q260 83 236 89M398 71 335 75V82Q371 83 400 90M236 79H303M335 79H400M307 79a11.5 11.5 0 1 0 23 0 11.5 11.5 0 1 0-23 0M235 94Q269 84 303 82M335 82Q374 85 400 99M288 163H340M310 159H323',
  },
  playwright: {
    box: '300 89 123 92',
    line: 'M306 181 324 178 326 172 310 160 328 160 332 153 317 142 334 142 338 134 326 125 343 128 351 121 340 111 356 115 362 110 353 97 368 107 375 103 368 90M332 181Q342 113 419 108M341 152 379 165M355 137 389 157M408 111 402 146',
  },
  healthcare: {
    box: '218 90 122 91',
    line: 'M219 108H258Q278 108 285 132T315 151M219 118H257Q269 118 275 138T314 161M219 150H264Q273 150 275 156M219 162H263Q275 162 279 157M258 106V121M263 106V121M267 147V165M272 147V165M307 149V162M313 148V163',
  },
  'agent-reliability': {
    box: '397 93 145 109',
    line: 'M436 96Q450 105 437 118L450 155Q453 164 437 163L432 171 435 176 427 180Q432 193 421 199M406 110 434 111 425 116M528 93Q501 100 503 122L496 158Q497 165 505 164L507 171 510 174 508 179Q506 193 517 199M531 112 507 116 515 121M462 96 455 202M474 96 468 202',
  },
};

export function PlateDetail({ name }: { name: EngineeringPlate | 'balance' }) {
  const detail = details[name];
  return <svg aria-hidden="true" className="gallery-contour" viewBox={detail.box} fill="none" stroke="currentColor"
    strokeWidth={2} strokeLinejoin="round" strokeLinecap="round"><path d={detail.line}/></svg>;
}

export function GalleryTransition() {
  return <svg className="gallery-transition" aria-hidden="true" viewBox="0 0 720 92" fill="none" stroke="currentColor" strokeWidth="1.15">
    <path d="M0 80H720M208 10H512M216 5V88M360 3V89M504 5V88" strokeDasharray="3 4" opacity=".5"/>
    <path d="M0 74H216C236 31 293 10 360 10S484 31 504 74H720" strokeWidth="1.8"/>
    <path d="M235 74Q253 23 360 22C420 22 472 42 485 74M215 74H235L230 55 255 46 249 39 275 35 272 27 293 29 302 17 320 24 330 12 348 22"/>
    <path d="M208 74 222 74M342 11 346 22M378 11 374 22M402 13 396 25M425 17 417 29M448 24 438 36M469 34 456 44M485 46 472 55M497 61 481 67M485 74H510"/>
    {[216, 235, 360, 485, 504].map(x => <path key={x} d={`M${x} 78l-4 5`}/>)}
    {[216, 249, 302, 330].map((x, i) => <circle key={x} cx={x} cy={[74,39,17,12][i]} r="2.6" fill="#0a1a24"/>)}
  </svg>;
}
