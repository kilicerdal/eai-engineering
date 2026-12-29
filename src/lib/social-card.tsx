import {ImageResponse} from 'next/og';

type SocialCardKind='release'|'site'|'settlement'|'art'|'nobel'|'discovery';
const cards:Record<SocialCardKind,{brand:string;eyebrow:string;headline:string;description:string;details:string[];footer:string}>={
 release:{brand:'Release Intelligence',eyebrow:'ERDAL KILIC · eAI',headline:'Two tests passed. Would you ship?',description:'Follow a one-cent rebate error from the first green build to the verified repair.',details:['Java','JUnit','Release review'],footer:'Independent engineering project'},
 site:{brand:'eAI',eyebrow:'ERDAL KILIC',headline:'Engineering you can inspect.',description:'Public source. Recorded evidence. Decisions explained.',details:['Checkout retries','Claim redelivery','Settlement controls'],footer:'Engineering · Learning · Exploration'},
 settlement:{brand:'SettlementLab',eyebrow:'eAI ENGINEERING',headline:'Independent financial assurance.',description:'Synthetic trades. Independent checks. Durable recovery.',details:['Matching controls','Durable workers','Crash recovery'],footer:'Recorded evidence · Public source'},
 art:{brand:'dAI / ART ROOM',eyebrow:'PAINTINGS · PAINTERS · WORKS ON PAPER',headline:'Look closely. Discover what takes shape.',description:'Meet the artists, examine their decisions, and follow the evidence behind the images.',details:['Close looking','Materials & history','Sources & image credits'],footer:'The Art Room · dAI Learning Studio'},
 nobel:{brand:'dAI / NOBEL STORIES',eyebrow:'IDEAS · EVIDENCE · RECOGNITION',headline:'Behind the prize, an extraordinary story.',description:'Who received it. What the work established. Why the recognition mattered.',details:['Award records','People & contributions','Evidence & open questions'],footer:'Nobel Stories · dAI Learning Studio'},
 discovery:{brand:'dAI / GREAT DISCOVERIES',eyebrow:'OBSERVATION · INVESTIGATION · EVIDENCE',headline:'The moment the world changes.',description:'Follow a surprising observation through the people, methods and evidence that made it matter.',details:['The original question','The investigation','What remains uncertain'],footer:'Great Discoveries · dAI Learning Studio'},
};

export function renderSocialCard(kind:SocialCardKind){
 const card=cards[kind];
 return new ImageResponse(<div style={{display:'flex',flexDirection:'column',justifyContent:'space-between',width:'100%',height:'100%',padding:'64px 72px',background:'#071522',color:'#eee8db',fontFamily:'sans-serif',border:'2px solid #b58b57'}}>
  <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}><span style={{fontSize:kind==='settlement'?42:40,color:'#edc58c'}}>{card.brand}</span><span style={{fontSize:25,color:'#bfccd6'}}>{card.eyebrow}</span></div>
  <div style={{display:'flex',flexDirection:'column'}}><div style={{fontSize:kind==='release'?57:66,fontWeight:700,lineHeight:1.12}}>{card.headline}</div><div style={{fontSize:27,color:'#bfccd6',marginTop:24}}>{card.description}</div></div>
  <div style={{display:'flex',gap:16}}>{card.details.map(label=><div key={label} style={{display:'flex',padding:'16px 20px',fontSize:23,color:'#edc58c',border:'1px solid #65717a',borderRadius:6}}>{label}</div>)}</div>
  <div style={{display:'flex',justifyContent:'space-between',fontSize:22,color:'#bfccd6'}}><span>eai.engineering</span><span>{card.footer}</span></div>
 </div>,{width:1200,height:630,headers:{'Cache-Control':'public, max-age=86400, s-maxage=86400, stale-while-revalidate=604800'}});
}
