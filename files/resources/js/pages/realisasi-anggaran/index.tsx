import { Head } from '@inertiajs/react';
import { ArrowUpRight, FileMinus, FilePlus, Plus } from 'lucide-react';
import { BarChart } from '@/components/charts/bar-chart';
import { DonutChart } from '@/components/charts/donut-chart';
import type { DonutSlice } from '@/components/charts/donut-chart';
import { DataTable } from '@/components/dashboard/data-table';
import type { Column } from '@/components/dashboard/data-table';
import { KomentarButton } from '@/components/dashboard/komentar-button';
import { Panel } from '@/components/dashboard/panel';
import { ProgressCard } from '@/components/dashboard/progress-card';
import { SectionCard } from '@/components/dashboard/section-card';
import { StatCard } from '@/components/dashboard/stat-card';
import { StatCardGroup } from '@/components/dashboard/stat-card-group';
import AppLayout from '@/layouts/app-layout';
import { formatPercent, formatRupiah, formatShare } from '@/lib/format';
import type {
    PembiayaanRow,
    RealisasiAnggaranProps,
    RincianGroup,
    RincianRow,
} from '@/types/realisasi-anggaran';
import { realisasiAnggaranMock } from './mock';

/** Colours per group, as in the design. */
const PENDAPATAN_COLORS: Record<string, string> = {
    pad: 'var(--chart-blue)',
    transfer: 'var(--chart-green)',
    lainnya: 'var(--chart-red)',
};

const BELANJA_COLORS: Record<string, string> = {
    modal: 'var(--chart-green)',
    operasi: 'var(--chart-yellow)',
    'tidak-terduga': 'var(--chart-blue)',
    transfer: 'var(--chart-red)',
};

/** Drawing order of the donut slices (clockwise from the top). */
const PENDAPATAN_DONUT_ORDER = ['transfer', 'lainnya', 'pad'];
const BELANJA_DONUT_ORDER = ['modal', 'operasi', 'tidak-terduga', 'transfer'];

const PERCENT_TICKS = [0, 25, 50, 75, 100];

function rincianColumns(firstHeader: string): Column<RincianRow>[] {
    return [
        {
            key: 'label',
            header: firstHeader,
            cell: (row) => row.label,
            className: 'w-[34%]',
        },
        {
            key: 'anggaran',
            header: 'Anggaran',
            align: 'center',
            cell: (row) => formatRupiah(row.anggaran),
        },
        {
            key: 'realisasi',
            header: 'Realisasi',
            align: 'center',
            cell: (row) => formatRupiah(row.realisasi),
        },
        {
            key: 'persen',
            header: 'Capaian',
            align: 'center',
            cell: (row) => formatPercent(row.persen),
        },
    ];
}

const pembiayaanColumns: Column<PembiayaanRow>[] = [
    {
        key: 'label',
        header: 'Komponen',
        cell: (row) => (
            <span className={row.emphasis ? 'font-semibold' : undefined}>
                {row.label}
            </span>
        ),
        className: 'w-[44%]',
    },
    {
        key: 'anggaran',
        header: 'Anggaran',
        align: 'center',
        cell: (row) => formatRupiah(row.anggaran, { signed: row.signed }),
    },
    {
        key: 'realisasi',
        header: 'Realisasi',
        align: 'right',
        cell: (row) => formatRupiah(row.realisasi, { signed: row.signed }),
    },
];

function RincianSection({
    title,
    description,
    firstHeader,
    group,
    barColor,
}: {
    title: string;
    description: string;
    firstHeader: string;
    group: RincianGroup;
    barColor: string;
}) {
    return (
        <SectionCard title={title} description={description}>
            <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-2">
                <Panel>
                    <DataTable
                        caption={title}
                        columns={rincianColumns(firstHeader)}
                        rows={group.rows}
                        rowKey={(row) => row.key}
                        footer={[
                            'Total',
                            formatRupiah(group.total.anggaran),
                            formatRupiah(group.total.realisasi),
                            formatPercent(group.total.persen),
                        ]}
                    />
                </Panel>
                <Panel className="py-5">
                    <BarChart
                        data={group.rows}
                        categoryKey="shortLabel"
                        series={[
                            {
                                key: 'persen',
                                label: 'Capaian',
                                color: barColor,
                            },
                        ]}
                        format={(value) => formatPercent(value)}
                        tickFormat={(value) => `${value}%`}
                        domain={[0, 100]}
                        ticks={PERCENT_TICKS}
                        height={240}
                        barSize={72}
                    />
                </Panel>
            </div>
        </SectionCard>
    );
}

function toSlices(
    group: RincianGroup,
    colors: Record<string, string>,
    order: string[],
): DonutSlice[] {
    return order.flatMap((key) =>
        group.rows
            .filter((row) => row.key === key)
            .map((row) => ({
                key: row.key,
                label: row.shortLabel,
                value: Number(row.realisasi),
                color: colors[row.key],
            })),
    );
}

