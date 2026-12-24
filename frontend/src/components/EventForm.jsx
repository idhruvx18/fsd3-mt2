import { useState } from 'react';
import { addEvent } from '../services/event.service.js';

const EMPTY = { title: '', description: '', category: 'Workshop', venue: '', eventDate: '', maxParticipants: '' };

export default function EventForm({ refresh }) {
  const [form, setForm] = useState(EMPTY);
  const [message, setMessage] = useState('');
  const field = (name) => ({
    name, id: name, required: true, value: form[name],
    onChange: (e) => setForm({ ...form, [name]: e.target.value }),
  });

  const submit = async (e) => {
    e.preventDefault();
    try {
      await addEvent(form);
      setForm(EMPTY);
      setMessage('Event added');
      refresh();
    } catch (err) { setMessage(err.message); }
  };

  return (
    <form onSubmit={submit}>
      <h2>Add event</h2>
      <label>Title<input {...field('title')} /></label>
      <label>Description<textarea {...field('description')} /></label>
      <label>Category
        <select {...field('category')}>
          {['Workshop', 'Seminar', 'Hackathon', 'Competition'].map((c) => <option key={c}>{c}</option>)}
        </select>
      </label>
      <label>Venue<input {...field('venue')} /></label>
      <label>Date<input type="date" {...field('eventDate')} /></label>
      <label>Maximum participants<input type="number" min="1" {...field('maxParticipants')} /></label>
      <button>Add event</button>
      {message && <p role="status">{message}</p>}
    </form>
  );
}
