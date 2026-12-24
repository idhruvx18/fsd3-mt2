export default function Dashboard({ events, registrations }) {
  return (
    <>
      <h1>Dashboard</h1>
      <div className="stats">
        <div><b>{events.length}</b>Total events</div>
        <div><b>{registrations.length}</b>Total registrations</div>
      </div>
    </>
  );
}
