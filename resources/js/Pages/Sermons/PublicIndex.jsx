import React from 'react';

export default function PublicIndex({ sermons }) {
    return (
        <div style={{ padding: '40px', fontFamily: 'sans-serif', maxWidth: '1000px', margin: '0 auto', background: '#f9fafb', minHeight: '100vh' }}>
            
            {/* HEADER */}
            <div style={{ textAlign: 'center', marginBottom: '50px' }}>
                <h1 style={{ fontSize: '36px', fontWeight: 'bold', color: '#1f2937' }}>Sermons & Bible Study Notes</h1>
                <p style={{ color: '#6b7280', fontSize: '18px', marginTop: '10px' }}>Catch up on past messages and download study materials.</p>
            </div>

            {sermons.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '50px', background: 'white', borderRadius: '8px', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }}>
                    <p style={{ color: '#6b7280', fontSize: '18px' }}>No sermons or notes available yet. Please check back later!</p>
                </div>
            ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                    {sermons.map((sermon) => (
                        <div key={sermon.id} style={{ background: 'white', borderRadius: '8px', padding: '25px', boxShadow: '0 4px 6px rgba(0,0,0,0.05)', borderLeft: sermon.file_type === 'audio' ? '5px solid #2563eb' : '5px solid #db2777' }}>
                            
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '15px' }}>
                                <div>
                                    <h2 style={{ fontSize: '22px', fontWeight: 'bold', color: '#1f2937', marginBottom: '5px' }}>{sermon.title}</h2>
                                    <p style={{ color: '#4b5563', fontSize: '16px', marginBottom: '5px' }}>By {sermon.speaker}</p>
                                    <p style={{ color: '#9ca3af', fontSize: '14px' }}>📅 {sermon.sermon_date}</p>
                                </div>
                                
                                <span style={{ 
                                    padding: '6px 12px', 
                                    borderRadius: '20px', 
                                    fontSize: '13px',
                                    fontWeight: 'bold',
                                    background: sermon.file_type === 'audio' ? '#dbeafe' : '#fce7f3',
                                    color: sermon.file_type === 'audio' ? '#1e40af' : '#9d174d'
                                }}>
                                    {sermon.file_type === 'audio' ? '🎧 Audio Sermon' : '📄 Document'}
                                </span>
                            </div>

                            {sermon.description && (
                                <p style={{ color: '#6b7280', marginTop: '15px', marginBottom: '15px', lineHeight: '1.6' }}>{sermon.description}</p>
                            )}

                            <div style={{ marginTop: '20px' }}>
                                {sermon.file_type === 'audio' ? (
                                    <audio controls style={{ width: '100%' }}>
                                        <source src={`/storage/${sermon.file_path}`} type="audio/mpeg" />
                                        Your browser does not support the audio element.
                                    </audio>
                                ) : (
                                    <a 
                                        href={`/storage/${sermon.file_path}`} 
                                        download
                                        style={{ display: 'inline-block', background: '#2563eb', color: 'white', padding: '10px 20px', borderRadius: '6px', textDecoration: 'none', fontWeight: 'bold' }}
                                    >
                                        ⬇ Download Document
                                    </a>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}