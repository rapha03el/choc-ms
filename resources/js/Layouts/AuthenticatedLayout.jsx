import React from 'react';
import { router, usePage } from '@inertiajs/react';

export default function AuthenticatedLayout({ children }) {
    const { auth } = usePage().props;
    const user = auth?.user;

    const handleLogout = () => {
        router.post('/logout');
    };

    return (
        <div style={{ fontFamily: 'sans-serif' }}>
            {/* TOP NAVIGATION BAR */}
            <nav style={{ background: '#1f2937', color: 'white', padding: '15px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
                    <span style={{ fontWeight: 'bold', fontSize: '18px', marginRight: '20px' }}>ChMS</span>

                    <a href="/reports" style={{ color: 'white', textDecoration: 'none' }}>Reports</a>
                    
                    {/* Role-based Navigation Links */}
                    {(user?.role === 'admin' || user?.role === 'secretary' || user?.role === 'pastor') && (
                        <>
                            <a href="/members" style={{ color: 'white', textDecoration: 'none' }}>Members</a>
                            <a href="/attendance" style={{ color: 'white', textDecoration: 'none' }}>Attendance</a>
                        </>
                    )}
                    
                    {(user?.role === 'admin' || user?.role === 'finance') && (
                        <a href="/finance" style={{ color: 'white', textDecoration: 'none' }}>Finance</a>
                    )}

                    {user?.role === 'admin' && (
                        <>
                            <a href="/admin/events" style={{ color: 'white', textDecoration: 'none' }}>Events</a>
                            <a href="/admin/sermons" style={{ color: 'white', textDecoration: 'none' }}>Sermons</a>
                            <a href="/admin/sms" style={{ color: 'white', textDecoration: 'none' }}>SMS</a>
                            <a href="/admin/users" style={{ color: 'white', textDecoration: 'none' }}>Users</a>
                        </>
                    )}
                </div>

                <div style={{ display: 'flex', gap: '15px', alignItems: 'center' }}>
                    <span style={{ fontSize: '14px', color: '#9ca3af' }}>{user?.name} ({user?.role})</span>
                    <button onClick={handleLogout} style={{ background: '#dc2626', color: 'white', border: 'none', padding: '6px 12px', borderRadius: '4px', cursor: 'pointer', fontSize: '12px' }}>
                        Logout
                    </button>
                </div>
            </nav>

            {/* PAGE CONTENT */}
            <main style={{ padding: '20px', background: '#f9fafb', minHeight: 'calc(100vh - 60px)' }}>
                {children}
            </main>
        </div>
    );
}