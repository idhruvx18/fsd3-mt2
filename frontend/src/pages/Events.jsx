import EventForm from '../components/EventForm.jsx';
import EventList from '../components/EventList.jsx';

export default function Events({ events, refresh }) {
  return (
    <div className="columns">
      <EventForm refresh={refresh} />
      <EventList events={events} refresh={refresh} />
    </div>
  );
}
