import React, { useState } from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';

export default function Index() {
    const [financeDate, setFinanceDate] = useState(new Date().toISOString().split('T')[0]);
    const [attendanceDate, setAttendanceDate] = useState(new Date().toISOString().split('T')[0]);
    const [birthdayDate, setBirthdayDate] = useState(new Date().toISOString().split('T')[0]);

    const downloadReport = (type, dateString) => {
        const date = new Date(dateString);
        const month = date.getMonth() + 1;
        const year = date.getFullYear();

        let url = '';
        if (type === 'financial') url = `/reports/financial?month=${month}&year=${year}`;
        else if (type === 'attendance') url = `/reports/attendance?month=${month}&year=${year}`;
        else if (type === 'birthdays') url = `/reports/birthdays?month=${month}`;

        window.open(url, '_blank');
    };

    const cardStyle = "bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col justify-between hover:shadow-md transition-shadow";
    const btnStyle = "w-full mt-4 bg-[#23366f] hover:bg-blue-800 text-white py-2.5 rounded-lg font-bold transition-colors shadow-sm";

    return (
        <AuthenticatedLayout>
            <div className="max-w-7xl mx-auto space-y-6">
                <div>
                    <h1 className="text-4xl font-bold text-gray-800">Reports Dashboard</h1>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    
                    {/* FINANCIAL REPORT CARD */}
                    <div className={cardStyle}>
                        <div>
                            <div className="w-12 h-12 bg-green-100 text-green-600 rounded-lg flex items-center justify-center mb-4">
                                <span className="text-2xl font-bold">₵</span>
                            </div>
                            <h2 className="text-lg font-bold text-gray-800">Financial Statement</h2>
                            <p className="text-sm text-gray-500 mt-1 mb-4">Income, expenses, and net balance for a specific month.</p>
                        </div>
                        <div>
                            <input 
                                type="month" 
                                value={financeDate.substring(0, 7)} 
                                onChange={(e) => setFinanceDate(e.target.value + '-01')} 
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-blue-500 focus:border-blue-500"
                            />
                            <button onClick={() => downloadReport('financial', financeDate)} className={btnStyle}>
                                Download PDF
                            </button>
                        </div>
                    </div>

                    {/* ATTENDANCE REPORT CARD */}
                    <div className={cardStyle}>
                        <div>
                            <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center mb-4">
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"></path></svg>
                            </div>
                            <h2 className="text-lg font-bold text-gray-800">Attendance Summary</h2>
                            <p className="text-sm text-gray-500 mt-1 mb-4">Sunday attendance numbers for a specific month.</p>
                        </div>
                        <div>
                            <input 
                                type="month" 
                                value={attendanceDate.substring(0, 7)} 
                                onChange={(e) => setAttendanceDate(e.target.value + '-01')} 
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-blue-500 focus:border-blue-500"
                            />
                            <button onClick={() => downloadReport('attendance', attendanceDate)} className={btnStyle}>
                                Download PDF
                            </button>
                        </div>
                    </div>

                    {/* BIRTHDAY REPORT CARD */}
                    <div className={cardStyle}>
                        <div>
                            <div className="w-12 h-12 bg-pink-100 text-pink-600 rounded-lg flex items-center justify-center mb-4">
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 15.546c-.523 0-1.046.151-1.5.454a2.704 2.704 0 01-3 0 2.704 2.704 0 00-3 0 2.704 2.704 0 01-3 0 2.704 2.704 0 00-3 0 2.704 2.704 0 01-3 0 2.701 2.701 0 00-1.5-.454M9 6v2m3-2v2m3-2v2M9 3h.01M12 3h.01M15 3h.01M21 21v-7a2 2 0 00-2-2H5a2 2 0 00-2 2v7h18zm-3-9v-2a2 2 0 00-2-2H8a2 2 0 00-2 2v2h12z"></path></svg>
                            </div>
                            <h2 className="text-lg font-bold text-gray-800">Birthday List</h2>
                            <p className="text-sm text-gray-500 mt-1 mb-4">List of members celebrating birthdays in a specific month.</p>
                        </div>
                        <div>
                            <input 
                                type="month" 
                                value={birthdayDate.substring(0, 7)} 
                                onChange={(e) => setBirthdayDate(e.target.value + '-01')} 
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-blue-500 focus:border-blue-500"
                            />
                            <button onClick={() => downloadReport('birthdays', birthdayDate)} className={btnStyle}>
                                Download PDF
                            </button>
                        </div>
                    </div>

                </div>
            </div>
        </AuthenticatedLayout>
    );
}