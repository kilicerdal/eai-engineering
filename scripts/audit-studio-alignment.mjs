import {readFile} from 'node:fs/promises';

const [ledger,showcase,portfolio,labPage,homepage,mainShowcase,studyHome,resume,artCss,storyReader,readerTools,knowledgeCss,studyNavigation,engineeringCss] = await Promise.all([
  readFile('src/data/project-claim-ledger.json','utf8').then(JSON.parse),
  readFile('src/lib/main-showcase.ts','utf8'),
  readFile('src/lib/portfolio-projects.ts','utf8'),
  readFile('src/app/engineering/agent-reliability-lab/page.tsx','utf8'),
  readFile('src/app/HomePage.tsx','utf8'),
  readFile('src/components/engineering/HomeShowcaseSections.tsx','utf8'),
  readFile('src/app/study/page.tsx','utf8'),
  readFile('src/components/StudyResumeShortcut.tsx','utf8'),
  readFile('src/app/study/art/art-room.css','utf8'),
  readFile('src/components/knowledge/StoryReader.tsx','utf8'),
  readFile('src/components/knowledge/NobelReadingTools.tsx','utf8'),
  readFile('src/components/knowledge/knowledge.css','utf8'),
  readFile('src/components/StudyNavigation.tsx','utf8'),
  readFile('src/app/engineering/main-showcase.css','utf8'),
]);
const review=ledger.projects.find(project=>project.id==='agent-reliability');
const errors=[];
if(!review?.releaseObserved || review.caseVersion!==review.releaseObserved) errors.push('AI Reliability Lab case and observed release versions must match.');
if(!/^\d{4}-\d{2}-\d{2}$/.test(review?.reviewedOn??'')) errors.push('AI Reliability Lab release review needs an explicit YYYY-MM-DD date.');
if(!showcase.includes('reliabilityReview?.releaseObserved') || !showcase.includes('reliabilityReview?.reviewedOn')) errors.push('Homepage project card must read its release and review date from the claim ledger.');
if(!portfolio.includes('reliabilityReview?.releaseObserved')) errors.push('Engineering Studio project listing must read its release from the claim ledger.');
if(!labPage.includes('source.tag') || !labPage.includes('projectReview?.reviewedOn')) errors.push('AI Reliability Lab case page must read release and review date from current evidence records.');
if(!review?.previewVersion?.startsWith('V4.2.0 static showcase capture')) errors.push('AI Reliability Lab preview metadata must identify its V4.2.0 source capture.');
if(!labPage.includes('V4.2.0 viewer capture built from the tagged release') || !labPage.includes('opens on a V1 recorded investigation')) errors.push('The preview must distinguish the current V4.2 showcase from its V1 recorded investigation.');
if(!labPage.includes('THE LATEST RECORDED COHORT') || !labPage.includes('not a reliability guarantee')) errors.push('AI Reliability Lab needs a quick result summary with scope limitations.');
if(!/showcaseProjects\.slice\(0,\s*4\)/.test(mainShowcase)) errors.push('The Reliability Lab should be included in the homepage flagship cards.');
for(const path of ['/study/art','/study/nobel','/study#learning-rooms']) if(!homepage.includes(path)) errors.push(`eAI homepage is missing dAI route ${path}.`);
for(const term of ['Explore an idea','Work through a question','Prepare for an exam','Continue my work']) if(!studyHome.includes(term)) errors.push(`dAI first-step chooser is missing “${term}”.`);
if(!resume.includes('Start something new')) errors.push('Saved-work resume needs a visible start-fresh path.');
if(!artCss.includes('overflow-x:auto') || !artCss.includes('flex-wrap:nowrap')) errors.push('Art Room mobile navigation should stay in a horizontal scrollable row.');
if(!storyReader.includes('<NobelReadingTools') || !storyReader.includes('collection={s.collection}')) errors.push('Discovery and Nobel accounts must share the same reading controls.');
if(!/<NobelReadingTools\b[^>]*sections=\{contents\}/.test(storyReader)
  || !readerTools.includes('sections.map(section')
  || !readerTools.includes('[...sections].reverse().find(')
  || !readerTools.replace(/<\/?span>/g,'').includes('On this page · {sections.length} sections')) {
  errors.push('Story contents must be generated from the same section list as reading progress.');
}
if(!readerTools.includes("collection==='discoveries'?'/study/curiosity/discoveries':'/study/nobel'") || !readerTools.includes('collectionPath(collection)')) errors.push('Saved reading paths and cookie scope must match each collection route.');
if(!readerTools.includes('KnowledgeCollectionResume') || !readerTools.includes('dai-${collection}-reading-progress-v1')) errors.push('Collection resume must use per-collection local progress records.');
if(!knowledgeCss.includes(':focus-visible') || !knowledgeCss.includes('@media(max-width:760px)')) errors.push('Knowledge pages need explicit keyboard focus and phone layout rules.');
if(!studyNavigation.includes('aria-current={current(href)}') || !studyNavigation.includes('Skip to this page')) errors.push('Learning navigation must expose the current route and a skip-to-content link.');
if(!engineeringCss.includes(':focus-visible') || !engineeringCss.includes('prefers-reduced-motion')) errors.push('Engineering controls need visible keyboard focus and reduced-motion support.');
if(!mainShowcase.includes('Evidence, scope &amp; ownership') || !labPage.includes('not a reliability guarantee')) errors.push('Engineering evidence scope and uncertainty need visible explanation.');
if(!storyReader.includes('What remains uncertain?') || !storyReader.includes('Sources & further reading.')) errors.push('Knowledge studies need explicit uncertainty and source sections.');
if(errors.length){console.error(errors.map(error=>`FAIL: ${error}`).join('\n'));process.exitCode=1;}else console.log(`PASS: eAI/dAI entry paths, evidence scope, accessible navigation and shared discovery/Nobel reading continuity align with AI Reliability Lab ${review.releaseObserved}, reviewed ${review.reviewedOn}.`);
