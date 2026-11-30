<?php

namespace App\Http\Controllers;

use App\Models\Sermon;
use Illuminate\Http\Request;
use Inertia\Inertia;
use App\Models\ActivityLog;

class SermonController extends Controller
{
    public function publicIndex()
    {
        $sermons = Sermon::orderBy('sermon_date', 'desc')->get();
        return Inertia::render('Sermons/PublicIndex', [
            'sermons' => $sermons
        ]);
    }

    public function index(Request $request)
    {
        $startDate = $request->input('start_date');
        $endDate = $request->input('end_date');

        $sermons = Sermon::when($startDate, function ($query, $startDate) {
                return $query->whereDate('sermon_date', '>=', $startDate);
            })
            ->when($endDate, function ($query, $endDate) {
                return $query->whereDate('sermon_date', '<=', $endDate);
            })
            ->orderBy('sermon_date', 'desc')
            ->paginate(10)
            ->withQueryString(); 
        
        return Inertia::render('Sermons/Index', [
            'sermons' => $sermons,
            'filters' => $request->only(['start_date', 'end_date'])
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'speaker' => 'required|string|max:255',
            'sermon_date' => 'required|date',
            'description' => 'nullable|string',
            'file' => 'required|file|mimes:pdf,mp3|max:51200', // Max size 50MB
        ]);

        if ($request->hasFile('file')) {
            $file = $request->file('file');
            $extension = $file->getClientOriginalExtension();
            $fileType = in_array($extension, ['mp3', 'wav', 'm4a']) ? 'audio' : 'document';
            $path = $file->store('sermons', 'public');
            $validated['file_path'] = $path;
            $validated['file_type'] = $fileType;
        }

        Sermon::create($validated);
        ActivityLog::record('Sermon Uploaded', 'Uploaded sermon: ' . $validated['title']);

        return redirect()->back()->with('success', 'Sermon uploaded successfully!');
    }

    public function update(Request $request, Sermon $sermon)
    {
        // Validate only the text fields (we are not requiring a new file upload)
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'speaker' => 'required|string|max:255',
            'sermon_date' => 'required|date',
            'description' => 'nullable|string',
        ]);

        $sermon->update($validated);
        ActivityLog::record('Sermon Updated', 'Updated sermon: ' . $validated['title']);

        return redirect()->back()->with('success', 'Sermon details updated successfully!');
    }
}