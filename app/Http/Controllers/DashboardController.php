<?php

namespace App\Http\Controllers;

use App\Models\User;
use App\Models\Event;
use App\Models\Member;
use App\Models\Attendance;
use App\Models\Transaction;
use Illuminate\Http\Request;
use Inertia\Inertia;

class DashboardController extends Controller
{
        public function index() {
        $user = auth()->user();

        // 1. Total System Users
        $totalUsers = User::where('is_active', true)->count();

        // 2. Upcoming Events
        $upcomingEvents = Event::where('event_date', '>=', now()->toDateString())
            ->orderBy('event_date', 'asc')
            ->take(3)
            ->get();

        // 3. Attendance (Most recent record)
        $latestAttendance = Attendance::orderBy('date', 'desc')->first();

        // 4. Total Active Members
        $totalMembers = Member::where('status', 'active')->count();

        // 5. Newest Members (for the "New Signups" section)
        $newestMembers = Member::orderBy('created_at', 'desc')->take(5)->get();

        // 6. Recent Activity (Filtered by Role)
        $activities = collect();

        // Only Admin, Secretary, and Pastor can see Member activities
        if (in_array($user->role, ['admin', 'secretary', 'pastor'])) {
            $recentMembers = Member::latest()->take(3)->get()->map(function($m) {
                return [
                    'message' => "New member added: {$m->name}",
                    'time' => $m->created_at->diffForHumans(),
                    'icon' => 'user' // Using an SVG identifier
                ];
            });
            $activities = $activities->concat($recentMembers);
        }

        // Only Admin and Finance can see Finance activities
        if (in_array($user->role, ['admin', 'finance'])) {
            $recentFinance = Transaction::latest()->take(3)->get()->map(function($t) {
                return [
                    'message' => "Finance updated: " . ucfirst($t->type) . " of GHS " . number_format($t->amount, 2),
                    'time' => $t->created_at->diffForHumans(),
                    'icon' => 'finance'
                ];
            });
            $activities = $activities->concat($recentFinance);
        }

        // Everyone can see Attendance activities
        if (in_array($user->role, ['admin', 'secretary', 'pastor'])) {
            $recentAttendance = Attendance::latest()->take(2)->get()->map(function($a) {
                return [
                    'message' => "Attendance recorded for {$a->date} ({$a->total_count} total)",
                    'time' => $a->created_at->diffForHumans(),
                    'icon' => 'calendar'
                ];
            });
            $activities = $activities->concat($recentAttendance);
        }

        // Sort and limit to 5
        $activities = $activities->sortByDesc('time')->take(5)->values();

        return Inertia::render('Dashboard', [
            'stats' => [
                'totalUsers' => $totalUsers,
                'totalMembers' => $totalMembers,
                'attendance' => $latestAttendance ? [
                    'total' => $latestAttendance->total_count,
                    'adults' => $latestAttendance->adults_count,
                    'children' => $latestAttendance->children_count,
                    'date' => $latestAttendance->date,
                ] : null,
            ],
            'upcomingEvents' => $upcomingEvents,
            'newestMembers' => $newestMembers,
            'activities' => $activities,
        ]);
    }
}
