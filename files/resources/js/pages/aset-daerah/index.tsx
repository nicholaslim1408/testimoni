import { Head } from '@inertiajs/react';
import { ArrowDownRight, ArrowUpRight, PenTool } from 'lucide-react';
import { KomentarButton } from '@/components/dashboard/komentar-button';
import { Panel } from '@/components/dashboard/panel';
import { ProgressBar } from '@/components/dashboard/progress-bar';
import { StatCard } from '@/components/dashboard/stat-card';
import { StatCardGroup } from '@/components/dashboard/stat-card-group';
import AppLayout from '@/layouts/app-layout';
import { formatNumber, formatRupiah, formatSignedPercent } from '@/lib/format';
import type { AsetDaerahProps } from '@/types/aset-daerah';
import { KibSection } from './kib-section';
import { asetDaerahMock } from './mock';
import { MutasiSection } from './mutasi-section';
import { OpdSection } from './opd-section';

function FilterValue({ label, value }: { label: string; value: string }) {
    return (
        <div className="flex flex-col gap-2">
            <span className="text-base text-foreground">{label}</span>
            <span className="text-2xl leading-8 font-bold text-foreground">
                {value}
            </span>
        </div>
    );
}

export default function AsetDaerah(props: Partial<AsetDaerahProps>) {
    const data: AsetDaerahProps = { ...asetDaerahMock, ...props };

    return (
        <>
            <Head title="Aset Daerah" />
            <AppLayout
                dataDate={data.dataDate}
                floatingAction={<KomentarButton />}
            >
                <div className="rounded-xl border border-border bg-card p-4 shadow-card">
                    <Panel className="flex flex-wrap items-center gap-x-16 gap-y-6 lg:flex-nowrap">
                        <FilterValue
                            label="Tahun Anggaran"
                            value={data.filters.tahun}
                        />
                        <FilterValue
                            label="Kategori"
                            value={data.filters.kategori}
                        />
                        <FilterValue
                            label="Organisasi"
                            value={data.filters.organisasi}
                        />
                        <div className="w-full max-w-[500px] lg:ml-auto">
                            <p className="text-base text-foreground">
                                Perubahan Nilai Aset
                            </p>
                            <div className="mt-2 mb-1.5 flex items-baseline justify-between text-sm">
                                <span className="font-medium text-success-strong">
                                    {formatSignedPercent(data.perubahanPersen)}
                                </span>
                                <span className="text-muted-foreground">
                                    Saldo awal{' '}
                                    <span className="font-semibold text-foreground">
                                        {formatRupiah(data.mutasi.saldoAwal)}
                                    </span>
                                </span>
                            </div>
                            <ProgressBar
                                value={data.perubahanBar}
                                tone="primary"
                                label="Perubahan nilai aset"
                            />
                            {/* Text copied from the Figma; to be confirmed (it mentions SPPT). */}
                            <p className="mt-2 text-xs text-muted-foreground">
                                Persentase jumlah SPPT berbeda dari persentase
                                realisasi nominal.
                            </p>
                        </div>
                    </Panel>
                </div>

                <StatCardGroup>
                    <StatCard
                        title="Nilai Aset Akhir"
                        icon={PenTool}
                        value={data.mutasi.saldoAkhir}
                        footer={{
                            kind: 'percent',
                            value: data.perubahanPersen,
                            tone: 'success-strong',
                            signed: true,
                            caption: 'dari saldo awal',
                        }}
                    />
                    <StatCard
                        title="Penambahan Aset"
                        icon={ArrowUpRight}
                        iconTone="success"
                        value={data.mutasi.penambahan}
                        footer={{ kind: 'caption', text: 'Mutasi penambahan' }}
                    />
                    <StatCard
                        title="Pengurangan Aset"
                        icon={ArrowDownRight}
                        iconTone="danger"
                        value={data.mutasi.pengurangan}
                        footer={{ kind: 'caption', text: 'Mutasi pengurangan' }}
                    />
                    <StatCard
                        title="OPD Terdata"
                        icon={PenTool}
                        valueText={formatNumber(data.opdTerdata)}
                        footer={{
                            kind: 'caption',
                            text: 'Organisasi pengelola',
                        }}
                    />
                </StatCardGroup>

                <KibSection kib={data.kib} />
                <MutasiSection mutasi={data.mutasi} />
                <OpdSection
                    teratas={data.opdTeratas}
                    semua={data.opd}
                    total={data.mutasi}
                />
            </AppLayout>
        </>
    );
}
