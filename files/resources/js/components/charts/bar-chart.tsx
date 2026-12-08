import { useState } from 'react';
import {
    Bar,
    CartesianGrid,
    Cell,
    BarChart as RechartsBarChart,
    ResponsiveContainer,
    Tooltip,
    XAxis,
    YAxis,
} from 'recharts';
import { cn } from '@/lib/utils';

export type BarSeries = {
    key: string;
    label: string;
    /** CSS colour, e.g. `var(--chart-blue)`. */
    color: string;
};

type BarChartProps<T extends Record<string, unknown>> = {
    data: T[];
    /** Field holding the category label shown on the x axis. */
    categoryKey: keyof T & string;
    series: BarSeries[];
    /** Formats tooltip values (and axis ticks unless `tickFormat` is set). */
    format: (value: number) => string;
    /** Formats axis ticks, e.g. shorter "Rp2 M" labels. */
    tickFormat?: (value: number) => string;
    /** Fixed axis range, e.g. `[0, 100]` for percentages. */
    domain?: [number, number];
    ticks?: number[];
    /** Legend above the chart (for more than one series). */
    legend?: boolean;
    height?: number;
    barSize?: number;
    className?: string;
};

type TooltipEntry = { dataKey?: string | number; value?: number };

function SeriesTooltip({
    active,
    label,
    payload,
    series,
    format,
}: {
    active?: boolean;
    label?: string | number;
    payload?: TooltipEntry[];
    series: BarSeries[];
    format: (value: number) => string;
}) {
    if (!active || !payload?.length) {
        return null;
    }

    return (
        <div className="rounded-lg bg-popover px-4 py-3 text-sm shadow-lg">
            <p className="mb-1.5 text-base font-medium text-foreground">
                {label}
            </p>
            {payload.map((entry) => {
                const item = series.find((s) => s.key === entry.dataKey);

                return item ? (
                    <p
                        key={item.key}
                        className="flex items-center gap-2 leading-6"
                    >
                        <span
                            aria-hidden
                            className="size-2.5 rounded-full"
                            style={{ backgroundColor: item.color }}
                        />
                        <span className="w-24 text-muted-foreground">
                            {item.label}
                        </span>
                        <span className="font-semibold text-foreground">
                            {format(Number(entry.value))}
                        </span>
                    </p>
                ) : null;
            })}
        </div>
    );
}

/**
 * Vertical bar chart with rounded tops. Hovering a category fades the
 * others and shows its values.
 */
export function BarChart<T extends Record<string, unknown>>({
    data,
    categoryKey,
    series,
    format,
    tickFormat = format,
    domain,
    ticks,
    legend = false,
    height = 260,
    barSize = 44,
    className,
}: BarChartProps<T>) {
    const [active, setActive] = useState<number | null>(null);

    return (
        <div className={cn('flex w-full flex-col', className)}>
            {legend ? (
                <ul className="mb-2 flex justify-center gap-8">
                    {series.map((item) => (
                        <li
                            key={item.key}
                            className="flex items-center gap-2 text-base text-foreground"
                        >
                            <span
                                aria-hidden
                                className="size-3.5 rounded-[3px]"
                                style={{ backgroundColor: item.color }}
                            />
                            {item.label}
                        </li>
                    ))}
                </ul>
            ) : null}
            <div style={{ height }}>
                <ResponsiveContainer width="100%" height="100%">
                    <RechartsBarChart
                        data={data}
                        barGap={6}
                        margin={{ top: 8, right: 8, bottom: 0, left: 0 }}
                        onMouseMove={(state) =>
                            setActive(
                                state.isTooltipActive
                                    ? Number(state.activeTooltipIndex)
                                    : null,
                            )
                        }
                        onMouseLeave={() => setActive(null)}
                    >
                        <CartesianGrid
                            vertical={false}
                            stroke="var(--chart-grid)"
                        />
                        <XAxis
                            dataKey={categoryKey as string}
                            axisLine={false}
                            tickLine={false}
                            interval={0}
                            tickMargin={10}
                            tick={{ fill: 'var(--subtle)', fontSize: 14 }}
                        />
                        <YAxis
                            domain={domain}
                            ticks={ticks}
                            axisLine={false}
                            tickLine={false}
                            width={72}
                            tickFormatter={(value: number) => tickFormat(value)}
                            tick={{ fill: 'var(--placeholder)', fontSize: 14 }}
                        />
                        <Tooltip
                            cursor={false}
                            content={
                                <SeriesTooltip
                                    series={series}
                                    format={format}
                                />
                            }
                        />
                        {series.map((item) => (
                            <Bar
                                key={item.key}
                                dataKey={item.key}
                                name={item.label}
                                fill={item.color}
                                barSize={barSize}
                                radius={[6, 6, 6, 6]}
                                isAnimationActive={false}
                            >
                                {data.map((row, index) => (
                                    <Cell
                                        key={String(row[categoryKey])}
                                        fillOpacity={
                                            active === null || active === index
                                                ? 1
                                                : 0.35
                                        }
                                    />
                                ))}
                            </Bar>
                        ))}
                    </RechartsBarChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
}
