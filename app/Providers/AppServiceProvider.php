<?php

namespace App\Providers;

use Illuminate\Support\Facades\DB;
use Illuminate\Support\ServiceProvider;

class AppServiceProvider extends ServiceProvider
{
    /**
     * Register any application services.
     */
    public function register(): void
    {
        //
    }

    /**
     * Bootstrap any application services.
     */
    public function boot(): void
    {
        $isMaintenance = DB::table('maintenance')->where('id', 1)->value('enabled') ?? false;
        \Inertia\Inertia::share([
            'cartItemCount' => function () {
                if (!request()->is('admin/*')) {
                    $cart = \App\Models\Cart::getCurrentCart();
                    return $cart ? $cart->items()->sum('quantity') : 0;
                }
                return 0;
            },
            'isMaintenance' => $isMaintenance,
        ]);
    }
}
