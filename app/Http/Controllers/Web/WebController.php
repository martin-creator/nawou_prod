<?php

namespace App\Http\Controllers\Web;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Inertia\Inertia;

class WebController extends Controller
{
    /**
     * Home page
     */
    public function home()
    {
        return Inertia::render('web/home');
    }

    /**
     * About page
     */
    public function about()
    {
        return Inertia::render('web/about');
    }

    /**
     * Programs page
     */
    public function programs()
    {
        return Inertia::render('web/programs');
    }

    // program_details
    /**
     * Programs details page
     */
    public function program_details($slug)
    {
        return Inertia::render('web/programs/index', [
            'slug' => $slug,
        ]);
    }

    /**
     * News and Events page
     */
    public function news_and_events()
    {
        return Inertia::render('web/news_and_events');
    }

    // news_or_events_details
    /**
     * News or Events details page
     */
    public function news_or_events_details($type, $slug)
    {
        // render event if type is events
        if($type == 'events'){
            return Inertia::render('web/blog/event', [
                'slug' => $slug,
            ]);
        }
        // render news if type is news
        return Inertia::render('web/blog/post', [
            'slug' => $slug,
        ]);
    }

    /**
     * Resources page
     */
    public function resources()
    {
        return Inertia::render('web/resources');
    }

    // annual_report
    /**
     * Annual Report page
     */
    public function annual_report()
    {
        return Inertia::render('web/annual-report');
    }

    // whistleblower
    /**
     * Whistleblower page
     */
    public function whistleblower()
    {
        return Inertia::render('web/whistleblower');
    }

    /**
     * Contact Us page
     */
    public function contact_us()
    {
        return Inertia::render('web/contact_us');
    }

    /**
     * Donate page
     */
    public function donate()
    {
        return Inertia::render('web/donate');
    }


    /**
     * Partner page
     */
    public function partner()
    {
        return Inertia::render('web/partner_with_us');
    }

    /**
     * Voluteer page
     */
    public function volunteer()
    {
        return Inertia::render('web/volunteer');
    }

    /**
     * Membership page
     */
    public function membership()
    {
        return Inertia::render('web/membership');
    }


    /**
     * Shop page
     */
    public function shop()
    {
        return Inertia::render('web/shop');
    }
}
