function AdminDashboard() {
    return (
        <div style={{ padding: '0 2rem', flex: 1, display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            <section className="glass-panel animate-fade-in" style={{ padding: '2rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                    <h2>Admin Dashboard</h2>
                    <div style={{ display: 'flex', gap: '1rem' }}>
                        <button className="btn btn-secondary">Weekly View</button>
                        <button className="btn btn-secondary">Monthly View</button>
                        <button className="btn btn-primary">Advanced Search</button>
                    </div>
                </div>

                {/* Calendar Grid Representation */}
                <div style={{ display: 'grid', gridTemplateColumns: '80px repeat(5, 1fr)', gap: '4px', background: 'var(--color-border)', padding: '1px', borderRadius: 'var(--radius-md)' }}>
                    {/* Header */}
                    <div style={{ background: 'var(--color-surface)', padding: '0.5rem', textAlign: 'center', fontWeight: 'bold' }}>Time</div>
                    <div style={{ background: 'var(--color-surface)', padding: '0.5rem', textAlign: 'center', fontWeight: 'bold' }}>Sunday</div>
                    <div style={{ background: 'var(--color-surface)', padding: '0.5rem', textAlign: 'center', fontWeight: 'bold' }}>Monday</div>
                    <div style={{ background: 'var(--color-surface)', padding: '0.5rem', textAlign: 'center', fontWeight: 'bold' }}>Tuesday</div>
                    <div style={{ background: 'var(--color-surface)', padding: '0.5rem', textAlign: 'center', fontWeight: 'bold' }}>Wednesday</div>
                    <div style={{ background: 'var(--color-surface)', padding: '0.5rem', textAlign: 'center', fontWeight: 'bold' }}>Thursday</div>

                    {/* Row 1 */}
                    <div style={{ background: 'var(--color-surface)', padding: '1rem 0.5rem', textAlign: 'center' }}>08:00 AM</div>
                    <div style={{ background: 'var(--color-surface)', padding: '0.5rem' }}></div>
                    <div style={{ background: '#3b82f640', color: '#60a5fa', padding: '0.5rem', border: '1px solid #3b82f6', borderRadius: '4px' }}>
                        <strong>Hall A</strong><br /><small>Fixed Lecture</small>
                    </div>
                    <div style={{ background: 'var(--color-surface)', padding: '0.5rem' }}></div>
                    <div style={{ background: 'var(--color-surface)', padding: '0.5rem' }}></div>
                    <div style={{ background: '#22c55e40', color: '#4ade80', padding: '0.5rem', border: '1px solid #22c55e', borderRadius: '4px' }}>
                        <strong>Grand Hall</strong><br /><small>Multi-Purpose</small>
                    </div>

                    {/* Row 2 */}
                    <div style={{ background: 'var(--color-surface)', padding: '1rem 0.5rem', textAlign: 'center' }}>10:00 AM</div>
                    <div style={{ background: '#eab30840', color: '#facc15', padding: '0.5rem', border: '1px solid #eab308', borderRadius: '4px' }}>
                        <strong>Room 305</strong><br /><small>Exceptional</small>
                    </div>
                    <div style={{ background: 'var(--color-surface)', padding: '0.5rem' }}></div>
                    <div style={{ background: 'var(--color-surface)', padding: '0.5rem' }}></div>
                    <div style={{ background: '#3b82f640', color: '#60a5fa', padding: '0.5rem', border: '1px solid #3b82f6', borderRadius: '4px' }}>
                        <strong>Room 102</strong><br /><small>Fixed Lecture</small>
                    </div>
                    <div style={{ background: 'var(--color-surface)', padding: '0.5rem' }}></div>
                </div>
            </section>
        </div>
    );
}

export default AdminDashboard;
