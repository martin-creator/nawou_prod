<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;
use Illuminate\Http\RedirectResponse;

class MaintenanceController extends Controller
{
    /**
     * Display the maintenance mode settings page.
     */
    public function index()
    {
        $isMaintenance = DB::table('maintenance')->where('id', 1)->value('enabled') ?? false;

        return Inertia::render('settings/maintenance', [
            'isMaintenance' => (bool) $isMaintenance,
        ]);
    }

    /**
     * Toggle maintenance mode (enable or disable).
     */
    public function toggle(Request $request, $value): RedirectResponse
    {
        $enabled = filter_var($value, FILTER_VALIDATE_BOOLEAN) ? 1 : 0;

        DB::table('maintenance')->updateOrInsert(
            ['id' => 1],
            ['enabled' => $enabled]
        );

        return redirect()->back()->with('success', $enabled ? 'Maintenance mode enabled.' : 'Maintenance mode disabled.');
    }
}
