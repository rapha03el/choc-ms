<?php

namespace App\Http\Controllers;

use App\Models\Attendance;
use Illuminate\Http\Request;
use Inertia\Inertia;
use App\Models\ActivityLog;

class AttendanceController extends Controller
{
    public function index(Request $request)
    {
        $attendances = Attendance::orderBy('date', 'desc')->paginate(10);
        
        // Get attendance for the current month for the chart
        $currentMonth = date('m');
        $currentYear = date('Y');
        
        $monthlyAttendance = Attendance::whereMonth('date', $currentMonth)
            ->whereYear('date', $currentYear)
            ->orderBy('date', 'asc')
            ->get();

        return Inertia::render('Attendance/Index', [
            'attendances' => $attendances,
            'monthlyAttendance' => $monthlyAttendance,
            'currentMonthName' => date('F Y')
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'date' => 'required|date|unique:attendances,date',
            'adults_count' => 'required|integer|min:0',
            'children_count' => 'required|integer|min:0',
        ]);

        // Auto-calculate the total (Adults + Children only)
        $validated['total_count'] = $validated['adults_count'] + $validated['children_count'];

        Attendance::create($validated);
        ActivityLog::record('Attendance Recorded', 'Recorded attendance for ' . $validated['date'] . ' (' . $validated['total_count'] . ' total)');        

        return redirect()->back()->with('success', 'Attendance recorded successfully!');
    }

    public function update(Request $request, Attendance $attendance)
    {
        $validated = $request->validate([
            'date' => 'required|date|unique:attendances,date,' . $attendance->id,
            'adults_count' => 'required|integer|min:0',
            'children_count' => 'required|integer|min:0',
        ]);

        $validated['total_count'] = $validated['adults_count'] + $validated['children_count'];

        $attendance->update($validated);
        ActivityLog::record('Attendance Updated', 'Updated attendance for ' . $validated['date'] . ' (' . $validated['total_count'] . ' total)');

        return redirect()->back()->with('success', 'Attendance updated successfully!');
    }
}