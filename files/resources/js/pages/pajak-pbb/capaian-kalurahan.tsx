import { ArrowLeft, ArrowRight, ChevronRight } from 'lucide-react';
import { useState } from 'react';
import { Panel } from '@/components/dashboard/panel';
import { SectionCard } from '@/components/dashboard/section-card';
import { formatNumber, formatPercent, formatRupiah } from '@/lib/format';
import type { CapaianKalurahan as Kalurahan } from '@/types/pajak-pbb';
import { RankingControls, rankAndFilter } from './ranking-controls';
import type { Urutan } from './ranking-controls';

/**
 * Colour by ranking, not by a threshold: the lowest capaian is the darkest
 * red, and the colour gets lighter towards the highest.
 */
function rankColor(position: number, total: number): string {
    const t = total > 1 ? position / (total - 1) : 0;

    if (t <= 0.5) {
        return `color-mix(in srgb, var(--chart-red) ${Math.round(t * 200)}%, var(--danger))`;
    }

    return `color-mix(in srgb, var(--danger-light) ${Math.round((t - 0.5) * 200)}%, var(--chart-red))`;
}

function ColorBar({
    value,
    color,
    label,
}: {
    value: number;
    color: string;
    label: string;
}) {
    const width = Math.min(100, Math.max(0, value));

    return (
        <div
            role="progressbar"
            aria-label={label}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(width)}
            className="h-2.5 w-full overflow-hidden rounded-full bg-track"
        >
            <div
                className="h-full rounded-full"
                style={{ width: `${width}%`, backgroundColor: color }}
            />
        </div>
    );
}

function Detail({
    row,
    rank,
    color,
    isLowest,
    onBack,
    onNext,
}: {
    row: Kalurahan;
    rank: number;
    color: string;
    isLowest: boolean;
    onBack: () => void;
    onNext: (() => void) | null;
}) {
    return (
        <Panel className="flex h-[507px] flex-col">
            <div className="flex items-start justify-between gap-4">
                <h3 className="text-2xl leading-8 font-semibold text-foreground">
                    {rank}. {row.nama}
                </h3>
                {isLowest ? (
                    <span className="rounded-md border border-danger-soft bg-danger-tint px-2 py-0.5 text-base text-danger">
                        Terendah
                    </span>
                ) : null}
            </div>
            <p className="text-base text-foreground">
                {isLowest
                    ? 'Kalurahan dengan capaian terendah dalam data.'
                    : `Kapanewon ${row.kapanewon}.`}
            </p>

            <p className="mt-6 mb-2 text-base text-foreground">
                Progress pembayaran
            </p>
            <ColorBar
                value={row.persen}
                color={color}
                label={`Capaian ${row.nama}`}
            />
            <div className="mt-1.5 flex justify-between text-base">
                <span className="text-muted-foreground">
                    Realisasi{' '}
                    <span className="font-semibold text-danger">
                        {formatPercent(row.persen)}
                    </span>
                </span>
                <span className="text-muted-foreground">
                    Sisa{' '}
                    <span className="font-semibold text-foreground">
                        {formatPercent(100 - row.persen)}
                    </span>
                </span>
            </div>

            <dl className="mt-5 grid grid-cols-2 gap-x-6 gap-y-4">
                <div>
                    <dt className="text-base text-foreground">Ketetapan</dt>
                    <dd className="mt-1 text-2xl font-semibold">
                        {formatRupiah(row.ketetapan)}
                    </dd>
                </div>
                <div>
                    <dt className="text-base text-foreground">Realisasi</dt>
                    <dd className="mt-1 text-2xl font-semibold">
                        {formatRupiah(row.realisasi)}
                    </dd>
                </div>
                <div>
                    <dt className="text-base text-foreground">
                        SPPT ditetapkan
                    </dt>
                    <dd className="mt-1 text-2xl font-semibold">
                        {formatNumber(row.spptDitetapkan)}
                    </dd>
                </div>
                <div>
                    <dt className="text-base text-foreground">
                        SPPT terealisasi
                    </dt>
                    <dd className="mt-1 text-2xl font-semibold">
                        {formatNumber(row.spptTerealisasi)}
                    </dd>
                </div>
                <div className="col-span-2 grid grid-cols-2 gap-x-6">
                    <dt className="text-base text-muted-foreground">
                        Tanggal bayar terakhir
                    </dt>
                    <dd className="text-base font-semibold text-muted-foreground">
                        {row.tanggalBayarTerakhir ?? '-'}
                    </dd>
                </div>
            </dl>

            <div className="mt-auto flex justify-between border-t border-border pt-4">
                <button
                    type="button"
                    onClick={onBack}
                    className="flex items-center gap-2 rounded text-base text-subtle outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50"
                >
                    <ArrowLeft aria-hidden className="size-5" />
                    Kembali
                </button>
                <button
                    type="button"
                    onClick={onNext ?? undefined}
                    disabled={!onNext}
                    className="flex items-center gap-2 rounded text-base text-subtle outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 disabled:opacity-40"
                >
                    Selanjutnya
                    <ArrowRight aria-hidden className="size-5" />
                </button>
            </div>
        </Panel>
    );
}

