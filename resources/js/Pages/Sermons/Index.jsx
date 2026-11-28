import React, { useState } from 'react';
import { useForm, router } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';

export default function Index({ sermons, filters }) {
    const [editingSermon, setEditingSermon] = useState(null);

    const { data, setData, post, put, processing, errors, reset } = useForm({
        title: '',
        speaker: '',
        sermon_date: '',
        description: '',
        file: null,
    });

    const [startDate, setStartDate] = useState(filters.start_date || '');
    const [endDate, setEndDate] = useState(filters.end_date || '');

    const submit = (e) => {
        e.preventDefault();
        
        if (editingSermon) {
            put(`/admin/sermons/${editingSermon.id}`, {
                onSuccess: () => {
                    reset();
                    setEditingSermon(null);
                },
            });
        } else {
            post('/admin/sermons', {
                onSuccess: () => reset(),
            });
        }
    };

    const handleEditClick = (sermon) => {
        setEditingSermon(sermon);
        setData({
            title: sermon.title,
            speaker: sermon.speaker,
            sermon_date: sermon.sermon_date,
            description: sermon.description || '',
            file: null,
        });
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handleCancelEdit = () => {
        setEditingSermon(null);
        reset();
    };

    const applyFilter = () => {
        router.get('/admin/sermons', { start_date: startDate, end_date: endDate }, { preserveState: true, replace: true });
    };

    const clearFilter = () => {
        setStartDate('');
        setEndDate('');
        router.get('/admin/sermons', {}, { preserveState: true, replace: true });
    };

    const inputStyle = "w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm text-gray-800 focus:bg-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 outline-none";
    const labelStyle = "block text-sm font-semibold text-gray-600 mb-1.5";

    return (
        <AuthenticatedLayout>
            <div className="max-w-7xl mx-auto space-y-6">
                
                {/* HEADER */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                    <div>
                        <h1 className="text-4xl font-bold text-gray-800">Manage Sermons & Notes</h1>
                    </div>
                    <a 
                        href="/sermons" 
                        target="_blank" 
                        className="bg-white border border-gray-300 text-gray-700 hover:bg-gray-50 px-4 py-2 rounded-lg text-sm font-semibold shadow-sm transition-colors flex items-center gap-2"
                    >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"></path></svg>
                        View Sermons Page
                    </a>
                </div>

                {/* THE FORM */}
                <div className={`p-6 rounded-xl shadow-sm border ${editingSermon ? 'bg-amber-50 border-amber-200' : 'bg-white border-gray-100'}`}>
                    <h2 className="text-lg font-bold text-gray-800 mb-4 border-b border-gray-100 pb-2">
                        {editingSermon ? `Editing: ${editingSermon.title}` : 'Upload New Sermon / Note'}
                    </h2>
                    <form onSubmit={submit} className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        
                        <div>
                            <label className={labelStyle}>Title *</label>
                            <input type="text" value={data.title} onChange={e => setData('title', e.target.value)} className={inputStyle} placeholder="Sermon Title" />
                            {errors.title && <div className="text-red-500 text-xs mt-1">{errors.title}</div>}
                        </div>

                        <div>
                            <label className={labelStyle}>Speaker / Author *</label>
                            <input type="text" value={data.speaker} onChange={e => setData('speaker', e.target.value)} className={inputStyle} placeholder="e.g. Pastor John" />
                            {errors.speaker && <div className="text-red-500 text-xs mt-1">{errors.speaker}</div>}
                        </div>

                        <div>
                            <label className={labelStyle}>Date *</label>
                            <input type="date" value={data.sermon_date} onChange={e => setData('sermon_date', e.target.value)} className={inputStyle} />
                            {errors.sermon_date && <div className="text-red-500 text-xs mt-1">{errors.sermon_date}</div>}
                        </div>

                        <div>
                            <label className={labelStyle}>Description</label>
                            <input type="text" value={data.description} onChange={e => setData('description', e.target.value)} className={inputStyle} placeholder="Optional short description" />
                        </div>

                        {!editingSermon && (
                            <div className="md:col-span-2">
                                <label className={labelStyle}>Upload File (MP3 Audio or PDF Document) *</label>
                                <input 
                                    type="file" 
                                    accept=".mp3,.wav,.m4a,.pdf"
                                    onChange={e => setData('file', e.target.files[0])} 
                                    className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm text-gray-800 focus:outline-none file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100" 
                                />
                                {errors.file && <div className="text-red-500 text-xs mt-1">{errors.file}</div>}
                            </div>
                        )}

                        <div className="md:col-span-2 flex gap-3 mt-2">
                            <button type="submit" disabled={processing} className={`px-6 py-2.5 text-white font-semibold rounded-lg shadow-sm transition-all duration-200 ${editingSermon ? 'bg-amber-500 hover:bg-amber-600' : 'bg-blue-600 hover:bg-blue-700'}`}>
                                {processing ? 'Saving...' : (editingSermon ? 'Update Details' : 'Upload Sermon')}
                            </button>
                            
                            {editingSermon && (
                                <button type="button" onClick={handleCancelEdit} className="bg-white border border-gray-300 text-gray-700 hover:bg-gray-50 px-6 py-2.5 rounded-lg transition-colors font-semibold shadow-sm">
                                    Cancel Edit
                                </button>
                            )}
                        </div>
                    </form>
                </div>

                {/* THE TABLE */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                    <div className="p-6 border-b border-gray-100 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-gray-50/50">
                        <h2 className="text-lg font-bold text-gray-800">Sermon Library ({sermons.total})</h2>
                        
                        <div className="flex flex-wrap gap-3 items-center">
                            <div className="flex items-center gap-2">
                                <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">From</label>
                                <input type="date" value={startDate} onChange={e => setStartDate(e.target.value)} className="p-1.5 border border-gray-300 rounded text-sm focus:ring-blue-500 focus:border-blue-500" />
                            </div>
                            <div className="flex items-center gap-2">
                                <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">To</label>
                                <input type="date" value={endDate} onChange={e => setEndDate(e.target.value)} className="p-1.5 border border-gray-300 rounded text-sm focus:ring-blue-500 focus:border-blue-500" />
                            </div>
                            <button onClick={applyFilter} className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-1.5 rounded text-sm font-medium transition-colors">
                                Filter
                            </button>
                            {(filters.start_date || filters.end_date) && (
                                <button onClick={clearFilter} className="bg-gray-200 hover:bg-gray-300 text-gray-700 px-4 py-1.5 rounded text-sm font-medium transition-colors">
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
                                    <th className="p-4 font-semibold">Title</th>
                                    <th className="p-4 font-semibold">Speaker</th>
                                    <th className="p-4 font-semibold">Type</th>
                                    <th className="p-4 font-semibold text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {sermons.data.length === 0 ? (
                                    <tr>
                                        <td colSpan="5" className="p-8 text-center text-gray-500">No sermons uploaded yet.</td>
                                    </tr>
                                ) : (
                                    sermons.data.map((sermon) => (
                                        <tr key={sermon.id} className="hover:bg-gray-50 transition-colors">
                                            <td className="p-4 text-sm text-gray-600">{sermon.sermon_date}</td>
                                            <td className="p-4 font-bold text-gray-800">{sermon.title}</td>
                                            <td className="p-4 text-sm text-gray-600">{sermon.speaker}</td>
                                            <td className="p-4">
                                                <span className={`px-2 py-1 rounded text-xs font-bold uppercase tracking-wide ${
                                                    sermon.file_type === 'audio' ? 'bg-blue-100 text-blue-700' : 'bg-pink-100 text-pink-700'
                                                }`}>
                                                    {sermon.file_type === 'audio' ? 'Audio' : 'Document'}
                                                </span>
                                            </td>
                                            <td className="p-4 text-right">
                                                <button 
                                                    onClick={() => handleEditClick(sermon)}
                                                    className="bg-blue-50 text-blue-600 hover:bg-blue-100 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors"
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
                            Showing <span className="font-bold text-gray-800">{sermons.from || 0}</span> to <span className="font-bold text-gray-800">{sermons.to || 0}</span> of <span className="font-bold text-gray-800">{sermons.total}</span> results
                        </div>
                        
                        <div className="flex gap-1">
                            {sermons.links.map((link, index) => (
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