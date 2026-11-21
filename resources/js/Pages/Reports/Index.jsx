import React, { useState } from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';

export default function Index() {
    // State for the date pickers
    const [financeDate, setFinanceDate] = useState(new Date().toISOString().split('T')[0]);
    const [attendanceDate, setAttendanceDate] = useState(new Date().toISOString().split('T')[0]);
    const [birthdayDate, setBirthdayDate] = useState(new Date().toISOString().split('T')[0]);

    // Helper function to trigger the download
    const downloadReport = (type, dateString) => {
        const date = new Date(dateString);
        const month = date.getMonth() + 1; // JS months are 0-indexed
        const year = date.getFullYear();

        let url = '';
        if (type === 'financial') {
            url = `/reports/financial?month=${month}&year=${year}`;
        } else if (type === 'attendance') {
            url = `/reports/attendance?month=${month}&year=${year}`;
        } else if (type === 'birthdays') {
            url = `/reports/birthdays?month=${month}`;
        }

        // Open in a new tab/window to trigger download
        window.open(url, '_blank');
    };

    return (
        <AuthenticatedLayout>
            <div style={{ padding: '20px', fontFamily: 'sans-serif', maxWidth: '1000px', margin: '0 auto' }}>
                <h1 style={{ fontSize: '28px', fontWeight: 'bold', marginBottom: '10px' }}>Reports Dashboard</h1>
                <p style={{ color: '#6b7280', marginBottom: '30px' }}>Select a date to generate and download PDF reports.</p>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '20px' }}>
                    
                    {/* FINANCIAL REPORT CARD */}
                    <div style={{ background: 'white', padding: '25px', borderRadius: '8px', border: '1px solid #e5e7eb', boxShadow: '0 2px 4px rgba(0,0,0,0.05)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div>
                            <h2 style={{ fontSize: '18px', fontWeight: 'bold', color: '#1f2937' }}>Monthly Financial Statement</h2>
                            <p style={{ color: '#6b7280', fontSize: '14px', marginTop: '5px' }}>Income, expenses, and net balance.</p>
                        </div>
                        <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                            <input 
                                type="month" 
                                value={financeDate.substring(0, 7)} 
                                onChange={(e) => setFinanceDate(e.target.value + '-01')} 
                                style={{ padding: '8px', border: '1px solid #ccc', borderRadius: '4px' }}
                            />
                            <button 
                                onClick={() => downloadReport('financial', financeDate)}
                                style={{ background: '#2563eb', color: 'white', padding: '10px 20px', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}
                            >
                                Download PDF
                            </button>
                        </div>
                    </div>

                    {/* ATTENDANCE REPORT CARD */}
                    <div style={{ background: 'white', padding: '25px', borderRadius: '8px', border: '1px solid #e5e7eb', boxShadow: '0 2px 4px rgba(0,0,0,0.05)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div>
                            <h2 style={{ fontSize: '18px', fontWeight: 'bold', color: '#1f2937' }}>Monthly Attendance Summary</h2>
                            <p style={{ color: '#6b7280', fontSize: '14px', marginTop: '5px' }}>Sunday attendance numbers for the selected month.</p>
                        </div>
                        <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                            <input 
                                type="month" 
                                value={attendanceDate.substring(0, 7)} 
                                onChange={(e) => setAttendanceDate(e.target.value + '-01')} 
                                style={{ padding: '8px', border: '1px solid #ccc', borderRadius: '4px' }}
                            />
                            <button 
                                onClick={() => downloadReport('attendance', attendanceDate)}
                                style={{ background: '#16a34a', color: 'white', padding: '10px 20px', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}
                            >
                                Download PDF
                            </button>
                        </div>
                    </div>

                    {/* BIRTHDAY REPORT CARD */}
                    <div style={{ background: 'white', padding: '25px', borderRadius: '8px', border: '1px solid #e5e7eb', boxShadow: '0 2px 4px rgba(0,0,0,0.05)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div>
                            <h2 style={{ fontSize: '18px', fontWeight: 'bold', color: '#1f2937' }}>Member Birthday List</h2>
                            <p style={{ color: '#6b7280', fontSize: '14px', marginTop: '5px' }}>List of members celebrating birthdays this month.</p>
                        </div>
                        <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                            <input 
                                type="month" 
                                value={birthdayDate.substring(0, 7)} 
                                onChange={(e) => setBirthdayDate(e.target.value + '-01')} 
                                style={{ padding: '8px', border: '1px solid #ccc', borderRadius: '4px' }}
                            />
                            <button 
                                onClick={() => downloadReport('birthdays', birthdayDate)}
                                style={{ background: '#db2777', color: 'white', padding: '10px 20px', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}
                            >
                                Download PDF
                            </button>
                        </div>
                    </div>

                </div>
            </div>
        </AuthenticatedLayout>
    );
}