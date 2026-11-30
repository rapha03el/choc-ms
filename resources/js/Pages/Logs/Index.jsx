import React, { useState, useEffect } from 'react';
import { router } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { formatDateTime } from "../../utils/dateFormat";

export default function Index({ logs, filters }) {
    const [filterDate, setFilterDate] = useState(filters.filter_date || '');
    
    // Auto-refresh logic
    useEffect(() => {
        const interval = setInterval(() => {
            router.reload({ 
                only: ['logs'], // Only reload the logs data, not the whole page
                preserveState: true, 
                preserveScroll: true 
            });
        }, 10000); // 10,000 ms = 10 seconds

        return () => clearInterval(interval);
    }, []);

    const applyFilter = () => {
        router.get('/admin/logs', { filter_date: filterDate }, { preserveState: true, replace: true });
    };

    const clearFilter = () => {
        setFilterDate('');
        router.get('/admin/logs', {}, { preserveState: true, replace: true });
    };

    // Helper to color-code the action badges
    const getActionColor = (action) => {
        if (action.includes('Login')) return 'bg-blue-100 text-blue-700';
        if (action.includes('Logout')) return 'bg-gray-100 text-gray-700';
        if (action.includes('Created') || action.includes('Recorded')) return 'bg-green-100 text-green-700';
        if (action.includes('Updated')) return 'bg-amber-100 text-amber-700';
        if (action.includes('Voided')) return 'bg-red-100 text-red-700';
        return 'bg-gray-100 text-gray-700';
    };

    return (
        <AuthenticatedLayout>
            <div className="max-w-7xl mx-auto space-y-6">
                
                {/* HEADER */}
                <div>
                    <h1 className="text-4xl font-bold text-gray-800">System Activity Logs</h1>
                </div>

                {/* THE TABLE */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                    
                    {/* FILTER BAR */}
                    <div className="p-6 border-b border-gray-100 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-gray-50/50">
                        <h2 className="text-lg font-bold text-gray-800">Log History ({logs.total})</h2>
                        
                        <div className="flex flex-wrap gap-3 items-center">
                            <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Filter by Date</label>
                            <input 
                                type="date" 
                                value={filterDate}
                                onChange={e => setFilterDate(e.target.value)}
                                className="p-1.5 border border-gray-300 rounded text-sm focus:ring-blue-500 focus:border-blue-500"
                            />
                            <button onClick={applyFilter} className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-1.5 rounded text-sm font-medium transition-colors">
                                Filter
                            </button>
                            {filters.filter_date && (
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
                                    <th className="p-4 font-semibold w-48">Date & Time</th>
                                    <th className="p-4 font-semibold w-48">User</th>
                                    <th className="p-4 font-semibold w-40">Action</th>
                                    <th className="p-4 font-semibold">Description</th>
                                    <th className="p-4 font-semibold w-32">IP Address</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {logs.data.length === 0 ? (
                                    <tr>
                                        <td colSpan="5" className="p-8 text-center text-gray-500">No activity logs found.</td>
                                    </tr>
                                ) : (
                                    logs.data.map((log) => (
                                        <tr key={log.id} className="hover:bg-gray-50 transition-colors">
                                            <td className="p-4 text-sm text-gray-500 whitespace-nowrap">
                                                {formatDateTime(log.created_at)}
                                            </td>
                                            <td className="p-4">
                                                <div className="flex items-center gap-2">
                                                    <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center text-xs font-bold text-gray-600 uppercase">
                                                        {log.user ? log.user.name.charAt(0) : '?'}
                                                    </div>
                                                    <div className="text-sm font-medium text-gray-800">
                                                        {log.user ? log.user.name : 'System/Deleted User'}
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="p-4">
                                                <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider ${getActionColor(log.action)}`}>
                                                    {log.action}
                                                </span>
                                            </td>
                                            <td className="p-4 text-sm text-gray-700">
                                                {log.description}
                                            </td>
                                            <td className="p-4 text-xs font-mono text-gray-400">
                                                {log.ip_address || 'N/A'}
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