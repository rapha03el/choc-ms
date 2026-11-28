import React, { useState } from 'react';
import { useForm, router } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';

export default function Index({ members, filters }) {
    const [editingMember, setEditingMember] = useState(null);

    const { data, setData, post, put, processing, errors, reset } = useForm({
        name: '',
        phone: '',
        email: '',
        address: '',
        birthday: '',
        date_joined: new Date().toISOString().split('T')[0],
        status: 'active',
    });

    const submit = (e) => {
        e.preventDefault();
        
        if (editingMember) {
            put(`/members/${editingMember.id}`, {
                onSuccess: () => {
                    reset();
                    setEditingMember(null);
                },
            });
        } else {
            post('/members', {
                onSuccess: () => reset(),
            });
        }
    };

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
        });
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handleCancelEdit = () => {
        setEditingMember(null);
        reset();
    };

    const handleSearch = (e) => {
        const value = e.target.value;
        router.get('/members', { search: value }, { preserveState: true, replace: true });
    };

    const inputStyle = "w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm text-gray-800 focus:bg-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 outline-none";
    const labelStyle = "block text-sm font-semibold text-gray-600 mb-1.5";

    return (
        <AuthenticatedLayout>
            <div className="max-w-7xl mx-auto space-y-6">
                <h1 className="text-4xl font-bold text-gray-800">Member Management</h1>

                {/* THE FORM */}
                <div className={`p-6 rounded-xl shadow-sm border ${editingMember ? 'bg-amber-50 border-amber-200' : 'bg-white border-gray-100'}`}>
                    <h2 className="text-lg font-bold text-gray-800 mb-4">
                        {editingMember ? `Editing: ${editingMember.name}` : 'Add New Member'}
                    </h2>
                    <form onSubmit={submit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        
                        <div>
                            <label className={labelStyle}>Full Name *</label>
                            <input type="text" value={data.name} onChange={e => setData('name', e.target.value)} className={inputStyle} placeholder="e.g. Richmond Ahenfo" />
                            {errors.name && <div className="text-red-500 text-xs mt-1">{errors.name}</div>}
                        </div>

                        <div>
                            <label className={labelStyle}>Phone Number</label>
                            <input type="text" value={data.phone} onChange={e => setData('phone', e.target.value)} className={inputStyle} placeholder="e.g. 024 000 0000" />
                        </div>

                        <div>
                            <label className={labelStyle}>Email Address</label>
                            <input type="email" value={data.email} onChange={e => setData('email', e.target.value)} className={inputStyle} placeholder="e.g. ahenforichmond@example.com" />
                            {errors.email && <div className="text-red-500 text-xs mt-1">{errors.email}</div>}
                        </div>

                        <div>
                            <label className={labelStyle}>Date Joined *</label>
                            <input type="date" value={data.date_joined} onChange={e => setData('date_joined', e.target.value)} className={inputStyle} />
                        </div>

                        <div>
                            <label className={labelStyle}>Birthday</label>
                            <input type="date" value={data.birthday} onChange={e => setData('birthday', e.target.value)} className={inputStyle} />
                        </div>

                        <div>
                            <label className={labelStyle}>Status</label>
                            <select value={data.status} onChange={e => setData('status', e.target.value)} className={inputStyle}>
                                <option value="active">Active</option>
                                <option value="inactive">Inactive</option>
                                <option value="visitor">Visitor</option>
                            </select>
                        </div>

                        <div className="md:col-span-2">
                            <label className={labelStyle}>Address</label>
                            <textarea value={data.address} onChange={e => setData('address', e.target.value)} className={inputStyle} rows="2" placeholder="Enter physical address..."></textarea>
                        </div>

                        <div className="md:col-span-2 flex gap-3 mt-2">
                            <button type="submit" disabled={processing} className={`px-6 py-2.5 text-white font-semibold rounded-lg shadow-sm transition-all duration-200 ${editingMember ? 'bg-amber-500 hover:bg-amber-600' : 'bg-blue-600 hover:bg-blue-700'}`}>
                                {processing ? 'Saving...' : (editingMember ? 'Update Member' : 'Save Member')}
                            </button>
                            
                            {editingMember && (
                                <button type="button" onClick={handleCancelEdit} className="bg-white border border-gray-300 text-gray-700 hover:bg-gray-50 px-6 py-2.5 rounded-lg transition-colors font-semibold shadow-sm">
                                    Cancel Edit
                                </button>
                            )}
                        </div>
                    </form>
                </div>

                {/* THE TABLE */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                    <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
                        <h2 className="text-lg font-bold text-gray-800">All Members ({members.total})</h2>
                        
                        {/* SEARCH BAR */}
                        <div className="relative w-72">
                            <input 
                                type="text" 
                                placeholder="Search name, phone, or email..." 
                                defaultValue={filters.search || ''}
                                onChange={handleSearch}
                                className="w-full pl-3 pr-8 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                            />
                            {filters.search && (
                                <button
                                    onClick={() => router.get('/members')}
                                    className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                                >
                                    ✕
                                </button>
                            )}
                        </div>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="bg-gray-50 text-gray-500 text-xs uppercase tracking-wider">
                                    <th className="p-4 font-semibold">Name</th>
                                    <th className="p-4 font-semibold">Phone</th>
                                    <th className="p-4 font-semibold">Status</th>
                                    <th className="p-4 font-semibold text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {members.data.length === 0 ? (
                                    <tr>
                                        <td colSpan="4" className="p-8 text-center text-gray-500">No members found.</td>
                                    </tr>
                                ) : (
                                    members.data.map((member) => (
                                        <tr key={member.id} className="hover:bg-blue-50/50 transition-colors">
                                            <td className="p-4 font-medium text-gray-800">{member.name}</td>
                                            <td className="p-4 text-sm text-gray-600">{member.phone || '-'}</td>
                                            <td className="p-4">
                                                <span className={`px-2.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider ${
                                                    member.status === 'active' ? 'bg-green-100 text-green-700' : 
                                                    member.status === 'visitor' ? 'bg-yellow-100 text-yellow-700' : 
                                                    'bg-red-100 text-red-700'
                                                }`}>
                                                    {member.status}
                                                </span>
                                            </td>
                                            <td className="p-4 text-right space-x-2">
                                                <a 
                                                    href={`/members/${member.id}`}
                                                    className="inline-block bg-white border border-gray-300 hover:bg-gray-50 text-gray-700 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors"
                                                >
                                                    View
                                                </a>
                                                <button 
                                                    onClick={() => handleEditClick(member)}
                                                    className="inline-block bg-blue-50 text-blue-600 hover:bg-blue-100 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors"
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

                    {/* PAGINATION LINKS */}
                    <div className="p-4 border-t border-gray-100 bg-gray-50 flex items-center justify-between">
                        <div className="text-sm text-gray-500">
                            Showing <span className="font-bold text-gray-800">{members.from || 0}</span> to <span className="font-bold text-gray-800">{members.to || 0}</span> of <span className="font-bold text-gray-800">{members.total}</span> results
                        </div>
                        
                        <div className="flex gap-1">
                            {members.links.map((link, index) => (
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
                                            ? 'bg-blue-600 text-white shadow-sm' 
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