import { Eye, EyeOff } from 'lucide-react';
import { useState } from 'react';
import type { ComponentProps } from 'react';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';

type PasswordInputProps = Omit<ComponentProps<'input'>, 'type'>;

/**
 * Password field with the eye toggle on the left (as in the design).
 * Text is masked as dots until the eye is clicked.
 */
export function PasswordInput({ className, ...props }: PasswordInputProps) {
    const [visible, setVisible] = useState(false);
    const Icon = visible ? EyeOff : Eye;

    return (
        <div className="relative">
            <button
                type="button"
                onClick={() => setVisible((v) => !v)}
                aria-label={
                    visible ? 'Sembunyikan kata sandi' : 'Tampilkan kata sandi'
                }
                aria-pressed={visible}
                className="absolute inset-y-0 left-0 z-10 flex w-10 items-center justify-center rounded-l-lg text-subtle outline-none hover:text-foreground focus-visible:text-brand"
            >
                <Icon aria-hidden className="size-4" />
            </button>
            {/* `pl-10` last so it wins over the caller's padding. */}
            <Input
                type={visible ? 'text' : 'password'}
                className={cn(className, 'pl-10')}
                {...props}
            />
        </div>
    );
}
