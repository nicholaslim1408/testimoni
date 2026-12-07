<?php

test('public page opens without login', function () {
    $this->get(route('publik'))
        ->assertOk()
        ->assertInertia(fn ($page) => $page
            ->component('publik/index')
            ->where('auth.user', null));

    $this->assertGuest();
});

test('public page allows 60 requests per minute per IP, then 429', function () {
    foreach (range(1, 60) as $i) {
        $this->get(route('publik'))->assertOk();
    }

    $this->get(route('publik'))->assertTooManyRequests();
});
