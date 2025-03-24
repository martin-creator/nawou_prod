<?php

use App\Http\Controllers\Admin\ContentController;
use App\Http\Controllers\Web\WebController;
use Illuminate\Support\Facades\Route;

// Website routes
Route::controller(WebController::class)->group(function () {
    Route::get('/', 'home')->name('home');
    Route::get('/about', 'about')->name('about');
    Route::get('/programs', 'programs')->name('programs');
    Route::get('/programs/economic-empowerment', 'economic_empowerment')->name('programs.economic');
    Route::get('/programs/advocacy-leadership', 'advocacy_leadership')->name('programs.advocacy');
    Route::get('/programs/health-wellbeing', 'health_wellbeing')->name('programs.health');
    Route::get('/programs/education-skills', 'education_skills')->name('programs.education');

    Route::get('/news-and-events', 'news_and_events')->name('news_and_events');
    Route::get('/news-and-events/{type}/{slug}', 'news_or_events_details')->name('news_or_events_details');
    Route::get('/resources', 'resources')->name('resources');
    Route::post('/resources/download/{resource}', 'resource_download')->name('resource.download');
    Route::get('/resources/annual-report', 'annual_report')->name('annual_report');
    Route::get('/contact-us', 'contact_us')->name('contact_us');
    Route::get('/contact-us/partner', 'partner')->name('partner');
    Route::get('/contact-us/volunteer', 'volunteer')->name('volunteer');
    Route::get('/contact-us/membership', 'membership')->name('membership');
    Route::get('/contact-us/whistleblower', 'whistleblower')->name('whistleblower');

    Route::get('/donate', 'donate')->name('donate');
    Route::get('/shop', 'shop')->name('shop');
});


// Admin routes
Route::prefix('panel')->group(function () {

    Route::controller(ContentController::class)->group(function () {
        // newsletters
        Route::match(['get', 'post'], '/newsletter', 'newsletters')->name('newsletters');
        // whistlblower
        Route::match(['get', 'post'], '/whistleblowing', 'whistleblower')->name('whistleblowers');
        // contact
        Route::match(['get', 'post'], '/contact', 'contact')->name('contact');

    // need auth
    Route::middleware(['auth', 'verified'])->group(function () {
            Route::get('/', 'dashboard')->name('dashboard');

            // gallery (photos and videos)
            Route::match(['get', 'post', 'delete'], '/gallery', 'gallery')->name('gallery');
            // training manuals
            Route::match(['get', 'post', 'delete'], '/training-manuals', 'training_manuals')->name('training_manuals');
            // reports
            Route::match(['get', 'post', 'delete'], '/reports', 'reports')->name('reports');
            // news-and-events
            Route::match(['get', 'post', 'delete'], '/news-and-events', 'news_and_events')->name('news_and_events');

        });
    });
});

require __DIR__ . '/settings.php';
require __DIR__ . '/auth.php';
