import {readdir,readFile} from 'node:fs/promises';
import {join,relative} from 'node:path';

const root=process.cwd();
const appRoot=join(root,'src/app');
const artRoot=join(root,'src/app/study/art');
const privateRoutes=[
 'src/app/study/account/page.tsx',
 'src/app/study/tutor/page.tsx',
 'src/app/study/materials/page.tsx',
 'src/app/study/exams/page.tsx',
 'src/app/study/practice/page.tsx',
 'src/app/study/writing/layout.tsx',
 'src/app/study/art/arguments/page.tsx',
 'src/app/study/art/compare/page.tsx',
 'src/app/study/art/my-art/page.tsx',
 'src/app/study/art/my-exhibition/page.tsx',
 'src/app/study/art/notebook/page.tsx',
];
const publicArtExceptions=new Set(privateRoutes.filter(path=>path.startsWith('src/app/study/art/')).map(path=>path.slice('src/app/study/art/'.length)));
const failures=[];
async function pages(dir){const entries=await readdir(dir,{withFileTypes:true});const found=[];for(const entry of entries){const path=join(dir,entry.name);if(entry.isDirectory())found.push(...await pages(path));else if(entry.name==='page.tsx')found.push(path);}return found;}
const allPages=await pages(appRoot);
const inheritedMetadataLayouts=new Map([
 ['src/app/recruiters/page.tsx','src/app/recruiters/layout.tsx'],
 ['src/app/recruiters/invite/page.tsx','src/app/recruiters/layout.tsx'],
 ['src/app/recruiters/verify/page.tsx','src/app/recruiters/layout.tsx'],
 ['src/app/study/writing/page.tsx','src/app/study/writing/layout.tsx'],
]);
for(const path of allPages){
 const source=await readFile(path,'utf8');
 if(!/export\s+(?:const\s+metadata|async\s+function\s+generateMetadata)/.test(source)){
  const layoutPath=inheritedMetadataLayouts.get(relative(root,path).replaceAll('\\','/'));
  if(!layoutPath)failures.push(`${relative(root,path)}: missing page metadata and documented layout inheritance`);
  else{
   const layout=await readFile(join(root,layoutPath),'utf8');
   if(!/export\s+const\s+metadata/.test(layout))failures.push(`${relative(root,path)}: expected metadata in ${layoutPath}`);
  }
 }
}
const publicShareRoutes=[
 'src/app/study/curiosity/page.tsx',
 'src/app/explore/[experience]/page.tsx',
 'src/app/engineering/practice/[id]/page.tsx',
 'src/app/engineering/problem/page.tsx',
];
for(const path of publicShareRoutes){const source=await readFile(join(root,path),'utf8');if(!source.includes('publicPageMetadata('))failures.push(`${path}: public route needs canonical, description and share image metadata`);}
for(const path of await pages(artRoot)){
 const source=await readFile(path,'utf8'),key=relative(artRoot,path).replaceAll('\\','/');
 if(!/export\s+(?:const\s+metadata|async\s+function\s+generateMetadata)/.test(source))failures.push(`${key}: missing route metadata`);
 if(!publicArtExceptions.has(key)&&!source.includes('publicPageMetadata('))failures.push(`${key}: public Art Room route needs a canonical URL, description and share image`);
 if(publicArtExceptions.has(key)&&!source.includes('privatePageMetadata('))failures.push(`${key}: browser-local work must use private metadata`);
}
for(const path of privateRoutes.filter(path=>!path.startsWith('src/app/study/art/'))){const source=await readFile(join(root,path),'utf8');if(!source.includes('privatePageMetadata('))failures.push(`${path}: expected explicit no-index metadata`);}
const helper=await readFile(join(root,'src/lib/public-metadata.ts'),'utf8');
if(!/robots:\{index:false,follow:false,noarchive:true\}/.test(helper))failures.push('privatePageMetadata must prevent indexing, following and archiving');
const recruiter=await readFile(join(root,'src/app/recruiters/layout.tsx'),'utf8');
if(!/robots:\{index:false,follow:false,noarchive:true\}/.test(recruiter))failures.push('recruiter routes must inherit no-index metadata');
if(failures.length){console.error('Route metadata audit failed:\n'+failures.map(x=>`- ${x}`).join('\n'));process.exitCode=1;}
else console.log(`PASS: all ${allPages.length} app routes define page metadata or an explicit metadata layout; public Art Room and priority eAI/dAI routes have complete canonical/share metadata; browser-local and recruiter pages are excluded from indexing.`);
