import React, { useState } from 'react';

export default function PublicIndex({ sermons }) {
    const [activeFilter, setActiveFilter] = useState('all');

    const formatDate = (dateString) => {
        const options = { year: 'numeric', month: 'long', day: 'numeric' };
        return new Date(dateString).toLocaleDateString(undefined, options);
    };

    // 1. Filter the sermons based on the active tab
    const filteredSermons = sermons.filter(sermon => {
        if (activeFilter === 'all') return true;
        return sermon.file_type === activeFilter;
    });

    // 2. Group the FILTERED sermons by Month and Year
    const groupedSermons = filteredSermons.reduce((groups, sermon) => {
        const date = new Date(sermon.sermon_date);
        const monthYear = date.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
        if (!groups[monthYear]) groups[monthYear] = [];
        groups[monthYear].push(sermon);
        return groups;
    }, {});

    return (
        <div className="min-h-screen bg-gray-50 font-sans text-gray-800 pb-20">
            
            {/* DARK HERO HEADER */}
            <header className="bg-[#2d2d2d] text-white py-16 px-6">
                <div className="max-w-7xl mx-auto">
                    <h1 className="text-4xl md:text-5xl font-bold mb-4">Sermon Series</h1>
                    <p className="text-gray-400 text-lg max-w-2xl">
                        Explore the complete Church of Christ library of audio messages and Bible study notes.
                    </p>
                    
                    {/* Filter Pills */}
                    <div className="flex flex-wrap gap-3 mt-8">
                        <button 
                            onClick={() => setActiveFilter('all')}
                            className={`px-5 py-2 rounded-full font-medium text-sm transition-colors ${activeFilter === 'all' ? 'bg-amber-500 text-white' : 'bg-transparent border border-gray-600 hover:border-gray-400 text-gray-300'}`}
                        >
                            All
                        </button>
                        <button 
                            onClick={() => setActiveFilter('audio')}
                            className={`px-5 py-2 rounded-full font-medium text-sm transition-colors ${activeFilter === 'audio' ? 'bg-amber-500 text-white' : 'bg-transparent border border-gray-600 hover:border-gray-400 text-gray-300'}`}
                        >
                            Audio
                        </button>
                        <button 
                            onClick={() => setActiveFilter('document')}
                            className={`px-5 py-2 rounded-full font-medium text-sm transition-colors ${activeFilter === 'document' ? 'bg-amber-500 text-white' : 'bg-transparent border border-gray-600 hover:border-gray-400 text-gray-300'}`}
                        >
                            Documents
                        </button>
                    </div>
                </div>
            </header>

            <main className="max-w-7xl mx-auto px-6 py-12">
                
                {filteredSermons.length === 0 ? (
                    <div className="text-center py-20">
                        <h2 className="text-2xl font-bold text-gray-800 mb-2">No Sermons Found</h2>
                        <p className="text-gray-500">There are no sermons matching this filter yet.</p>
                    </div>
                ) : (
                    <div className="space-y-16">
                        {/* Loop through grouped months */}
                        {Object.entries(groupedSermons).map(([monthYear, monthSermons]) => (
                            <div key={monthYear}>
                                {/* Month Divider */}
                                <div className="flex items-center mb-6">
                                    <h2 className="text-2xl font-bold text-gray-900">{monthYear}</h2>
                                    <div className="ml-4 flex-1 h-px bg-gray-300"></div>
                                </div>

                                {/* Grid of Cards */}
                                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                                    {monthSermons.map((sermon) => (
                                        <div 
                                            key={sermon.id} 
                                            className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden flex flex-col hover:shadow-md transition-shadow group"
                                        >
                                            {/* Card "Image" Area */}
                                            <div className={`h-48 w-full flex items-center justify-center p-6 relative ${
                                                sermon.file_type === 'audio' ? 'bg-gradient-to-br from-[#1e3a8a] to-[#23366f]' : 'bg-gradient-to-br from-pink-500 to-rose-700'
                                            }`}>
                                                <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
                                                
                                                <div className="text-center z-10">
                                                    <div className="text-white/80 mb-2 flex justify-center">
                                                        {sermon.file_type === 'audio' ? (
                                                            <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z"></path></svg>
                                                        ) : (
                                                            <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg>
                                                        )}
                                                    </div>
                                                    <h3 className="text-white font-bold text-xl leading-tight line-clamp-2 px-2">{sermon.title}</h3>
                                                </div>
                                            </div>

                                            {/* Card Content Area */}
                                            <div className="p-5 flex-1 flex flex-col">
                                                <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">
                                                    {formatDate(sermon.sermon_date)}
                                                </p>
                                                <h4 className="text-lg font-bold text-gray-900 mb-1 line-clamp-1">{sermon.title}</h4>
                                                <p className="text-sm text-gray-600 mb-3">By {sermon.speaker}</p>
                                                
                                                {sermon.description && (
                                                    <p className="text-sm text-gray-500 line-clamp-3 mb-4 flex-1">
                                                        {sermon.description}
                                                    </p>
                                                )}

                                                {/* Media Actions */}
                                                <div className="mt-auto pt-4 border-t border-gray-100">
                                                    {sermon.file_type === 'audio' ? (
                                                        <audio controls className="w-full h-8">
                                                            <source src={`/storage/${sermon.file_path}`} type="audio/mpeg" />
                                                        </audio>
                                                    ) : (
                                                        <a 
                                                            href={`/storage/${sermon.file_path}`} 
                                                            download
                                                            className="w-full flex items-center justify-center gap-2 bg-gray-100 hover:bg-gray-200 text-gray-800 px-4 py-2 rounded-lg font-semibold transition-colors text-sm"
                                                        >
                                                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path></svg>
                                                            Download PDF
                                                        </a>
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </main>
        </div>
    );
}