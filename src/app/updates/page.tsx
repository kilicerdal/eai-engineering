import {publicPageMetadata} from "@/lib/public-metadata";
import Link from "next/link";
import Image from "next/image";
import "./updates.css";

export const metadata={...publicPageMetadata('/updates','What’s new | eAI','Meaningful changes to eAI and the Learning Studio.'),title:'What’s new | eAI',description:'Meaningful changes to eAI and the Learning Studio, explained simply.'};

function ActivitySheets() {
  return (
    <svg className="update-sheets" aria-hidden="true" viewBox="0 0 270 152" fill="none" strokeLinejoin="round">
      <g stroke="#bd9e66">
        <g transform="rotate(-12 135 76)">
          <rect x="55" y="25" width="142" height="104" fill="#172b35"/>
          <path d="M63 33h126v88H63zM72 44h62M72 56h28M72 68h36M72 80h44M72 92h66"/>
        </g>
        <rect x="77" y="24" width="142" height="104" fill="#c6a770" transform="rotate(9 135 76)"/>
        <g transform="rotate(3 135 76)">
          <rect x="66" y="19" width="142" height="108" fill="#f5ecd7"/>
          <path d="M74 27h126v92H74z"/>
          <path d="M86 41h44M86 50h30M86 101h37M86 109h25" stroke="#3c5759" strokeWidth="2"/>
          <path d="M154 42h33M154 49h30M86 67h45M86 78h39M86 89h35"/>
          <path d="M145 96L159 70L185 85L169 104Z M145 96L185 85" stroke="#385756" strokeWidth="1.5"/>
          <g fill="#24454b">
            <circle cx="145" cy="96" r="4"/><circle cx="159" cy="70" r="4"/>
            <circle cx="185" cy="85" r="4"/><circle cx="169" cy="104" r="4"/>
          </g>
        </g>
      </g>
    </svg>
  );
}

export default function UpdatesPage(){
  return <main className="refinement-page update-archive">
    <Link href="/">← eAI home</Link>
    <header>
      <small>SMALLER STEPS, CLEARER EXPERIENCES</small>
      <h1>What’s new.</h1>
      <p>Useful changes, explained in plain language. Your original work stays in its room.</p>
    </header>
    <div className="update-edition">
      <time dateTime="2026-11-18"><span>18</span> November 2026</time>
      <div>
        <section>
          <ActivitySheets/>
          <small>Learn by doing</small>
          <h2>Try one idea, keep one useful thought</h2>
          <p>Explore 38 optional activities, including AWS architecture puzzles, ISTQB test design, debugging clues and ways to question an AI explanation. Work one step at a time, save your draft or keep a takeaway in your notebook.</p>
          <p>Tutor visits now offer clearer hints, request previews and editable stopping points. Existing books, practice paths, notebooks and artwork remain.</p>
          <Link href="/study/journeys/try">Try a small activity →</Link>
        </section>
        <section>
          <small>Site refinements</small>
          <h2>A more connected experience</h2>
          <ul>
            <li>Open artwork in a full-composition viewer and read how its original visual idea becomes an imagined world.</li>
            <li>Find consistent room entrances, a clearer first step and quieter artwork controls.</li>
            <li>Return to saved work with its context and your personal title.</li>
            <li>Try the changes with a short walkthrough.</li>
          </ul>
          <Link href="/guide/site-refinement">Explore the refinements →</Link>
        </section>
        <section>
          <Image src="/images/heritage/face-outlived-paper.webp" width={1672} height={941} sizes="(max-width: 600px) 80vw, 270px"
            alt="The Face That Outlived Paper, a drawn portrait reimagined in copper strands."/>
          <small>Artwork</small>
          <h2>Art, imagination and engineering</h2>
          <p>The November edition paired the opening images of Göbekli Tepe and Leonardo da Vinci with new artwork across the homepage, from the introduction to the atlas and footer.</p>
          <Link href="/artworks">Explore the artwork →</Link>
        </section>
      </div>
    </div>
    <aside className="update-assurance" aria-labelledby="update-assurance-title">
      <h2 id="update-assurance-title">What stays yours</h2>
      <p>Your bookshelves, notes, bookmarks, reading positions, practice history and notebooks remain in their original rooms. An artwork or navigation update does not require you to clear browser data.</p>
      <Link href="/guide/saving">Understand saving and backups →</Link>
    </aside>
  </main>;
}
