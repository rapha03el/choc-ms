import React, { useState } from 'react';
import { useForm, router } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';

export default function Index({ attendances, monthlyAttendance, currentMonthName }) {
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
                <h1 className="text-2xl font-bold text-gray-800">Attendance Management</h1>

                {/* ATTENDANCE TREND CHART */}
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                    <div className="flex justify-between items-center mb-6">
                        <div>
                            <h2 className="text-lg font-bold text-gray-800">Attendance Trend</h2>
                            <p className="text-sm text-gray-500">Weekly overview for {currentMonthName}</p>
                        </div>
                        <span className="text-sm font-semibold text-blue-600 bg-blue-50 px-3 py-1 rounded-full">{currentMonthName}</span>
                    </div>
                    
                    {monthlyAttendance.length === 0 ? (
                        <p className="text-gray-500 text-center py-8">No attendance recorded for this month yet.</p>
                    ) : (
                        <div className="relative w-full h-64 mt-8">
                            {/* The SVG Chart */}
                            <svg viewBox="0 0 1000 300" className="w-full h-full overflow-visible" preserveAspectRatio="none">
                                
                                {/* Y-Axis Grid Lines */}
                                {[0, 1, 2, 3, 4].map((i) => (
                                    <line 
                                        key={i} 
                                        x1="0" y1={i * 75} x2="1000" y2={i * 75} 
                                        stroke="#f3f4f6" strokeWidth="2" 
                                    />
                                ))}

                                {/* Generate the points for the line */}
                                {(() => {
                                    const maxVal = Math.max(...monthlyAttendance.map(r => r.total_count), 10);
                                    const points = monthlyAttendance.map((record, index) => {
                                        // Distribute evenly across the width (0 to 1000)
                                        const x = monthlyAttendance.length === 1 ? 500 : (index / (monthlyAttendance.length - 1)) * 1000;
                                        // Invert Y because SVG 0 is at the top
                                        const y = 300 - ((record.total_count / maxVal) * 260); 
                                        return { x, y, ...record };
                                    });

                                    // Create the path string for the line
                                    const pathD = points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');
                                    
                                    // Create the path string for the gradient fill under the line
                                    const fillD = `${pathD} L 1000 300 L 0 300 Z`;

                                    return (
                                        <>
                                            <defs>
                                                <linearGradient id="chartGradient" x1="0" x2="0" y1="0" y2="1">
                                                    <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.2" />
                                                    <stop offset="100%" stopColor="#3b82f6" stopOpacity="0" />
                                                </linearGradient>
                                            </defs>

                                            {/* Gradient Fill */}
                                            <path d={fillD} fill="url(#chartGradient)" />

                                            {/* The Line */}
                                            <path 
                                                d={pathD} 
                                                fill="none" 
                                                stroke="#3b82f6" 
                                                strokeWidth="4" 
                                                strokeLinecap="round" 
                                                strokeLinejoin="round" 
                                            />

                                            {/* The Dots and Tooltips */}
                                            {points.map((p, i) => (
                                                <g key={i} className="group">
                                                    <circle 
                                                        cx={p.x} cy={p.y} r="6" 
                                                        fill="white" stroke="#3b82f6" strokeWidth="4" 
                                                        className="transition-all duration-200 group-hover:r-8 cursor-pointer"
                                                    />
                                                    {/* Hover Tooltip (SVG native) */}
                                                    <g className="opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                                                        <rect x={p.x - 40} y={p.y - 45} width="80" height="30" rx="6" fill="#1f2937" />
                                                        <text x={p.x} y={p.y - 25} textAnchor="middle" fill="white" fontSize="12" fontWeight="bold">
                                                            {p.total_count} People
                                                        </text>
                                                    </g>
                                                </g>
                                            ))}
                                        </>
                                    );
                                })()}
                            </svg>
                            
                            {/* X-Axis Labels (Dates) */}
                            <div className="flex justify-between w-full mt-2 px-1">
                                {monthlyAttendance.map((record, index) => (
                                    <div key={index} className="text-xs font-semibold text-gray-500 text-center flex-1">
                                        {new Date(record.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })}
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>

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