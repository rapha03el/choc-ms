<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\MemberController;
use App\Http\Controllers\AttendanceController;
use App\Http\Controllers\TransactionController;
use App\Http\Controllers\EventController;
use App\Http\Controllers\SermonController;
use App\Http\Controllers\SmsController;

Route::get('/', function () {
    return redirect()->route('members.index');
});

Route::get('/members', [MemberController::class, 'index'])->name('members.index');
Route::get('/members/{member}', [MemberController::class, 'show'])->name('members.show');
Route::post('/members', [MemberController::class, 'store'])->name('members.store');
Route::put('/members/{member}', [MemberController::class, 'update'])->name('members.update');

Route::get('/attendance', [AttendanceController::class, 'index'])->name('attendance.index');
Route::post('/attendance', [AttendanceController::class, 'store'])->name('attendance.store');
Route::put('/attendance/{attendance}', [AttendanceController::class, 'update'])->name('attendance.update');

Route::get('/finance', [TransactionController::class, 'index'])->name('finance.index');
Route::post('/finance', [TransactionController::class, 'store'])->name('finance.store');
Route::put('/finance/{transaction}/void', [TransactionController::class, 'void'])->name('finance.void');

Route::get('/events', [EventController::class, 'publicIndex'])->name('events.public'); 
Route::get('/admin/events', [EventController::class, 'index'])->name('events.index');
Route::post('/admin/events', [EventController::class, 'store'])->name('events.store');

Route::get('/sermons', [SermonController::class, 'publicIndex'])->name('sermons.public');
Route::get('/admin/sermons', [SermonController::class, 'index'])->name('sermons.index');
Route::post('/admin/sermons', [SermonController::class, 'store'])->name('sermons.store');
Route::put('/admin/sermons/{sermon}', [SermonController::class, 'update'])->name('sermons.update');

Route::get('/admin/sms', [SmsController::class, 'index'])->name('sms.index');
Route::post('/admin/sms', [SmsController::class, 'send'])->name('sms.send');