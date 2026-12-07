<?php

use App\Models\User;

dataset('dashboard pages', [
    'ringkasan' => ['ringkasan', 'ringkasan/index'],
    'realisasi anggaran' => ['realisasi-anggaran', 'realisasi-anggaran/index'],
    'pajak pbb' => ['pajak-pbb', 'pajak-pbb/index'],
    'aset daerah' => ['aset-daerah', 'aset-daerah/index'],
]);

test('guests are sent to the login page', function (string $route) {
    $this->get(route($route))->assertRedirect(route('login'));
})->with([
    'ringkasan' => 'ringkasan',
    'realisasi anggaran' => 'realisasi-anggaran',
    'pajak pbb' => 'pajak-pbb',
    'aset daerah' => 'aset-daerah',
    'impor data' => 'admin.impor',
]);

test('every role can open the dashboard pages', function (string $state, string $route, string $component) {
    $this->actingAs(User::factory()->{$state}()->create())
        ->get(route($route))
        ->assertOk()
        ->assertInertia(fn ($page) => $page->component($component));
})->with(['admin', 'pimpinan', 'wilayah'])->with('dashboard pages');

test('upload page is open to admin and wilayah', function (string $state) {
    $this->actingAs(User::factory()->{$state}()->create())
        ->get(route('admin.impor'))
        ->assertOk()
        ->assertInertia(fn ($page) => $page->component('admin/impor/index'));
})->with(['admin', 'wilayah']);

test('pimpinan cannot open the upload page', function () {
    $this->actingAs(User::factory()->pimpinan()->create())
        ->get(route('admin.impor'))
        ->assertForbidden();
});

test('a deactivated account is logged out on its next request', function () {
    $user = User::factory()->create();

    $this->actingAs($user);
    $user->update(['is_active' => false]);

    $this->get(route('ringkasan'))->assertRedirect(route('login'));
    $this->assertGuest();
});
