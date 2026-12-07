import { usePage } from '@inertiajs/react';
import type { Role, User } from '@/types/auth';

/** Logged-in user shared by the server, or `null` for a guest. */
export function useAuthUser(): User | null {
    return usePage<{ auth: { user: User | null } }>().props.auth.user;
}

/**
 * Current user's role, or `null` for a guest. There is no default role and no
 * client-side override: the role always comes from the server session.
 * Use it only to shape the UI; the server checks access on every route.
 */
export function useRole(): Role | null {
    return useAuthUser()?.role ?? null;
}

/** Whether the current user may upload data (Admin BKAD, Wilayah/OPD). */
export function useCanUpload(): boolean {
    return useAuthUser()?.canUpload ?? false;
}
