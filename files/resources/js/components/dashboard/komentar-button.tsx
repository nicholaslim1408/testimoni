import { MessageSquare } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';

/** Floating Komentar trigger. Opens the Catatan panel once that feature lands. */
export function KomentarButton() {
    return (
        <Button
            type="button"
            onClick={() => toast('Fitur Komentar segera hadir.')}
            className="h-15 gap-3 rounded-lg px-7 text-lg font-semibold shadow-lg"
        >
            Komentar
            <MessageSquare aria-hidden className="size-6" />
        </Button>
    );
}
