import { Download, Search } from 'lucide-react';
import { toast } from 'sonner';
import { Input } from '@/components/ui/input';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';

export type Urutan = 'tertinggi' | 'terendah';

const URUTAN: { value: Urutan; label: string }[] = [
    { value: 'tertinggi', label: 'Tertinggi' },
    { value: 'terendah', label: 'Terendah' },
];

type RankingControlsProps = {
    id: string;
    search: string;
    onSearch: (value: string) => void;
    urutan: Urutan;
    onUrutan: (value: Urutan) => void;
};

/** Search box, sort order and Ekspor button above a ranking list. */
export function RankingControls({
    id,
    search,
    onSearch,
    urutan,
    onUrutan,
}: RankingControlsProps) {
    return (
        <div className="flex gap-3">
            <div className="relative flex-1">
                <Search
                    aria-hidden
                    className="pointer-events-none absolute top-1/2 left-3.5 size-5 -translate-y-1/2 text-foreground"
                />
                <Input
                    type="search"
                    aria-label="Cari"
                    placeholder="Cari"
                    maxLength={50}
                    value={search}
                    onChange={(event) => onSearch(event.target.value)}
                    className="h-11 rounded-lg bg-white pl-11 text-base md:text-base"
                />
            </div>
            <Select
                items={URUTAN}
                value={urutan}
                onValueChange={(value) => value && onUrutan(value as Urutan)}
            >
                <SelectTrigger
                    id={`${id}-urutan`}
                    aria-label="Urutkan"
                    className="w-[147px] rounded-lg bg-white px-3 text-base text-muted-foreground data-[size=default]:h-11"
                >
                    <SelectValue />
                </SelectTrigger>
                <SelectContent>
                    {URUTAN.map((option) => (
                        <SelectItem key={option.value} value={option.value}>
                            {option.label}
                        </SelectItem>
                    ))}
                </SelectContent>
            </Select>
            <button
                type="button"
                onClick={() => toast('Fitur ekspor segera hadir.')}
                className="flex h-11 items-center gap-2 rounded-lg border border-input bg-white px-3 text-base text-muted-foreground outline-none hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50"
            >
                Ekspor
                <Download aria-hidden className="size-4" />
            </button>
        </div>
    );
}

/** Keeps rank numbers from the full sorted list while filtering by name. */
export function rankAndFilter<T extends { nama: string; persen: number }>(
    rows: T[],
    urutan: Urutan,
    search: string,
): { row: T; rank: number }[] {
    const query = search.trim().toLowerCase();

    return [...rows]
        .sort((a, b) =>
            urutan === 'tertinggi' ? b.persen - a.persen : a.persen - b.persen,
        )
        .map((row, index) => ({ row, rank: index + 1 }))
        .filter(({ row }) => row.nama.toLowerCase().includes(query));
}
