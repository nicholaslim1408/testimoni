<?php

use App\Models\User;

test('ringkasan shares the user role and upload permission', function (string $state, string $role, bool $canUpload) {
    $this->actingAs(User::factory()->{$state}()->create())
        ->get(route('ringkasan'))
        ->assertOk()
        ->assertInertia(fn ($page) => $page
            ->component('ringkasan/index')
            ->where('auth.user.role', $role)
            ->where('auth.user.canUpload', $canUpload)
            ->missing('auth.user.password')
            ->missing('auth.user.email'));
})->with([
    'admin: homepage 1 with upload' => ['admin', 'admin', true],
    'wilayah: homepage 1 with upload' => ['wilayah', 'wilayah', true],
    'pimpinan: homepage 2 without upload' => ['pimpinan', 'pimpinan', false],
]);
