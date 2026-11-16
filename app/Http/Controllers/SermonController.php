<?php

namespace App\Http\Controllers;

use App\Models\Sermon;
use Illuminate\Http\Request;
use Inertia\Inertia;

class SermonController extends Controller
{
    public function publicIndex()
    {
        $sermons = Sermon::orderBy('sermon_date', 'desc')->get();
        return Inertia::render('Sermons/PublicIndex', [
            'sermons' => $sermons
        ]);
    }

    public function index()
    {
        $sermons = Sermon::orderBy('sermon_date', 'desc')->get();
        return Inertia::render('Sermons/Index', [
            'sermons' => $sermons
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

        return redirect()->back()->with('success', 'Sermon details updated successfully!');
    }
}