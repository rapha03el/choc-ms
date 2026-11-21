import React from 'react';
import { useForm, router } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';

export default function Index({ users }) {
    const { data, setData, post, processing, errors, reset } = useForm({
        name: '',
        email: '',
        password: '',
        role: 'secretary',
    });

    const submit = (e) => {
        e.preventDefault();
        post('/admin/users', {
            onSuccess: () => reset(),
        });
    };

    const toggleActive = (userId) => {
        if (confirm('Are you sure you want to change this user\'s status?')) {
            router.put(`/admin/users/${userId}/toggle`, {}, {
                preserveScroll: true,
        });
        }
    };

    return (
        <AuthenticatedLayout>
            <div style={{ padding: '20px', fontFamily: 'sans-serif', maxWidth: '1200px', margin: '0 auto' }}>
                <h1 style={{ fontSize: '24px', fontWeight: 'bold', marginBottom: '20px' }}>User Management</h1>

                {/* THE FORM */}
                <div style={{ background: '#f3f4f6', padding: '20px', borderRadius: '8px', marginBottom: '40px' }}>
                    <h2 style={{ fontSize: '18px', fontWeight: 'bold', marginBottom: '15px' }}>Create New User</h2>
                    <form onSubmit={submit} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
                        
                        <div>
                            <label>Full Name *</label>
                            <input type="text" value={data.name} onChange={e => setData('name', e.target.value)} style={{ width: '100%', padding: '8px' }} />
                            {errors.name && <div style={{ color: 'red', fontSize: '12px' }}>{errors.name}</div>}
                        </div>

                        <div>
                            <label>Email Address *</label>
                            <input type="email" value={data.email} onChange={e => setData('email', e.target.value)} style={{ width: '100%', padding: '8px' }} />
                            {errors.email && <div style={{ color: 'red', fontSize: '12px' }}>{errors.email}</div>}
                        </div>

                        <div>
                            <label>Password *</label>
                            <input type="password" value={data.password} onChange={e => setData('password', e.target.value)} style={{ width: '100%', padding: '8px' }} />
                            {errors.password && <div style={{ color: 'red', fontSize: '12px' }}>{errors.password}</div>}
                        </div>

                        <div>
                            <label>Role *</label>
                            <select value={data.role} onChange={e => setData('role', e.target.value)} style={{ width: '100%', padding: '8px' }}>
                                <option value="secretary">Secretary</option>
                                <option value="finance">Finance Team</option>
                                <option value="pastor">Pastor</option>
                                <option value="admin">Admin</option>
                            </select>
                        </div>

                        <div style={{ gridColumn: 'span 2' }}>
                            <button type="submit" disabled={processing} style={{ background: '#2563eb', color: 'white', padding: '10px 20px', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
                                {processing ? 'Creating...' : 'Create User'}
                            </button>
                        </div>
                    </form>
                </div>

                {/* THE TABLE */}
                <div>
                    <h2 style={{ fontSize: '18px', fontWeight: 'bold', marginBottom: '15px' }}>System Users</h2>
                    <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                        <thead>
                            <tr style={{ background: '#e5e7eb' }}>
                                <th style={{ padding: '10px', borderBottom: '1px solid #ccc' }}>Name</th>
                                <th style={{ padding: '10px', borderBottom: '1px solid #ccc' }}>Email</th>
                                <th style={{ padding: '10px', borderBottom: '1px solid #ccc' }}>Role</th>
                                <th style={{ padding: '10px', borderBottom: '1px solid #ccc' }}>Status</th>
                                <th style={{ padding: '10px', borderBottom: '1px solid #ccc' }}>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {users.map((user) => (
                                <tr key={user.id} style={{ borderBottom: '1px solid #eee', opacity: user.is_active ? 1 : 0.5 }}>
                                    <td style={{ padding: '10px', fontWeight: 'bold' }}>{user.name}</td>
                                    <td style={{ padding: '10px' }}>{user.email}</td>
                                    <td style={{ padding: '10px', textTransform: 'capitalize' }}>{user.role}</td>
                                    <td style={{ padding: '10px' }}>
                                        <span style={{ 
                                            padding: '4px 8px', 
                                            borderRadius: '4px', 
                                            fontSize: '12px',
                                            background: user.is_active ? '#dcfce7' : '#fee2e2',
                                            color: user.is_active ? '#166534' : '#991b1b'
                                        }}>
                                            {user.is_active ? 'Active' : 'Inactive'}
                                        </span>
                                    </td>
                                    <td style={{ padding: '10px' }}>
                                        <button 
                                            onClick={() => toggleActive(user.id)}
                                            style={{ background: user.is_active ? '#f59e0b' : '#10b981', color: 'white', padding: '5px 10px', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '12px' }}
                                        >
                                            {user.is_active ? 'Deactivate' : 'Activate'}
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}