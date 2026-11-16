import React from 'react';
import { useForm } from '@inertiajs/react';

export default function Index({ events }) {
    const { data, setData, post, processing, errors, reset } = useForm({
        title: '',
        event_date: '',
        event_time: '',
        location: '',
        description: '',
        poster: null,
    });

    const submit = (e) => {
        e.preventDefault();
        post('/admin/events', {
            onSuccess: () => reset(),
        });
    };

    return (
        <div style={{ padding: '20px', fontFamily: 'sans-serif', maxWidth: '1200px', margin: '0 auto' }}>
            {/* NAVIGATION */}
            <div style={{ marginBottom: '20px', display: 'flex', gap: '15px', borderBottom: '2px solid #ccc', paddingBottom: '10px' }}>
                <a href="/members" style={{ fontWeight: 'bold', color: '#2563eb', textDecoration: 'none' }}>Members</a>
                <a href="/attendance" style={{ fontWeight: 'bold', color: '#2563eb', textDecoration: 'none' }}>Attendance</a>
                <a href="/finance" style={{ fontWeight: 'bold', color: '#2563eb', textDecoration: 'none' }}>Finance</a>
                <a href="/admin/events" style={{ fontWeight: 'bold', color: '#2563eb', textDecoration: 'none' }}>Manage Events</a>
                <a href="/events" target="_blank" style={{ fontWeight: 'bold', color: '#16a34a', textDecoration: 'none' }}>View Public Page ↗</a>
            </div>

            <h1 style={{ fontSize: '24px', fontWeight: 'bold', marginBottom: '20px' }}>Manage Events</h1>

            {/* THE FORM */}
            <div style={{ background: '#f3f4f6', padding: '20px', borderRadius: '8px', marginBottom: '40px' }}>
                <h2 style={{ fontSize: '18px', fontWeight: 'bold', marginBottom: '15px' }}>Create New Event</h2>
                <form onSubmit={submit} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
                    
                    <div>
                        <label>Event Title *</label>
                        <input type="text" value={data.title} onChange={e => setData('title', e.target.value)} style={{ width: '100%', padding: '8px' }} />
                        {errors.title && <div style={{ color: 'red', fontSize: '12px' }}>{errors.title}</div>}
                    </div>

                    <div>
                        <label>Location *</label>
                        <input type="text" value={data.location} onChange={e => setData('location', e.target.value)} style={{ width: '100%', padding: '8px' }} />
                        {errors.location && <div style={{ color: 'red', fontSize: '12px' }}>{errors.location}</div>}
                    </div>

                    <div>
                        <label>Date *</label>
                        <input type="date" value={data.event_date} onChange={e => setData('event_date', e.target.value)} style={{ width: '100%', padding: '8px' }} />
                        {errors.event_date && <div style={{ color: 'red', fontSize: '12px' }}>{errors.event_date}</div>}
                    </div>

                    <div>
                        <label>Time *</label>
                        <input type="time" value={data.event_time} onChange={e => setData('event_time', e.target.value)} style={{ width: '100%', padding: '8px' }} />
                        {errors.event_time && <div style={{ color: 'red', fontSize: '12px' }}>{errors.event_time}</div>}
                    </div>

                    <div style={{ gridColumn: 'span 2' }}>
                        <label>Description *</label>
                        <textarea value={data.description} onChange={e => setData('description', e.target.value)} style={{ width: '100%', padding: '8px' }} rows="3"></textarea>
                        {errors.description && <div style={{ color: 'red', fontSize: '12px' }}>{errors.description}</div>}
                    </div>

                    <div style={{ gridColumn: 'span 2' }}>
                        <label>E-Poster Image (Max 5MB)</label>
                        <input 
                            type="file" 
                            accept="image/*"
                            onChange={e => setData('poster', e.target.files[0])} 
                            style={{ width: '100%', padding: '8px', background: 'white', border: '1px solid #ccc', borderRadius: '4px' }} 
                        />
                        {errors.poster && <div style={{ color: 'red', fontSize: '12px' }}>{errors.poster}</div>}
                    </div>

                    <div style={{ gridColumn: 'span 2' }}>
                        <button type="submit" disabled={processing} style={{ background: '#2563eb', color: 'white', padding: '10px 20px', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
                            {processing ? 'Uploading...' : 'Create Event'}
                        </button>
                    </div>
                </form>
            </div>

            {/* THE TABLE */}
            <div>
                <h2 style={{ fontSize: '18px', fontWeight: 'bold', marginBottom: '15px' }}>Upcoming Events</h2>
                <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                    <thead>
                        <tr style={{ background: '#e5e7eb' }}>
                            <th style={{ padding: '10px', borderBottom: '1px solid #ccc' }}>Poster</th>
                            <th style={{ padding: '10px', borderBottom: '1px solid #ccc' }}>Title</th>
                            <th style={{ padding: '10px', borderBottom: '1px solid #ccc' }}>Date & Time</th>
                            <th style={{ padding: '10px', borderBottom: '1px solid #ccc' }}>Location</th>
                        </tr>
                    </thead>
                    <tbody>
                        {events.length === 0 ? (
                            <tr>
                                <td colSpan="4" style={{ padding: '20px', textAlign: 'center', color: '#666' }}>No events created yet.</td>
                            </tr>
                        ) : (
                            events.map((event) => (
                                <tr key={event.id} style={{ borderBottom: '1px solid #eee' }}>
                                    <td style={{ padding: '10px' }}>
                                        {event.poster_path ? (
                                            <img src={`/storage/${event.poster_path}`} alt="Poster" style={{ width: '50px', height: '50px', objectFit: 'cover', borderRadius: '4px' }} />
                                        ) : (
                                            <div style={{ width: '50px', height: '50px', background: '#e5e7eb', borderRadius: '4px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '10px', color: '#999' }}>No Image</div>
                                        )}
                                    </td>
                                    <td style={{ padding: '10px', fontWeight: 'bold' }}>{event.title}</td>
                                    <td style={{ padding: '10px' }}>{event.event_date} at {event.event_time}</td>
                                    <td style={{ padding: '10px' }}>{event.location}</td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}