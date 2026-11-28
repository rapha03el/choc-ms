import React, { useState } from 'react';
import { useForm, router } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';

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

    const previewTotal = (parseInt(data.adults_count) || 0) + (parseInt(data.children_count) || 0);

    const inputStyle = "w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm text-gray-800 focus:bg-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 outline-none";
    const labelStyle = "block text-sm font-semibold text-gray-600 mb-1.5";

    return (
        <AuthenticatedLayout>
            <div className="max-w-7xl mx-auto space-y-6">
                <h1 className="text-4xl font-bold text-gray-800">Attendance Management</h1>

                {/* THE FORM */}
                <div className={`p-6 rounded-xl shadow-sm border ${editingRecord ? 'bg-amber-50 border-amber-200' : 'bg-white border-gray-100'}`}>
                    <h2 className="text-lg font-bold text-gray-800 mb-4">
                        {editingRecord ? `Editing Attendance for: ${editingRecord.date}` : 'Record Sunday Attendance'}
                    </h2>
                    
                    <form onSubmit={submit} className="grid grid-cols-1 md:grid-cols-3 gap-5">
                        <div>
                            <label className={labelStyle}>Date (Sunday) *</label>
                            <input type="date" value={data.date} onChange={e => setData('date', e.target.value)} className={inputStyle} />
                            {errors.date && <div className="text-red-500 text-xs mt-1">{errors.date}</div>}
                        </div>

                        <div>
                            <label className={labelStyle}>Adults *</label>
                            <input type="number" value={data.adults_count} onChange={e => setData('adults_count', e.target.value)} className={inputStyle} placeholder="0" />
                            {errors.adults_count && <div className="text-red-500 text-xs mt-1">{errors.adults_count}</div>}
                        </div>

                        <div>
                            <label className={labelStyle}>Children *</label>
                            <input type="number" value={data.children_count} onChange={e => setData('children_count', e.target.value)} className={inputStyle} placeholder="0" />
                            {errors.children_count && <div className="text-red-500 text-xs mt-1">{errors.children_count}</div>}
                        </div>

                        <div className="md:col-span-3 flex justify-between items-center mt-2 border-t border-gray-100 pt-4">
                            <div className="text-lg font-bold text-gray-700">
                                Total Count: <span className="text-blue-600 text-2xl ml-2">{previewTotal}</span>
                            </div>
                            
                            <div className="flex gap-3">
                                <button type="submit" disabled={processing} className={`px-6 py-2.5 text-white font-semibold rounded-lg shadow-sm transition-all duration-200 ${editingRecord ? 'bg-amber-500 hover:bg-amber-600' : 'bg-blue-600 hover:bg-blue-700'}`}>
                                    {processing ? 'Saving...' : (editingRecord ? 'Update Attendance' : 'Save Attendance')}
                                </button>
                                
                                {editingRecord && (
                                    <button type="button" onClick={handleCancelEdit} className="bg-white border border-gray-300 text-gray-700 hover:bg-gray-50 px-6 py-2.5 rounded-lg transition-colors font-semibold shadow-sm">
                                        Cancel
                                    </button>
                                )}
                            </div>
                        </div>
                    </form>
                </div>

                {/* THE TABLE */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                    <div className="p-6 border-b border-gray-100 bg-gray-50/50">
                        <h2 className="text-lg font-bold text-gray-800">Attendance History ({attendances.total})</h2>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="bg-gray-50 text-gray-500 text-xs uppercase tracking-wider">
                                    <th className="p-4 font-semibold">Date</th>
                                    <th className="p-4 font-semibold">Adults</th>
                                    <th className="p-4 font-semibold">Children</th>
                                    <th className="p-4 font-semibold">Total</th>
                                    <th className="p-4 font-semibold text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {attendances.data.length === 0 ? (
                                    <tr>
                                        <td colSpan="5" className="p-8 text-center text-gray-500">No attendance records yet.</td>
                                    </tr>
                                ) : (
                                    attendances.data.map((record) => (
                                        <tr key={record.id} className="hover:bg-blue-50/50 transition-colors">
                                            <td className="p-4 font-medium text-gray-800">{record.date}</td>
                                            <td className="p-4 text-gray-600">{record.adults_count}</td>
                                            <td className="p-4 text-gray-600">{record.children_count}</td>
                                            <td className="p-4 font-bold text-gray-800">{record.total_count}</td>
                                            <td className="p-4 text-right">
                                                <button 
                                                    onClick={() => handleEditClick(record)}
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
                            Showing <span className="font-bold text-gray-800">{attendances.from || 0}</span> to <span className="font-bold text-gray-800">{attendances.to || 0}</span> of <span className="font-bold text-gray-800">{attendances.total}</span> results
                        </div>
                        
                        <div className="flex gap-1">
                            {attendances.links.map((link, index) => (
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