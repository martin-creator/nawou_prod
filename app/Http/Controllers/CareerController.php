<?php

namespace App\Http\Controllers;

use App\Models\Career;
use Illuminate\Http\Request;
use Inertia\Inertia;

class CareerController extends Controller
{
    // index page
    public function index()
    {
        $careers = Career::orderBy('created_at', 'desc')->get();
        return Inertia::render('web/careers/careers', compact('careers'));
    }

}
