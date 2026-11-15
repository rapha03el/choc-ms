import React, { useState } from 'react';
import { useForm, router } from '@inertiajs/react';

export default function Index({ transactions, filters }) {
    const [activeTab, setActiveTab] = useState('income');
    const [voidingTransaction, setVoidingTransaction] = useState(null);
    const [voidReason, setVoidReason] = useState('');
    
    const [startDate, setStartDate] = useState(filters.start_date || '');
    const [endDate, setEndDate] = useState(filters.end_date || '');

    const { data, setData, post, processing, errors, reset } = useForm({
        type: 'income',
        category: 'Offerings',
        amount: '',
        payment_method: 'cash',
        transaction_date: new Date().toISOString().split('T')[0],
        description: '',
    });

    const switchTab = (type) => {
        setActiveTab(type);
        setData({
            ...data,
            type: type,
            category: type === 'income' ? 'Offerings' : 'Utilities',
        });
    };

    const submit = (e) => {
        e.preventDefault();
        post('/finance', {
            onSuccess: () => reset('amount', 'description'),
        });
    };

    const handleVoidClick = (transaction) => {
        setVoidingTransaction(transaction);
        setVoidReason('');
    };

    const confirmVoid = () => {
        if (!voidReason) {
            alert("Please provide a reason for voiding this transaction.");
            return;
        }
        router.put(`/finance/${voidingTransaction.id}/void`, {
            void_reason: voidReason
        }, {
            onSuccess: () => {
                setVoidingTransaction(null);
                setVoidReason('');
            }
        });
    };

    const applyFilter = () => {
        router.get('/finance', { start_date: startDate, end_date: endDate }, { preserveState: true, replace: true });
    };

    const clearFilter = () => {
        setStartDate('');
        setEndDate('');
        router.get('/finance', {}, { preserveState: true, replace: true });
    };

    const totalIncome = transactions
        .filter(t => t.type === 'income' && t.status === 'completed')
        .reduce((sum, t) => sum + parseFloat(t.amount), 0);

    const totalExpense = transactions
        .filter(t => t.type === 'expense' && t.status === 'completed')
        .reduce((sum, t) => sum + parseFloat(t.amount), 0);

    return (
        <div style={{ padding: '20px', fontFamily: 'sans-serif', maxWidth: '1200px', margin: '0 auto' }}>
            {/* NAVIGATION */}
            <div style={{ marginBottom: '20px', display: 'flex', gap: '15px', borderBottom: '2px solid #ccc', paddingBottom: '10px' }}>
                <a href="/members" style={{ fontWeight: 'bold', color: '#2563eb', textDecoration: 'none' }}>Members</a>
                <a href="/attendance" style={{ fontWeight: 'bold', color: '#2563eb', textDecoration: 'none' }}>Attendance</a>
                <a href="/finance" style={{ fontWeight: 'bold', color: '#2563eb', textDecoration: 'none' }}>Finance</a>
            </div>

            <h1 style={{ fontSize: '24px', fontWeight: 'bold', marginBottom: '20px' }}>Financial Management</h1>

            {/* SUMMARY CARDS */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '20px', marginBottom: '30px' }}>
                <div style={{ background: '#dcfce7', padding: '20px', borderRadius: '8px', border: '1px solid #bbf7d0' }}>
                    <h3 style={{ color: '#166534', fontSize: '14px', fontWeight: 'bold' }}>TOTAL INCOME</h3>
                    <p style={{ fontSize: '28px', fontWeight: 'bold', color: '#166534' }}>₵{totalIncome.toFixed(2)}</p>
                </div>
                <div style={{ background: '#fee2e2', padding: '20px', borderRadius: '8px', border: '1px solid #fecaca' }}>
                    <h3 style={{ color: '#991b1b', fontSize: '14px', fontWeight: 'bold' }}>TOTAL EXPENSES</h3>
                    <p style={{ fontSize: '28px', fontWeight: 'bold', color: '#991b1b' }}>₵{totalExpense.toFixed(2)}</p>
                </div>
                <div style={{ background: '#dbeafe', padding: '20px', borderRadius: '8px', border: '1px solid #bfdbfe' }}>
                    <h3 style={{ color: '#1e40af', fontSize: '14px', fontWeight: 'bold' }}>NET BALANCE</h3>
                    <p style={{ fontSize: '28px', fontWeight: 'bold', color: '#1e40af' }}>₵{(totalIncome - totalExpense).toFixed(2)}</p>
                </div>
            </div>

            {/* THE FORM */}
            <div style={{ background: '#f3f4f6', padding: '20px', borderRadius: '8px', marginBottom: '40px' }}>
                <div style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
                    <button 
                        onClick={() => switchTab('income')}
                        style={{ padding: '10px 20px', borderRadius: '4px', border: 'none', cursor: 'pointer', fontWeight: 'bold', background: activeTab === 'income' ? '#16a34a' : '#e5e7eb', color: activeTab === 'income' ? 'white' : 'black' }}
                    >
                        + Record Income
                    </button>
                    <button 
                        onClick={() => switchTab('expense')}
                        style={{ padding: '10px 20px', borderRadius: '4px', border: 'none', cursor: 'pointer', fontWeight: 'bold', background: activeTab === 'expense' ? '#dc2626' : '#e5e7eb', color: activeTab === 'expense' ? 'white' : 'black' }}
                    >
                        - Record Expense
                    </button>
                </div>

                <form onSubmit={submit} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '15px' }}>
                    <div>
                        <label>Amount (₵) *</label>
                        <input type="number" step="0.01" value={data.amount} onChange={e => setData('amount', e.target.value)} style={{ width: '100%', padding: '8px' }} />
                        {errors.amount && <div style={{ color: 'red', fontSize: '12px' }}>{errors.amount}</div>}
                    </div>

                    <div>
                        <label>Category *</label>
                        <select value={data.category} onChange={e => setData('category', e.target.value)} style={{ width: '100%', padding: '8px' }}>
                            {activeTab === 'income' ? (
                                <>
                                    <option value="Offerings">Offerings</option>
                                    <option value="Donations">Donations</option>
                                    <option value="Missions">Missions</option>
                                </>
                            ) : (
                                <>
                                    <option value="Utilities">Utilities</option>
                                    <option value="Salaries">Salaries</option>
                                    <option value="Maintenance">Maintenance</option>
                                    <option value="Events">Events</option>
                                </>
                            )}
                        </select>
                    </div>

                    <div>
                        <label>Payment Method *</label>
                        <select value={data.payment_method} onChange={e => setData('payment_method', e.target.value)} style={{ width: '100%', padding: '8px' }}>
                            <option value="cash">Cash</option>
                            <option value="cheque">Cheque</option>
                            <option value="bank_transfer">Bank Transfer</option>
                        </select>
                    </div>

                    <div>
                        <label>Date *</label>
                        <input type="date" value={data.transaction_date} onChange={e => setData('transaction_date', e.target.value)} style={{ width: '100%', padding: '8px' }} />
                    </div>

                    <div style={{ gridColumn: 'span 2' }}>
                        <label>Description</label>
                        <input type="text" value={data.description} onChange={e => setData('description', e.target.value)} style={{ width: '100%', padding: '8px' }} placeholder="Optional note..." />
                    </div>

                    <div style={{ gridColumn: 'span 3' }}>
                        <button type="submit" disabled={processing} style={{ background: activeTab === 'income' ? '#16a34a' : '#dc2626', color: 'white', padding: '10px 20px', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
                            {processing ? 'Saving...' : 'Save Transaction'}
                        </button>
                    </div>
                </form>
            </div>

            {/* THE TABLE & FILTERS */}
            <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '15px' }}>
                    <h2 style={{ fontSize: '18px', fontWeight: 'bold' }}>Transaction Ledger</h2>
                    
                    <div style={{ display: 'flex', gap: '10px', alignItems: 'flex-end' }}>
                        <div>
                            <label style={{ fontSize: '12px', display: 'block', marginBottom: '2px' }}>Start Date</label>
                            <input type="date" value={startDate} onChange={e => setStartDate(e.target.value)} style={{ padding: '6px', borderRadius: '4px', border: '1px solid #ccc' }} />
                        </div>
                        <div>
                            <label style={{ fontSize: '12px', display: 'block', marginBottom: '2px' }}>End Date</label>
                            <input type="date" value={endDate} onChange={e => setEndDate(e.target.value)} style={{ padding: '6px', borderRadius: '4px', border: '1px solid #ccc' }} />
                        </div>
                        <button onClick={applyFilter} style={{ background: '#2563eb', color: 'white', padding: '7px 15px', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
                            Filter
                        </button>
                        {(filters.start_date || filters.end_date) && (
                            <button onClick={clearFilter} style={{ background: '#6b7280', color: 'white', padding: '7px 15px', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
                                Clear
                            </button>
                        )}
                    </div>
                </div>

                <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                    <thead>
                        <tr style={{ background: '#e5e7eb' }}>
                            <th style={{ padding: '10px', borderBottom: '1px solid #ccc' }}>Date</th>
                            <th style={{ padding: '10px', borderBottom: '1px solid #ccc' }}>Type</th>
                            <th style={{ padding: '10px', borderBottom: '1px solid #ccc' }}>Category</th>
                            <th style={{ padding: '10px', borderBottom: '1px solid #ccc' }}>Amount</th>
                            <th style={{ padding: '10px', borderBottom: '1px solid #ccc' }}>Method</th>
                            <th style={{ padding: '10px', borderBottom: '1px solid #ccc' }}>Status</th>
                            <th style={{ padding: '10px', borderBottom: '1px solid #ccc' }}>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {transactions.length === 0 ? (
                            <tr>
                                <td colSpan="7" style={{ padding: '20px', textAlign: 'center', color: '#666' }}>No transactions found for this period.</td>
                            </tr>
                        ) : (
                            transactions.map((t) => (
                                <tr key={t.id} style={{ borderBottom: '1px solid #eee', opacity: t.status === 'voided' ? 0.5 : 1 }}>
                                    <td style={{ padding: '10px' }}>{t.transaction_date}</td>
                                    <td style={{ padding: '10px' }}>
                                        <span style={{ color: t.type === 'income' ? '#16a34a' : '#dc2626', fontWeight: 'bold' }}>
                                            {t.type === 'income' ? '+' : '-'}
                                        </span>
                                    </td>
                                    <td style={{ padding: '10px' }}>{t.category}</td>
                                    <td style={{ padding: '10px', fontWeight: 'bold', color: t.type === 'income' ? '#16a34a' : '#dc2626' }}>
                                        ₵{parseFloat(t.amount).toFixed(2)}
                                    </td>
                                    <td style={{ padding: '10px', textTransform: 'capitalize' }}>{t.payment_method.replace('_', ' ')}</td>
                                    <td style={{ padding: '10px' }}>
                                        {t.status === 'voided' ? (
                                            <span style={{ background: '#fee2e2', color: '#991b1b', padding: '4px 8px', borderRadius: '4px', fontSize: '12px' }} title={`Reason: ${t.void_reason}`}>
                                                Voided
                                            </span>
                                        ) : (
                                            <span style={{ background: '#dcfce7', color: '#166534', padding: '4px 8px', borderRadius: '4px', fontSize: '12px' }}>
                                                Completed
                                            </span>
                                        )}
                                    </td>
                                    <td style={{ padding: '10px' }}>
                                        {t.status === 'completed' && (
                                            <button 
                                                onClick={() => handleVoidClick(t)}
                                                style={{ background: '#f59e0b', color: 'white', padding: '5px 10px', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '12px' }}
                                            >
                                                Void
                                            </button>
                                        )}
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>

            {/* VOID MODAL */}
            {voidingTransaction && (
                <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}>
                    <div style={{ background: 'white', padding: '30px', borderRadius: '8px', width: '400px' }}>
                        <h3 style={{ fontSize: '18px', fontWeight: 'bold', marginBottom: '15px' }}>Void Transaction</h3>
                        <p style={{ marginBottom: '15px', fontSize: '14px', color: '#555' }}>
                            You are about to void a <strong>{voidingTransaction.type}</strong> of <strong>₵{parseFloat(voidingTransaction.amount).toFixed(2)}</strong>. 
                            This action will keep the record but mark it as invalid. Please provide a reason.
                        </p>
                        <input 
                            type="text" 
                            placeholder="e.g., Entered wrong amount" 
                            value={voidReason}
                            onChange={e => setVoidReason(e.target.value)}
                            style={{ width: '100%', padding: '10px', marginBottom: '20px', border: '1px solid #ccc', borderRadius: '4px' }}
                        />
                        <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
                            <button onClick={() => setVoidingTransaction(null)} style={{ padding: '10px 20px', border: 'none', borderRadius: '4px', cursor: 'pointer', background: '#e5e7eb' }}>
                                Cancel
                            </button>
                            <button onClick={confirmVoid} style={{ padding: '10px 20px', border: 'none', borderRadius: '4px', cursor: 'pointer', background: '#dc2626', color: 'white' }}>
                                Confirm Void
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}