import React, { useState } from 'react';
import { useForm, router } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';

export default function Index({ users }) {
    const [editingUser, setEditingUser] = useState(null);

    const { data, setData, post, put, processing, errors, reset } = useForm({
        name: '',
        email: '',
        password: '',
        role: 'secretary',
    });

    const submit = (e) => {
        e.preventDefault();
        
        if (editingUser) {
            put(`/admin/users/${editingUser.id}`, {
                onSuccess: () => {
                    reset();
                    setEditingUser(null);
                },
            });
        } else {
            post('/admin/users', {
                onSuccess: () => reset(),
            });
        }
    };

    const handleEditClick = (user) => {
        setEditingUser(user);
        setData({
            name: user.name,
            email: user.email,
            password: '', // Leave blank so we don't overwrite unless typed
            role: user.role,
        });
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handleCancelEdit = () => {
        setEditingUser(null);
        reset();
    };

    const toggleActive = (userId) => {
        if (confirm('Are you sure you want to change this user\'s status?')) {
            router.put(`/admin/users/${userId}/toggle`, {}, { preserveScroll: true });
        }
    };

    const inputStyle = "w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm text-gray-800 focus:bg-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 outline-none";
    const labelStyle = "block text-sm font-semibold text-gray-600 mb-1.5";

    return (
        <AuthenticatedLayout>
            <div className="max-w-7xl mx-auto space-y-6">
                <h1 className="text-4xl font-bold text-gray-800">User Management</h1>

                {/* THE FORM */}
                <div className={`p-6 rounded-xl shadow-sm border ${editingUser ? 'bg-amber-50 border-amber-200' : 'bg-white border-gray-100'}`}>
                    <h2 className="text-lg font-bold text-gray-800 mb-4 border-b border-gray-100 pb-2">
                        {editingUser ? `Editing: ${editingUser.name}` : 'Create New User'}
                    </h2>
                    <form onSubmit={submit} className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        
                        <div>
                            <label className={labelStyle}>Full Name *</label>
                            <input type="text" value={data.name} onChange={e => setData('name', e.target.value)} className={inputStyle} placeholder="e.g. Jane Doe" />
                            {errors.name && <div className="text-red-500 text-xs mt-1">{errors.name}</div>}
                        </div>

                        <div>
                            <label className={labelStyle}>Email Address *</label>
                            <input type="email" value={data.email} onChange={e => setData('email', e.target.value)} className={inputStyle} placeholder="e.g. jane@church.com" />
                            {errors.email && <div className="text-red-500 text-xs mt-1">{errors.email}</div>}
                        </div>

                        <div>
                            <label className={labelStyle}>Password {editingUser ? '(Leave blank to keep current)' : '*'}</label>
                            <input type="password" value={data.password} onChange={e => setData('password', e.target.value)} className={inputStyle} placeholder="Min. 8 characters" />
                            {errors.password && <div className="text-red-500 text-xs mt-1">{errors.password}</div>}
                        </div>

                        <div>
                            <label className={labelStyle}>Role *</label>
                            <select value={data.role} onChange={e => setData('role', e.target.value)} className={inputStyle}>
                                <option value="secretary">Secretary</option>
                                <option value="finance">Finance Team</option>
                                <option value="pastor">Pastor</option>
                                <option value="admin">Admin</option>
                            </select>
                        </div>

                        <div className="md:col-span-2 mt-2 flex gap-3">
                            <button type="submit" disabled={processing} className={`px-6 py-2.5 text-white font-semibold rounded-lg shadow-sm transition-all duration-200 ${editingUser ? 'bg-amber-500 hover:bg-amber-600' : 'bg-[#23366f] hover:bg-blue-800'}`}>
                                {processing ? 'Saving...' : (editingUser ? 'Update User' : 'Create User')}
                            </button>
                            
                            {editingUser && (
                                <button type="button" onClick={handleCancelEdit} className="bg-white border border-gray-300 text-gray-700 hover:bg-gray-50 px-6 py-2.5 rounded-lg transition-colors font-semibold shadow-sm">
                                    Cancel Edit
                                </button>
                            )}
                        </div>
                    </form>
                </div>

                {/* THE TABLE */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                    <div className="p-6 border-b border-gray-100 bg-gray-50/50">
                        <h2 className="text-lg font-bold text-gray-800">System Users ({users.total})</h2>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="bg-gray-50 text-gray-500 text-xs uppercase tracking-wider border-b border-gray-200">
                                    <th className="p-4 font-semibold">Name</th>
                                    <th className="p-4 font-semibold">Email</th>
                                    <th className="p-4 font-semibold">Role</th>
                                    <th className="p-4 font-semibold">Status</th>
                                    <th className="p-4 font-semibold text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {users.data.length === 0 ? (
                                    <tr>
                                        <td colSpan="5" className="p-8 text-center text-gray-500">No users found.</td>
                                    </tr>
                                ) : (
                                    users.data.map((user) => (
                                        <tr key={user.id} className={`hover:bg-gray-50 transition-colors ${!user.is_active ? 'opacity-60 bg-gray-50' : ''}`}>
                                            <td className="p-4 font-bold text-gray-800">{user.name}</td>
                                            <td className="p-4 text-sm text-gray-600">{user.email}</td>
                                            <td className="p-4 text-sm text-gray-600 capitalize">{user.role}</td>
                                            <td className="p-4">
                                                <span className={`px-2 py-1 rounded text-xs font-bold uppercase tracking-wide ${
                                                    user.is_active ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                                                }`}>
                                                    {user.is_active ? 'Active' : 'Inactive'}
                                                </span>
                                            </td>
                                            <td className="p-4 text-right space-x-2">
                                                <button 
                                                    onClick={() => handleEditClick(user)}
                                                    className="bg-blue-50 text-blue-600 hover:bg-blue-100 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors"
                                                >
                                                    Edit
                                                </button>
                                                <button 
                                                    onClick={() => toggleActive(user.id)}
                                                    className={`inline-flex items-center px-3 py-1.5 border rounded-lg text-sm font-semibold transition-colors shadow-sm ${
                                                        user.is_active 
                                                        ? 'border-amber-200 text-amber-700 bg-white hover:bg-amber-50' 
                                                        : 'border-emerald-200 text-emerald-700 bg-white hover:bg-emerald-50'
                                                    }`}
                                                >
                                                    {user.is_active ? 'Deactivate' : 'Activate'}
                                                </button>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>

                    {/* PAGINATION LINKS */}
                    <div className="p-4 border-t border-gray-100 bg-gray-50 flex items-center justify-between">
                        <div className="text-sm text-gray-500">
                            Showing <span className="font-bold text-gray-800">{users.from || 0}</span> to <span className="font-bold text-gray-800">{users.to || 0}</span> of <span className="font-bold text-gray-800">{users.total}</span> results
                        </div>
                        
                        <div className="flex gap-1">
                            {users.links.map((link, index) => (
                                <button
                                    key={index}
                                    onClick={() => {
                                        if (link.url) {
                                            router.get(link.url, {}, { preserveState: true, preserveScroll: true });
                                        }
                                    }}
                                    disabled={!link.url}
                                    dangerouslySetInnerHTML={{ __html: link.label }}
                                    className={`px-3 py-1.5 text-sm font-medium rounded-lg transition-colors ${
                                        link.active 
                                            ? 'bg-[#23366f] text-white shadow-sm' 
                                            : link.url 
                                                ? 'bg-white border border-gray-200 text-gray-600 hover:bg-gray-100' 
                                                : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                                    }`}
                                />
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}