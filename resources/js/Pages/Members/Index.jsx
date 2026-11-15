import React from 'react';
import { useForm } from '@inertiajs/react';

export default function Index({ members }) {
    const { data, setData, post, processing, errors, reset } = useForm({
        name: '',
        phone: '',
        email: '',
        address: '',
        birthday: '',
        date_joined: new Date().toISOString().split('T')[0],
        status: 'active',
        is_first_timer: false,
    });

    const submit = (e) => {
        e.preventDefault();
        post('/members', {
            onSuccess: () => reset(),
        });
    };

    return (
        <div style={{ padding: '20px', fontFamily: 'sans-serif', maxWidth: '1200px', margin: '0 auto' }}>
            <h1 style={{ fontSize: '24px', fontWeight: 'bold', marginBottom: '20px' }}>Member Management</h1>

            <div style={{ background: '#f3f4f6', padding: '20px', borderRadius: '8px', marginBottom: '40px' }}>
                <h2 style={{ fontSize: '18px', fontWeight: 'bold', marginBottom: '15px' }}>Add New Member</h2>
                <form onSubmit={submit} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
                    
                    <div>
                        <label>Full Name *</label>
                        <input type="text" value={data.name} onChange={e => setData('name', e.target.value)} style={{ width: '100%', padding: '8px' }} />
                        {errors.name && <div style={{ color: 'red', fontSize: '12px' }}>{errors.name}</div>}
                    </div>

                    <div>
                        <label>Phone Number</label>
                        <input type="text" value={data.phone} onChange={e => setData('phone', e.target.value)} style={{ width: '100%', padding: '8px' }} />
                    </div>

                    <div>
                        <label>Email Address</label>
                        <input type="email" value={data.email} onChange={e => setData('email', e.target.value)} style={{ width: '100%', padding: '8px' }} />
                        {errors.email && <div style={{ color: 'red', fontSize: '12px' }}>{errors.email}</div>}
                    </div>

                    <div>
                        <label>Date Joined *</label>
                        <input type="date" value={data.date_joined} onChange={e => setData('date_joined', e.target.value)} style={{ width: '100%', padding: '8px' }} />
                    </div>

                    <div>
                        <label>Birthday</label>
                        <input type="date" value={data.birthday} onChange={e => setData('birthday', e.target.value)} style={{ width: '100%', padding: '8px' }} />
                    </div>

                    <div>
                        <label>Status</label>
                        <select value={data.status} onChange={e => setData('status', e.target.value)} style={{ width: '100%', padding: '8px' }}>
                            <option value="active">Active</option>
                            <option value="inactive">Inactive</option>
                            <option value="visitor">Visitor</option>
                        </select>
                    </div>

                    <div style={{ gridColumn: 'span 2' }}>
                        <label>Address</label>
                        <textarea value={data.address} onChange={e => setData('address', e.target.value)} style={{ width: '100%', padding: '8px' }} rows="2"></textarea>
                    </div>

                    <div style={{ gridColumn: 'span 2', display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <input type="checkbox" checked={data.is_first_timer} onChange={e => setData('is_first_timer', e.target.checked)} />
                        <label>Is this person a First Timer?</label>
                    </div>

                    <div style={{ gridColumn: 'span 2' }}>
                        <button type="submit" disabled={processing} style={{ background: '#2563eb', color: 'white', padding: '10px 20px', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
                            {processing ? 'Saving...' : 'Save Member'}
                        </button>
                    </div>
                </form>
            </div>

            <div>
                <h2 style={{ fontSize: '18px', fontWeight: 'bold', marginBottom: '15px' }}>All Members ({members.length})</h2>
                <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                    <thead>
                        <tr style={{ background: '#e5e7eb' }}>
                            <th style={{ padding: '10px', borderBottom: '1px solid #ccc' }}>Name</th>
                            <th style={{ padding: '10px', borderBottom: '1px solid #ccc' }}>Phone</th>
                            <th style={{ padding: '10px', borderBottom: '1px solid #ccc' }}>Email</th>
                            <th style={{ padding: '10px', borderBottom: '1px solid #ccc' }}>Status</th>
                            <th style={{ padding: '10px', borderBottom: '1px solid #ccc' }}>Date Joined</th>
                        </tr>
                    </thead>
                    <tbody>
                        {members.length === 0 ? (
                            <tr>
                                <td colSpan="5" style={{ padding: '20px', textAlign: 'center', color: '#666' }}>No members found. Add one above!</td>
                            </tr>
                        ) : (
                            members.map((member) => (
                                <tr key={member.id} style={{ borderBottom: '1px solid #eee' }}>
                                    <td style={{ padding: '10px' }}>{member.name}</td>
                                    <td style={{ padding: '10px' }}>{member.phone || '-'}</td>
                                    <td style={{ padding: '10px' }}>{member.email || '-'}</td>
                                    <td style={{ padding: '10px' }}>
                                        <span style={{ 
                                            padding: '4px 8px', 
                                            borderRadius: '4px', 
                                            fontSize: '12px',
                                            background: member.status === 'active' ? '#dcfce7' : member.status === 'visitor' ? '#fef08a' : '#fee2e2',
                                            color: member.status === 'active' ? '#166534' : member.status === 'visitor' ? '#854d0e' : '#991b1b'
                                        }}>
                                            {member.status}
                                        </span>
                                    </td>
                                    <td style={{ padding: '10px' }}>{member.date_joined}</td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}