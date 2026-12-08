import { useState } from 'react';
import { Panel } from '@/components/dashboard/panel';
import { ProgressBar } from '@/components/dashboard/progress-bar';
import { SectionCard } from '@/components/dashboard/section-card';
import { formatRupiah, formatShare } from '@/lib/format';
import type { CapaianWilayah } from '@/types/pajak-pbb';
import { RankingControls, rankAndFilter } from './ranking-controls';
import type { Urutan } from './ranking-controls';

export function CapaianKapanewon({ rows }: { rows: CapaianWilayah[] }) {
    const [search, setSearch] = useState('');
    const [urutan, setUrutan] = useState<Urutan>('tertinggi');
    const items = rankAndFilter(rows, urutan, search);

    return (
        <SectionCard
            title="Capaian Pajak per Kapanewon"
            description="Ranking persentase capaian pembayaran per kapanewon."
        >
            <RankingControls
                id="kapanewon"
                search={search}
                onSearch={setSearch}
                urutan={urutan}
                onUrutan={setUrutan}
            />
            <Panel className="h-[448px] overflow-y-auto p-0">
                {items.length === 0 ? (
                    <p className="p-4 text-sm text-muted-foreground">
                        Kapanewon tidak ditemukan.
                    </p>
                ) : (
                    <ol className="flex flex-col gap-6 px-4 py-5">
                        {items.map(({ row, rank }) => (
                            <li key={row.kode}>
                                <div className="flex items-baseline justify-between">
                                    <span className="text-lg font-semibold text-foreground">
                                        {rank}. {row.nama}
                                    </span>
                                    <span className="text-base text-primary">
                                        {formatShare(row.persen)}
                                    </span>
                                </div>
                                <ProgressBar
                                    value={row.persen}
                                    tone="primary"
                                    label={`Capaian ${row.nama}`}
                                    className="my-1.5 h-2.5"
                                />
                                <div className="flex justify-between text-base text-subtle">
                                    <span>
                                        Realisasi{' '}
                                        <span className="font-semibold">
                                            {formatRupiah(row.realisasi)}
                                        </span>
                                    </span>
                                    <span>
                                        Ketetapan{' '}
                                        <span className="font-semibold">
                                            {formatRupiah(row.ketetapan)}
                                        </span>
                                    </span>
                                </div>
                            </li>
                        ))}
                    </ol>
                )}
            </Panel>
        </SectionCard>
    );
}
