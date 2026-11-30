<?php

namespace App\Http\Controllers;

use App\Models\ActivityLog;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ActivityLogController extends Controller
{
    public function index(Request $request)
    {
        $filterDate = $request->input('filter_date');

        $logs = ActivityLog::with('user')
            ->when($filterDate, function ($query, $filterDate) {
                return $query->whereDate('created_at', $filterDate);
            })
            ->orderBy('created_at', 'desc')
            ->paginate(20)
            ->withQueryString();

        return Inertia::render('Logs/Index', [
            'logs' => $logs,
            'filters' => $request->only(['filter_date'])
        ]);
    }
}