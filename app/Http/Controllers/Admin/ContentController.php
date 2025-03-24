<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\AnnualReport;
use App\Models\BlogOrNews;
use App\Models\Contact;
use App\Models\Gallery;
use App\Models\Newsletter;
use App\Models\TrainingManual;
use App\Models\Whistleblower;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ContentController extends Controller
{

    public function dashboard()
    {
        return Inertia::render('admin/panel');
    }

    // newsletters post and get
    public function newsletters(Request $request)
    {
        if($request->isMethod('post')){
            // validate request
            $validated = $request->validate([
                'email' => 'required|email|unique:newsletters',
                'name' => 'required|string',
            ]);

            // save to database
            Newsletter::create($validated);

            return redirect()->back()->with('success', 'You have successfully subscribed to our newsletter');
        }else{
            $newsletters = Inertia::defer(fn () => Newsletter::latest()->get());
            return Inertia::render('admin/newsletters', ['newsletters' => $newsletters]);
        }
    }

    // whistleblowers post and get
    public function whistleblower(Request $request)
    {
        // name, email, what_happened, where_it_happened, who_was_involved, evidence_file
        if($request->isMethod('post')){
            // validate request
            $validated = $request->validate([
                'name' => 'nullable|string',
                'email' => 'nullable|email',
                'what_happened' => 'required|string',
                'where_it_happened' => 'required|string',
                'who_was_involved' => 'required|string',
                'evidence_file' => 'nullable|file|mimes:pdf,doc,docx,image|max:2048', // 2MB and pdf, doc, docx, image
            ]);

            // Handle file upload if exists
            if ($request->hasFile('evidence_file')) {
                $validated['evidence_file'] = $request->file('evidence_file')->store('evidence_files', 'public');
            }

            // save to database
            Whistleblower::create($validated);

            return redirect()->back()->with('success', 'Your report has been submitted successfully');
        }else{
            $whistleblowers = Inertia::defer(fn () => Whistleblower::latest()->get());
            return Inertia::render('admin/whistleblower', ['whistleblowers' => $whistleblowers]);
        }
    }

    // contact post and get
    public function contact(Request $request)
    {
        if($request->isMethod('post')){
            // validate request, nmame, email, message (no html or script)
            $validated = $request->validate([
                'name' => 'required|string',
                'email' => 'required|email',
                'message' => 'required|string',
            ]);

            // save to database
            Contact::create($validated);

            return redirect()->back()->with('success', 'Your message has been submitted successfully');
        }else{
            $contacts = Inertia::defer(fn () => Contact::latest()->get());
            return Inertia::render('admin/contact', ['contacts' => $contacts]);
        }
    }

    // gallery (image & video) post and get
    public function gallery(Request $request)
    {
        // url, caption, type (image, video)
        if($request->isMethod('post')){
            // validate request
            $validated = $request->validate([
                'url' => 'required|file',
                'caption' => 'required|string',
                'type' => 'required|in:image,video',
                'banner_url' => 'nullable|file',
            ]);

            $validated['url'] = $request->file('url')->store('galleries', 'public');
            if ($request->hasFile('banner_url')) {
                $validated['banner_url'] = $request->file('banner_url')->store('banners', 'public');
            }

            // save to database
            Gallery::create($validated);

            return redirect()->back()->with('success', 'Your gallery item has been submitted successfully');
        }elseif($request->isMethod('delete')){
            // validate request
            $validated = $request->validate([
                'id' => 'required|integer',
            ]);

            // delete from database
            Gallery::destroy($validated['id']);

            return redirect()->back()->with('success', 'Your gallery item has been deleted successfully');
        }else{
            $galleries = Inertia::defer(fn () => Gallery::latest()->paginate(8));
            return Inertia::render('admin/gallery', ['galleries' => $galleries]);
        }
    }

    // training manuals post and get
    public function training_manuals(Request $request)
    {
        // url, caption, type (image, video)
        if($request->isMethod('post')){
            // validate request
            $validated = $request->validate([
                'file' => 'required|file|mimes:pdf,doc,docx',
                'image' => 'nullable|file|mimes:jpeg,png,jpg|max:2048',
                'title' => 'required|string',
                'description' => 'required|string',
            ]);

            $validated['file'] = $request->file('file')->store('training_manuals', 'public');
            if ($request->hasFile('image')){
                $validated['image'] = $request->file('image')->store('training_manuals', 'public');
            }

            // save to database
            TrainingManual::create($validated);

            return redirect()->back()->with('success', 'Your training manual has been submitted successfully');
        }elseif($request->isMethod('delete')){
            // validate request
            $validated = $request->validate([
                'id' => 'required|integer',
            ]);

            // delete from database
            TrainingManual::destroy($validated['id']);

            return redirect()->back()->with('success', 'Your training manual has been deleted successfully');
        }else{
            $training_manuals = Inertia::defer(fn () => TrainingManual::latest()->get());
            return Inertia::render('admin/training_manuals', ['training_manuals' => $training_manuals]);
        }
    }

    // reports post and get
    public function reports(Request $request)
    {
        if($request->isMethod('post')){
            // validate request
            $validated = $request->validate([
                'report_file' => 'required|file|mimes:pdf,doc,docx',
                'year' => 'required|integer',
                'key_impacts' => 'required|array',
                'key_impacts.*' => 'required',
            ]);

            $validated['report_file'] = $request->file('report_file')->store('reports', 'public');
            if ($request->hasFile('image')){
                $validated['image'] = $request->file('image')->store('reports', 'public');
            }

            // save to database
            AnnualReport::create($validated);

            return redirect()->back()->with('success', 'Your report has been submitted successfully');
        }elseif($request->isMethod('delete')){
            // validate request
            $validated = $request->validate([
                'id' => 'required|integer',
            ]);

            // delete from database
            AnnualReport::destroy($validated['id']);

            return redirect()->back()->with('success', 'Your report has been deleted successfully');
        }else{
            $reports = Inertia::defer(fn () => AnnualReport::latest()->get());
            return Inertia::render('admin/reports', ['reports' => $reports]);
        }
    }

    // news_and_events
    public function news_and_events(Request $request)
    {
        if($request->isMethod('post')){
            // validate request
            $validated = $request->validate([
                'title' => 'required|string',
                'description' => 'required|string',
                'image' => 'required|file|mimes:jpeg,png,jpg|max:2048',
                'type' => 'required|in:events,news',
                'event_date' => 'nullable|date',
                'location' => 'nullable|string',
                'register_link' => 'nullable|url',
            ]);

            $validated['image'] = $request->file('image')->store('news_and_events', 'public');

            // save to database
            BlogOrNews::create($validated);

            return redirect()->back()->with('success', 'Your news or event has been submitted successfully');
        }elseif($request->isMethod('delete')){
            // validate request
            $validated = $request->validate([
                'id' => 'required|integer',
            ]);

            // delete from database
            BlogOrNews::destroy($validated['id']);

            return redirect()->back()->with('success', 'Your news or event has been deleted successfully');
        }else{
            $news_and_events = Inertia::defer(fn () => BlogOrNews::latest()->get());
            return Inertia::render('admin/news_and_events', ['news_and_events' => $news_and_events]);
        }
    }

}
