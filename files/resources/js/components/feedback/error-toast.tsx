import { CircleAlert, X } from 'lucide-react';
import { toast } from 'sonner';

type ErrorToastProps = {
    id: string | number;
    title: string;
    message: string;
};

/** "Terjadi Kesalahan" card from the design, shown bottom-right. */
function ErrorToast({ id, title, message }: ErrorToastProps) {
    return (
        <div
            role="alert"
            className="w-[400px] max-w-[calc(100vw-2rem)] rounded-lg border border-danger-soft bg-danger-tint font-sans shadow-lg"
        >
            <div className="mx-4 flex items-center gap-2 border-b border-danger-soft py-3">
                <CircleAlert
                    aria-hidden
                    className="size-5 shrink-0 text-danger"
                />
                <p className="flex-1 text-lg leading-5 font-semibold text-danger">
                    {title}
                </p>
                <button
                    type="button"
                    onClick={() => toast.dismiss(id)}
                    aria-label="Tutup notifikasi"
                    className="rounded p-0.5 text-subtle outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-danger-soft"
                >
                    <X aria-hidden className="size-5" />
                </button>
            </div>
            <p className="px-4 py-3 text-base leading-6 text-foreground">
                {message}
            </p>
        </div>
    );
}

/**
 * Show an error notification. The message is rendered as plain text by React
 * (never as HTML), so text typed by a user cannot inject markup or scripts.
 */
export function showErrorToast(message: string, title = 'Terjadi Kesalahan') {
    toast.custom(
        (id) => <ErrorToast id={id} title={title} message={message} />,
        { duration: 6000 },
    );
}
