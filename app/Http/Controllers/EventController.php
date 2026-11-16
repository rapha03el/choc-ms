<?php

namespace App\Http\Controllers;

use App\Models\Event;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\Storage;

class EventController extends Controller
{
    // Public page to view events
    public function publicIndex()
    {
        // Get all events, sorted by upcoming date first
        $events = Event::orderBy('event_date', 'asc')->get();
        
        return Inertia::render('Events/PublicIndex', [
            'events' => $events
        ]);
    }

    // Admin page to manage events
    public function index()
    {
        $events = Event::orderBy('event_date', 'asc')->get();
        
        return Inertia::render('Events/Index', [
            'events' => $events
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'event_date' => 'required|date',
            'event_time' => 'required',
            'location' => 'required|string|max:255',
            'description' => 'required|string',
            'poster' => 'nullable|image|max:5120', // Max 5MB image
        ]);

        if ($request->hasFile('poster')) {
            // Store the image in storage/app/public/posters
            $path = $request->file('poster')->store('posters', 'public');
            $validated['poster_path'] = $path;
        }

        Event::create($validated);

        return redirect()->back()->with('success', 'Event created successfully!');
    }
}