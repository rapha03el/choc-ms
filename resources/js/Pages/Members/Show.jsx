import React from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Link } from '@inertiajs/react';

export default function Show({ member }) {
    const formatDate = (dateString) => {
        if (!dateString) return 'N/A';
        const options = { year: 'numeric', month: 'long', day: 'numeric' };
        return new Date(dateString).toLocaleDateString(undefined, options);
    };

    return (
        <AuthenticatedLayout>
            <div className="max-w-3xl mx-auto space-y-6">
                
                {/* BACK BUTTON */}
                <div>
                    <Link href="/members" className="inline-flex items-center text-sm font-medium text-gray-500 hover:text-gray-800 transition-colors">
                        <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path></svg>
                        Back to Members
                    </Link>
                </div>

                {/* PROFILE CARD */}
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                    
                    {/* HEADER */}
                    <div className="bg-gradient-to-r from-[#23366f] to-blue-800 p-8 text-white flex justify-between items-center">
                        <div>
                            <h1 className="text-3xl font-bold">{member.name}</h1>
                            <p className="text-blue-200 mt-1">Member Profile</p>
                        </div>
                        <span className={`px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider shadow-sm ${
                            member.status === 'active' ? 'bg-green-400 text-green-900' : 
                            member.status === 'visitor' ? 'bg-yellow-400 text-yellow-900' : 
                            'bg-red-400 text-red-900'
                        }`}>
                            {member.status}
                        </span>
                    </div>

                    {/* DETAILS GRID */}
                    <div className="p-8 grid grid-cols-1 md:grid-cols-2 gap-y-8 gap-x-12">
                        <div>
                            <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Phone Number</p>
                            <p className="text-lg text-gray-800 font-medium">{member.phone || 'Not provided'}</p>
                        </div>
                        <div>
                            <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Email Address</p>
                            <p className="text-lg text-gray-800 font-medium">{member.email || 'Not provided'}</p>
                        </div>
                        <div>
                            <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Birthday</p>
                            <p className="text-lg text-gray-800 font-medium">{formatDate(member.birthday)}</p>
                        </div>
                        <div>
                            <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Date Joined</p>
                            <p className="text-lg text-gray-800 font-medium">{formatDate(member.date_joined)}</p>
                        </div>
                        <div className="md:col-span-2 border-t border-gray-100 pt-6">
                            <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Physical Address</p>
                            <p className="text-lg text-gray-800 font-medium">{member.address || 'Not provided'}</p>
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}