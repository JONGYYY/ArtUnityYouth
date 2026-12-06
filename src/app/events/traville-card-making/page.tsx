import TravilleClient from './TravilleClient';
import { EVENT_SESSIONS, upcomingSessions } from '../../../lib/eventDates';

export const dynamic = 'force-dynamic';

export default function Page() {
  return <TravilleClient dates={upcomingSessions(EVENT_SESSIONS.traville)} />;
}
