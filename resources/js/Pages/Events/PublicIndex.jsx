import React, { useState } from 'react';

export default function PublicIndex({ events }) {
    // State to handle the popup modal
    const [selectedEvent, setSelectedEvent] = useState(null);

    // Split the events: First one is featured, the rest are thumbnails
    const featuredEvent = events.length > 0 ? events[0] : null;
    const otherEvents = events.length > 1 ? events.slice(1) : [];

    // Helper function to format the date nicely
    const formatDate = (dateString) => {
        const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
        return new Date(dateString).toLocaleDateString(undefined, options);
    };

    return (
        <div style={{ padding: '40px', fontFamily: 'sans-serif', maxWidth: '1200px', margin: '0 auto', background: '#f9fafb', minHeight: '100vh' }}>
            
            {/* HEADER */}
            <div style={{ textAlign: 'center', marginBottom: '50px' }}>
                <h1 style={{ fontSize: '36px', fontWeight: 'bold', color: '#1f2937' }}>Upcoming Church Events</h1>
                <p style={{ color: '#6b7280', fontSize: '18px', marginTop: '10px' }}>Join us for fellowship, worship, and community.</p>
            </div>

            {events.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '50px', background: 'white', borderRadius: '8px', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }}>
                    <p style={{ color: '#6b7280', fontSize: '18px' }}>No upcoming events at the moment. Please check back later!</p>
                </div>
            ) : (
                <>
                    {/* FEATURED EVENT (The big one at the top) */}
                    {featuredEvent && (
                        <div 
                            onClick={() => setSelectedEvent(featuredEvent)}
                            style={{ 
                                display: 'flex', 
                                background: 'white', 
                                borderRadius: '12px', 
                                overflow: 'hidden', 
                                boxShadow: '0 10px 25px rgba(0,0,0,0.1)', 
                                marginBottom: '50px',
                                cursor: 'pointer'
                            }}
                        >
                            {/* Featured Image (Left side) */}
                            <div style={{ flex: '1', minHeight: '400px', background: '#e5e7eb' }}>
                                {featuredEvent.poster_path ? (
                                    <img src={`/storage/${featuredEvent.poster_path}`} alt={featuredEvent.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                ) : (
                                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', color: '#9ca3af' }}>No Poster Uploaded</div>
                                )}
                            </div>
                            
                            {/* Featured Details (Right side) */}
                            <div style={{ flex: '1', padding: '50px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                                <span style={{ color: '#2563eb', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '1px', fontSize: '14px', marginBottom: '10px' }}>Featured Event</span>
                                <h2 style={{ fontSize: '36px', fontWeight: 'bold', color: '#1f2937', marginBottom: '20px' }}>{featuredEvent.title}</h2>
                                <p style={{ color: '#4b5563', fontSize: '18px', marginBottom: '10px' }}>📅 {formatDate(featuredEvent.event_date)}</p>
                                <p style={{ color: '#4b5563', fontSize: '18px', marginBottom: '10px' }}>⏰ {featuredEvent.event_time}</p>
                                <p style={{ color: '#4b5563', fontSize: '18px', marginBottom: '30px' }}>📍 {featuredEvent.location}</p>
                                <p style={{ color: '#6b7280', fontSize: '16px', lineHeight: '1.6' }}>{featuredEvent.description}</p>
                            </div>
                        </div>
                    )}

                    {/* OTHER EVENTS (The grid of thumbnails) */}
                    {otherEvents.length > 0 && (
                        <>
                            <h3 style={{ fontSize: '24px', fontWeight: 'bold', color: '#1f2937', marginBottom: '20px' }}>More Upcoming Events</h3>
                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '20px' }}>
                                {otherEvents.map((event) => (
                                    <div 
                                        key={event.id} 
                                        onClick={() => setSelectedEvent(event)}
                                        style={{ 
                                            background: 'white', 
                                            borderRadius: '8px', 
                                            overflow: 'hidden', 
                                            boxShadow: '0 4px 6px rgba(0,0,0,0.05)',
                                            cursor: 'pointer',
                                            transition: 'transform 0.2s',
                                        }}
                                    >
                                        {/* Thumbnail Image */}
                                        <div style={{ height: '180px', background: '#e5e7eb' }}>
                                            {event.poster_path ? (
                                                <img src={`/storage/${event.poster_path}`} alt={event.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                            ) : (
                                                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', color: '#9ca3af' }}>No Image</div>
                                            )}
                                        </div>
                                        
                                        {/* Card Details */}
                                        <div style={{ padding: '20px' }}>
                                            <h4 style={{ fontSize: '18px', fontWeight: 'bold', color: '#1f2937', marginBottom: '8px' }}>{event.title}</h4>
                                            <p style={{ color: '#6b7280', fontSize: '14px', marginBottom: '5px' }}>📅 {event.event_date}</p>
                                            <p style={{ color: '#6b7280', fontSize: '14px' }}>📍 {event.location}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </>
                    )}
                </>
            )}

            {/* THE POPUP MODAL (When you click an event) */}
            {selectedEvent && (
                <div 
                    onClick={() => setSelectedEvent(null)} // Click outside to close
                    style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.8)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, padding: '20px' }}
                >
                    <div 
                        onClick={e => e.stopPropagation()} // Prevents clicking inside the modal from closing it
                        style={{ background: 'white', borderRadius: '12px', maxWidth: '800px', width: '100%', maxHeight: '90vh', overflowY: 'auto', display: 'flex', flexDirection: 'column' }}
                    >
                        {/* Close Button */}
                        <button 
                            onClick={() => setSelectedEvent(null)}
                            style={{ alignSelf: 'flex-end', margin: '15px', background: '#f3f4f6', border: 'none', borderRadius: '50%', width: '35px', height: '35px', cursor: 'pointer', fontSize: '18px', fontWeight: 'bold' }}
                        >
                            ✕
                        </button>

                        {/* Full Image */}
                        {selectedEvent.poster_path && (
                            <img src={`/storage/${selectedEvent.poster_path}`} alt={selectedEvent.title} style={{ width: '100%', maxHeight: '50vh', objectFit: 'contain', background: '#f3f4f6' }} />
                        )}

                        {/* Details */}
                        <div style={{ padding: '30px' }}>
                            <h2 style={{ fontSize: '28px', fontWeight: 'bold', color: '#1f2937', marginBottom: '15px' }}>{selectedEvent.title}</h2>
                            
                            <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap', marginBottom: '20px', color: '#4b5563' }}>
                                <span style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>📅 {formatDate(selectedEvent.event_date)}</span>
                                <span style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>⏰ {selectedEvent.event_time}</span>
                                <span style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>📍 {selectedEvent.location}</span>
                            </div>
                            
                            <p style={{ color: '#6b7280', lineHeight: '1.8', fontSize: '16px' }}>{selectedEvent.description}</p>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}