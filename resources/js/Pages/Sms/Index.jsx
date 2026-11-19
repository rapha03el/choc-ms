import React, { useState } from 'react';
import { useForm, router } from '@inertiajs/react';

export default function Index({ members, logs, filters }) {
    const [selectedMembers, setSelectedMembers] = useState([]);
    const [selectAll, setSelectAll] = useState(false);

    const { data, setData, post, processing, errors, reset } = useForm({
        message: '',
        recipient_ids: [],
    });

    // Handle checking/unchecking a single member
    const handleCheckboxChange = (id) => {
        const updatedSelection = selectedMembers.includes(id)
            ? selectedMembers.filter(memberId => memberId !== id)
            : [...selectedMembers, id];
        
        setSelectedMembers(updatedSelection);
        setData('recipient_ids', updatedSelection);
        setSelectAll(updatedSelection.length === members.length);
    };

    // Handle "Select All" checkbox
    const handleSelectAll = () => {
        if (selectAll) {
            setSelectedMembers([]);
            setData('recipient_ids', []);
            setSelectAll(false);
        } else {
            const allIds = members.map(m => m.id);
            setSelectedMembers(allIds);
            setData('recipient_ids', allIds);
            setSelectAll(true);
        }
    };

    const submit = (e) => {
        e.preventDefault();
        post('/admin/sms', {
            onSuccess: () => {
                reset('message');
                setSelectedMembers([]);
                setSelectAll(false);
            },
        });
    };

    return (
        <div style={{ padding: '20px', fontFamily: 'sans-serif', maxWidth: '1200px', margin: '0 auto' }}>
            {/* NAVIGATION */}
            <div style={{ marginBottom: '20px', display: 'flex', gap: '15px', borderBottom: '2px solid #ccc', paddingBottom: '10px' }}>
                <a href="/members" style={{ fontWeight: 'bold', color: '#2563eb', textDecoration: 'none' }}>Members</a>
                <a href="/attendance" style={{ fontWeight: 'bold', color: '#2563eb', textDecoration: 'none' }}>Attendance</a>
                <a href="/finance" style={{ fontWeight: 'bold', color: '#2563eb', textDecoration: 'none' }}>Finance</a>
                <a href="/admin/events" style={{ fontWeight: 'bold', color: '#2563eb', textDecoration: 'none' }}>Events</a>
                <a href="/admin/sermons" style={{ fontWeight: 'bold', color: '#2563eb', textDecoration: 'none' }}>Sermons</a>
                <a href="/admin/sms" style={{ fontWeight: 'bold', color: '#2563eb', textDecoration: 'none' }}>SMS</a>
            </div>

            <h1 style={{ fontSize: '24px', fontWeight: 'bold', marginBottom: '20px' }}>Send SMS Messages</h1>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px' }}>
                
                {/* LEFT SIDE: FORM */}
                <div style={{ background: '#f3f4f6', padding: '20px', borderRadius: '8px' }}>
                    <h2 style={{ fontSize: '18px', fontWeight: 'bold', marginBottom: '15px' }}>Compose Message</h2>
                    
                    <form onSubmit={submit}>
                        <div style={{ marginBottom: '15px' }}>
                            <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>Message</label>
                            <textarea 
                                value={data.message} 
                                onChange={e => setData('message', e.target.value)} 
                                style={{ width: '100%', padding: '10px', borderRadius: '4px', border: '1px solid #ccc' }} 
                                rows="4"
                                maxLength="160"
                                placeholder="Type your message here..."
                            ></textarea>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '5px', fontSize: '12px' }}>
                                <span style={{ color: errors.message ? 'red' : '#666' }}>{errors.message}</span>
                                <span style={{ color: data.message.length > 140 ? 'red' : '#666' }}>{data.message.length}/160 characters</span>
                            </div>
                        </div>

                        <div style={{ marginBottom: '15px', fontSize: '14px', color: '#4b5563' }}>
                            <strong>{selectedMembers.length}</strong> recipients selected.
                        </div>

                        <button 
                            type="submit" 
                            disabled={processing || selectedMembers.length === 0 || !data.message} 
                            style={{ background: '#2563eb', color: 'white', padding: '12px 20px', border: 'none', borderRadius: '4px', cursor: (processing || selectedMembers.length === 0 || !data.message) ? 'not-allowed' : 'pointer', width: '100%', fontWeight: 'bold', opacity: (processing || selectedMembers.length === 0 || !data.message) ? 0.5 : 1 }}
                        >
                            {processing ? 'Sending...' : `Send SMS to ${selectedMembers.length} Members`}
                        </button>
                    </form>
                </div>

                {/* RIGHT SIDE: MEMBER SELECTION */}
                <div style={{ background: '#f3f4f6', padding: '20px', borderRadius: '8px', maxHeight: '500px', display: 'flex', flexDirection: 'column' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
                        <h2 style={{ fontSize: '18px', fontWeight: 'bold' }}>Select Recipients</h2>
                        <label style={{ display: 'flex', alignItems: 'center', gap: '5px', cursor: 'pointer', fontSize: '14px', fontWeight: 'bold' }}>
                            <input type="checkbox" checked={selectAll} onChange={handleSelectAll} />
                            Select All
                        </label>
                    </div>

                    <div style={{ overflowY: 'auto', flex: '1', background: 'white', borderRadius: '4px', border: '1px solid #ccc' }}>
                        {members.length === 0 ? (
                            <p style={{ padding: '20px', textAlign: 'center', color: '#666' }}>No active members with phone numbers found.</p>
                        ) : (
                            members.map(member => (
                                <label key={member.id} style={{ display: 'flex', alignItems: 'center', padding: '10px', borderBottom: '1px solid #eee', cursor: 'pointer' }}>
                                    <input 
                                        type="checkbox" 
                                        checked={selectedMembers.includes(member.id)}
                                        onChange={() => handleCheckboxChange(member.id)}
                                        style={{ marginRight: '10px' }}
                                    />
                                    <div>
                                        <div style={{ fontWeight: 'bold', fontSize: '14px' }}>{member.name}</div>
                                        <div style={{ fontSize: '12px', color: '#666' }}>{member.phone}</div>
                                    </div>
                                </label>
                            ))
                        )}
                    </div>
                </div>
            </div>

            {/* SMS HISTORY LOGS */}

           {/* SMS HISTORY LOGS */}
            <div style={{ marginTop: '40px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
                    <h2 style={{ fontSize: '18px', fontWeight: 'bold' }}>Recent SMS Logs</h2>
                    
                    <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                        <label style={{ fontSize: '14px', color: '#4b5563' }}>Filter by Date:</label>
                        <input 
                            type="date" 
                            defaultValue={filters.filter_date || ''}
                            onChange={(e) => {
                                router.get('/admin/sms', { filter_date: e.target.value }, { preserveState: true, replace: true });
                            }}
                            style={{ padding: '6px', borderRadius: '4px', border: '1px solid #ccc' }}
                        />
                        {filters.filter_date && (
                            <button 
                                onClick={() => router.get('/admin/sms', {}, { preserveState: true, replace: true })}
                                style={{ background: '#6b7280', color: 'white', padding: '6px 12px', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '12px' }}
                            >
                                Clear
                            </button>
                        )}
                    </div>
                </div>

                <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                    <thead>
                        <tr style={{ background: '#e5e7eb' }}>
                            <th style={{ padding: '10px', borderBottom: '1px solid #ccc' }}>Date</th>
                            <th style={{ padding: '10px', borderBottom: '1px solid #ccc' }}>Recipient Phone</th>
                            <th style={{ padding: '10px', borderBottom: '1px solid #ccc' }}>Message</th>
                            <th style={{ padding: '10px', borderBottom: '1px solid #ccc' }}>Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        {logs.length === 0 ? (
                            <tr>
                                <td colSpan="4" style={{ padding: '20px', textAlign: 'center', color: '#666' }}>No SMS messages sent yet.</td>
                            </tr>
                        ) : (
                            logs.map((log) => (
                                <tr key={log.id} style={{ borderBottom: '1px solid #eee' }}>
                                    <td style={{ padding: '10px', fontSize: '14px' }}>{new Date(log.created_at).toLocaleString()}</td>
                                    <td style={{ padding: '10px', fontSize: '14px' }}>{log.recipient_phone}</td>
                                    <td style={{ padding: '10px', fontSize: '14px', maxWidth: '300px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{log.message}</td>
                                    <td style={{ padding: '10px' }}>
                                        <span style={{ background: '#dcfce7', color: '#166534', padding: '4px 8px', borderRadius: '4px', fontSize: '12px', fontWeight: 'bold' }}>
                                            {log.status.toUpperCase()}
                                        </span>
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