<?php
namespace App\Http\Controllers\Web;

use App\Http\Controllers\Controller;
use App\Models\AnnualReport;
use App\Models\BlogOrNews;
use App\Models\Gallery;
use App\Models\TrainingManual;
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
     * Program details page
     */
    public function program_details($slug){
        return Inertia::render("web/programs/{$slug}");
    }

    /**
     * Economic Empowerment page
     */
    public function economic_empowerment()
    {
        return Inertia::render('web/programs/economic-empowerment');
    }

    /**
     * Advocacy Leadership page
     */
    public function advocacy_leadership()
    {
        return Inertia::render('web/programs/advocacy-leadership');
    }

    /**
     * Health and Wellbeing page
     */
    public function health_wellbeing()
    {
        return Inertia::render('web/programs/health-wellbeing');
    }

    /**
     * Education and Skills page
     */
    public function education_skills()
    {
        return Inertia::render('web/programs/education-skills');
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
        $data    = BlogOrNews::where('slug', $slug)->first();
        $related = BlogOrNews::where('type', $type)->where('slug', '!=', $slug)->latest()->limit(3)->get();
        if (! $data) {
            abort(404);
        }
        // render event if type is events
        if ($type == 'events') {
            return Inertia::render('web/blog/event', [
                'slug'    => $slug,
                'event'   => $data,
                'related' => $related,
            ]);
        }
        // render news if type is news
        return Inertia::render('web/blog/post', [
            'slug'    => $slug,
            'post'    => $data,
            'related' => $related,
        ]);
    }

    /**
     * Resources page
     */
    public function resources()
    {
        $manuals = Inertia::defer(fn() => TrainingManual::latest()->get());
        $gallery = Inertia::defer(fn() => Gallery::latest()->get()->groupBy('type'));
        return Inertia::render('web/resources', [
            'manuals' => $manuals,
            'gallery' => $gallery,
        ]);
    }

    // resource_download
    /**
     * Download resource
     */
    public function resource_download(Request $request, TrainingManual $resource)
    {
        return $resource->downloadFile();
    }

    // annual_report
    /**
     * Annual Report page
     */
    public function annual_report(Request $request)
    {
        $reportId = $request->query('report');
        $report   = AnnualReport::find($reportId);
        if (! $report) {
            $report = AnnualReport::orderBy('year', 'desc')->first();
        }
        return Inertia::render('web/annual-report', [
            'report' => $report,
        ]);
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
