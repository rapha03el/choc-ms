<?php

namespace App\Http\Controllers;

use App\Models\Transaction;
use Illuminate\Http\Request;
use Inertia\Inertia;

class TransactionController extends Controller
{
        public function index(Request $request)
    {
        // Get the filter dates from the URL
        $startDate = $request->input('start_date');
        $endDate = $request->input('end_date');

        $transactions = Transaction::with('user')
            ->when($startDate, function ($query, $startDate) {
                $query->whereDate('transaction_date', '>=', $startDate);
            })
            ->when($endDate, function ($query, $endDate) {
                $query->whereDate('transaction_date', '<=', $endDate);
            })
            ->orderBy('transaction_date', 'desc')
            ->get();
        
        return Inertia::render('Finance/Index', [
            'transactions' => $transactions,
            'filters' => $request->only(['start_date', 'end_date']) // Pass filters back to React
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

        return redirect()->back()->with('success', 'Transaction voided successfully!');
    }
}