import './study-figures.css';

function RainStudy({ painted }: { painted: boolean }) {
  const rainId = painted ? 'painted-rain' : 'printed-rain';
  return <figure>
    <svg viewBox="0 0 160 200" role="img" aria-label={`The bridge descends to the right against the rising bank. Fine diagonal rain crosses the scene${painted ? ' within a colored border' : ''}.`}>
      <defs>
        <pattern id={rainId} width={painted ? 17 : 13} height="66" patternUnits="userSpaceOnUse" patternTransform="rotate(-22)">
          <path d={painted ? 'M3 2V46M10 21V65M15 7V29' : 'M2 2V58M6 14V46M10 0V28M10 34V66'} stroke={painted ? '#123740' : '#314f60'} strokeWidth={painted ? 1.1 : .65}/>
        </pattern>
      </defs>
      {painted && <><path fill="#446957" d="M0 0H160V200H0Z"/><path fill="#b35636" d="M8 9H152V191H8Z"/></>}
      <g transform={painted ? 'translate(12 13) scale(.85 .87)' : undefined}>
        <path fill={painted ? '#bdd8d4' : '#e9ecdf'} d="M0 0H160V200H0Z"/>
        <path fill={painted ? '#77aaaa' : '#a8bdbb'} d="M0 93 160 52V200H0Z"/>
        <path d="M0 92 43 80 46 77 53 78 92 67 107 60 135 55 160 44V55L0 96Z" fill="#365058"/>
        <g stroke="#333b39" fill="none">
          <path d="M20 200V123L56 200V135L20 184M113 200V161L136 200V170L113 198" strokeWidth="3"/>
          <path d="M0 102Q76 118 160 168V181Q77 129 0 114Z" fill={painted ? '#d29b54' : '#ddd0a4'} strokeWidth="2"/>
          <path d="M0 95Q76 111 160 161M0 108Q76 123 160 174M10 97v7m20-2v8m20-2v8m20-1v9m20-1v9m20 0v9m20 1v9m20 4v9"/>
          <path d="M25 100 24 87M74 114l-3-13M121 136l-4-10" strokeWidth="2"/>
          <path d="M13 89Q19 76 35 85ZM62 104Q65 89 80 99ZM108 128Q111 115 124 122Z" fill="#eee0b6"/>
        </g>
        <path fill={`url(#${rainId})`} d="M0 0H160V200H0Z" opacity=".75"/>
      </g>
    </svg>
    <figcaption>{painted ? 'Van Gogh' : 'Hiroshige'}<small>{painted ? 'Oil painting' : 'Woodblock print'}</small></figcaption>
  </figure>;
}

export default function ArtBridgeStudies() {
  return <aside className="art-study-bridges" aria-label="Bridge and rain composition studies">
    <RainStudy painted={false}/><RainStudy painted/>
    <p>Follow the bridge down to the right. The printed rain crosses it at a steeper angle. In the painting, a colored border frames both diagonals.</p>
    <small>Composition sketches • <a href="https://www.vangoghmuseum.nl/en/collection/s0114v1962" target="_blank" rel="noreferrer">Van Gogh Museum ↗</a></small>
  </aside>;
}
