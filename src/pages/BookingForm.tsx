import { Link } from 'react-router-dom';

function BookingForm() {
    return (
        <div style={{ padding: '0 2rem', flex: 1, display: 'flex', flexDirection: 'column', gap: '2rem', alignItems: 'center' }}>
            <section className="glass-panel animate-fade-in" style={{ padding: '2rem', width: '100%', maxWidth: '800px', marginTop: '1rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                    <h2>Book Multi-Purpose Room</h2>
                    <Link to="/" className="btn btn-secondary">Back to Dashboard</Link>
                </div>

                <form style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                            <label style={{ fontWeight: 500, fontSize: '0.875rem' }}>Requested Room</label>
                            <select defaultValue="" required>
                                <option value="" disabled>Select a room...</option>
                                <option value="grand">Grand Hall</option>
                                <option value="seminar">Seminar Room B</option>
                                <option value="305">Room 305</option>
                            </select>
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                            <label style={{ fontWeight: 500, fontSize: '0.875rem' }}>Date</label>
                            <input type="date" required />
                        </div>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                            <label style={{ fontWeight: 500, fontSize: '0.875rem' }}>From Time</label>
                            <input type="time" required />
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                            <label style={{ fontWeight: 500, fontSize: '0.875rem' }}>To Time</label>
                            <input type="time" required />
                        </div>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                        <label style={{ fontWeight: 500, fontSize: '0.875rem' }}>Purpose of Use / Event Type</label>
                        <input type="text" placeholder="e.g. Annual Department Seminar" required />
                    </div>

                    <hr style={{ border: 0, borderTop: '1px solid var(--color-border)', margin: '1rem 0' }} />
                    <h3 style={{ fontSize: '1.125rem' }}>Event Manager Details</h3>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                            <label style={{ fontWeight: 500, fontSize: '0.875rem' }}>Name</label>
                            <input type="text" placeholder="Full Name" required />
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                            <label style={{ fontWeight: 500, fontSize: '0.875rem' }}>Job Title</label>
                            <input type="text" placeholder="e.g. Associate Professor" required />
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                            <label style={{ fontWeight: 500, fontSize: '0.875rem' }}>Mobile Number</label>
                            <input type="tel" placeholder="01X XXXX XXXX" required />
                        </div>
                    </div>

                    <hr style={{ border: 0, borderTop: '1px solid var(--color-border)', margin: '1rem 0' }} />
                    <h3 style={{ fontSize: '1.125rem' }}>Technical Requirements</h3>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}>
                            <input type="checkbox" style={{ width: '1.2rem', height: '1.2rem', accentColor: 'var(--color-primary)' }} />
                            <span>Mobile Microphones</span>
                        </label>
                        <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}>
                            <input type="checkbox" style={{ width: '1.2rem', height: '1.2rem', accentColor: 'var(--color-primary)' }} />
                            <span>Laptop</span>
                        </label>
                        <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}>
                            <input type="checkbox" style={{ width: '1.2rem', height: '1.2rem', accentColor: 'var(--color-primary)' }} />
                            <span>Video Conference</span>
                        </label>
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '1rem' }}>
                        <button type="submit" className="btn btn-primary" style={{ padding: '0.75rem 2rem', fontSize: '1rem' }}>
                            Submit Request
                        </button>
                    </div>
                </form>
            </section>
        </div>
    );
}

export default BookingForm;
