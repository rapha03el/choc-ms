<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\MemberController;
use App\Http\Controllers\AttendanceController;
use App\Http\Controllers\TransactionController;
use App\Http\Controllers\EventController;
use App\Http\Controllers\SermonController;
use App\Http\Controllers\SmsController;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\UserController;
use App\Http\Controllers\ReportController;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\ActivityLogController;

// Protected Routes (Requires Login)
Route::middleware('auth')->group(function () {
    Route::get('/', function () {
        // Redirect based on role on the home page
        if (auth()->user()->role === 'finance') {
            return redirect()->route('finance.index');
        }
        return redirect()->route('dashboard');
    });
    Route::get('/reports', function () {
        return Inertia\Inertia::render('Reports/Index');
    })->name('reports.index');

    Route::get('/dashboard', [DashboardController::class, 'index'])->name('dashboard');

    // ADMIN, SECRETARY, PASTOR ROUTES 
    Route::middleware('role:admin,secretary,pastor')->group(function () {
        Route::get('/members', [MemberController::class, 'index'])->name('members.index');
        Route::post('/members', [MemberController::class, 'store'])->name('members.store');
        Route::get('/members/{member}', [MemberController::class, 'show'])->name('members.show');
        Route::put('/members/{member}', [MemberController::class, 'update'])->name('members.update');

        Route::get('/attendance', [AttendanceController::class, 'index'])->name('attendance.index');
        Route::post('/attendance', [AttendanceController::class, 'store'])->name('attendance.store');
        Route::put('/attendance/{attendance}', [AttendanceController::class, 'update'])->name('attendance.update');

        Route::middleware('role:admin,secretary,pastor')->group(function () {
        Route::get('/reports/attendance', [ReportController::class, 'attendanceReport'])->name('reports.attendance');
        Route::get('/reports/birthdays', [ReportController::class, 'birthdayReport'])->name('reports.birthdays');
        });
    });

    // ADMIN & FINANCE ROUTES
    Route::middleware('role:admin,finance')->group(function () {
        Route::get('/finance', [TransactionController::class, 'index'])->name('finance.index');
        Route::post('/finance', [TransactionController::class, 'store'])->name('finance.store');
        Route::put('/finance/{transaction}/void', [TransactionController::class, 'void'])->name('finance.void');

        Route::middleware('role:admin,finance')->group(function () {
        Route::get('/reports/financial', [ReportController::class, 'financialReport'])->name('reports.financial');
        });
    });

    // ADMIN ONLY ROUTES
    Route::middleware('role:admin')->group(function () {
        Route::get('/admin/events', [EventController::class, 'index'])->name('events.index');
        Route::post('/admin/events', [EventController::class, 'store'])->name('events.store');
        Route::put('/admin/events/{event}', [EventController::class, 'update'])->name('events.update');

        Route::get('/admin/sermons', [SermonController::class, 'index'])->name('sermons.index');
        Route::post('/admin/sermons', [SermonController::class, 'store'])->name('sermons.store');
        Route::put('/admin/sermons/{sermon}', [SermonController::class, 'update'])->name('sermons.update');

        Route::get('/admin/sms', [SmsController::class, 'index'])->name('sms.index');
        Route::post('/admin/sms', [SmsController::class, 'send'])->name('sms.send');
        
        Route::get('/admin/users', [UserController::class, 'index'])->name('users.index');
        Route::post('/admin/users', [UserController::class, 'store'])->name('users.store');
        Route::put('/admin/users/{user}/toggle', [UserController::class, 'toggleActive'])->name('users.toggle');

        Route::get('/admin/logs', [ActivityLogController::class, 'index'])->name('logs.index');

        Route::put('/admin/users/{user}', [UserController::class, 'update'])->name('users.update');
    });
});

// Public routes
Route::get('/sermons', [SermonController::class, 'publicIndex'])->name('sermons.public');
Route::get('/login', [AuthController::class, 'showLogin'])->name('login');
Route::post('/login', [AuthController::class, 'login']);
Route::post('/logout', [AuthController::class, 'logout'])->name('logout');
Route::get('/events', [EventController::class, 'publicIndex'])->name('events.public');