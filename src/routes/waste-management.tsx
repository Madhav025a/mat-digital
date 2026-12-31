import {createFileRoute} from '@tanstack/react-router';
import {seo} from '@/lib/seo';
import {IndustryPage} from '@/components/industry-page';
export const Route=createFileRoute('/waste-management')({head:()=>seo('Waste management websites','Websites for dumpster rental, skip hire, junk removal, commercial waste and recycling businesses. Turn service interest into more quote requests.'),component:Waste});
function Waste(){return <IndustryPage/>}
