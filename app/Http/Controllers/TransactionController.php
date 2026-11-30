<?php

namespace App\Http\Controllers;

use App\Models\Transaction;
use Illuminate\Http\Request;
use Inertia\Inertia;
use App\Models\ActivityLog;

class TransactionController extends Controller
{
    public function index(Request $request)
    {
        $startDate = $request->input('start_date');
        $endDate = $request->input('end_date');

        // 1. Base Query for Filters
        $baseQuery = Transaction::when($startDate, function ($q, $startDate) {
                return $q->whereDate('transaction_date', '>=', $startDate);
            })
            ->when($endDate, function ($q, $endDate) {
                return $q->whereDate('transaction_date', '<=', $endDate);
            });

        // 2. Calculate Grand Totals (Only for 'completed' transactions)
        $totalIncome = (clone $baseQuery)->where('type', 'income')->where('status', 'completed')->sum('amount');
        $totalExpense = (clone $baseQuery)->where('type', 'expense')->where('status', 'completed')->sum('amount');

        // 3. Get Paginated Results (Include BOTH 'completed' and 'voided' for the table)
        $transactions = $baseQuery->with('user')
            ->orderBy('transaction_date', 'desc')
            ->paginate(10)
            ->withQueryString();
        
        return Inertia::render('Finance/Index', [
            'transactions' => $transactions,
            'totals' => [
                'income' => $totalIncome,
                'expense' => $totalExpense,
            ],
            'filters' => $request->only(['start_date', 'end_date'])
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'type' => 'required|in:income,expense',
            'category' => 'required|string|max:255',
            'amount' => 'required|numeric|min:0.01',
            'payment_method' => 'required|in:cash,cheque,bank_transfer',
            'transaction_date' => 'required|date',
            'description' => 'nullable|string',
        ]);

        // Automatically attach the logged-in user's ID
        $validated['recorded_by'] = auth()->id();

        Transaction::create($validated);
        ActivityLog::record('Finance Recorded', 'Recorded ' . $validated['type'] . ' of GHS ' . $validated['amount'] . ' for ' . $validated['category']);

        return redirect()->back()->with('success', 'Transaction recorded successfully!');
    }

    public function void(Request $request, Transaction $transaction)
    {
        $validated = $request->validate([
            'void_reason' => 'required|string|max:255',
        ]);

        // We do not delete. We mark it as voided.
        $transaction->update([
            'status' => 'voided',
            'void_reason' => $validated['void_reason'],
        ]);
        ActivityLog::record('Finance Voided', 'Voided transaction of GHS ' . $transaction->amount . '. Reason: ' . $validated['void_reason']);        

        return redirect()->back()->with('success', 'Transaction voided successfully!');
    }
}