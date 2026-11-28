import React, { useState } from 'react';
import { useForm, router } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';

export default function Index({ transactions, totals, filters }) {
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

    const inputStyle = "w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm text-gray-800 focus:bg-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 outline-none";
    const labelStyle = "block text-sm font-semibold text-gray-600 mb-1.5";

    return (
        <AuthenticatedLayout>
            <div className="max-w-7xl mx-auto space-y-6">
                <h1 className="text-4xl font-bold text-gray-800">Financial Management</h1>

                {/* SUMMARY CARDS */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="bg-green-50 p-6 rounded-xl border border-green-100 shadow-sm relative overflow-hidden">
                        <div className="absolute top-0 right-0 p-4 opacity-10"><span className="text-7xl font-bold text-green-600 leading-none">₵</span></div>
                        <h3 className="text-green-700 text-xs font-bold uppercase tracking-wider mb-2">Grand Total Income</h3>
                        <p className="text-3xl font-bold text-green-800">₵{Number(totals.income).toFixed(2)}</p>
                    </div>
                    <div className="bg-red-50 p-6 rounded-xl border border-red-100 shadow-sm relative overflow-hidden">
                        <div className="absolute top-0 right-0 p-4 opacity-10"><svg className="w-16 h-16 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 17h8m0 0V9m0 8l-8-8-4 4-6-6"></path></svg></div>
                        <h3 className="text-red-700 text-xs font-bold uppercase tracking-wider mb-2">Grand Total Expenses</h3>
                        <p className="text-3xl font-bold text-red-800">₵{Number(totals.expense).toFixed(2)}</p>
                    </div>
                    <div className="bg-blue-50 p-6 rounded-xl border border-blue-100 shadow-sm relative overflow-hidden">
                        <div className="absolute top-0 right-0 p-4 opacity-10"><svg className="w-16 h-16 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3"></path></svg></div>
                        <h3 className="text-blue-700 text-xs font-bold uppercase tracking-wider mb-2">Grand Net Balance</h3>
                        <p className="text-3xl font-bold text-blue-800">₵{(Number(totals.income) - Number(totals.expense)).toFixed(2)}</p>
                    </div>
                </div>

                {/* THE FORM */}
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                    <div className="flex gap-3 mb-6 border-b border-gray-100 pb-4">
                        <button 
                            onClick={() => switchTab('income')}
                            className={`px-6 py-2 rounded-lg font-bold text-sm transition-colors ${activeTab === 'income' ? 'bg-green-600 text-white shadow-sm' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
                        >
                            + Record Income
                        </button>
                        <button 
                            onClick={() => switchTab('expense')}
                            className={`px-6 py-2 rounded-lg font-bold text-sm transition-colors ${activeTab === 'expense' ? 'bg-red-600 text-white shadow-sm' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
                        >
                            - Record Expense
                        </button>
                    </div>

                    <form onSubmit={submit} className="grid grid-cols-1 md:grid-cols-3 gap-5">
                        <div>
                            <label className={labelStyle}>Amount (₵) *</label>
                            <input type="number" step="0.01" value={data.amount} onChange={e => setData('amount', e.target.value)} className={inputStyle} placeholder="0.00" />
                            {errors.amount && <div className="text-red-500 text-xs mt-1">{errors.amount}</div>}
                        </div>

                        <div>
                            <label className={labelStyle}>Category *</label>
                            <select value={data.category} onChange={e => setData('category', e.target.value)} className={inputStyle}>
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
                            <label className={labelStyle}>Payment Method *</label>
                            <select value={data.payment_method} onChange={e => setData('payment_method', e.target.value)} className={inputStyle}>
                                <option value="cash">Cash</option>
                                <option value="cheque">Cheque</option>
                                <option value="bank_transfer">Bank Transfer</option>
                            </select>
                        </div>

                        <div>
                            <label className={labelStyle}>Date *</label>
                            <input type="date" value={data.transaction_date} onChange={e => setData('transaction_date', e.target.value)} className={inputStyle} />
                        </div>

                        <div className="md:col-span-2">
                            <label className={labelStyle}>Description</label>
                            <input type="text" value={data.description} onChange={e => setData('description', e.target.value)} className={inputStyle} placeholder="Optional note..." />
                        </div>

                        <div className="md:col-span-3">
                            <button type="submit" disabled={processing} className={`px-6 py-2.5 text-white font-semibold rounded-lg shadow-sm transition-all duration-200 ${activeTab === 'income' ? 'bg-green-600 hover:bg-green-700' : 'bg-red-600 hover:bg-red-700'}`}>
                                {processing ? 'Saving...' : 'Save Transaction'}
                            </button>
                        </div>
                    </form>
                </div>

                {/* THE TABLE & FILTERS */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                    <div className="p-6 border-b border-gray-100 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-gray-50/50">
                        <h2 className="text-lg font-bold text-gray-800">Transaction Ledger ({transactions.total})</h2>
                        
                        <div className="flex flex-wrap gap-3 items-center">
                            <div className="flex items-center gap-2">
                                <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">From</label>
                                <input type="date" value={startDate} onChange={e => setStartDate(e.target.value)} className="p-1.5 border border-gray-300 rounded text-sm focus:ring-blue-500 focus:border-blue-500" />
                            </div>
                            <div className="flex items-center gap-2">
                                <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">To</label>
                                <input type="date" value={endDate} onChange={e => setEndDate(e.target.value)} className="p-1.5 border border-gray-300 rounded text-sm focus:ring-blue-500 focus:border-blue-500" />
                            </div>
                            <button onClick={applyFilter} className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-1.5 rounded text-sm font-medium transition-colors">
                                Apply
                            </button>
                            {(filters.start_date || filters.end_date) && (
                                <button onClick={clearFilter} className="bg-gray-200 hover:bg-gray-300 text-gray-700 px-4 py-1.5 rounded text-sm font-medium transition-colors">
                                    Clear
                                </button>
                            )}
                        </div>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="bg-gray-50 text-gray-500 text-xs uppercase tracking-wider">
                                    <th className="p-4 font-semibold">Date</th>
                                    <th className="p-4 font-semibold">Type</th>
                                    <th className="p-4 font-semibold">Category</th>
                                    <th className="p-4 font-semibold">Amount</th>
                                    <th className="p-4 font-semibold">Method</th>
                                    <th className="p-4 font-semibold">Status</th>
                                    <th className="p-4 font-semibold text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {transactions.data.length === 0 ? (
                                    <tr>
                                        <td colSpan="7" className="p-8 text-center text-gray-500">No transactions found for this period.</td>
                                    </tr>
                                ) : (
                                    transactions.data.map((t) => (
                                        <tr key={t.id} className={`hover:bg-gray-50 transition-colors ${t.status === 'voided' ? 'opacity-50' : ''}`}>
                                            <td className="p-4 text-sm text-gray-600">{t.transaction_date}</td>
                                            <td className="p-4">
                                                <span className={`font-bold ${t.type === 'income' ? 'text-green-600' : 'text-red-600'}`}>
                                                    {t.type === 'income' ? '+' : '-'}
                                                </span>
                                            </td>
                                            <td className="p-4 text-sm font-medium text-gray-800">{t.category}</td>
                                            <td className={`p-4 font-bold ${t.type === 'income' ? 'text-green-600' : 'text-red-600'}`}>
                                                ₵{parseFloat(t.amount).toFixed(2)}
                                            </td>
                                            <td className="p-4 text-sm text-gray-600 capitalize">{t.payment_method.replace('_', ' ')}</td>
                                            <td className="p-4">
                                                {t.status === 'voided' ? (
                                                    <span className="bg-red-100 text-red-700 px-2 py-1 rounded-full text-[10px] font-bold uppercase tracking-wide" title={`Reason: ${t.void_reason}`}>
                                                        Voided
                                                    </span>
                                                ) : (
                                                    <span className="bg-green-100 text-green-700 px-2 py-1 rounded-full text-[10px] font-bold uppercase tracking-wide">
                                                        Completed
                                                    </span>
                                                )}
                                            </td>
                                            <td className="p-4 text-right">
                                                {t.status === 'completed' && (
                                                    <button 
                                                        onClick={() => handleVoidClick(t)}
                                                        className="inline-flex items-center px-3 py-1.5 border border-red-200 text-red-600 bg-white hover:bg-red-50 rounded-md text-xs font-semibold transition-colors shadow-sm"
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

                    {/* PAGINATION LINKS */}
                    <div className="p-4 border-t border-gray-100 bg-gray-50 flex items-center justify-between">
                        <div className="text-sm text-gray-500">
                            Showing <span className="font-bold text-gray-800">{transactions.from || 0}</span> to <span className="font-bold text-gray-800">{transactions.to || 0}</span> of <span className="font-bold text-gray-800">{transactions.total}</span> results
                        </div>
                        
                        <div className="flex gap-1">
                            {transactions.links.map((link, index) => (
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

            {/* VOID MODAL */}
            {voidingTransaction && (
                <div className="fixed inset-0 bg-gray-900/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
                    <div className="bg-white rounded-xl shadow-xl max-w-md w-full overflow-hidden">
                        <div className="p-6">
                            <h3 className="text-xl font-bold text-gray-800 mb-2">Void Transaction</h3>
                            <p className="text-sm text-gray-600 mb-4">
                                You are about to void a <strong>{voidingTransaction.type}</strong> of <strong>₵{parseFloat(voidingTransaction.amount).toFixed(2)}</strong>. 
                                This action will keep the record but mark it as invalid. Please provide a reason.
                            </p>
                            <input 
                                type="text" 
                                placeholder="e.g., Entered wrong amount" 
                                value={voidReason}
                                onChange={e => setVoidReason(e.target.value)}
                                className={inputStyle}
                            />
                        </div>
                        <div className="bg-gray-50 px-6 py-4 flex justify-end gap-3 border-t border-gray-100">
                            <button onClick={() => setVoidingTransaction(null)} className="px-5 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                                Cancel
                            </button>
                            <button onClick={confirmVoid} className="px-5 py-2 text-sm font-medium text-white bg-red-600 rounded-lg hover:bg-red-700 transition-colors shadow-sm">
                                Confirm Void
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </AuthenticatedLayout>
    );
}