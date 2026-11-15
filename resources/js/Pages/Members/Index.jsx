import React, { useState } from 'react';
import { useForm, router } from '@inertiajs/react';

export default function Index({ members, filters }) {
    // State to track if we are editing a member or adding a new one
    const [editingMember, setEditingMember] = useState(null);

    // The form hook
    const { data, setData, post, put, processing, errors, reset } = useForm({
        name: '',
        phone: '',
        email: '',
        address: '',
        birthday: '',
        date_joined: new Date().toISOString().split('T')[0],
        status: 'active',
        is_first_timer: false,
    });

    // Handle form submission
    const submit = (e) => {
        e.preventDefault();
        
        if (editingMember) {
            // If we are editing, send a PUT request
            put(`/members/${editingMember.id}`, {
                onSuccess: () => {
                    reset();
                    setEditingMember(null);
                },
            });
        } else {
            // If adding new, send a POST request
            post('/members', {
                onSuccess: () => reset(),
            });
        }
    };

    // When user clicks "Edit" on a row
    const handleEditClick = (member) => {
        setEditingMember(member);
        setData({
            name: member.name,
            phone: member.phone || '',
            email: member.email || '',
            address: member.address || '',
            birthday: member.birthday || '',
            date_joined: member.date_joined,
            status: member.status,
            is_first_timer: member.is_first_timer,
        });
        // Scroll to top so they can see the form
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    // Cancel edit mode
    const handleCancelEdit = () => {
        setEditingMember(null);
        reset();
    };

    // Handle Search (Updates the URL)
    const handleSearch = (e) => {
        const value = e.target.value;
        router.get('/members', { search: value }, { preserveState: true, replace: true });
    };

    return (
        <div style={{ padding: '20px', fontFamily: 'sans-serif', maxWidth: '1200px', margin: '0 auto' }}>

            <div style={{ marginBottom: '20px', display: 'flex', gap: '15px', borderBottom: '2px solid #ccc', paddingBottom: '10px' }}>
            <a href="/members" style={{ fontWeight: 'bold', color: '#2563eb', textDecoration: 'none' }}>Members</a>
            <a href="/attendance" style={{ fontWeight: 'bold', color: '#2563eb', textDecoration: 'none' }}>Attendance</a>
            <a href="/finance" style={{ fontWeight: 'bold', color: '#2563eb', textDecoration: 'none' }}>Finance</a>
            </div>

            <h1 style={{ fontSize: '24px', fontWeight: 'bold', marginBottom: '20px' }}>Member Management</h1>

            {/* THE FORM */}
            <div style={{ background: editingMember ? '#fef3c7' : '#f3f4f6', padding: '20px', borderRadius: '8px', marginBottom: '40px', border: editingMember ? '1px solid #f59e0b' : 'none' }}>
                <h2 style={{ fontSize: '18px', fontWeight: 'bold', marginBottom: '15px' }}>
                    {editingMember ? `Editing: ${editingMember.name}` : 'Add New Member'}
                </h2>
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

                    <div style={{ gridColumn: 'span 2', display: 'flex', gap: '10px' }}>
                        <button type="submit" disabled={processing} style={{ background: editingMember ? '#f59e0b' : '#2563eb', color: 'white', padding: '10px 20px', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
                            {processing ? 'Saving...' : (editingMember ? 'Update Member' : 'Save Member')}
                        </button>
                        
                        {editingMember && (
                            <button type="button" onClick={handleCancelEdit} style={{ background: '#6b7280', color: 'white', padding: '10px 20px', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
                                Cancel Edit
                            </button>
                        )}
                    </div>
                </form>
            </div>

            {/* THE TABLE */}
            <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
                    <h2 style={{ fontSize: '18px', fontWeight: 'bold' }}>All Members ({members.length})</h2>
                    
                    {/* SEARCH BAR */}
                    <div style={{ position: 'relative', width: '300px' }}>
                        <input 
                            type="text" 
                            placeholder="Search by name, phone, or email..." 
                            defaultValue={filters.search || ''}
                            onChange={handleSearch}
                            style={{ padding: '8px', paddingRight: '30px', width: '100%', borderRadius: '4px', border: '1px solid #ccc' }}
                        />
                        
                        {/* CLEAR BUTTON - Only shows if there is a search term */}
                        {filters.search && (
                            <button
                                onClick={() => router.get('/members')} // Navigates back to base URL to clear search
                                style={{
                                    position: 'absolute',
                                    right: '8px',
                                    top: '50%',
                                    transform: 'translateY(-50%)',
                                    background: 'none',
                                    border: 'none',
                                    cursor: 'pointer',
                                    color: '#999',
                                    fontSize: '16px',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                }}
                                title="Clear Search"
                            >
                                ✕
                            </button>
                        )}
                    </div>
                </div>

                <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                    <thead>
                        <tr style={{ background: '#e5e7eb' }}>
                            <th style={{ padding: '10px', borderBottom: '1px solid #ccc' }}>Name</th>
                            <th style={{ padding: '10px', borderBottom: '1px solid #ccc' }}>Phone</th>
                            <th style={{ padding: '10px', borderBottom: '1px solid #ccc' }}>Email</th>
                            <th style={{ padding: '10px', borderBottom: '1px solid #ccc' }}>Status</th>
                            <th style={{ padding: '10px', borderBottom: '1px solid #ccc' }}>Date Joined</th>
                            <th style={{ padding: '10px', borderBottom: '1px solid #ccc' }}>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {members.length === 0 ? (
                            <tr>
                                <td colSpan="6" style={{ padding: '20px', textAlign: 'center', color: '#666' }}>No members found.</td>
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
                                    <td style={{ padding: '10px' }}>
                                        <button 
                                            onClick={() => handleEditClick(member)}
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