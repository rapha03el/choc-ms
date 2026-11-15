<?php

namespace App\Http\Controllers;

use App\Models\Member;
use Illuminate\Http\Request;
use Inertia\Inertia;

class MemberController extends Controller
{
    public function index()
    {
        $members = Member::orderBy('name')->get();
        return Inertia::render('Members/Index', [
            'members' => $members
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'phone' => 'nullable|string|max:20',
            'email' => 'nullable|email|max:255',
            'address' => 'nullable|string',
            'birthday' => 'nullable|date',
            'date_joined' => 'required|date',
            'status' => 'required|in:active,inactive,visitor',
            'is_first_timer' => 'boolean',
        ]);

        Member::create($validated);

        return redirect()->back()->with('success', 'Member added successfully!');
    }
}