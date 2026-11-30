<?php

namespace App\Http\Controllers;

use App\Models\Member;
use Illuminate\Http\Request;
use Inertia\Inertia;
use App\Models\ActivityLog;

class MemberController extends Controller
{
    public function index(Request $request)
    {
        $search = $request->input('search');

        $members = Member::query()
            ->when($search, function ($query, $search) {
                $query->where('name', 'like', "%{$search}%")
                      ->orWhere('phone', 'like', "%{$search}%")
                      ->orWhere('email', 'like', "%{$search}%");
            })
            ->orderBy('name')
            ->paginate(10) 
            ->withQueryString();

        return Inertia::render('Members/Index', [
            'members' => $members,
            'filters' => $request->only(['search'])
        ]);
    }

    public function show(Member $member)
    {
        return Inertia::render('Members/Show', [
            'member' => $member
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
        ]);

        Member::create($validated);

        ActivityLog::record('created member', 'Added new member: ' . $validated['name'] . ' to members list');

        return redirect()->back()->with('success', 'Member added successfully!');
    }

    public function update(Request $request, Member $member)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'phone' => 'nullable|string|max:20',
            'email' => 'nullable|email|max:255',
            'address' => 'nullable|string',
            'birthday' => 'nullable|date',
            'date_joined' => 'required|date',
            'status' => 'required|in:active,inactive,visitor',
        ]);

        $member->update($validated);

        ActivityLog::record('updated member', 'Updated member details for ' . $member->name);

        return redirect()->back()->with('success', 'Member updated successfully!');
    }
}