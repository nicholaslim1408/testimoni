import type { RealisasiAnggaranProps } from '@/types/realisasi-anggaran';

/** Dummy data from the Figma, used until the controller returns real props. */
export const realisasiAnggaranMock: RealisasiAnggaranProps = {
    dataDate: '27 November 2026',
    pendapatan: {
        anggaran: '1450000000000.00',
        realisasi: '676010000000.00',
        persen: 46.77,
    },
    belanja: {
        anggaran: '1530000000000.00',
        realisasi: '558340000000.00',
        persen: 36.55,
    },
    surplus: '117670000000.00',
    pembiayaan: { realisasi: '0.00', persen: 0 },
    rincianPendapatan: {
        rows: [
            {
                key: 'pad',
                label: 'PAD',
                shortLabel: 'PAD',
                anggaran: '424090000000.00',
                realisasi: '198120000000.00',
                persen: 46.71,
            },
            {
                key: 'transfer',
                label: 'Transfer',
                shortLabel: 'Transfer',
                anggaran: '992400000000.00',
                realisasi: '466180000000.00',
                persen: 46.97,
            },
            {
                key: 'lainnya',
                label: 'Pendapatan Lainnya',
                shortLabel: 'Pendapatan Lainnya',
                anggaran: '28690000000.00',
                realisasi: '11700000000.00',
                persen: 40.78,
            },
        ],
        total: {
            anggaran: '1450000000000.00',
            realisasi: '676010000000.00',
            persen: 46.77,
        },
    },
    rincianBelanja: {
        rows: [
            {
                key: 'operasi',
                label: 'Belanja Operasi',
                shortLabel: 'Operasi',
                anggaran: '1300000000000.00',
                realisasi: '487840000000.00',
                persen: 37.54,
            },
            {
                key: 'modal',
                label: 'Belanja Modal',
                shortLabel: 'Modal',
                anggaran: '104750000000.00',
                realisasi: '4870000000.00',
                persen: 4.64,
            },
            {
                key: 'tidak-terduga',
                label: 'Belanja Tidak Terduga',
                shortLabel: 'Tidak Terduga',
                anggaran: '3750000000.00',
                realisasi: '34100000.00',
                persen: 0.9,
            },
            {
                key: 'transfer',
                label: 'Belanja Transfer',
                shortLabel: 'Transfer',
                anggaran: '119720000000.00',
                realisasi: '65590000000.00',
                persen: 54.78,
            },
        ],
        total: {
            anggaran: '1530000000000.00',
            realisasi: '558340000000.00',
            persen: 36.55,
        },
    },
    pembiayaanRows: [
        {
            key: 'surplus',
            label: 'Surplus/Defisit',
            anggaran: '-82320000000.00',
            realisasi: '117670000000.00',
            signed: true,
        },
        {
            key: 'penerimaan',
            label: 'Penerimaan Pembiayaan',
            anggaran: '84690000000.00',
            realisasi: '0.00',
        },
        {
            key: 'pengeluaran',
            label: 'Pengeluaran Pembiayaan',
            anggaran: '2370000000.00',
            realisasi: '0.00',
        },
        {
            key: 'netto',
            label: 'Pembiayaan Netto',
            anggaran: '82320000000.00',
            realisasi: '0.00',
        },
        {
            key: 'silpa',
            label: 'SiLPA',
            anggaran: '0.00',
            realisasi: '117670000000.00',
            emphasis: true,
        },
    ],
};
