import React, { useState } from 'react';
import { useForm, router } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';

export default function Index({ events, filters }) {
    const [editingEvent, setEditingEvent] = useState(null);

    const { data, setData, post, put, processing, errors, reset } = useForm({
        title: '',
        event_date: '',
        event_time: '',
        location: '',
        description: '',
        poster: null,
    });

    const [startDate, setStartDate] = useState(filters.start_date || '');
    const [endDate, setEndDate] = useState(filters.end_date || '');

    const submit = (e) => {
        e.preventDefault();
        
        if (editingEvent) {
            put(`/admin/events/${editingEvent.id}`, {
                onSuccess: () => {
                    reset();
                    setEditingEvent(null);
                },
            });
        } else {
            post('/admin/events', {
                onSuccess: () => reset(),
            });
        }
    };

    const handleEditClick = (event) => {
        setEditingEvent(event);
        setData({
            title: event.title,
            event_date: event.event_date,
            event_time: event.event_time,
            location: event.location,
            description: event.description,
            poster: null, // Keep null so we don't overwrite unless a new file is chosen
        });
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handleCancelEdit = () => {
        setEditingEvent(null);
        reset();
    };

    const applyFilter = () => {
        router.get('/admin/events', { start_date: startDate, end_date: endDate }, { preserveState: true, replace: true });
    };

    const clearFilter = () => {
        setStartDate('');
        setEndDate('');
        router.get('/admin/events', {}, { preserveState: true, replace: true });
    };

    const inputStyle = "w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm text-gray-800 focus:bg-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 outline-none";
    const labelStyle = "block text-sm font-semibold text-gray-600 mb-1.5";

    return (
        <AuthenticatedLayout>
            <div className="max-w-7xl mx-auto space-y-6">
                
                {/* HEADER */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-800">Manage Events</h1>
                        <p className="text-sm text-gray-500 mt-1">Create and view upcoming church events.</p>
                    </div>
                    <a 
                        href="/events" 
                        target="_blank" 
                        className="bg-white border border-gray-300 text-gray-700 hover:bg-gray-50 px-4 py-2 rounded-lg text-sm font-semibold shadow-sm transition-colors flex items-center gap-2"
                    >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"></path></svg>
                        View Public Page
                    </a>
                </div>

                {/* THE FORM */}
                <div className={`p-6 rounded-xl shadow-sm border ${editingEvent ? 'bg-amber-50 border-amber-200' : 'bg-white border-gray-100'}`}>
                    <h2 className="text-lg font-bold text-gray-800 mb-4 border-b border-gray-100 pb-2">
                        {editingEvent ? `Editing: ${editingEvent.title}` : 'Create New Event'}
                    </h2>
                    <form onSubmit={submit} className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        
                        <div>
                            <label className={labelStyle}>Event Title *</label>
                            <input type="text" value={data.title} onChange={e => setData('title', e.target.value)} className={inputStyle} placeholder="e.g. Sunday Service" />
                            {errors.title && <div className="text-red-500 text-xs mt-1">{errors.title}</div>}
                        </div>

                        <div>
                            <label className={labelStyle}>Location *</label>
                            <input type="text" value={data.location} onChange={e => setData('location', e.target.value)} className={inputStyle} placeholder="e.g. Main Sanctuary" />
                            {errors.location && <div className="text-red-500 text-xs mt-1">{errors.location}</div>}
                        </div>

                        <div>
                            <label className={labelStyle}>Date *</label>
                            <input type="date" value={data.event_date} onChange={e => setData('event_date', e.target.value)} className={inputStyle} />
                            {errors.event_date && <div className="text-red-500 text-xs mt-1">{errors.event_date}</div>}
                        </div>

                        <div>
                            <label className={labelStyle}>Time *</label>
                            <input type="time" value={data.event_time} onChange={e => setData('event_time', e.target.value)} className={inputStyle} />
                            {errors.event_time && <div className="text-red-500 text-xs mt-1">{errors.event_time}</div>}
                        </div>

                        <div className="md:col-span-2">
                            <label className={labelStyle}>Description *</label>
                            <textarea value={data.description} onChange={e => setData('description', e.target.value)} className={inputStyle} rows="3" placeholder="Details about the event..."></textarea>
                            {errors.description && <div className="text-red-500 text-xs mt-1">{errors.description}</div>}
                        </div>

                        <div className="md:col-span-2">
                            <label className={labelStyle}>E-Poster Image {editingEvent ? '(Leave blank to keep current)' : '(Max 5MB)'}</label>
                            <input 
                                type="file" 
                                accept="image/*"
                                onChange={e => setData('poster', e.target.files[0])} 
                                className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm text-gray-800 focus:outline-none file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100" 
                            />
                            {errors.poster && <div className="text-red-500 text-xs mt-1">{errors.poster}</div>}
                        </div>

                        <div className="md:col-span-2 mt-2 flex gap-3">
                            <button type="submit" disabled={processing} className={`px-6 py-2.5 text-white font-semibold rounded-lg shadow-sm transition-all duration-200 ${editingEvent ? 'bg-amber-500 hover:bg-amber-600' : 'bg-blue-600 hover:bg-blue-700'}`}>
                                {processing ? 'Saving...' : (editingEvent ? 'Update Event' : 'Create Event')}
                            </button>
                            
                            {editingEvent && (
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
                        <h2 className="text-lg font-bold text-gray-800">All Events ({events.total})</h2>
                        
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
                                    <th className="py-4 px-6 font-semibold w-24">Poster</th>
                                    <th className="py-4 px-6 font-semibold">Event Details</th>
                                    <th className="py-4 px-6 font-semibold">Date & Time</th>
                                    <th className="py-4 px-6 font-semibold">Location</th>
                                    <th className="py-4 px-6 font-semibold text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {events.data.length === 0 ? (
                                    <tr>
                                        <td colSpan="5" className="p-8 text-center text-gray-500">No events found.</td>
                                    </tr>
                                ) : (
                                    events.data.map((event) => (
                                        <tr key={event.id} className="hover:bg-gray-50 transition-colors group">
                                            <td className="py-4 px-6">
                                                {event.poster_path ? (
                                                    <img src={`/storage/${event.poster_path}`} alt="Poster" className="w-16 h-16 object-cover rounded-lg shadow-sm border border-gray-200 group-hover:scale-105 transition-transform" />
                                                ) : (
                                                    <div className="w-16 h-16 bg-gray-100 rounded-lg flex items-center justify-center text-xs text-gray-400 border border-gray-200">No Image</div>
                                                )}
                                            </td>
                                            <td className="py-4 px-6">
                                                <p className="font-bold text-gray-800 text-lg">{event.title}</p>
                                                <p className="text-sm text-gray-500 truncate max-w-xs">{event.description}</p>
                                            </td>
                                            <td className="py-4 px-6">
                                                <p className="text-sm font-medium text-gray-700">{event.event_date}</p>
                                                <p className="text-xs text-gray-500">{event.event_time}</p>
                                            </td>
                                            <td className="py-4 px-6 text-sm text-gray-700">
                                                {event.location}
                                            </td>
                                            <td className="py-4 px-6 text-right">
                                                <button 
                                                    onClick={() => handleEditClick(event)}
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
                            Showing <span className="font-bold text-gray-800">{events.from || 0}</span> to <span className="font-bold text-gray-800">{events.to || 0}</span> of <span className="font-bold text-gray-800">{events.total}</span> results
                        </div>
                        
                        <div className="flex gap-1">
                            {events.links.map((link, index) => (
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