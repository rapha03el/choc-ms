import React from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';

// SVG ICONS
const UserIcon = () => (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path></svg>
);
const CalendarIcon = () => (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
);
const ChartIcon = () => (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"></path></svg>
);
const UsersIcon = () => (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"></path></svg>
);
const FinanceIcon = () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
);

export default function Dashboard({ stats, upcomingEvents, newestMembers, activities }) {
    const featuredEvent = upcomingEvents && upcomingEvents.length > 0 ? upcomingEvents[0] : null;

    // Helper to render the correct activity icon
    const renderActivityIcon = (type) => {
        switch(type) {
            case 'user': return <UserIcon />;
            case 'finance': return <FinanceIcon />;
            case 'calendar': return <CalendarIcon />;
            default: return <UserIcon />;
        }
    };

    return (
        <AuthenticatedLayout>
            <div className="w-full h-[calc(100vh-8rem)] flex flex-col space-y-6">
                
                {/* TOP BLUE BANNER */}
                <div className="bg-[#23366f] rounded-xl p-6 text-white flex flex-col md:flex-row justify-between items-start md:items-center shadow-lg">
                    <div className="mb-4 md:mb-0">
                        <h1 className="text-3xl font-bold mb-1">Church of Christ</h1>
                        <p className="text-blue-200 text-sm">Tsui Bleoo, Accra</p>
                    </div>
                    
                    {/* STAT CARDS */}
                    <div className="flex flex-wrap gap-4">
                        <div className="bg-white/90 backdrop-blur-sm text-gray-800 p-4 rounded-xl shadow-sm w-40 flex justify-between items-center">
                            <div>
                                <p className="text-xs text-gray-500 font-semibold uppercase">Users</p>
                                <p className="text-2xl font-bold">{stats.totalUsers}</p>
                            </div>
                            <span className="text-[#23366f]"><UserIcon /></span>
                        </div>
                        <div className="bg-white/90 backdrop-blur-sm text-gray-800 p-4 rounded-xl shadow-sm w-36 flex justify-between items-center">
                            <div>
                                <p className="text-xs text-gray-500 font-semibold uppercase">Events</p>
                                <p className="text-2xl font-bold">{upcomingEvents.length}</p>
                            </div>
                            <span className="text-[#23366f]"><CalendarIcon /></span>
                        </div>
                        <div className="bg-white/90 backdrop-blur-sm text-gray-800 p-4 rounded-xl shadow-sm w-36 flex justify-between items-center">
                            <div>
                                <p className="text-xs text-gray-500 font-semibold uppercase">Attendance</p>
                                <p className="text-2xl font-bold">{stats.attendance ? stats.attendance.total : 0}</p>
                            </div>
                            <span className="text-[#23366f]"><ChartIcon /></span>
                        </div>
                        <div className="bg-white/90 backdrop-blur-sm text-gray-800 p-4 rounded-xl shadow-sm w-36 flex justify-between items-center">
                            <div>
                                <p className="text-xs text-gray-500 font-semibold uppercase">Members</p>
                                <p className="text-2xl font-bold">{stats.totalMembers}</p>
                            </div>
                            <span className="text-[#23366f]"><UsersIcon /></span>
                        </div>
                    </div>
                </div>

                {/* MAIN CONTENT GRID */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6 flex-1 min-h-0">
                    
                    {/* LEFT COLUMN */}
                    <div className="flex flex-col space-y-6">
                        {/* Attendance Circle */}
                        <div className="bg-[#23366f] rounded-xl p-6 text-white shadow-lg flex flex-col items-center justify-center flex-1">
                            <div className="w-32 h-32 rounded-full border-8 border-blue-400 flex flex-col items-center justify-center mb-4">
                                <span className="text-3xl font-bold">{stats.attendance ? stats.attendance.total : 0}</span>
                                <span className="text-xs uppercase tracking-widest text-blue-200">People</span>
                            </div>
                            <div className="w-full">
                                <div className="flex justify-between border-b border-blue-700 pb-2 mb-2">
                                    <span className="text-sm font-semibold">Adults</span>
                                    <span className="text-sm font-bold">{stats.attendance ? stats.attendance.adults : 0}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-sm font-semibold">Children</span>
                                    <span className="text-sm font-bold">{stats.attendance ? stats.attendance.children : 0}</span>
                                </div>
                            </div>
                        </div>

                        {/* NEW SIGNOUTS */}
                        <div className="bg-[#23366f] rounded-xl p-5 shadow-lg flex flex-col justify-between flex-shrink-0 h-48 text-white">
                            <div>
                                <h3 className="text-sm font-bold text-blue-100 mb-3">New Signups</h3>
                                
                                {/* Circles Container */}
                                <div className="flex flex-wrap gap-2">
                                    {newestMembers.slice(0, 5).map((member, index) => (
                                        <div key={index} className="relative group">
                                            
                                            {/* The Circle (Static) */}
                                            <div className="w-10 h-10 rounded-full bg-blue-100 border border-blue-200 flex items-center justify-center text-[#23366f] font-bold uppercase cursor-pointer hover:bg-blue-200 transition-colors">
                                                {member.name.charAt(0)}
                                            </div>
                                            
                                            {/* The Floating Name (Absolute positioned) */}
                                            <div className="absolute top-1/2 left-full -translate-y-1/2 ml-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50 pointer-events-none">
                                                <div className="bg-gray-800 text-white text-xs font-bold rounded py-1.5 px-3 whitespace-nowrap shadow-xl">
                                                    {member.name}
                                                </div>
                                            </div>

                                        </div>
                                    ))}
                                    {newestMembers.length === 0 && <span className="text-xs text-blue-200">No new members yet.</span>}
                                </div>
                            </div>

                            <div>
                                <button className="px-4 py-1.5 bg-blue-800 hover:bg-blue-700 text-white text-xs font-bold rounded-full border border-blue-600 transition-colors">
                                    View
                                </button>
                            </div>
                        </div>

                    </div>

                    {/* MIDDLE & RIGHT COLUMNS */}
                    <div className="col-span-1 md:col-span-3 flex flex-col space-y-6">
                        
                        {/* FEATURED UPCOMING EVENT */}
                        {featuredEvent ? (
                            <div className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-xl p-8 text-white shadow-lg relative overflow-hidden flex-1 flex flex-col justify-center">
                                <div className="absolute top-0 right-0 w-64 h-full bg-white opacity-10 transform skew-x-12"></div>
                                <span className="inline-block bg-white/20 text-white text-xs font-bold px-3 py-1 rounded-full mb-3 w-max backdrop-blur-sm">Next Up</span>
                                <h3 className="text-3xl font-bold mb-2">{featuredEvent.title}</h3>
                                <p className="text-blue-100 mb-4 flex items-center gap-2">
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                                    {featuredEvent.location}
                                </p>
                                <div className="flex items-center space-x-4 text-sm font-medium bg-black/20 p-3 rounded-lg w-max backdrop-blur-sm">
                                    <span className="flex items-center gap-2">
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
                                        {featuredEvent.event_date}
                                    </span>
                                    <span className="flex items-center gap-2">
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                                        {featuredEvent.event_time}
                                    </span>
                                </div>
                            </div>
                        ) : (
                            <div className="bg-gray-100 rounded-xl p-8 shadow-sm flex items-center justify-center flex-1 text-gray-500">
                                No upcoming events scheduled.
                            </div>
                        )}

                        {/* RECENT ACTIVITY */}
                        <div className="bg-white rounded-xl shadow-sm border border-gray-100 flex-1 overflow-hidden flex flex-col">
                            {/* Sticky Header */}
                            <div className="p-6 pb-4 border-b border-gray-50 bg-white z-10">
                                <h3 className="text-lg font-bold text-gray-800">Recent Activity</h3>
                            </div>
                            
                            {/* Scrollable List */}
                            <div className="p-6 pt-4 overflow-y-auto flex-1">
                                <div className="space-y-4">
                                    {activities.length > 0 ? activities.map((activity, index) => (
                                        <div key={index} className="flex items-start space-x-4">
                                            <div className="bg-blue-50 text-blue-600 p-2.5 rounded-full mt-1">
                                                {renderActivityIcon(activity.icon)}
                                            </div>
                                            <div className="flex-1 border-b border-gray-50 pb-3">
                                                <p className="text-sm text-gray-800 font-medium">{activity.message}</p>
                                                <p className="text-xs text-gray-400 mt-1">{activity.time}</p>
                                            </div>
                                        </div>
                                    )) : (
                                        <p className="text-sm text-gray-500">No recent activity recorded.</p>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}