import { Link } from 'react-router-dom';

function Dashboard() {
    return (
        <div style={{ padding: '0 2rem', flex: 1, display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            <section className="glass-panel animate-fade-in" style={{ padding: '2rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <h2>My Dashboard</h2>
                    <Link to="/book" className="btn btn-primary">Book Multi-Purpose Room</Link>
                </div>

                <div style={{ marginTop: '2rem' }}>
                    <h3 style={{ marginBottom: '1rem', color: 'var(--color-text-muted)' }}>My Recent Requests</h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', padding: '1rem', background: 'var(--color-surface)', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border)' }}>
                            <div>
                                <strong>Grand Hall</strong> - Seminar Event
                                <p style={{ color: 'var(--color-text-muted)', fontSize: '0.875rem', marginTop: '0.25rem' }}>Tomorrow, 10:00 AM - 2:00 PM</p>
                            </div>
                            <span className="badge badge-success" style={{ alignSelf: 'center' }}>Approved</span>
                        </div>

                        <div style={{ display: 'flex', justifyContent: 'space-between', padding: '1rem', background: 'var(--color-surface)', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border)' }}>
                            <div>
                                <strong>Room 305</strong> - Training Session
                                <p style={{ color: 'var(--color-text-muted)', fontSize: '0.875rem', marginTop: '0.25rem' }}>Apr 20, 1:00 PM - 3:00 PM</p>
                            </div>
                            <span className="badge badge-warning" style={{ alignSelf: 'center' }}>Pending</span>
                        </div>

                        <div style={{ display: 'flex', justifyContent: 'space-between', padding: '1rem', background: 'var(--color-surface)', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border)' }}>
                            <div>
                                <strong>Hall A</strong> - Offline Lecture
                                <p style={{ color: 'var(--color-text-muted)', fontSize: '0.875rem', marginTop: '0.25rem' }}>Apr 22, 9:00 AM - 11:00 AM</p>
                                <p style={{ color: 'var(--color-danger)', fontSize: '0.875rem', marginTop: '0.25rem' }}>Reason: Occupied by fixed schedule. Suggest Room C.</p>
                            </div>
                            <span className="badge badge-danger" style={{ alignSelf: 'center' }}>Rejected</span>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}

export default Dashboard;
