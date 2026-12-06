import RaphaelHouseClient from './RaphaelHouseClient';
import { EVENT_SESSIONS, upcomingSessions } from '../../../lib/eventDates';

export const dynamic = 'force-dynamic';

export default function Page() {
  return <RaphaelHouseClient dates={upcomingSessions(EVENT_SESSIONS.raphael)} />;
}
