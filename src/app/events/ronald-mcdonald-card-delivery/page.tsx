import RonaldMcDonaldClient from './RonaldMcDonaldClient';
import { getUpcomingRmhDates } from '../../../lib/rmhDates';

// Rendered per request so the dates roll forward on their own.
export const dynamic = 'force-dynamic';

export default function RonaldMcDonaldCardDeliveryPage() {
  return <RonaldMcDonaldClient dates={getUpcomingRmhDates(3)} />;
}
