<?php
// Settings of the contact form. Copy this file to `config.php` (which is
// not kept in the repository) and fill it in.
return [
    // Mail server used to send the messages.
    'smtp' => [
        'host' => 'smtp.example.com',
        'port' => 587,
        // 'starttls' (usual on port 587), 'tls' (usual on port 465) or 'none'.
        'encryption' => 'starttls',
        'username' => 'web@example.com',
        'password' => '',
    ],

    // Sender of every message. It must be an address the mail server accepts.
    'from' => ['address' => 'web@example.com', 'name' => 'gDesk'],

    // Who receives the requests.
    'to' => ['sales@example.com'],

    // Language of the message sent to those addresses: 'es', 'ca' or 'en'.
    'notify_language' => 'es',

    // Send the visitor a copy of the request, in the language of the page.
    'confirmation' => false,

    // Time zone of the date written in the messages.
    'timezone' => 'Europe/Madrid',

    // Public address of the website, shown in the messages.
    'site_url' => 'https://gdeskpoint.medixxi.com',

    // If not empty, requests sent by pages of other origins are refused,
    // for example ['https://gdeskpoint.medixxi.com'].
    'allowed_origins' => [],

    // Requests accepted from one address in that many minutes.
    'rate_limit' => ['max' => 10, 'minutes' => 60],

    // Colours of the messages.
    'theme' => [
        'brand' => '#1C64C8',
        'dark' => '#060D1A',
        'accent' => '#7BE08F',
        'page' => '#EEF2F8',
        'text' => '#0F1A2B',
        'muted' => '#586579',
        'line' => '#E0E6EE',
    ],
];
