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
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                    <h2 className="text-lg font-bold text-gray-800 mb-4 border-b border-gray-100 pb-2">Create New User</h2>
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
                            <label className={labelStyle}>Password *</label>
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

                        <div className="md:col-span-2 mt-2">
                            <button type="submit" disabled={processing} className="bg-[#23366f] hover:bg-blue-800 text-white px-6 py-2.5 rounded-lg font-semibold shadow-sm transition-all duration-200">
                                {processing ? 'Creating...' : 'Create User'}
                            </button>
                        </div>
                    </form>
                </div>

                {/* THE TABLE */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                    <div className="p-6 border-b border-gray-100 bg-gray-50/50">
                        <h2 className="text-lg font-bold text-gray-800">System Users ({users.length})</h2>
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
                                {users.map((user) => (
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
                                        <td className="p-4 text-right">
                                            <button 
                                                onClick={() => toggleActive(user.id)}
                                                className={`inline-flex items-center gap-1.5 px-3 py-1.5 border rounded-lg text-sm font-semibold transition-colors shadow-sm ${
                                                    user.is_active 
                                                    ? 'border-amber-200 text-amber-700 bg-white hover:bg-amber-50' 
                                                    : 'border-emerald-200 text-emerald-700 bg-white hover:bg-emerald-50'
                                                }`}
                                            >
                                                {user.is_active ? (
                                                    <>
                                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636"></path></svg>
                                                        Deactivate
                                                    </>
                                                ) : (
                                                    <>
                                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                                                        Activate
                                                    </>
                                                )}
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}