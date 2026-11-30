<?php

namespace App\Http\Controllers;

use App\Models\Member;
use App\Models\Attendance;
use App\Models\Transaction;
use Illuminate\Http\Request;
use Barryvdh\DomPDF\Facade\Pdf;
use App\Models\ActivityLog;

class ReportController extends Controller
{
    // 1. Monthly Financial Report
    public function financialReport(Request $request)
    {
        $month = $request->input('month', date('m'));
        $year = $request->input('year', date('Y'));

        $transactions = Transaction::whereMonth('transaction_date', $month)
            ->whereYear('transaction_date', $year)
            ->where('status', 'completed')
            ->get();

        $income = $transactions->where('type', 'income')->groupBy('category')->map->sum('amount');
        $expenses = $transactions->where('type', 'expense')->groupBy('category')->map->sum('amount');
        $totalIncome = $income->sum();
        $totalExpense = $expenses->sum();

        $data = [
            'month' => date('F', mktime(0, 0, 0, $month, 10)),
            'year' => $year,
            'income' => $income,
            'expenses' => $expenses,
            'totalIncome' => $totalIncome,
            'totalExpense' => $totalExpense,
            'netBalance' => $totalIncome - $totalExpense,
        ];

        ActivityLog::record('Financial Report Generated', "Generated financial report for {$year}-{$month}");
        $pdf = Pdf::loadView('reports.financial', $data);
        return $pdf->download("financial-report-{$year}-{$month}.pdf");
    }

    // 2. Monthly Attendance Report
    public function attendanceReport(Request $request)
    {
        $month = $request->input('month', date('m'));
        $year = $request->input('year', date('Y'));

        $attendances = Attendance::whereMonth('date', $month)
            ->whereYear('date', $year)
            ->orderBy('date', 'asc')
            ->get();

        $data = [
            'month' => date('F', mktime(0, 0, 0, $month, 10)),
            'year' => $year,
            'attendances' => $attendances,
            'totalAdults' => $attendances->sum('adults_count'),
            'totalChildren' => $attendances->sum('children_count'),
            'grandTotal' => $attendances->sum('total_count'),
        ];

        ActivityLog::record('Attendance Report Generated', "Generated attendance report for {$year}-{$month}");
        $pdf = Pdf::loadView('reports.attendance', $data);
        return $pdf->download("attendance-report-{$year}-{$month}.pdf");
    }

    // 3. Birthday List Report
    public function birthdayReport(Request $request)
    {
        $month = $request->input('month', date('m'));

        // Query members whose birthday month matches
        $members = Member::whereMonth('birthday', $month)
            ->orderByRaw('DAY(birthday)')
            ->get();

        $data = [
            'month' => date('F', mktime(0, 0, 0, $month, 10)),
            'members' => $members,
        ];

        ActivityLog::record('Birthday Report Generated', "Generated birthday report for {$month}");
        $pdf = Pdf::loadView('reports.birthdays', $data);
        return $pdf->download("birthday-list-{$month}.pdf");
    }
}