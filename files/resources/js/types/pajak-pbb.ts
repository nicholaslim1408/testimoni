import type { Money } from './ringkasan';

export type CapaianWilayah = {
    kode: string;
    nama: string;
    ketetapan: Money;
    realisasi: Money;
    /** Capaian nominal in percent, 0–100. */
    persen: number;
};

export type CapaianKalurahan = CapaianWilayah & {
    kapanewon: string;
    spptDitetapkan: number;
    spptTerealisasi: number;
    /** Formatted date (e.g. "18 September 2026"), or null if none yet. */
    tanggalBayarTerakhir: string | null;
};

export type PajakPbbProps = {
    /** Date of the active import batch, formatted (e.g. "27 November 2026"). */
    dataDate: string;
    ketetapan: { sppt: number; nominal: Money };
    realisasi: { sppt: number; nominal: Money };
    /** Realisasi nominal ÷ ketetapan nominal, 0–100. */
    persenNominal: number;
    /** SPPT terealisasi ÷ SPPT ditetapkan, 0–100. */
    persenSppt: number;
    sisaKetetapan: Money;
    kapanewon: CapaianWilayah[];
    kalurahan: CapaianKalurahan[];
};
