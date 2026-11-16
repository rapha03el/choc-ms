import React, { useState } from 'react';
import { useForm } from '@inertiajs/react';

export default function Index({ sermons }) {
    const [editingSermon, setEditingSermon] = useState(null);

    const { data, setData, post, put, processing, errors, reset } = useForm({
        title: '',
        speaker: '',
        sermon_date: '',
        description: '',
        file: null,
    });

    const submit = (e) => {
        e.preventDefault();
        
        if (editingSermon) {
            // When editing, we only update text fields (no file re-upload needed)
            put(`/admin/sermons/${editingSermon.id}`, {
                onSuccess: () => {
                    reset();
                    setEditingSermon(null);
                },
            });
        } else {
            post('/admin/sermons', {
    forceFormData: true,
    onSuccess: () => reset(),
});
        }
    };

    const handleEditClick = (sermon) => {
        setEditingSermon(sermon);
        setData({
            title: sermon.title,
            speaker: sermon.speaker,
            sermon_date: sermon.sermon_date,
            description: sermon.description || '',
            file: null, // Reset file
        });
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handleCancelEdit = () => {
        setEditingSermon(null);
        reset();
    };

    return (
        <div style={{ padding: '20px', fontFamily: 'sans-serif', maxWidth: '1200px', margin: '0 auto' }}>
            {/* NAVIGATION */}
            <div style={{ marginBottom: '20px', display: 'flex', gap: '15px', borderBottom: '2px solid #ccc', paddingBottom: '10px' }}>
                <a href="/members" style={{ fontWeight: 'bold', color: '#2563eb', textDecoration: 'none' }}>Members</a>
                <a href="/attendance" style={{ fontWeight: 'bold', color: '#2563eb', textDecoration: 'none' }}>Attendance</a>
                <a href="/finance" style={{ fontWeight: 'bold', color: '#2563eb', textDecoration: 'none' }}>Finance</a>
                <a href="/admin/events" style={{ fontWeight: 'bold', color: '#2563eb', textDecoration: 'none' }}>Manage Events</a>
                <a href="/admin/sermons" style={{ fontWeight: 'bold', color: '#2563eb', textDecoration: 'none' }}>Manage Sermons</a>
            </div>

            <h1 style={{ fontSize: '24px', fontWeight: 'bold', marginBottom: '20px' }}>Manage Sermons & Notes</h1>

            {/* THE FORM */}
            <div style={{ background: editingSermon ? '#fef3c7' : '#f3f4f6', padding: '20px', borderRadius: '8px', marginBottom: '40px', border: editingSermon ? '1px solid #f59e0b' : 'none' }}>
                <h2 style={{ fontSize: '18px', fontWeight: 'bold', marginBottom: '15px' }}>
                    {editingSermon ? `Editing: ${editingSermon.title}` : 'Upload New Sermon / Note'}
                </h2>
                <form onSubmit={submit} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
                    
                    <div>
                        <label>Title *</label>
                        <input type="text" value={data.title} onChange={e => setData('title', e.target.value)} style={{ width: '100%', padding: '8px' }} />
                        {errors.title && <div style={{ color: 'red', fontSize: '12px' }}>{errors.title}</div>}
                    </div>

                    <div>
                        <label>Speaker / Author *</label>
                        <input type="text" value={data.speaker} onChange={e => setData('speaker', e.target.value)} style={{ width: '100%', padding: '8px' }} />
                        {errors.speaker && <div style={{ color: 'red', fontSize: '12px' }}>{errors.speaker}</div>}
                    </div>

                    <div>
                        <label>Date *</label>
                        <input type="date" value={data.sermon_date} onChange={e => setData('sermon_date', e.target.value)} style={{ width: '100%', padding: '8px' }} />
                        {errors.sermon_date && <div style={{ color: 'red', fontSize: '12px' }}>{errors.sermon_date}</div>}
                    </div>

                    <div>
                        <label>Description</label>
                        <input type="text" value={data.description} onChange={e => setData('description', e.target.value)} style={{ width: '100%', padding: '8px' }} />
                    </div>

                    {/* Only show the file upload if we are NOT editing */}
                    {!editingSermon && (
                        <div style={{ gridColumn: 'span 2' }}>
                            <label>Upload File (MP3 Audio or PDF Document) *</label>
                            <input 
                                type="file" 
                                accept=".mp3,.pdf"
                                onChange={e => setData('file', e.target.files[0])} 
                                style={{ width: '100%', padding: '8px', background: 'white', border: '1px solid #ccc', borderRadius: '4px' }} 
                            />
                            {data.file && (
                                <p style={{ fontSize: '12px', color: '#555' }}>
                                    Selected file: {data.file.name} (
                                    {(data.file.size / (1024 * 1024)).toFixed(2)} MB)
                                </p>
                            )}
                            {errors.file && <div style={{ color: 'red', fontSize: '12px' }}>{errors.file}</div>}
                        </div>
                    )}

                    <div style={{ gridColumn: 'span 2', display: 'flex', gap: '10px' }}>
                        <button type="submit" disabled={processing} style={{ background: editingSermon ? '#f59e0b' : '#2563eb', color: 'white', padding: '10px 20px', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
                            {processing ? 'Saving...' : (editingSermon ? 'Update Details' : 'Upload Sermon')}
                        </button>
                        
                        {editingSermon && (
                            <button type="button" onClick={handleCancelEdit} style={{ background: '#6b7280', color: 'white', padding: '10px 20px', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
                                Cancel Edit
                            </button>
                        )}
                    </div>
                </form>
            </div>

            {/* THE TABLE */}
            <div>
                <h2 style={{ fontSize: '18px', fontWeight: 'bold', marginBottom: '15px' }}>Sermon Library</h2>
                <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                    <thead>
                        <tr style={{ background: '#e5e7eb' }}>
                            <th style={{ padding: '10px', borderBottom: '1px solid #ccc' }}>Date</th>
                            <th style={{ padding: '10px', borderBottom: '1px solid #ccc' }}>Title</th>
                            <th style={{ padding: '10px', borderBottom: '1px solid #ccc' }}>Speaker</th>
                            <th style={{ padding: '10px', borderBottom: '1px solid #ccc' }}>Type</th>
                            <th style={{ padding: '10px', borderBottom: '1px solid #ccc' }}>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {sermons.length === 0 ? (
                            <tr>
                                <td colSpan="5" style={{ padding: '20px', textAlign: 'center', color: '#666' }}>No sermons uploaded yet.</td>
                            </tr>
                        ) : (
                            sermons.map((sermon) => (
                                <tr key={sermon.id} style={{ borderBottom: '1px solid #eee' }}>
                                    <td style={{ padding: '10px' }}>{sermon.sermon_date}</td>
                                    <td style={{ padding: '10px', fontWeight: 'bold' }}>{sermon.title}</td>
                                    <td style={{ padding: '10px' }}>{sermon.speaker}</td>
                                    <td style={{ padding: '10px' }}>
                                        <span style={{ 
                                            padding: '4px 8px', 
                                            borderRadius: '4px', 
                                            fontSize: '12px',
                                            background: sermon.file_type === 'audio' ? '#dbeafe' : '#fce7f3',
                                            color: sermon.file_type === 'audio' ? '#1e40af' : '#9d174d'
                                        }}>
                                            {sermon.file_type === 'audio' ? '🎧 Audio' : '📄 Document'}
                                        </span>
                                    </td>
                                    <td style={{ padding: '10px' }}>
                                        <button 
                                            onClick={() => handleEditClick(sermon)}
                                            style={{ background: '#3b82f6', color: 'white', padding: '5px 10px', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '12px' }}
                                        >
                                            Edit
                                        </button>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}