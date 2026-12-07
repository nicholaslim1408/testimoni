/** Roles that have an account (mirrors `App\Enums\Role`). */
export type Role = 'admin' | 'pimpinan' | 'wilayah';

/** Choices in the login dropdown: the three roles plus Publik (no account). */
export type LoginRole = Role | 'publik';

export type User = {
    id: number;
    name: string;
    username: string;
    role: Role;
    /** Admin BKAD and Wilayah/OPD may upload; decided by the server. */
    canUpload: boolean;
};