export function CapaianKalurahan({ rows }: { rows: Kalurahan[] }) {
    const [search, setSearch] = useState('');
    const [urutan, setUrutan] = useState<Urutan>('terendah');
    const [selected, setSelected] = useState<string | null>(null);

    // Colour and "Terendah" follow the ranking over all kalurahan.
    const ascending = [...rows].sort((a, b) => a.persen - b.persen);
    const colorOf = new Map(
        ascending.map((row, index) => [
            row.kode,
            rankColor(index, ascending.length),
        ]),
    );
    const lowest = ascending[0]?.kode;

    const items = rankAndFilter(rows, urutan, search);
    const index = items.findIndex(({ row }) => row.kode === selected);
    const current = index >= 0 ? items[index] : null;
    const next = index >= 0 ? items[index + 1] : undefined;

    return (
        <SectionCard
            title="Capaian Pembayaran per Kalurahan"
            description="Ranking persentase capaian pembayaran per kalurahan/kelurahan."
        >
            {current ? (
                <Detail
                    row={current.row}
                    rank={current.rank}
                    color={colorOf.get(current.row.kode) ?? 'var(--danger)'}
                    isLowest={current.row.kode === lowest}
                    onBack={() => setSelected(null)}
                    onNext={next ? () => setSelected(next.row.kode) : null}
                />
            ) : (
                <>
                    <RankingControls
                        id="kalurahan"
                        search={search}
                        onSearch={setSearch}
                        urutan={urutan}
                        onUrutan={setUrutan}
                    />
                    <Panel className="h-[448px] overflow-y-auto p-0">
                        {items.length === 0 ? (
                            <p className="p-4 text-sm text-muted-foreground">
                                Kalurahan tidak ditemukan.
                            </p>
                        ) : (
                            <ol className="flex flex-col gap-5 px-4 py-5">
                                {items.map(({ row, rank }) => (
                                    <li key={row.kode}>
                                        <button
                                            type="button"
                                            onClick={() =>
                                                setSelected(row.kode)
                                            }
                                            aria-label={`Lihat detail ${row.nama}`}
                                            className="flex w-full items-center gap-6 rounded-lg text-left outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
                                        >
                                            <span className="flex-1">
                                                <span className="mb-1.5 flex items-baseline justify-between">
                                                    <span className="text-lg font-semibold text-foreground">
                                                        {rank}. {row.nama}
                                                    </span>
                                                    <span className="text-base text-danger">
                                                        {formatPercent(
                                                            row.persen,
                                                        )}
                                                    </span>
                                                </span>
                                                <ColorBar
                                                    value={row.persen}
                                                    color={
                                                        colorOf.get(row.kode) ??
                                                        'var(--danger)'
                                                    }
                                                    label={`Capaian ${row.nama}`}
                                                />
                                            </span>
                                            <ChevronRight
                                                aria-hidden
                                                className="size-5 shrink-0 text-foreground"
                                            />
                                        </button>
                                    </li>
                                ))}
                            </ol>
                        )}
                    </Panel>
                </>
            )}
        </SectionCard>
    );
}
