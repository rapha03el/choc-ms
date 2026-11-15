import React, { useState } from 'react';
import { useForm } from '@inertiajs/react';

export default function Index({ attendances }) {
    const [editingRecord, setEditingRecord] = useState(null);

    const { data, setData, post, put, processing, errors, reset } = useForm({
        date: new Date().toISOString().split('T')[0],
        adults_count: '',
        children_count: '',
    });

    const submit = (e) => {
        e.preventDefault();
        
        if (editingRecord) {
            put(`/attendance/${editingRecord.id}`, {
                onSuccess: () => {
                    reset();
                    setEditingRecord(null);
                },
            });
        } else {
            post('/attendance', {
                onSuccess: () => reset('adults_count', 'children_count'),
            });
        }
    };

    const handleEditClick = (record) => {
        setEditingRecord(record);
        setData({
            date: record.date,
            adults_count: record.adults_count,
            children_count: record.children_count,
        });
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handleCancelEdit = () => {
        setEditingRecord(null);
        reset();
    };

    // Total is now just Adults + Children
    const previewTotal = (parseInt(data.adults_count) || 0) + (parseInt(data.children_count) || 0);

    return (
        <div style={{ padding: '20px', fontFamily: 'sans-serif', maxWidth: '1200px', margin: '0 auto' }}>
            {/* NAVIGATION */}
            <div style={{ marginBottom: '20px', display: 'flex', gap: '15px', borderBottom: '2px solid #ccc', paddingBottom: '10px' }}>
                <a href="/members" style={{ fontWeight: 'bold', color: '#2563eb', textDecoration: 'none' }}>Members</a>
                <a href="/attendance" style={{ fontWeight: 'bold', color: '#2563eb', textDecoration: 'none' }}>Attendance</a>
                <a href="/finance" style={{ fontWeight: 'bold', color: '#2563eb', textDecoration: 'none' }}>Finance</a>
            </div>

            <h1 style={{ fontSize: '24px', fontWeight: 'bold', marginBottom: '20px' }}>Attendance Management</h1>

            {/* THE FORM */}
            <div style={{ background: editingRecord ? '#fef3c7' : '#f3f4f6', padding: '20px', borderRadius: '8px', marginBottom: '40px', border: editingRecord ? '1px solid #f59e0b' : 'none' }}>
                <h2 style={{ fontSize: '18px', fontWeight: 'bold', marginBottom: '15px' }}>
                    {editingRecord ? `Editing Attendance for: ${editingRecord.date}` : 'Record Sunday Attendance'}
                </h2>
                <form onSubmit={submit} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '15px' }}>
                    
                    <div>
                        <label>Date (Sunday) *</label>
                        <input type="date" value={data.date} onChange={e => setData('date', e.target.value)} style={{ width: '100%', padding: '8px' }} />
                        {errors.date && <div style={{ color: 'red', fontSize: '12px' }}>{errors.date}</div>}
                    </div>

                    <div>
                        <label>Adults *</label>
                        <input type="number" value={data.adults_count} onChange={e => setData('adults_count', e.target.value)} style={{ width: '100%', padding: '8px' }} />
                        {errors.adults_count && <div style={{ color: 'red', fontSize: '12px' }}>{errors.adults_count}</div>}
                    </div>

                    <div>
                        <label>Children *</label>
                        <input type="number" value={data.children_count} onChange={e => setData('children_count', e.target.value)} style={{ width: '100%', padding: '8px' }} />
                        {errors.children_count && <div style={{ color: 'red', fontSize: '12px' }}>{errors.children_count}</div>}
                    </div>

                    <div style={{ gridColumn: 'span 3', display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '10px' }}>
                        <div style={{ fontSize: '18px', fontWeight: 'bold' }}>
                            Total Count: <span style={{ color: '#2563eb' }}>{previewTotal}</span>
                        </div>
                        
                        <div style={{ display: 'flex', gap: '10px' }}>
                            <button type="submit" disabled={processing} style={{ background: editingRecord ? '#f59e0b' : '#2563eb', color: 'white', padding: '10px 20px', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
                                {processing ? 'Saving...' : (editingRecord ? 'Update Attendance' : 'Save Attendance')}
                            </button>
                            
                            {editingRecord && (
                                <button type="button" onClick={handleCancelEdit} style={{ background: '#6b7280', color: 'white', padding: '10px 20px', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
                                    Cancel Edit
                                </button>
                            )}
                        </div>
                    </div>
                </form>
            </div>

            {/* THE TABLE */}
            <div>
                <h2 style={{ fontSize: '18px', fontWeight: 'bold', marginBottom: '15px' }}>Attendance History</h2>
                <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                    <thead>
                        <tr style={{ background: '#e5e7eb' }}>
                            <th style={{ padding: '10px', borderBottom: '1px solid #ccc' }}>Date</th>
                            <th style={{ padding: '10px', borderBottom: '1px solid #ccc' }}>Adults</th>
                            <th style={{ padding: '10px', borderBottom: '1px solid #ccc' }}>Children</th>
                            <th style={{ padding: '10px', borderBottom: '1px solid #ccc' }}>Total</th>
                            <th style={{ padding: '10px', borderBottom: '1px solid #ccc' }}>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {attendances.length === 0 ? (
                            <tr>
                                <td colSpan="5" style={{ padding: '20px', textAlign: 'center', color: '#666' }}>No attendance records yet.</td>
                            </tr>
                        ) : (
                            attendances.map((record) => (
                                <tr key={record.id} style={{ borderBottom: '1px solid #eee' }}>
                                    <td style={{ padding: '10px' }}>{record.date}</td>
                                    <td style={{ padding: '10px' }}>{record.adults_count}</td>
                                    <td style={{ padding: '10px' }}>{record.children_count}</td>
                                    <td style={{ padding: '10px', fontWeight: 'bold' }}>{record.total_count}</td>
                                    <td style={{ padding: '10px' }}>
                                        <button 
                                            onClick={() => handleEditClick(record)}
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