<?php

use App\Http\Requests\Auth\LoginRequest;
use App\Models\User;

test('login page renders for guests', function () {
    $this->get(route('login'))
        ->assertOk()
        ->assertInertia(fn ($page) => $page->component('auth/login'));
});

test('logged-in users skip the login page', function () {
    $this->actingAs(User::factory()->create())
        ->get(route('login'))
        ->assertRedirect(route('ringkasan'));
});

test('each role logs in with matching username and password', function (string $state) {
    $user = User::factory()->{$state}()->create(['username' => 'pengguna.uji']);

    $this->post(route('login.store'), [
        'role' => $user->role->value,
        'username' => 'pengguna.uji',
        'password' => 'password',
    ])->assertRedirect(route('ringkasan'));

    $this->assertAuthenticatedAs($user);
})->with(['admin', 'pimpinan', 'wilayah']);

test('wrong password shows the generic error', function () {
    User::factory()->admin()->create(['username' => 'admin']);

    $this->post(route('login.store'), [
        'role' => 'admin',
        'username' => 'admin',
        'password' => 'salah',
    ])->assertSessionHasErrors(['username' => LoginRequest::FAILED]);

    $this->assertGuest();
});

test('a correct password with the wrong role is rejected', function () {
    User::factory()->wilayah()->create(['username' => 'opd.dinkes']);

    $this->post(route('login.store'), [
        'role' => 'admin',
        'username' => 'opd.dinkes',
        'password' => 'password',
    ])->assertSessionHasErrors(['username' => LoginRequest::FAILED]);

    $this->assertGuest();
});

test('inactive accounts cannot log in', function () {
    User::factory()->admin()->inactive()->create(['username' => 'nonaktif']);

    $this->post(route('login.store'), [
        'role' => 'admin',
        'username' => 'nonaktif',
        'password' => 'password',
    ])->assertSessionHasErrors(['username' => LoginRequest::FAILED]);

    $this->assertGuest();
});

test('publik is not a login role', function () {
    $this->post(route('login.store'), [
        'role' => 'publik',
        'username' => 'siapa',
        'password' => 'password',
    ])->assertSessionHasErrors(['role' => LoginRequest::FAILED]);

    $this->assertGuest();
});

test('empty submit returns Indonesian validation errors', function () {
    $this->from(route('login'))
        ->post(route('login.store'), [])
        ->assertRedirect(route('login'))
        ->assertSessionHasErrors([
            'role' => 'Pilih peran terlebih dahulu.',
            'username' => 'Username wajib diisi.',
            'password' => 'Kata sandi wajib diisi.',
        ]);
});

test('script or path characters in the username are rejected before any query', function (string $username) {
    $this->post(route('login.store'), [
        'role' => 'admin',
        'username' => $username,
        'password' => 'password',
    ])->assertSessionHasErrors(['username' => LoginRequest::FAILED]);

    $this->assertGuest();
})->with([
    'script tag' => '<script>alert(1)</script>',
    'sql' => "admin' OR '1'='1",
    'path' => '../../etc/passwd',
    'too long' => str_repeat('a', 51),
]);

test('too many failed attempts lock the username for a while', function () {
    User::factory()->admin()->create(['username' => 'admin']);
    $attempt = fn () => $this->post(route('login.store'), [
        'role' => 'admin',
        'username' => 'admin',
        'password' => 'salah',
    ]);

    foreach (range(1, 5) as $i) {
        $attempt();
    }

    $attempt()->assertSessionHasErrors('username');
    expect(session('errors')->first('username'))->toContain('Terlalu banyak percobaan masuk');

    // Even the right password is refused during the lockout.
    $this->post(route('login.store'), [
        'role' => 'admin',
        'username' => 'admin',
        'password' => 'password',
    ]);
    $this->assertGuest();
});

test('logout ends the session', function () {
    $this->actingAs(User::factory()->create())
        ->post(route('logout'))
        ->assertRedirect(route('login'));

    $this->assertGuest();
});
