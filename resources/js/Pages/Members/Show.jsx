import React from 'react';
import { Link } from '@inertiajs/react';

export default function Show({ member }) {
    const formatDate = (dateString) => {
        if (!dateString) return 'N/A';
        const options = { year: 'numeric', month: 'long', day: 'numeric' };
        return new Date(dateString).toLocaleDateString(undefined, options);
    };

    return (
        <div style={{ padding: '20px', fontFamily: 'sans-serif', maxWidth: '800px', margin: '0 auto' }}>
            {/* NAVIGATION */}
            <div style={{ marginBottom: '20px', display: 'flex', gap: '15px', borderBottom: '2px solid #ccc', paddingBottom: '10px' }}>
                <a href="/members" style={{ fontWeight: 'bold', color: '#2563eb', textDecoration: 'none' }}>← Back to Members</a>
            </div>

            <div style={{ background: 'white', padding: '40px', borderRadius: '12px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}>
                {/* HEADER */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #eee', paddingBottom: '20px', marginBottom: '20px' }}>
                    <div>
                        <h1 style={{ fontSize: '28px', fontWeight: 'bold', color: '#1f2937' }}>{member.name}</h1>
                        <p style={{ color: '#6b7280', marginTop: '5px' }}>Member Profile</p>
                    </div>
                    <span style={{ 
                        padding: '6px 12px', 
                        borderRadius: '20px', 
                        fontSize: '14px',
                        fontWeight: 'bold',
                        textTransform: 'uppercase',
                        background: member.status === 'active' ? '#dcfce7' : member.status === 'visitor' ? '#fef08a' : '#fee2e2',
                        color: member.status === 'active' ? '#166534' : member.status === 'visitor' ? '#854d0e' : '#991b1b'
                    }}>
                        {member.status}
                    </span>
                </div>

                {/* DETAILS GRID */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                    <div>
                        <p style={{ fontSize: '12px', color: '#6b7280', fontWeight: 'bold', textTransform: 'uppercase' }}>Phone Number</p>
                        <p style={{ fontSize: '16px', color: '#1f2937' }}>{member.phone || 'Not provided'}</p>
                    </div>
                    <div>
                        <p style={{ fontSize: '12px', color: '#6b7280', fontWeight: 'bold', textTransform: 'uppercase' }}>Email Address</p>
                        <p style={{ fontSize: '16px', color: '#1f2937' }}>{member.email || 'Not provided'}</p>
                    </div>
                    <div>
                        <p style={{ fontSize: '12px', color: '#6b7280', fontWeight: 'bold', textTransform: 'uppercase' }}>Birthday</p>
                        <p style={{ fontSize: '16px', color: '#1f2937' }}>{formatDate(member.birthday)}</p>
                    </div>
                    <div>
                        <p style={{ fontSize: '12px', color: '#6b7280', fontWeight: 'bold', textTransform: 'uppercase' }}>Date Joined</p>
                        <p style={{ fontSize: '16px', color: '#1f2937' }}>{formatDate(member.date_joined)}</p>
                    </div>
                    <div style={{ gridColumn: 'span 2' }}>
                        <p style={{ fontSize: '12px', color: '#6b7280', fontWeight: 'bold', textTransform: 'uppercase' }}>Physical Address</p>
                        <p style={{ fontSize: '16px', color: '#1f2937' }}>{member.address || 'Not provided'}</p>
                    </div>
                </div>
            </div>
        </div>
    );
}