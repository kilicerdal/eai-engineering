import {practiceCoverage} from '@/lib/practice-lab-coverage';import CoverageView from '@/components/practice-lab/CoverageView';import {publicPageMetadata} from '@/lib/public-metadata';
export const metadata=publicPageMetadata('/engineering/practice/coverage','Practice Coverage Review | eAI','Review the scope, balance and limits of authored engineering practice tracks. Coverage summaries are editorial checks, not claims of certification or exhaustive exam coverage.');
export default function Page(){return <CoverageView tracks={practiceCoverage()}/>}
