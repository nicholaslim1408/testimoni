import type {
    AsetDaerahProps,
    MutasiValues,
    OpdAsetRow,
} from '@/types/aset-daerah';

/** Rupiah in billions (miliar) → DECIMAL string, to keep the dummy data readable. */
const m = (miliar: number) => (miliar * 1e9).toFixed(2);

function mutasi(
    awal: number,
    tambah: number,
    kurang: number,
    sesuai = 0,
): MutasiValues {
    return {
        saldoAwal: m(awal),
        penyesuaian: m(sesuai),
        penambahan: m(tambah),
        pengurangan: m(kurang),
        saldoAkhir: m(awal + sesuai + tambah - kurang),
    };
}

/**
 * Placeholder sub-rows: what the rows under an OPD really are (sub-unit,
 * UPT, or KIB) is still to be confirmed.
 */
function withChildren(
    kode: string,
    nama: string,
    values: [number, number, number],
    children: [string, number][],
): OpdAsetRow {
    const [awal, tambah, kurang] = values;

    return {
        kode,
        nama,
        ...mutasi(awal, tambah, kurang),
        children: children.map(([childName, share], index) => ({
            kode: `${kode}.${index + 1}`,
            nama: childName,
            ...mutasi(awal * share, tambah * share, kurang * share),
        })),
    };
}

const PUPR = withChildren(
    '1.03',
    'Dinas PUPR',
    [1580, 105, 55],
    [
        ['Bidang Bina Marga', 0.6],
        ['Bidang Sumber Daya Air', 0.4],
    ],
);
const PENDIDIKAN = withChildren(
    '1.01',
    'Dinas Pendidikan',
    [1380, 75, 35],
    [
        ['Bidang Pendidikan Dasar', 0.7],
        ['Bidang PAUD dan Pendidikan Nonformal', 0.3],
    ],
);
const SETDA = withChildren(
    '4.01',
    'Sekretariat Daerah',
    [950, 45, 15],
    [
        ['Bagian Umum', 0.55],
        ['Bagian Perekonomian', 0.45],
    ],
);
const KESEHATAN = withChildren(
    '1.02',
    'Dinas Kesehatan',
    [740, 35, 15],
    [
        ['Puskesmas', 0.65],
        ['Laboratorium Kesehatan Daerah', 0.35],
    ],
);
const PERHUBUNGAN = withChildren(
    '2.15',
    'Dinas Perhubungan',
    [520, 30, 10],
    [
        ['Bidang Lalu Lintas', 0.5],
        ['Terminal', 0.5],
    ],
);

/** Dummy data from the Figma, used until the controller returns real props. */
export const asetDaerahMock: AsetDaerahProps = {
    dataDate: '27 November 2026',
    filters: {
        tahun: '2026',
        kategori: 'Intra + Ekstra',
        organisasi: 'Semua OPD',
    },
    perubahanPersen: 3.2,
    perubahanBar: 61,
    // Kabupaten totals (OPD-00 row): 8.450 + 35 + 420 − 185 = 8.720 miliar.
    mutasi: mutasi(8450, 420, 185, 35),
    opdTerdata: 42,
    kib: [
        { kode: 'A', nama: 'Tanah', nilai: m(2153.84), persen: 24.7 },
        {
            kode: 'B',
            nama: 'Peralatan dan Mesin',
            nilai: m(1447.52),
            persen: 16.6,
        },
        {
            kode: 'C',
            nama: 'Gedung dan Bangunan',
            nilai: m(2302.08),
            persen: 26.4,
        },
        {
            kode: 'D',
            nama: 'Jalan, Irigasi, Jaringan',
            nilai: m(2101.52),
            persen: 24.1,
        },
        { kode: 'E', nama: 'Aset Tetap Lainnya', nilai: m(348.8), persen: 4 },
        {
            kode: 'F',
            nama: 'Konstruksi dalam Pengerjaan',
            nilai: m(366.24),
            persen: 4.2,
        },
    ],
    opdTeratas: [
        PUPR,
        PENDIDIKAN,
        SETDA,
        KESEHATAN,
        PERHUBUNGAN,
        { kode: 'lainnya', nama: 'OPD Lainnya', ...mutasi(3280, 130, 55) },
    ],
    opd: [
        PUPR,
        PENDIDIKAN,
        SETDA,
        KESEHATAN,
        PERHUBUNGAN,
        withChildren(
            '3.27',
            'Dinas Pertanian dan Pangan',
            [410, 22, 9],
            [
                ['Bidang Tanaman Pangan', 0.6],
                ['Balai Benih', 0.4],
            ],
        ),
        withChildren(
            '2.11',
            'Dinas Lingkungan Hidup',
            [365, 18, 7],
            [
                ['Bidang Persampahan', 0.7],
                ['UPT Laboratorium Lingkungan', 0.3],
            ],
        ),
    ],
};
