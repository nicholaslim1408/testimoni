import type { Money } from './ringkasan';

export type KibCode = 'A' | 'B' | 'C' | 'D' | 'E' | 'F';

export type KibRow = {
    kode: KibCode;
    nama: string;
    /** Saldo akhir of this KIB. */
    nilai: Money;
    /** Share of the total aset, 0–100. */
    persen: number;
};

export type MutasiValues = {
    saldoAwal: Money;
    penyesuaian: Money;
    penambahan: Money;
    pengurangan: Money;
    saldoAkhir: Money;
};

export type OpdAsetRow = MutasiValues & {
    kode: string;
    nama: string;
    /** Rows under this OPD in the expandable table. */
    children?: (MutasiValues & { kode: string; nama: string })[];
};

export type AsetDaerahProps = {
    /** Date of the active import batch, formatted (e.g. "27 November 2026"). */
    dataDate: string;
    filters: { tahun: string; kategori: string; organisasi: string };
    /** Change of saldo akhir vs saldo awal, in percent. */
    perubahanPersen: number;
    /** Fill of the "Perubahan Nilai Aset" bar, 0–100 (meaning to be confirmed). */
    perubahanBar: number;
    /** Totals come from the OPD-00 row, never summed in the frontend. */
    mutasi: MutasiValues;
    opdTerdata: number;
    kib: KibRow[];
    /** Top OPDs plus one "OPD Lainnya" row, for the bars and the summary table. */
    opdTeratas: OpdAsetRow[];
    /** Every OPD, for the expandable table. */
    opd: OpdAsetRow[];
};
