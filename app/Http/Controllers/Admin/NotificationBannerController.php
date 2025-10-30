<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\NotificationBanner;
use Illuminate\Http\Request;
use Inertia\Inertia;

class NotificationBannerController extends Controller
{
    /**
     * Display a listing of notifications.
     */
    public function index()
    {
        $notifications = NotificationBanner::orderBy('priority', 'desc')
            ->orderBy('created_at', 'desc')
            ->get();

        return Inertia::render('admin/notifications/index', [
            'notifications' => $notifications
        ]);
    }

    /**
     * Store a newly created notification.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'message' => 'required|string|max:255',
            'type' => 'required|in:info,warning,success,error',
            'bg_color' => 'nullable|string|max:50',
            'text_color' => 'nullable|string|max:50',
            'is_active' => 'boolean',
            'start_at' => 'nullable|date',
            'end_at' => 'nullable|date|after:start_at',
            'is_dismissible' => 'boolean',
            'link_url' => 'nullable|url|max:255',
            'link_text' => 'nullable|string|max:50',
            'priority' => 'integer|min:0',
        ]);

        NotificationBanner::create($validated);

        return redirect()->back()->with('success', 'Notification created successfully.');
    }

    /**
     * Update the specified notification.
     */
    public function update(Request $request, NotificationBanner $notification)
    {
        $validated = $request->validate([
            'message' => 'required|string|max:255',
            'type' => 'required|in:info,warning,success,error',
            'bg_color' => 'nullable|string|max:50',
            'text_color' => 'nullable|string|max:50',
            'is_active' => 'boolean',
            'start_at' => 'nullable|date',
            'end_at' => 'nullable|date|after:start_at',
            'is_dismissible' => 'boolean',
            'link_url' => 'nullable|url|max:255',
            'link_text' => 'nullable|string|max:50',
            'priority' => 'integer|min:0',
        ]);

        $notification->update($validated);

        return redirect()->back()->with('success', 'Notification updated successfully.');
    }

    /**
     * Remove the specified notification.
     */
    public function destroy(NotificationBanner $notification)
    {
        $notification->delete();

        return redirect()->back()->with('success', 'Notification deleted successfully.');
    }

    /**
     * Toggle the active status of the notification.
     */
    public function toggle(NotificationBanner $notification)
    {
        $notification->update([
            'is_active' => !$notification->is_active
        ]);

        return redirect()->back()->with('success', 'Notification status updated successfully.');
    }
}
