import { useState } from 'react';
import { DonutChart } from '@/components/charts/donut-chart';
import { Panel } from '@/components/dashboard/panel';
import { SectionCard } from '@/components/dashboard/section-card';
import { formatRupiah, formatShare } from '@/lib/format';
import { cn } from '@/lib/utils';
import type { KibCode, KibRow } from '@/types/aset-daerah';

export const KIB_COLORS: Record<KibCode, string> = {
    A: 'var(--chart-blue)',
    B: 'var(--chart-red)',
    C: 'var(--chart-yellow)',
    D: 'var(--chart-green)',
    E: 'var(--chart-purple)',
    F: 'var(--chart-pink)',
};

type Urutan = 'kode' | 'tertinggi' | 'terendah';

const TABS: { value: Urutan; label: string }[] = [
    { value: 'kode', label: 'KIB A–F' },
    { value: 'tertinggi', label: 'Tertinggi' },
    { value: 'terendah', label: 'Terendah' },
];

/** KIB A–F sorts by code; Tertinggi/Terendah sort by share. */
function sortKib(rows: KibRow[], urutan: Urutan): KibRow[] {
    const copy = [...rows];

    if (urutan === 'kode') {
        return copy.sort((a, b) => a.kode.localeCompare(b.kode));
    }

    return copy.sort((a, b) =>
        urutan === 'tertinggi' ? b.persen - a.persen : a.persen - b.persen,
    );
}

export function KibSection({ kib }: { kib: KibRow[] }) {
    const [urutan, setUrutan] = useState<Urutan>('kode');
    const rows = sortKib(kib, urutan);

    return (
        <SectionCard
            title="Distribusi Aset Berdasarkan KIB"
            description="Proporsi nilai aset berdasarkan klasifikasi KIB A hingga KIB F untuk mengetahui komposisi aset daerah."
        >
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,550px)_1fr]">
                <Panel className="flex items-center justify-center">
                    <DonutChart
                        legend={false}
                        height={310}
                        className="w-full max-w-[310px]"
                        slices={[...kib]
                            .sort((a, b) => a.kode.localeCompare(b.kode))
                            .map((row) => ({
                                key: row.kode,
                                label: `KIB ${row.kode} ${row.nama}`,
                                value: Number(row.nilai),
                                color: KIB_COLORS[row.kode],
                            }))}
                    />
                </Panel>

                <Panel>
                    <div
                        role="tablist"
                        aria-label="Urutan KIB"
                        className="mb-2 flex justify-center gap-14"
                    >
                        {TABS.map((tab) => (
                            <button
                                key={tab.value}
                                type="button"
                                role="tab"
                                aria-selected={urutan === tab.value}
                                onClick={() => setUrutan(tab.value)}
                                className={cn(
                                    'rounded px-1 py-1 text-base outline-none focus-visible:ring-3 focus-visible:ring-ring/50',
                                    urutan === tab.value
                                        ? 'font-semibold text-foreground underline decoration-2 underline-offset-6'
                                        : 'text-muted-foreground hover:text-foreground',
                                )}
                            >
                                {tab.label}
                            </button>
                        ))}
                    </div>

                    <table className="w-full text-base">
                        <caption className="sr-only">
                            Distribusi aset per KIB
                        </caption>
                        <tbody>
                            {rows.map((row) => (
                                <tr
                                    key={row.kode}
                                    className="border-b border-border last:border-0"
                                >
                                    <th
                                        scope="row"
                                        className="w-20 py-2.5 text-left font-medium whitespace-nowrap"
                                    >
                                        <span className="flex items-center gap-2.5">
                                            <span
                                                aria-hidden
                                                className="size-3 rounded-full"
                                                style={{
                                                    backgroundColor:
                                                        KIB_COLORS[row.kode],
                                                }}
                                            />
                                            KIB {row.kode}
                                        </span>
                                    </th>
                                    <td className="py-2.5 pl-4">{row.nama}</td>
                                    <td className="py-2.5 text-center font-medium tabular-nums">
                                        {formatShare(row.persen)}
                                    </td>
                                    <td className="py-2.5 text-right font-semibold tabular-nums">
                                        {formatRupiah(row.nilai)}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </Panel>
            </div>
        </SectionCard>
    );
}
