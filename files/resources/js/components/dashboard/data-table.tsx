import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

export type Column<T> = {
    key: string;
    header: string;
    align?: 'left' | 'center' | 'right';
    cell: (row: T) => ReactNode;
    className?: string;
};

type DataTableProps<T> = {
    columns: Column<T>[];
    rows: T[];
    rowKey: (row: T) => string;
    /** Optional "Total" row, one cell per column. */
    footer?: ReactNode[];
    caption?: string;
    className?: string;
};

const alignClass = {
    left: 'text-left',
    center: 'text-center',
    right: 'text-right',
} as const;

/** Plain table in the dashboard style: bold header, thin row lines, blue total row. */
export function DataTable<T>({
    columns,
    rows,
    rowKey,
    footer,
    caption,
    className,
}: DataTableProps<T>) {
    return (
        <table className={cn('w-full border-collapse text-base', className)}>
            {caption ? <caption className="sr-only">{caption}</caption> : null}
            <thead>
                <tr className="border-b border-input">
                    {columns.map((column) => (
                        <th
                            key={column.key}
                            scope="col"
                            className={cn(
                                'pb-2 font-semibold text-foreground',
                                alignClass[column.align ?? 'left'],
                                column.className,
                            )}
                        >
                            {column.header}
                        </th>
                    ))}
                </tr>
            </thead>
            <tbody>
                {rows.map((row) => (
                    <tr key={rowKey(row)} className="border-b border-border">
                        {columns.map((column) => (
                            <td
                                key={column.key}
                                className={cn(
                                    'py-2.5 text-foreground tabular-nums',
                                    alignClass[column.align ?? 'left'],
                                    column.className,
                                )}
                            >
                                {column.cell(row)}
                            </td>
                        ))}
                    </tr>
                ))}
            </tbody>
            {footer ? (
                <tfoot>
                    <tr className="border-t-2 border-input">
                        {footer.map((cell, index) => (
                            <td
                                key={columns[index]?.key ?? index}
                                className={cn(
                                    'pt-3 font-bold text-primary tabular-nums',
                                    alignClass[columns[index]?.align ?? 'left'],
                                    columns[index]?.className,
                                )}
                            >
                                {cell}
                            </td>
                        ))}
                    </tr>
                </tfoot>
            ) : null}
        </table>
    );
}
