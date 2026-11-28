import React, { useState } from 'react';
import { useForm, router } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';

export default function Index({ members, logs, filters }) {
    const [selectedMembers, setSelectedMembers] = useState([]);
    const [selectAll, setSelectAll] = useState(false);

    const { data, setData, post, processing, errors, reset } = useForm({
        message: '',
        recipient_ids: [],
    });

    const handleCheckboxChange = (id) => {
        const updatedSelection = selectedMembers.includes(id)
            ? selectedMembers.filter(memberId => memberId !== id)
            : [...selectedMembers, id];
        
        setSelectedMembers(updatedSelection);
        setData('recipient_ids', updatedSelection);
        setSelectAll(updatedSelection.length === members.length);
    };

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

    const inputStyle = "w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm text-gray-800 focus:bg-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 outline-none";
    const labelStyle = "block text-sm font-semibold text-gray-600 mb-1.5";

    return (
        <AuthenticatedLayout>
            <div className="max-w-7xl mx-auto space-y-6">
                <h1 className="text-4xl font-bold text-gray-800">Send SMS Messages</h1>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    
                    {/* LEFT SIDE: FORM */}
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                        <h2 className="text-lg font-bold text-gray-800 mb-4 border-b border-gray-100 pb-2">Compose Message</h2>
                        
                        <form onSubmit={submit} className="space-y-4">
                            <div>
                                <label className={labelStyle}>Message</label>
                                <textarea 
                                    value={data.message} 
                                    onChange={e => setData('message', e.target.value)} 
                                    className={inputStyle} 
                                    rows="4"
                                    maxLength="160"
                                    placeholder="Type your message here..."
                                ></textarea>
                                <div className="flex justify-between mt-1 text-xs">
                                    <span className="text-red-500">{errors.message}</span>
                                    <span className={data.message.length > 140 ? 'text-red-500 font-bold' : 'text-gray-500'}>
                                        {data.message.length}/160 characters
                                    </span>
                                </div>
                            </div>

                            <div className="text-sm text-gray-700 bg-blue-50 p-3 rounded-lg border border-blue-100">
                                <strong>{selectedMembers.length}</strong> recipients selected.
                            </div>

                            <button 
                                type="submit" 
                                disabled={processing || selectedMembers.length === 0 || !data.message} 
                                className="w-full bg-[#23366f] hover:bg-blue-800 text-white font-bold py-3 px-4 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-sm"
                            >
                                {processing ? 'Sending...' : `Send SMS to ${selectedMembers.length} Members`}
                            </button>
                        </form>
                    </div>

                    {/* RIGHT SIDE: MEMBER SELECTION */}
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col max-h-[500px]">
                        <div className="flex justify-between items-center mb-4 border-b border-gray-100 pb-2">
                            <h2 className="text-lg font-bold text-gray-800">Select Recipients</h2>
                            <label className="flex items-center gap-2 cursor-pointer text-sm font-medium text-gray-700 bg-gray-100 px-3 py-1 rounded-lg hover:bg-gray-200 transition-colors">
                                <input type="checkbox" checked={selectAll} onChange={handleSelectAll} className="rounded text-blue-600 focus:ring-blue-500" />
                                Select All
                            </label>
                        </div>

                        <div className="overflow-y-auto flex-1 border border-gray-200 rounded-lg">
                            {members.length === 0 ? (
                                <p className="p-4 text-center text-gray-500">No active members with phone numbers found.</p>
                            ) : (
                                members.map(member => (
                                    <label key={member.id} className="flex items-center p-3 border-b border-gray-100 hover:bg-gray-50 cursor-pointer last:border-b-0">
                                        <input 
                                            type="checkbox" 
                                            checked={selectedMembers.includes(member.id)}
                                            onChange={() => handleCheckboxChange(member.id)}
                                            className="mr-3 rounded text-blue-600 focus:ring-blue-500"
                                        />
                                        <div>
                                            <div className="font-semibold text-sm text-gray-800">{member.name}</div>
                                            <div className="text-xs text-gray-500">{member.phone}</div>
                                        </div>
                                    </label>
                                ))
                            )}
                        </div>
                    </div>
                </div>

                {/* SMS HISTORY LOGS */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                    <div className="p-6 border-b border-gray-100 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-gray-50/50">
                        <h2 className="text-lg font-bold text-gray-800">Recent SMS Logs ({logs.total})</h2>
                        
                        <div className="flex flex-wrap gap-3 items-center">
                            <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Filter by Date</label>
                            <input 
                                type="date" 
                                defaultValue={filters.filter_date || ''}
                                onChange={(e) => {
                                    router.get('/admin/sms', { filter_date: e.target.value }, { preserveState: true, replace: true });
                                }}
                                className="p-1.5 border border-gray-300 rounded text-sm focus:ring-blue-500 focus:border-blue-500"
                            />
                            {filters.filter_date && (
                                <button 
                                    onClick={() => router.get('/admin/sms', {}, { preserveState: true, replace: true })}
                                    className="bg-gray-200 hover:bg-gray-300 text-gray-700 px-4 py-1.5 rounded text-sm font-medium transition-colors"
                                >
                                    Clear
                                </button>
                            )}
                        </div>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="bg-gray-50 text-gray-500 text-xs uppercase tracking-wider border-b border-gray-200">
                                    <th className="p-4 font-semibold">Date</th>
                                    <th className="p-4 font-semibold">Recipient Phone</th>
                                    <th className="p-4 font-semibold">Message</th>
                                    <th className="p-4 font-semibold">Status</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {logs.data.length === 0 ? (
                                    <tr>
                                        <td colSpan="4" className="p-8 text-center text-gray-500">No SMS messages sent yet.</td>
                                    </tr>
                                ) : (
                                    logs.data.map((log) => (
                                        <tr key={log.id} className="hover:bg-gray-50 transition-colors">
                                            <td className="p-4 text-sm text-gray-600">{new Date(log.created_at).toLocaleString()}</td>
                                            <td className="p-4 text-sm font-medium text-gray-800">{log.recipient_phone}</td>
                                            <td className="p-4 text-sm text-gray-600 max-w-xs truncate">{log.message}</td>
                                            <td className="p-4">
                                                <span className="bg-green-100 text-green-700 px-2 py-1 rounded text-xs font-bold uppercase tracking-wide">
                                                    {log.status}
                                                </span>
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
                            Showing <span className="font-bold text-gray-800">{logs.from || 0}</span> to <span className="font-bold text-gray-800">{logs.to || 0}</span> of <span className="font-bold text-gray-800">{logs.total}</span> results
                        </div>
                        
                        <div className="flex gap-1">
                            {logs.links.map((link, index) => (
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