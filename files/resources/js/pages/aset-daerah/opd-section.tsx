import { ChevronDown, ChevronRight } from 'lucide-react';
import { Fragment, useState } from 'react';
import { DataTable } from '@/components/dashboard/data-table';
import type { Column } from '@/components/dashboard/data-table';
import { Panel } from '@/components/dashboard/panel';
import { ProgressBar } from '@/components/dashboard/progress-bar';
import { SectionCard } from '@/components/dashboard/section-card';
import { formatRupiah } from '@/lib/format';
import { cn } from '@/lib/utils';
import type { MutasiValues, OpdAsetRow } from '@/types/aset-daerah';

const summaryColumns: Column<OpdAsetRow>[] = [
    { key: 'nama', header: 'OPD', cell: (row) => row.nama },
    {
        key: 'awal',
        header: 'Saldo Awal',
        align: 'right',
        cell: (row) => formatRupiah(row.saldoAwal),
    },
    {
        key: 'tambah',
        header: 'Penambahan',
        align: 'right',
        cell: (row) => formatRupiah(row.penambahan),
    },
    {
        key: 'kurang',
        header: 'Pengurangan',
        align: 'right',
        cell: (row) => formatRupiah(row.pengurangan),
    },
    {
        key: 'akhir',
        header: 'Saldo Akhir',
        align: 'right',
        cell: (row) => (
            <span className="font-semibold">
                {formatRupiah(row.saldoAkhir)}
            </span>
        ),
    },
];

function ValueCells({ row, indent }: { row: MutasiValues; indent?: boolean }) {
    const cell = cn('py-3 tabular-nums', indent ? 'pl-2' : undefined);

    return (
        <>
            <td className={cn(cell, 'text-center')}>
                {formatRupiah(row.saldoAwal)}
            </td>
            <td className={cn(cell, 'text-center')}>
                {formatRupiah(row.penambahan)}
            </td>
            <td className={cn(cell, 'text-center')}>
                {formatRupiah(row.pengurangan)}
            </td>
            <td className={cn(cell, 'text-right font-semibold')}>
                {formatRupiah(row.saldoAkhir)}
            </td>
        </>
    );
}

/** Every OPD; click a row to show the rows under it. */
function OpdTree({ rows }: { rows: OpdAsetRow[] }) {
    const [open, setOpen] = useState<Set<string>>(
        () => new Set(rows[0] ? [rows[0].kode] : []),
    );

    const toggle = (kode: string) =>
        setOpen((current) => {
            const next = new Set(current);

            if (next.has(kode)) {
                next.delete(kode);
            } else {
                next.add(kode);
            }

            return next;
        });

    return (
        <table className="w-full border-collapse text-base">
            <caption className="sr-only">Mutasi aset per OPD</caption>
            <thead>
                <tr className="border-b border-input">
                    <th scope="col" className="pb-2 text-left font-semibold">
                        OPD
                    </th>
                    <th scope="col" className="pb-2 text-center font-semibold">
                        Saldo Awal
                    </th>
                    <th scope="col" className="pb-2 text-center font-semibold">
                        Penambahan
                    </th>
                    <th scope="col" className="pb-2 text-center font-semibold">
                        Pengurangan
                    </th>
                    <th scope="col" className="pb-2 text-right font-semibold">
                        Saldo Akhir
                    </th>
                </tr>
            </thead>
            <tbody>
                {rows.map((row) => {
                    const expanded = open.has(row.kode);
                    const Icon = expanded ? ChevronDown : ChevronRight;
                    const hasChildren = Boolean(row.children?.length);

                    return (
                        <Fragment key={row.kode}>
                            <tr
                                className={cn(
                                    'border-b border-border',
                                    expanded && 'bg-accent',
                                )}
                            >
                                <th
                                    scope="row"
                                    className="py-3 text-left font-normal"
                                >
                                    {hasChildren ? (
                                        <button
                                            type="button"
                                            onClick={() => toggle(row.kode)}
                                            aria-expanded={expanded}
                                            className="flex items-center gap-2 rounded text-left outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
                                        >
                                            <Icon
                                                aria-hidden
                                                className="size-5 text-foreground"
                                            />
                                            {row.nama}
                                        </button>
                                    ) : (
                                        <span className="pl-7">{row.nama}</span>
                                    )}
                                </th>
                                <ValueCells row={row} />
                            </tr>
                            {expanded
                                ? row.children?.map((child) => (
                                      <tr
                                          key={child.kode}
                                          className="border-b border-border"
                                      >
                                          <th
                                              scope="row"
                                              className="py-3 pl-11 text-left font-normal"
                                          >
                                              {child.nama}
                                          </th>
                                          <ValueCells row={child} indent />
                                      </tr>
                                  ))
                                : null}
                        </Fragment>
                    );
                })}
            </tbody>
        </table>
    );
}

export function OpdSection({
    teratas,
    semua,
    total,
}: {
    teratas: OpdAsetRow[];
    semua: OpdAsetRow[];
    total: MutasiValues;
}) {
    const max = Math.max(...teratas.map((row) => Number(row.saldoAkhir)), 1);

    return (
        <SectionCard
            title="Distribusi Aset Berdasarkan OPD"
            description="Proporsi nilai aset yang dikelola setiap OPD untuk mengetahui kontribusi masing-masing organisasi terhadap total aset daerah."
        >
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,450px)_1fr]">
                <Panel>
                    <ul className="flex flex-col gap-4">
                        {teratas.map((row) => (
                            <li key={row.kode}>
                                <div className="mb-1.5 flex items-baseline justify-between gap-4">
                                    <span className="font-semibold text-foreground">
                                        {row.nama}
                                    </span>
                                    <span className="text-foreground tabular-nums">
                                        {formatRupiah(row.saldoAkhir)}
                                    </span>
                                </div>
                                <ProgressBar
                                    value={(Number(row.saldoAkhir) / max) * 100}
                                    tone="primary"
                                    label={row.nama}
                                />
                            </li>
                        ))}
                    </ul>
                </Panel>

                <Panel>
                    <DataTable
                        caption="Mutasi aset OPD teratas"
                        columns={summaryColumns}
                        rows={teratas}
                        rowKey={(row) => row.kode}
                        footer={[
                            'Total',
                            formatRupiah(total.saldoAwal),
                            formatRupiah(total.penambahan),
                            formatRupiah(total.pengurangan),
                            formatRupiah(total.saldoAkhir),
                        ]}
                    />
                </Panel>
            </div>

            <Panel>
                <OpdTree rows={semua} />
            </Panel>
        </SectionCard>
    );
}
