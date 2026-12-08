import { Head } from '@inertiajs/react';
import { CircleCheck, File, FileText, PenLine } from 'lucide-react';
import type { ReactNode } from 'react';
import { BarChart } from '@/components/charts/bar-chart';
import { KomentarButton } from '@/components/dashboard/komentar-button';
import { Panel } from '@/components/dashboard/panel';
import { ProgressBar } from '@/components/dashboard/progress-bar';
import { SectionCard } from '@/components/dashboard/section-card';
import { StatCard } from '@/components/dashboard/stat-card';
import { StatCardGroup } from '@/components/dashboard/stat-card-group';
import type { Tone } from '@/components/dashboard/tone';
import { toneText } from '@/components/dashboard/tone';
import AppLayout from '@/layouts/app-layout';
import { formatNumber, formatPercent, formatRupiah } from '@/lib/format';
import { cn } from '@/lib/utils';
import type { PajakPbbProps } from '@/types/pajak-pbb';
import { CapaianKalurahan } from './capaian-kalurahan';
import { CapaianKapanewon } from './capaian-kapanewon';
import { pajakPbbMock } from './mock';

const STEP = 2e9;

function ProgressBlock({
    title,
    percent,
    tone,
    children,
}: {
    title: string;
    percent: number;
    tone: Tone;
    children: ReactNode;
}) {
    return (
        <div className="max-w-[500px]">
            <p className="text-base text-foreground">{title}</p>
            <p
                className={cn(
                    'mt-1 text-2xl leading-8 font-bold',
                    toneText[tone],
                )}
            >
                {formatPercent(percent)}
            </p>
            <ProgressBar
                value={percent}
                tone={tone}
                label={title}
                className="mt-2"
            />
            {children}
        </div>
    );
}

function Amount({ label, value }: { label: string; value: string }) {
    return (
        <div className="flex flex-col gap-0.5">
            <span className="text-xs text-muted-foreground">{label}</span>
            <span className="text-xs font-semibold text-primary">{value}</span>
        </div>
    );
}

export default function PajakPbb(props: Partial<PajakPbbProps>) {
    const data: PajakPbbProps = { ...pajakPbbMock, ...props };

    // Chart follows the capaian ranking (highest first), with full names.
    const chartRows = [...data.kapanewon]
        .sort((a, b) => b.persen - a.persen)
        .map((row) => ({
            nama: row.nama,
            ketetapan: Number(row.ketetapan),
            realisasi: Number(row.realisasi),
        }));
    const top = Math.max(...chartRows.map((row) => row.ketetapan), STEP);
    const max = Math.ceil(top / STEP) * STEP;
    const ticks = Array.from({ length: max / STEP + 1 }, (_, i) => i * STEP);

    return (
        <>
            <Head title="Pajak PBB" />
            <AppLayout
                dataDate={data.dataDate}
                floatingAction={<KomentarButton />}
            >
                <div className="rounded-xl border border-border bg-card p-4 shadow-card">
                    <Panel className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                        <ProgressBlock
                            title="Progress Realisasi Penerimaan"
                            percent={data.persenNominal}
                            tone="success"
                        >
                            <div className="mt-2 flex justify-between">
                                <Amount
                                    label="Sudah terealisasi"
                                    value={formatRupiah(data.realisasi.nominal)}
                                />
                                <Amount
                                    label="Belum terealisasi"
                                    value={formatRupiah(data.sisaKetetapan)}
                                />
                            </div>
                        </ProgressBlock>
                        <ProgressBlock
                            title="SPPT Terealisasi"
                            percent={data.persenSppt}
                            tone="primary"
                        >
                            <p className="mt-2 text-xs text-muted-foreground">
                                Persentase jumlah SPPT berbeda dari persentase
                                realisasi nominal.
                            </p>
                        </ProgressBlock>
                    </Panel>
                </div>

                <StatCardGroup>
                    <StatCard
                        title="Ketetapan"
                        icon={File}
                        rows={[
                            {
                                value: formatNumber(data.ketetapan.sppt),
                                caption: 'Total SPPT',
                            },
                            {
                                value: data.ketetapan.nominal,
                                money: true,
                                caption: 'Nilai ketetapan',
                            },
                        ]}
                    />
                    <StatCard
                        title="Realisasi"
                        icon={FileText}
                        rows={[
                            {
                                value: formatNumber(data.realisasi.sppt),
                                caption: 'SPPT terealisasi',
                            },
                            {
                                value: data.realisasi.nominal,
                                money: true,
                                caption: 'Nilai realisasi',
                            },
                        ]}
                    />
                    <StatCard title="Capaian Nominal" icon={CircleCheck}>
                        <div className="max-w-[220px]">
                            <p className="text-2xl leading-8 font-bold text-success">
                                {formatPercent(data.persenNominal)}
                            </p>
                            <ProgressBar
                                value={data.persenNominal}
                                tone="success"
                                label="Capaian nominal"
                                className="mt-1"
                            />
                            <p className="mt-2 flex justify-between text-xs text-muted-foreground">
                                <span>Realisasi</span>
                                <span aria-hidden>/</span>
                                <span>Ketetapan</span>
                            </p>
                        </div>
                    </StatCard>
                    <StatCard
                        title="Sisa Ketetapan"
                        icon={PenLine}
                        value={data.sisaKetetapan}
                        footer={{
                            kind: 'caption',
                            text: 'Potensi penerimaan tersisa',
                        }}
                    />
                </StatCardGroup>

                <SectionCard
                    title="Ketetapan vs. Realisasi per Kapanewon"
                    description={`Perbandingan nilai ketetapan dan realisasi pada ${data.kapanewon.length} kapanewon.`}
                >
                    <Panel className="py-5">
                        <BarChart
                            data={chartRows}
                            categoryKey="nama"
                            legend
                            series={[
                                {
                                    key: 'ketetapan',
                                    label: 'Ketetapan',
                                    color: 'var(--chart-blue-strong)',
                                },
                                {
                                    key: 'realisasi',
                                    label: 'Realisasi',
                                    color: 'var(--success)',
                                },
                            ]}
                            format={(value) => formatRupiah(value)}
                            tickFormat={(value) =>
                                formatRupiah(value, { compact: true })
                            }
                            domain={[0, max]}
                            ticks={ticks}
                            height={300}
                            barSize={24}
                        />
                    </Panel>
                </SectionCard>

                <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-2">
                    <CapaianKapanewon rows={data.kapanewon} />
                    <CapaianKalurahan rows={data.kalurahan} />
                </div>
            </AppLayout>
        </>
    );
}
