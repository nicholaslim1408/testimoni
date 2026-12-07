<?php

namespace Database\Seeders;

use App\Enums\Role;
use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Seed the application's database.
     *
     * Demo accounts (password "password") exist only outside production, so
     * the team can try each role locally. Real accounts are made by Admin BKAD.
     */
    public function run(): void
    {
        if (app()->isProduction()) {
            return;
        }

        foreach (Role::cases() as $role) {
            User::factory()->create([
                'name' => "Demo {$role->label()}",
                'username' => $role->value,
                'role' => $role,
            ]);
        }
    }
}
