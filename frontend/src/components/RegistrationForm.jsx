import { useState } from 'react';
import { addRegistration } from '../services/registration.service.js';

const EMPTY = { studentName: '', rollNumber: '', email: '', department: '', eventId: '' };
const FIELDS = [['studentName', 'Student name'], ['rollNumber', 'Roll number'], ['email', 'Email'], ['department', 'Department']];

export default function RegistrationForm({ events, refresh }) {
  const [form, setForm] = useState(EMPTY);
  const [message, setMessage] = useState('');
  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    try {
      await addRegistration(form);
      setForm(EMPTY);
      setMessage('Student registered');
      refresh();
    } catch (err) { setMessage(err.message); }
  };

  return (
    <form onSubmit={submit}>
      <h2>Register a student</h2>
      {FIELDS.map(([name, label]) => (
        <label key={name}>{label}
          <input name={name} type={name === 'email' ? 'email' : 'text'} value={form[name]} onChange={change} required />
        </label>
      ))}
      <label>Event
        <select name="eventId" value={form.eventId} onChange={change} required>
          <option value="">Select an event</option>
          {events.map((e) => <option key={e._id} value={e._id}>{e.title}</option>)}
        </select>
      </label>
      <button>Register student</button>
      {message && <p role="status">{message}</p>}
    </form>
  );
}
