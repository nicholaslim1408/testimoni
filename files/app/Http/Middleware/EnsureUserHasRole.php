<?php

namespace App\Http\Middleware;

use App\Enums\Role;
use App\Models\User;
use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

/**
 * Usage: `->middleware('role:admin,wilayah')`. Wrong role → 403.
 * Hiding a menu is never enough; every protected route goes through here.
 */
class EnsureUserHasRole
{
    /**
     * @param  Closure(Request): Response  $next
     */
    public function handle(Request $request, Closure $next, string ...$roles): Response
    {
        $user = $request->user();

        $allowed = array_map(fn (string $role): Role => Role::from($role), $roles);

        abort_unless($user instanceof User && $user->hasRole(...$allowed), 403);

        return $next($request);
    }
}
