import { useState } from 'react';
import { deleteEvent } from '../services/event.service.js';

export default function EventList({ events, refresh }) {
  const [search, setSearch] = useState('');
  const shown = events.filter((e) => e.title.toLowerCase().includes(search.toLowerCase()));

  const remove = async (id) => {
    if (!window.confirm('Delete this event and its registrations?')) return;
    try { await deleteEvent(id); refresh(); }
    catch (err) { window.alert(err.message); }
  };

  return (
    <section>
      <h2>All events</h2>
      <input placeholder="Search by title" value={search} onChange={(e) => setSearch(e.target.value)} />
      {shown.length === 0 && <p>No events found.</p>}
      {shown.map((e) => (
        <article key={e._id}>
          <h3>{e.title}</h3>
          <p>{e.description}</p>
          <p>{e.category} at {e.venue} on {new Date(e.eventDate).toLocaleDateString('en-IN')}. Capacity: {e.maxParticipants}</p>
          <button className="danger" onClick={() => remove(e._id)}>Delete</button>
        </article>
      ))}
    </section>
  );
}
