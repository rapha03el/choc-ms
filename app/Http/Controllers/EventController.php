<?php

namespace App\Http\Controllers;

use App\Models\Event;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\Storage;
use App\Models\ActivityLog;

class EventController extends Controller
{
    // Public page to view events
    public function publicIndex()
    {
        $today = now()->toDateString();

        // Upcoming: Today or later, soonest first
        $upcomingEvents = Event::where('event_date', '>=', $today)
            ->orderBy('event_date', 'asc')
            ->orderBy('event_time', 'asc')
            ->get();

        // Past: Before today, most recent first
        $pastEvents = Event::where('event_date', '<', $today)
            ->orderBy('event_date', 'desc')
            ->get();
        
        return Inertia::render('Events/PublicIndex', [
            'upcomingEvents' => $upcomingEvents,
            'pastEvents' => $pastEvents
        ]);
    }

    // Admin page to manage events
    public function index(Request $request)
    {
        $startDate = $request->input('start_date');
        $endDate = $request->input('end_date');

        $events = Event::when($startDate, function ($query, $startDate) {
                return $query->whereDate('event_date', '>=', $startDate);
            })
            ->when($endDate, function ($query, $endDate) {
                return $query->whereDate('event_date', '<=', $endDate);
            })
            ->orderBy('event_date', 'asc')
            ->paginate(10) // CHANGED TO PAGINATE
            ->withQueryString(); // Keeps the dates in the URL
        
        return Inertia::render('Events/Index', [
            'events' => $events,
            'filters' => $request->only(['start_date', 'end_date'])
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
        ActivityLog::record('Event Created', 'Created event: ' . $validated['title']);

        return redirect()->back()->with('success', 'Event created successfully!');
    }

    public function update(Request $request, Event $event)
    {
        
    if ($request->isMethod('PUT') && $request->hasFile('poster')) {
            $request->merge(['poster' => $request->file('poster')]);
        }
        
            $validated = $request->validate([
            'title' => 'required|string|max:255',
            'event_date' => 'required|date',
            'event_time' => 'required',
            'location' => 'required|string|max:255',
            'description' => 'required|string',
            'poster' => 'nullable|image|max:5120', // Max 5MB image
        ]);

        // Check if a new poster was uploaded
        if ($request->hasFile('poster')) {
            // Delete the old poster if it exists
            if ($event->poster_path) {
                \Illuminate\Support\Facades\Storage::disk('public')->delete($event->poster_path);
            }
            // Store the new one
            $path = $request->file('poster')->store('posters', 'public');
            $validated['poster_path'] = $path;
        }

        $event->update($validated);
        ActivityLog::record('Event Updated', 'Updated event: ' . $validated['title']);

        return redirect()->back()->with('success', 'Event updated successfully!');
    }
}