const painting = '/study/art/painting/', book = '/study/reading/', discovery = '/study/curiosity/discoveries/', nobel = '/study/nobel/';

// Each question connects different media. The same keys drive catalogue matching and related reading.
export const topics = [
  {name:'Light', question:'How can light reveal something we can’t see?', items:[
    painting+'monet-01', discovery+'photoelectric-effect', nobel+'1921-einstein', book+'5230',
    painting+'vermeer-02', painting+'turner-05', painting+'monet-04', painting+'van-gogh-01',
  ]},
  {name:'Time', question:'Can we see time passing in a single frame?', items:[
    discovery+'antikythera-mechanism', book+'35', painting+'turner-02', nobel+'2017-gravitational-waves',
    painting+'monet-06', painting+'turner-01',
  ]},
  {name:'Perspective', question:'What disappears when you change your point of view?', items:[
    book+'97', painting+'vermeer-04', book+'12', painting+'kandinsky-02', painting+'van-gogh-03',
  ]},
  {name:'Invention', question:'Who is responsible for the consequences of an invention?', items:[
    book+'84', nobel+'2020-crispr-gene-editing', painting+'turner-01', nobel+'2019-lithium-ion-battery',
    nobel+'2017-ican', nobel+'2024-nihon-hidankyo',
  ]},
  {name:'Evidence', question:'When does an observation become convincing evidence?', items:[
    discovery+'penicillin', book+'1661', nobel+'1945-penicillin', painting+'vermeer-05',
    discovery+'plate-tectonics', discovery+'cosmic-microwave-background', nobel+'1911-marie-curie', nobel+'2022-quantum-entanglement',
  ]},
  {name:'Memory', question:'Whose version of the past do we inherit?', items:[
    nobel+'2022-annie-ernaux', painting+'vermeer-07', book+'514', nobel+'1993-toni-morrison', nobel+'2024-han-kang',
  ]},
];
export type CatalogueItem = {title:string;room:string;by:string;href:string;terms:string;image?:string};
