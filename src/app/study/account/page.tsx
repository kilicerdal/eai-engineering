import StudyNavigation from "@/components/StudyNavigation";
import StudyAccount from "@/components/StudyAccount";
import {privatePageMetadata} from '@/lib/public-metadata';
export const metadata=privatePageMetadata('Your Account | dAI Learning Studio','Manage your dAI account settings and saved learning connections. Do not share this private account route.');
export default function AccountPage(){return <><StudyNavigation/><main className="studio-account-page"><StudyAccount/></main></>;}
