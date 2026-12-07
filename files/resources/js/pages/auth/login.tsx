import { Head, router, useForm } from '@inertiajs/react';
import type { FormEvent, ReactNode } from 'react';
import { showErrorToast } from '@/components/feedback/error-toast';
import { PasswordInput } from '@/components/password-input';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { Toaster } from '@/components/ui/sonner';
import { cn } from '@/lib/utils';
import { publik } from '@/routes';
import { store } from '@/routes/login';
import type { LoginRole } from '@/types/auth';

const ROLE_OPTIONS: { value: LoginRole; label: string }[] = [
    { value: 'admin', label: 'Admin' },
    { value: 'pimpinan', label: 'Pimpinan' },
    { value: 'wilayah', label: 'Wilayah / OPD' },
    { value: 'publik', label: 'Publik' },
];

const FAILED = 'Username atau kata sandi Anda salah. Coba lagi!';

/** Field style from the design: 40px high, Lato 16/24, grey border. */
const fieldClass =
    'h-10 rounded-lg border-input bg-white px-3.5 font-lato text-base leading-6 text-foreground shadow-xs placeholder:text-placeholder md:text-base focus-visible:border-brand focus-visible:ring-brand/15';

type LoginForm = {
    role: LoginRole;
    username: string;
    password: string;
};

function FieldLabel({
    htmlFor,
    children,
}: {
    htmlFor?: string;
    children: ReactNode;
}) {
    return (
        <Label
            htmlFor={htmlFor}
            className="gap-0 text-sm leading-[21px] font-medium text-label"
        >
            {children}
            <span aria-hidden className="text-danger">
                *
            </span>
        </Label>
    );
}

export default function Login() {
    const form = useForm<LoginForm>({
        role: 'admin',
        username: '',
        password: '',
    });

    const isPublik = form.data.role === 'publik';

    const changeRole = (value: LoginRole | null) => {
        if (!value) {
            return;
        }

        // Publik has no account: drop anything typed so it is never kept.
        form.setData(
            value === 'publik'
                ? { role: value, username: '', password: '' }
                : { ...form.data, role: value },
        );
    };

    const submit = (event: FormEvent) => {
        event.preventDefault();

        if (isPublik) {
            // No session and nothing sent to the login endpoint: the public
            // route is open to everyone and only serves public data.
            router.visit(publik().url);

            return;
        }

        if (!form.data.username.trim() || !form.data.password) {
            showErrorToast('Lengkapi username dan kata sandi terlebih dahulu.');

            return;
        }

        form.post(store().url, {
            onError: (errors) =>
                showErrorToast(
                    errors.username ?? errors.password ?? errors.role ?? FAILED,
                ),
            onFinish: () => form.reset('password'),
        });
    };

    return (
        <>
            <Head title="Masuk" />
            <main className="flex min-h-svh items-center justify-center bg-white px-4 py-10">
                <div className="w-full max-w-[432px]">
                    <h1 className="text-center text-[34px] leading-[51px] font-bold text-foreground">
                        Selamat Datang Kembali!
                    </h1>
                    <p className="mt-1 text-center text-sm leading-[21px] text-subtle">
                        Silakan masuk untuk mulai mengelola data
                    </p>

                    <form
                        onSubmit={submit}
                        noValidate
                        className="mt-7 flex flex-col gap-4"
                    >
                        <div className="flex flex-col gap-2">
                            <FieldLabel htmlFor="role">Peran</FieldLabel>
                            <Select
                                items={ROLE_OPTIONS}
                                value={form.data.role}
                                onValueChange={changeRole}
                            >
                                <SelectTrigger
                                    id="role"
                                    className={cn(
                                        fieldClass,
                                        'w-full pr-3.5 data-[size=default]:h-10 [&_svg]:text-subtle',
                                    )}
                                >
                                    <SelectValue placeholder="Pilih peran" />
                                </SelectTrigger>
                                <SelectContent>
                                    {ROLE_OPTIONS.map((option) => (
                                        <SelectItem
                                            key={option.value}
                                            value={option.value}
                                            className="py-2 font-lato text-base"
                                        >
                                            {option.label}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>

                        {isPublik ? (
                            <p className="rounded-lg bg-accent px-3.5 py-2.5 text-sm leading-[21px] text-subtle">
                                Masuk sebagai masyarakat umum tanpa akun. Anda
                                hanya dapat melihat data yang dibuka untuk
                                publik.
                            </p>
                        ) : (
                            <>
                                <div className="flex flex-col gap-2">
                                    <FieldLabel htmlFor="username">
                                        Username
                                    </FieldLabel>
                                    <Input
                                        id="username"
                                        name="username"
                                        autoComplete="username"
                                        autoCapitalize="none"
                                        spellCheck={false}
                                        maxLength={50}
                                        placeholder="Masukkan username"
                                        value={form.data.username}
                                        onChange={(e) =>
                                            form.setData(
                                                'username',
                                                e.target.value,
                                            )
                                        }
                                        className={fieldClass}
                                    />
                                </div>

                                <div className="flex flex-col gap-2">
                                    <FieldLabel htmlFor="password">
                                        Kata Sandi
                                    </FieldLabel>
                                    <PasswordInput
                                        id="password"
                                        name="password"
                                        autoComplete="current-password"
                                        maxLength={100}
                                        placeholder="Masukkan kata sandi"
                                        value={form.data.password}
                                        onChange={(e) =>
                                            form.setData(
                                                'password',
                                                e.target.value,
                                            )
                                        }
                                        className={fieldClass}
                                    />
                                </div>
                            </>
                        )}

                        <Button
                            type="submit"
                            disabled={form.processing}
                            className="mt-1.5 h-10 w-full rounded-lg bg-brand font-inter text-base leading-6 font-medium text-white hover:bg-brand-hover"
                        >
                            {form.processing ? 'Memproses…' : 'Masuk'}
                        </Button>
                    </form>
                </div>
            </main>

            <Toaster position="bottom-right" offset={56} />
        </>
    );
}
