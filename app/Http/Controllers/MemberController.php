<?php

namespace App\Http\Controllers;

use App\Models\Member;
use Illuminate\Http\Request;
use Inertia\Inertia;

class MemberController extends Controller
{
    public function index(Request $request)
    {
        // Get the search query from the URL (e.g., /members?search=John)
        $search = $request->input('search');

        $members = Member::query()
            ->when($search, function ($query, $search) {
                $query->where('name', 'like', "%{$search}%")
                      ->orWhere('phone', 'like', "%{$search}%")
                      ->orWhere('email', 'like', "%{$search}%");
            })
            ->orderBy('name')
            ->get();

        return Inertia::render('Members/Index', [
            'members' => $members,
            'filters' => $request->only(['search']) // Pass the search term back to React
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

        return redirect()->back()->with('success', 'Member updated successfully!');
    }
}