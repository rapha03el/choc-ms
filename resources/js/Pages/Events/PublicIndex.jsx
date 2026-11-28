import React, { useState, useRef, useMemo } from 'react';

export default function PublicIndex({ upcomingEvents, pastEvents }) {
    const [selectedEvent, setSelectedEvent] = useState(null);
    const scrollRef = useRef(null);
    
    // Calendar State (Defaults to the current month/year)
    const today = new Date();
    const [currentMonth, setCurrentMonth] = useState(today.getMonth());
    const [currentYear, setCurrentYear] = useState(today.getFullYear());

    const formatDate = (dateString) => {
        const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
        return new Date(dateString).toLocaleDateString(undefined, options);
    };

    const formatTime = (timeString) => {
        if(!timeString) return '';
        const [hour, minute] = timeString.split(':');
        const h = parseInt(hour);
        const ampm = h >= 12 ? 'PM' : 'AM';
        const formattedHour = h % 12 || 12;
        return `${formattedHour}:${minute} ${ampm}`;
    };

    const scrollLeft = () => {
        if (scrollRef.current) scrollRef.current.scrollBy({ left: -350, behavior: 'smooth' });
    };

    const scrollRight = () => {
        if (scrollRef.current) scrollRef.current.scrollBy({ left: 350, behavior: 'smooth' });
    };

    // --- CALENDAR LOGIC ---
    const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
    const firstDayOfMonth = new Date(currentYear, currentMonth, 1).getDay(); // 0 is Sunday
    const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
    const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

    const prevMonth = () => {
        if (currentMonth === 0) {
            setCurrentMonth(11);
            setCurrentYear(currentYear - 1);
        } else {
            setCurrentMonth(currentMonth - 1);
        }
    };

    const nextMonth = () => {
        if (currentMonth === 11) {
            setCurrentMonth(0);
            setCurrentYear(currentYear + 1);
        } else {
            setCurrentMonth(currentMonth + 1);
        }
    };

    // Map events to their specific days for quick lookup
    const eventsByDay = useMemo(() => {
        const map = {};
        upcomingEvents.forEach(event => {
            const eventDate = new Date(event.event_date);
            if (eventDate.getMonth() === currentMonth && eventDate.getFullYear() === currentYear) {
                const day = eventDate.getDate();
                if (!map[day]) map[day] = [];
                map[day].push(event);
            }
        });
        return map;
    }, [upcomingEvents, currentMonth, currentYear]);


    return (
        <div className="min-h-screen bg-gray-50 font-sans text-gray-800 pb-20">
            
            {/* PUBLIC HEADER */}
            <header className="relative bg-[#23366f] text-white py-20 px-6 text-center overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
                    <div className="absolute -top-24 -left-24 w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-30"></div>
                    <div className="absolute top-1/2 -right-24 w-80 h-80 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-30"></div>
                </div>
                <div className="relative z-10 max-w-4xl mx-auto">
                    <h1 className="text-4xl md:text-5xl font-extrabold mb-4 tracking-tight drop-shadow-md">Church Events</h1>
                    <p className="text-lg md:text-xl text-blue-100 max-w-2xl mx-auto leading-relaxed">Discover what's happening at Church of Christ. Join us for fellowship, worship, and community.</p>
                </div>
            </header>

            <main className="max-w-6xl mx-auto px-6 -mt-10 relative z-10">
                
                {/* ================= GIANT CALENDAR ================= */}
                <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100 mb-16">
                    
                    {/* Calendar Header */}
                    <div className="bg-[#23366f] p-6 flex justify-between items-center text-white">
                        <button onClick={prevMonth} className="p-2 bg-blue-800 hover:bg-blue-700 rounded-full transition-colors">
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"></path></svg>
                        </button>
                        <h2 className="text-2xl font-bold tracking-wide">{monthNames[currentMonth]} {currentYear}</h2>
                        <button onClick={nextMonth} className="p-2 bg-blue-800 hover:bg-blue-700 rounded-full transition-colors">
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path></svg>
                        </button>
                    </div>

                    {/* Calendar Grid */}
                    <div className="p-4 md:p-6 bg-white">
                        {/* Days of Week */}
                        <div className="grid grid-cols-7 mb-2">
                            {dayNames.map(day => (
                                <div key={day} className="text-center font-bold text-gray-400 text-sm uppercase tracking-wider py-2">
                                    {day}
                                </div>
                            ))}
                        </div>

                        {/* Days of Month */}
                        <div className="grid grid-cols-7 gap-px bg-gray-200 border border-gray-200 rounded-lg overflow-hidden">
                            
                            {/* Empty cells for padding before the 1st of the month */}
                            {Array.from({ length: firstDayOfMonth }).map((_, index) => (
                                <div key={`empty-${index}`} className="bg-gray-50 min-h-[100px] p-2"></div>
                            ))}

                            {/* Actual days */}
                            {Array.from({ length: daysInMonth }).map((_, index) => {
                                const day = index + 1;
                                const dayEvents = eventsByDay[day] || [];
                                const isToday = day === today.getDate() && currentMonth === today.getMonth() && currentYear === today.getFullYear();

                                return (
                                    <div key={day} className={`bg-white min-h-[100px] p-2 transition-colors hover:bg-gray-50 ${isToday ? 'bg-blue-50' : ''}`}>
                                        <div className={`text-sm font-bold w-7 h-7 flex items-center justify-center rounded-full mb-1 ${isToday ? 'bg-blue-600 text-white' : 'text-gray-700'}`}>
                                            {day}
                                        </div>
                                        
                                        {/* Events for this day */}
                                        <div className="space-y-1">
                                            {dayEvents.map(event => (
                                                <div 
                                                    key={event.id}
                                                    onClick={() => setSelectedEvent(event)}
                                                    className="h-10 w-full rounded cursor-pointer overflow-hidden border border-gray-200 shadow-sm hover:scale-105 transition-transform"
                                                    title={event.title}
                                                >
                                                    {event.poster_path ? (
                                                        <img 
                                                            src={`/storage/${event.poster_path}`} 
                                                            alt={event.title} 
                                                            className="w-full h-full object-cover"
                                                        />
                                                    ) : (
                                                        <div className="w-full h-full bg-blue-500 flex items-center justify-center text-[10px] text-white font-bold p-1">
                                                            {event.title}
                                                        </div>
                                                    )}
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>

                {/* ================= PAST EVENTS SECTION (CAROUSEL) ================= */}
                {pastEvents.length > 0 && (
                    <div className="border-t border-gray-200 pt-12 relative">
                        <div className="flex justify-between items-center mb-6">
                            <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
                                <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                                Past Events
                            </h2>
                            
                            {pastEvents.length > 3 && (
                                <div className="flex gap-2">
                                    <button onClick={scrollLeft} className="p-2 bg-white border border-gray-200 rounded-full shadow-sm hover:bg-gray-50 transition-colors text-gray-600 focus:outline-none">
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"></path></svg>
                                    </button>
                                    <button onClick={scrollRight} className="p-2 bg-white border border-gray-200 rounded-full shadow-sm hover:bg-gray-50 transition-colors text-gray-600 focus:outline-none">
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path></svg>
                                    </button>
                                </div>
                            )}
                        </div>
                        
                        <div 
                            ref={scrollRef}
                            className="flex overflow-x-auto gap-6 pb-6 snap-x snap-mandatory scroll-smooth"
                            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
                        >
                            <style>{`.overflow-x-auto::-webkit-scrollbar { display: none; }`}</style>

                            {pastEvents.map((event) => (
                                <div 
                                    key={event.id} 
                                    onClick={() => setSelectedEvent(event)}
                                    className="snap-start flex-shrink-0 w-72 bg-white rounded-xl shadow-sm overflow-hidden cursor-pointer border border-gray-100 group flex flex-col opacity-75 hover:opacity-100 transition-opacity"
                                >
                                    <div className="h-40 bg-gray-100 relative">
                                        {event.poster_path ? (
                                            <img src={`/storage/${event.poster_path}`} alt={event.title} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-300" />
                                        ) : (
                                            <div className="flex items-center justify-center h-full text-gray-400">No Image</div>
                                        )}
                                        <div className="absolute top-2 left-2 bg-gray-800 text-white text-[10px] font-bold px-2 py-1 rounded shadow-sm">PAST</div>
                                    </div>
                                    <div className="p-4 flex-1">
                                        <h4 className="text-md font-bold text-gray-800 mb-1">{event.title}</h4>
                                        <p className="text-xs text-gray-500">{event.event_date}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </main>

            {/* THE POPUP MODAL */}
            {selectedEvent && (
                <div onClick={() => setSelectedEvent(null)} className="fixed inset-0 bg-gray-900/80 backdrop-blur-sm flex items-center justify-center z-50 p-4 transition-opacity">
                    <div onClick={e => e.stopPropagation()} className="bg-white rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl relative flex flex-col">
                        <button onClick={() => setSelectedEvent(null)} className="absolute top-4 right-4 bg-white/80 hover:bg-white text-gray-800 rounded-full w-10 h-10 flex items-center justify-center shadow-md transition-colors z-10">
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
                        </button>
                        
                        {selectedEvent.poster_path && (
                            <div className="w-full bg-gray-100 flex justify-center">
                                <img src={`/storage/${selectedEvent.poster_path}`} alt={selectedEvent.title} className={`max-h-[60vh] object-contain ${pastEvents.find(e => e.id === selectedEvent.id) ? 'grayscale' : ''}`} />
                            </div>
                        )}

                        <div className="p-8">
                            <h2 className="text-3xl font-bold text-gray-900 mb-4">{selectedEvent.title}</h2>
                            <div className="flex flex-wrap gap-4 mb-6 text-sm font-medium text-gray-700 bg-gray-50 p-4 rounded-xl border border-gray-100">
                                <span className="flex items-center gap-2"><svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg> {formatDate(selectedEvent.event_date)}</span>
                                <span className="flex items-center gap-2"><svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg> {formatTime(selectedEvent.event_time)}</span>
                                <span className="flex items-center gap-2"><svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg> {selectedEvent.location}</span>
                            </div>
                            <p className="text-gray-600 leading-relaxed whitespace-pre-wrap">{selectedEvent.description}</p>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}