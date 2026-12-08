import type {
    CapaianKalurahan,
    CapaianWilayah,
    PajakPbbProps,
} from '@/types/pajak-pbb';

/** Rupiah in millions (juta) → DECIMAL string, to keep the dummy data readable. */
const jt = (juta: number) => (juta * 1e6).toFixed(2);

const persen = (realisasi: number, ketetapan: number) =>
    Math.round((realisasi / ketetapan) * 10000) / 100;

/** [nama, ketetapan (juta), realisasi (juta)] — figures from the Figma. */
const KAPANEWON: [string, number, number][] = [
    ['Samigaluh', 1110, 1011],
    ['Lendah', 2048, 1790],
    ['Galur', 1840, 1564],
    ['Kalibawang', 1360, 1137],
    ['Temon', 2300, 1900],
    ['Kokap', 1620, 1300],
    ['Panjatan', 2410, 1900],
    ['Nanggulan', 1480, 1140],
    ['Girimulyo', 1120, 850],
    ['Sentolo', 2680, 1940],
    ['Pengasih', 3050, 2100],
    ['Wates', 5480, 3428],
];

/** All 88 kalurahan/kelurahan per kapanewon. */
const KALURAHAN: Record<string, string[]> = {
    Temon: [
        'Jangkaran',
        'Sindutan',
        'Palihan',
        'Glagah',
        'Kalidengen',
        'Plumbon',
        'Kedundang',
        'Demen',
        'Kulur',
        'Kaligintung',
        'Temon Wetan',
        'Temon Kulon',
        'Kebonrejo',
        'Janten',
        'Karangwuluh',
    ],
    Wates: [
        'Karangwuni',
        'Sogan',
        'Kulwaru',
        'Ngestiharjo',
        'Bendungan',
        'Triharjo',
        'Giripeni',
        'Wates',
    ],
    Panjatan: [
        'Garongan',
        'Pleret',
        'Bugel',
        'Kanoman',
        'Depok',
        'Bojong',
        'Tayuban',
        'Gotakan',
        'Panjatan',
        'Cerme',
        'Krembangan',
    ],
    Galur: [
        'Banaran',
        'Kranggan',
        'Nomporejo',
        'Karangsewu',
        'Tirtorahayu',
        'Pandowan',
        'Brosot',
    ],
    Lendah: [
        'Wahyuharjo',
        'Bumirejo',
        'Jatirejo',
        'Sidorejo',
        'Gulurejo',
        'Ngentakrejo',
    ],
    Sentolo: [
        'Demangrejo',
        'Srikayangan',
        'Tuksono',
        'Salamrejo',
        'Sukoreno',
        'Kaliagung',
        'Sentolo',
        'Banguncipto',
    ],
    Pengasih: [
        'Tawangsari',
        'Karangsari',
        'Kedungsari',
        'Margosari',
        'Pengasih',
        'Sendangsari',
        'Sidomulyo',
    ],
    Kokap: ['Hargomulyo', 'Hargorejo', 'Hargowilis', 'Kalirejo', 'Hargotirto'],
    Girimulyo: ['Jatimulyo', 'Giripurwo', 'Pendoworejo', 'Purwosari'],
    Nanggulan: [
        'Banyuroto',
        'Donomulyo',
        'Wijimulyo',
        'Tanjungharjo',
        'Jatisarono',
        'Kembang',
    ],
    Samigaluh: [
        'Kebonharjo',
        'Banjarsari',
        'Purwoharjo',
        'Sidoharjo',
        'Gerbosari',
        'Ngargosari',
        'Pagerharjo',
    ],
    Kalibawang: ['Banjararum', 'Banjarasri', 'Banjarharjo', 'Banjaroyo'],
};

/** The six lowest from the Figma: [ketetapan (juta), capaian %]. */
const FIXED: Record<string, [number, number]> = {
    Hargomulyo: [298.08, 56.65],
    Giripeni: [312.4, 58.24],
    Wates: [520.15, 62.73],
    Bojong: [244.6, 62.84],
    Jatimulyo: [205.3, 63.06],
    Kaligintung: [188.9, 63.43],
};

const BULAN = ['Agustus', 'September', 'Oktober', 'November'];

/** Small deterministic generator so the dummy data is the same on every load. */
function seeded(seed: number) {
    let state = seed;

    return () => {
        state = (state * 1103515245 + 12345) % 2147483648;

        return state / 2147483648;
    };
}

function buildKalurahan(): CapaianKalurahan[] {
    const random = seeded(2026);
    const rows: CapaianKalurahan[] = [];

    Object.entries(KALURAHAN).forEach(([kapanewon, names], k) => {
        names.forEach((nama, i) => {
            const [ketetapan, target] = FIXED[nama] ?? [
                120 + Math.round(random() * 400 * 100) / 100,
                64 + random() * 34,
            ];
            const realisasi = Math.round(ketetapan * target) / 100;
            const sppt = Math.round(ketetapan * (18 + random() * 8));

            rows.push({
                kode: `34.01.${String(k + 1).padStart(2, '0')}.${String(i + 1).padStart(4, '0')}`,
                nama,
                kapanewon,
                ketetapan: jt(ketetapan),
                realisasi: jt(realisasi),
                persen: persen(realisasi, ketetapan),
                spptDitetapkan: sppt,
                spptTerealisasi: Math.round(sppt * (target / 100) * 1.07),
                tanggalBayarTerakhir:
                    nama === 'Hargomulyo'
                        ? '18 September 2026'
                        : `${1 + Math.floor(random() * 28)} ${BULAN[Math.floor(random() * BULAN.length)]} 2026`,
            });
        });
    });

    // Figma values for the detail panel of Hargomulyo.
    const hargomulyo = rows.find((row) => row.nama === 'Hargomulyo');

    if (hargomulyo) {
        hargomulyo.realisasi = jt(168.86);
        hargomulyo.spptDitetapkan = 7063;
        hargomulyo.spptTerealisasi = 4296;
    }

    return rows;
}

const kapanewon: CapaianWilayah[] = KAPANEWON.map(
    ([nama, ketetapan, realisasi], index) => ({
        kode: `34.01.${String(index + 1).padStart(2, '0')}`,
        nama,
        ketetapan: jt(ketetapan),
        realisasi: jt(realisasi),
        persen: persen(realisasi, ketetapan),
    }),
);

/** Dummy data from the Figma, used until the controller returns real props. */
export const pajakPbbMock: PajakPbbProps = {
    dataDate: '27 November 2026',
    ketetapan: { sppt: 369734, nominal: '26495731300.00' },
    realisasi: { sppt: 288702, nominal: '20055003130.00' },
    persenNominal: 75.69,
    persenSppt: 78.08,
    sisaKetetapan: '6440728170.00',
    kapanewon,
    kalurahan: buildKalurahan(),
};
