export default function Registrations({ registrations }) {
  return (
    <>
      <h2>Registrations</h2>
      <div className="scroll">
        <table>
          <thead>
            <tr>{['Name', 'Roll number', 'Email', 'Department', 'Event', 'Venue', 'Date'].map((h) => <th key={h}>{h}</th>)}</tr>
          </thead>
          <tbody>
            {registrations.map((r) => (
              <tr key={r._id}>
                <td>{r.studentName}</td><td>{r.rollNumber}</td><td>{r.email}</td><td>{r.department}</td>
                <td>{r.eventId?.title}</td><td>{r.eventId?.venue}</td>
                <td>{r.eventId && new Date(r.eventId.eventDate).toLocaleDateString('en-IN')}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {registrations.length === 0 && <p>No students registered yet.</p>}
    </>
  );
}
