<?php

namespace App\Enums;

/**
 * Roles that have an account. "Publik" is not a role: public visitors never
 * log in and only reach the routes under `/publik`.
 */
enum Role: string
{
    case Admin = 'admin';
    case Pimpinan = 'pimpinan';
    case Wilayah = 'wilayah';

    public function label(): string
    {
        return match ($this) {
            self::Admin => 'Admin BKAD',
            self::Pimpinan => 'Pimpinan',
            self::Wilayah => 'Wilayah / OPD',
        };
    }

    /**
     * Admin BKAD and Wilayah/OPD may upload data; Pimpinan only views.
     */
    public function canUpload(): bool
    {
        return $this === self::Admin || $this === self::Wilayah;
    }

    /**
     * @return list<string>
     */
    public static function values(): array
    {
        return array_map(fn (self $role): string => $role->value, self::cases());
    }
}
