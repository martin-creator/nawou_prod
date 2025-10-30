<?php

namespace App\Providers;

use Illuminate\Support\Facades\DB;
use Illuminate\Support\ServiceProvider;
use Illuminate\Database\QueryException;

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
        \Inertia\Inertia::share([
            'cartItemCount' => function () {
                if (!request()->is('admin/*')) {
                    try {
                        $cart = \App\Models\Cart::getCurrentCart();
                        return $cart ? $cart->items()->sum('quantity') : 0;
                    } catch (QueryException $e) {
                        return 0;
                    }
                }
                return 0;
            },
            'isMaintenance' => function () {
                try {
                    return DB::table('maintenance')->where('id', 1)->value('enabled') ?? false;
                } catch (QueryException $e) {
                    return false;
                }
            },
        ]);
    }
}