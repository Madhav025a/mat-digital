import {createFileRoute} from '@tanstack/react-router';
import {seo} from '@/lib/seo';
import {IndustryPage} from '@/components/industry-page';
export const Route=createFileRoute('/environmental-consultants')({head:()=>seo('Environmental consulting websites','Turn your environmental expertise into more qualified enquiries with a clear, credible and conversion-focused website.'),component:Environmental});
function Environmental(){return <IndustryPage environmental/>}
