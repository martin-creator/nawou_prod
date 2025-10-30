<?php

return [
    /*
    |--------------------------------------------------------------------------
    | Admin Email Address
    |--------------------------------------------------------------------------
    |
    | This value determines the email address where admin notifications,
    | such as new orders, will be sent to.
    |
    */
    'email' => env('ADMIN_EMAIL', 'afrisoftug.com'),
    
    /*
    |--------------------------------------------------------------------------
    | Admin Name
    |--------------------------------------------------------------------------
    |
    | The name that will be used when sending notifications to the admin.
    |
    */
    'name' => env('ADMIN_NAME', 'NAWOU Admin'),
];