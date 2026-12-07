import { Head, Link } from '@inertiajs/react';
import { buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { login, publik } from '@/routes';

/**
 * Public page (no login). Placeholder until the public path is designed and
 * approved; Kominfo put it on hold for Tahap 1. It must only show data marked
 * public, never aset or catatan.
 */
export default function Publik() {
    return (
        <>
            <Head title="Data Publik" />
            <div className="min-h-screen bg-background">
                <header className="border-b border-border bg-card">
                    <div className="mx-auto flex h-[75px] max-w-[1440px] items-center gap-4 px-4 lg:px-16">
                        <Link
                            href={publik().url}
                            aria-label="Beranda publik"
                            className="block size-10 shrink-0 rounded-xl bg-muted-foreground/50"
                        />
                        <span className="text-base font-semibold text-foreground">
                            Data Publik Keuangan Daerah
                        </span>
                        <Link
                            href={login().url}
                            className={cn(
                                buttonVariants({ variant: 'outline' }),
                                'ml-auto h-11 rounded-lg px-4 text-sm font-semibold',
                            )}
                        >
                            Masuk dengan akun
                        </Link>
                    </div>
                </header>

                <main className="mx-auto max-w-[1440px] px-4 py-7 lg:px-16">
                    <div className="rounded-xl border border-border bg-card p-8 shadow-card">
                        <h1 className="text-lg font-semibold">
                            Halaman Publik
                        </h1>
                        <p className="mt-1 text-sm text-muted-foreground">
                            Halaman ini segera hadir. Nantinya hanya menampilkan
                            data yang dibuka untuk masyarakat umum.
                        </p>
                    </div>
                </main>
            </div>
        </>
    );
}
