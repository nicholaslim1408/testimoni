import { BarChart } from '@/components/charts/bar-chart';
import { Panel } from '@/components/dashboard/panel';
import { SectionCard } from '@/components/dashboard/section-card';
import { formatRupiah } from '@/lib/format';
import { cn } from '@/lib/utils';
import type { MutasiValues } from '@/types/aset-daerah';

function Line({
    label,
    value,
    className,
}: {
    label: string;
    value: string;
    className?: string;
}) {
    return (
        <div className="flex items-center justify-between py-2">
            <dt className="text-base text-foreground">{label}</dt>
            <dd
                className={cn(
                    'text-base font-semibold tabular-nums',
                    className,
                )}
            >
                {value}
            </dd>
        </div>
    );
}

export function MutasiSection({ mutasi }: { mutasi: MutasiValues }) {
    const bars = [
        { label: 'Saldo Awal', nilai: Number(mutasi.saldoAwal) },
        { label: 'Penyesuaian', nilai: Number(mutasi.penyesuaian) },
        { label: 'Penambahan', nilai: Number(mutasi.penambahan) },
        { label: 'Pengurangan', nilai: Number(mutasi.pengurangan) },
        { label: 'Saldo Akhir', nilai: Number(mutasi.saldoAkhir) },
    ];

    return (
        <SectionCard
            title="Mutasi Aset Daerah"
            description="Perubahan nilai aset selama periode pelaporan berdasarkan saldo awal, penambahan, pengurangan, dan saldo akhir aset daerah."
        >
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,690px)_1fr]">
                <Panel className="py-5">
                    <BarChart
                        data={bars}
                        categoryKey="label"
                        series={[
                            {
                                key: 'nilai',
                                label: 'Nilai',
                                color: 'var(--chart-green)',
                            },
                        ]}
                        format={(value) => formatRupiah(value)}
                        tickFormat={(value) =>
                            formatRupiah(value, { compact: true })
                        }
                        height={280}
                        barSize={72}
                    />
                </Panel>

                <Panel className="flex flex-col">
                    <h3 className="mb-2 text-center text-base text-foreground">
                        Ringkasan komposisi
                    </h3>
                    <dl>
                        <Line
                            label="Saldo Awal"
                            value={formatRupiah(mutasi.saldoAwal)}
                        />
                        <Line
                            label="Penyesuaian"
                            value={formatRupiah(mutasi.penyesuaian, {
                                signed: true,
                            })}
                        />
                        <Line
                            label="Penambahan"
                            value={formatRupiah(mutasi.penambahan, {
                                signed: true,
                            })}
                            className="text-success-strong"
                        />
                        <Line
                            label="Pengurangan"
                            value={`−${formatRupiah(mutasi.pengurangan)}`}
                            className="text-danger"
                        />
                        <div className="mt-2 border-t border-input pt-1">
                            <div className="flex items-center justify-between py-2">
                                <dt className="text-base font-semibold text-foreground">
                                    Saldo Akhir
                                </dt>
                                <dd className="text-base font-semibold tabular-nums">
                                    {formatRupiah(mutasi.saldoAkhir)}
                                </dd>
                            </div>
                        </div>
                    </dl>
                    <p className="mt-auto pt-3 text-xs text-muted-foreground">
                        Saldo akhir = saldo awal + penyesuaian + penambahan −
                        pengurangan.
                    </p>
                </Panel>
            </div>
        </SectionCard>
    );
}
