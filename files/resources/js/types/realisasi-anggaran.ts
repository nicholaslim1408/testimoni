import type { Money } from './ringkasan';

/** One row of a "Rincian" table: anggaran vs realisasi of one group. */
export type RincianRow = {
    key: string;
    /** Full name in the table ("Belanja Operasi"). */
    label: string;
    /** Short name under the chart bar ("Operasi"). */
    shortLabel: string;
    anggaran: Money;
    realisasi: Money;
    /** Capaian in percent, 0–100. */
    persen: number;
};

export type RincianGroup = {
    rows: RincianRow[];
    total: { anggaran: Money; realisasi: Money; persen: number };
};

export type PembiayaanRow = {
    key: string;
    label: string;
    anggaran: Money;
    realisasi: Money;
    /** Show "+" for positive amounts (Surplus/Defisit row). */
    signed?: boolean;
    /** Bold label (SiLPA). */
    emphasis?: boolean;
};

export type RealisasiAnggaranProps = {
    /** Date of the active import batch, formatted (e.g. "27 November 2026"). */
    dataDate: string;
    pendapatan: { anggaran: Money; realisasi: Money; persen: number };
    belanja: { anggaran: Money; realisasi: Money; persen: number };
    surplus: Money;
    pembiayaan: { realisasi: Money; persen: number };
    rincianPendapatan: RincianGroup;
    rincianBelanja: RincianGroup;
    pembiayaanRows: PembiayaanRow[];
};
