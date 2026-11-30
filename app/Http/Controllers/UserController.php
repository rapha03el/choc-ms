<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Inertia\Inertia;
use App\Models\ActivityLog;

class UserController extends Controller
{
    public function index()
    {
        $users = User::orderBy('name')->get();
        return Inertia::render('Users/Index', [
            'users' => $users
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|string|email|max:255|unique:users',
            'password' => 'required|string|min:8',
            'role' => 'required|in:admin,secretary,finance,pastor',
        ]);

        $validated['password'] = Hash::make($validated['password']);
        
        User::create($validated);
        ActivityLog::record('User Created', 'Created user: ' . $validated['name']);

        return redirect()->back()->with('success', 'User created successfully!');
    }

    public function toggleActive(User $user)
    {
        // Prevent the admin from deactivating themselves
        if (auth()->id() === $user->id) {
            return redirect()->back()->withErrors(['error' => 'You cannot deactivate your own account.']);
        }

        $user->is_active = !$user->is_active;
        $user->save();
        ActivityLog::record('User Status Changed', 'Changed status for user: ' . $user->name . ' to ' . ($user->is_active ? 'active' : 'inactive'));

        return redirect()->back()->with('success', 'User status updated!');
    }
}