export default function RealisasiAnggaran(
    props: Partial<RealisasiAnggaranProps>,
) {
    const data: RealisasiAnggaranProps = { ...realisasiAnggaranMock, ...props };

    return (
        <>
            <Head title="Realisasi Anggaran" />
            <AppLayout
                dataDate={data.dataDate}
                floatingAction={<KomentarButton />}
            >
                <StatCardGroup>
                    <StatCard
                        title="Anggaran Pendapatan"
                        icon={FilePlus}
                        value={data.pendapatan.anggaran}
                        footer={{
                            kind: 'percent',
                            value: data.pendapatan.persen,
                            tone: 'success-strong',
                            caption: 'terealisasi',
                        }}
                    />
                    <StatCard
                        title="Anggaran Belanja"
                        icon={FileMinus}
                        value={data.belanja.anggaran}
                        footer={{
                            kind: 'percent',
                            value: data.belanja.persen,
                            tone: 'success-strong',
                            caption: 'terealisasi',
                        }}
                    />
                    <StatCard
                        title="Surplus Realisasi"
                        icon={Plus}
                        iconTone="success"
                        value={data.surplus}
                        footer={{
                            kind: 'caption',
                            text: 'Pendapatan dikurangi belanja',
                        }}
                    />
                    <StatCard
                        title="Realisasi Pembiayaan"
                        icon={ArrowUpRight}
                        iconTone="warning"
                        value={data.pembiayaan.realisasi}
                        footer={{
                            kind: 'caption',
                            text: `${formatShare(data.pembiayaan.persen)} dari anggaran pembiayaan`,
                        }}
                    />
                </StatCardGroup>

                <SectionCard
                    title="Progress Realisasi Pendapatan dan Belanja"
                    description="Membandingkan persentase realisasi pendapatan dan belanja terhadap anggaran yang telah ditetapkan untuk memantau perkembangan pelaksanaan APBD."
                >
                    <Panel className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                        <ProgressCard
                            title="Realisasi Pendapatan"
                            percent={data.pendapatan.persen}
                            tone="info"
                            left={{
                                label: 'terealisasi',
                                labelAfter: true,
                                amount: data.pendapatan.realisasi,
                            }}
                            right={{
                                label: 'Anggaran',
                                amount: data.pendapatan.anggaran,
                            }}
                            className="max-w-[500px] border-0 bg-transparent p-0"
                        />
                        <ProgressCard
                            title="Realisasi Belanja"
                            percent={data.belanja.persen}
                            tone="primary"
                            left={{
                                label: 'terealisasi',
                                labelAfter: true,
                                amount: data.belanja.realisasi,
                            }}
                            right={{
                                label: 'Anggaran',
                                amount: data.belanja.anggaran,
                            }}
                            className="max-w-[500px] border-0 bg-transparent p-0"
                        />
                    </Panel>
                </SectionCard>

                <RincianSection
                    title="Rincian Realisasi Pendapatan Daerah"
                    description="Perbandingan anggaran, realisasi, dan persentase capaian pendapatan berdasarkan jenis pendapatan daerah."
                    firstHeader="Jenis Pendapatan"
                    group={data.rincianPendapatan}
                    barColor="var(--chart-blue)"
                />

                <RincianSection
                    title="Rincian Realisasi Belanja Daerah"
                    description="Perbandingan anggaran dan realisasi belanja berdasarkan kelompok belanja untuk memantau penyerapan anggaran."
                    firstHeader="Jenis Belanja"
                    group={data.rincianBelanja}
                    barColor="var(--success)"
                />

                <SectionCard
                    title="Komposisi Pendapatan dan Belanja Daerah"
                    description="Proporsi masing-masing kelompok pendapatan dan belanja terhadap total realisasi untuk memahami struktur penerimaan dan pengeluaran daerah."
                >
                    <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
                        <Panel>
                            <DonutChart
                                title="Komposisi Pendapatan"
                                slices={toSlices(
                                    data.rincianPendapatan,
                                    PENDAPATAN_COLORS,
                                    PENDAPATAN_DONUT_ORDER,
                                )}
                                legendOrder={['transfer', 'pad', 'lainnya']}
                            />
                        </Panel>
                        <Panel>
                            <DonutChart
                                title="Komposisi Belanja"
                                slices={toSlices(
                                    data.rincianBelanja,
                                    BELANJA_COLORS,
                                    BELANJA_DONUT_ORDER,
                                )}
                            />
                        </Panel>
                    </div>
                </SectionCard>

                <SectionCard
                    title="Ringkasan Surplus/Defisit dan Pembiayaan"
                    description="Posisi surplus atau defisit berdasarkan selisih realisasi pendapatan dan belanja serta realisasi penerimaan dan pengeluaran pembiayaan daerah."
                >
                    <div className="grid grid-cols-1 lg:grid-cols-2">
                        <Panel>
                            <DataTable
                                caption="Ringkasan Surplus/Defisit dan Pembiayaan"
                                columns={pembiayaanColumns}
                                rows={data.pembiayaanRows}
                                rowKey={(row) => row.key}
                            />
                        </Panel>
                    </div>
                </SectionCard>
            </AppLayout>
        </>
    );
}
