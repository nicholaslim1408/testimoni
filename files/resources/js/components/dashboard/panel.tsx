import type { ComponentProps } from 'react';
import { cn } from '@/lib/utils';

/** Light grey bordered box inside a section card (holds a table or chart). */
export function Panel({ className, ...props }: ComponentProps<'div'>) {
    return (
        <div
            className={cn(
                'rounded-xl border border-border bg-panel p-4',
                className,
            )}
            {...props}
        />
    );
}
