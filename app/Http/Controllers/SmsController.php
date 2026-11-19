<?php

namespace App\Http\Controllers;

use App\Models\Member;
use App\Models\SmsLog;
use Illuminate\Http\Request;
use Inertia\Inertia;

class SmsController extends Controller
{
    public function index(Request $request)
    {
        $members = Member::where('status', 'active')
            ->whereNotNull('phone')
            ->orderBy('name')
            ->get(['id', 'name', 'phone']);

        // Check if a date filter is applied
        $filterDate = $request->input('filter_date');

        $logs = SmsLog::when($filterDate, function ($query, $filterDate) {
                return $query->whereDate('created_at', $filterDate);
            })
            ->orderBy('created_at', 'desc')
            ->take(200) // Increased limit
            ->get();

        return Inertia::render('Sms/Index', [
            'members' => $members,
            'logs' => $logs,
            'filters' => $request->only(['filter_date']) // Pass filter back to React
        ]);
    }

    public function send(Request $request)
    {
        $validated = $request->validate([
            'message' => 'required|string|max:160', // Standard SMS length
            'recipient_ids' => 'required|array',
        ]);

        $members = Member::whereIn('id', $validated['recipient_ids'])->get();

        foreach ($members as $member) {
            // In the future, we will put the Arkesel/Hubtel API call right here.
            // For now, we simulate a successful send.
            
            SmsLog::create([
                'recipient_phone' => $member->phone,
                'message' => $validated['message'],
                'status' => 'sent',
            ]);
        }

        return redirect()->back()->with('success', 'SMS messages queued and sent successfully!');
    }
}