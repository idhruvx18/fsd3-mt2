import { useEffect, useState } from 'react';
import Navbar from './components/Navbar.jsx';
import RegistrationForm from './components/RegistrationForm.jsx';
import Dashboard from './pages/Dashboard.jsx';
import Events from './pages/Events.jsx';
import Registrations from './pages/Registrations.jsx';
import { getEvents } from './services/event.service.js';
import { getRegistrations } from './services/registration.service.js';

// Shown in the footer of every page
const STUDENT = { name: 'Dhruv Sharma', roll: '2500320100459' };

export default function App() {
  const [page, setPage] = useState('Dashboard');
  const [events, setEvents] = useState([]);
  const [registrations, setRegistrations] = useState([]);
  const [error, setError] = useState('');

  const refresh = async () => {
    try {
      const [e, r] = await Promise.all([getEvents(), getRegistrations()]);
      setEvents(e);
      setRegistrations(r);
      setError('');
    } catch (err) {
      setError(`Could not load data: ${err.message}`);
    }
  };
  useEffect(() => { refresh(); }, []);

  return (
    <>
      <Navbar page={page} setPage={setPage} />
      <main>
        {error && <p className="error">{error}</p>}
        {page === 'Dashboard' && <Dashboard events={events} registrations={registrations} />}
        {page === 'Manage Events' && <Events events={events} refresh={refresh} />}
        {page === 'Student Registration' && <RegistrationForm events={events} refresh={refresh} />}
        {page === 'View Registrations' && <Registrations registrations={registrations} />}
      </main>
      <footer>{STUDENT.name}, Roll No. {STUDENT.roll}</footer>
    </>
  );
}
