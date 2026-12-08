import { useState } from 'react';
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts';
import { formatShare } from '@/lib/format';
import { cn } from '@/lib/utils';

export type DonutSlice = {
    key: string;
    label: string;
    value: number;
    /** CSS colour, e.g. `var(--chart-blue)`. */
    color: string;
};

type DonutChartProps = {
    slices: DonutSlice[];
    title?: string;
    /** Show the legend under the chart. */
    legend?: boolean;
    /** Legend order by slice key, when it differs from the drawing order. */
    legendOrder?: string[];
    /** Chart height in px. */
    height?: number;
    className?: string;
};

type TooltipPayload = {
    payload?: { label: string; color: string; share: number };
}[];

/** "● PAD 29,3%" card shown while a slice is hovered. */
function SliceTooltip({
    active,
    payload,
}: {
    active?: boolean;
    payload?: TooltipPayload;
}) {
    const slice = payload?.[0]?.payload;

    if (!active || !slice) {
        return null;
    }

    return (
        <div className="flex items-center gap-2 rounded-lg bg-popover px-3 py-2 text-sm shadow-lg">
            <span
                aria-hidden
                className="size-2.5 rounded-full"
                style={{ backgroundColor: slice.color }}
            />
            <span className="text-muted-foreground">{slice.label}</span>
            <span className="font-semibold text-foreground">
                {formatShare(slice.share)}
            </span>
        </div>
    );
}

/**
 * Donut chart drawn clockwise from 12 o'clock. Hovering a slice fades the
 * others and shows its share of the total.
 */
export function DonutChart({
    slices,
    title,
    legend = true,
    legendOrder,
    height = 280,
    className,
}: DonutChartProps) {
    const [active, setActive] = useState<number | null>(null);
    const total = slices.reduce((sum, slice) => sum + slice.value, 0);
    const data = slices.map((slice) => ({
        ...slice,
        share: total > 0 ? (slice.value / total) * 100 : 0,
    }));
    const legendItems = legendOrder
        ? legendOrder.flatMap((key) => data.filter((s) => s.key === key))
        : data;

    return (
        <figure className={cn('flex flex-col items-center', className)}>
            {title ? (
                <figcaption className="text-base text-muted-foreground">
                    {title}
                </figcaption>
            ) : null}
            <div className="w-full" style={{ height }}>
                <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                        <Pie
                            data={data}
                            dataKey="value"
                            nameKey="label"
                            innerRadius="50%"
                            outerRadius="100%"
                            startAngle={90}
                            endAngle={-270}
                            stroke="none"
                            isAnimationActive={false}
                            onMouseEnter={(_, index) => setActive(index)}
                            onMouseLeave={() => setActive(null)}
                        >
                            {data.map((slice, index) => (
                                <Cell
                                    key={slice.key}
                                    fill={slice.color}
                                    fillOpacity={
                                        active === null || active === index
                                            ? 1
                                            : 0.35
                                    }
                                />
                            ))}
                        </Pie>
                        <Tooltip content={<SliceTooltip />} />
                    </PieChart>
                </ResponsiveContainer>
            </div>
            {legend ? (
                <ul className="mt-4 flex flex-wrap justify-center gap-x-6 gap-y-2">
                    {legendItems.map((slice) => (
                        <li
                            key={slice.key}
                            className="flex items-center gap-2 text-base text-foreground"
                        >
                            <span
                                aria-hidden
                                className="size-3 rounded-full"
                                style={{ backgroundColor: slice.color }}
                            />
                            {slice.label}
                        </li>
                    ))}
                </ul>
            ) : null}
        </figure>
    );
}
