import type {
  CardTemplateOption,
  EventItem,
  GrowthUpdate,
  Participant,
  PlantRecord,
  PlantSpecies,
} from '../types/plantJourney';

export const VOLUNTEER_FORM_URL =
  'https://docs.google.com/forms/d/e/1FAIpQLSeXmF-epKSxSYVUqD8ZYJRjQf9LcEKalNIfkl5irM6Slr2RUg/viewform';

export const INSTAGRAM_URL =
  'https://www.instagram.com/sobiunja?utm_source=ig_web_button_share_sheet&hvrq=ZDNlZDc0MzIxNw==';

export const INSTAGRAM_HANDLE = '@sobiunja';

export const WHATSAPP_DISPLAY = '+62 821-7997-5317';
export const WHATSAPP_URL = 'https://wa.me/6282179975317';

export const MEDIA_ASSETS = {
  brandLogo: '/assets/aistudio/sobat_bumi_transparent_df9229fc.png',
  heroForest: '/assets/aistudio/99hu2hh16jrqyd3_93ffb906.jpeg',
  aboutCommunity: '/assets/aistudio/images__1__f4060c8d.jpeg',
  gaharuMain:
    '/assets/aistudio/Aquilaria_malaccensis_-_Agar_Wood__Eaglewood_-_Indian_Aloewood_at_Munnar__4__2a045f60.jpg',
  gaharuFlower:
    '/assets/aistudio/Aquilaria_malaccensis_-_Agar_Wood__Eaglewood_-_Indian_Aloewood_at_Munnar__2__4c772725.jpg',
  mahoniMain: '/assets/aistudio/Big-leaved_Mahogany_92163eac.jpg',
  mahoniLeaves: '/assets/aistudio/Leaves_I_IMG_8668_36f54c50.jpg',
  merantiMain: '/assets/aistudio/Shorea_leprosula_-_feuilles_c6ba8339.jpg',
  durianMain: '/assets/aistudio/Durian_Fruit_eb19adef.JPG',
  alpokatMain: '/assets/aistudio/Persea_americana_fruit_2_4aba20f7.JPG',
  matoaMain: '/assets/aistudio/Pometia_pinnata_7e3f0e83.jpg',
  matoaFruit: '/assets/aistudio/Buah_Matoa_4400319e.jpg',
  matoaFlower: '/assets/aistudio/Pometia_pinnata__flowering_d93df1d5.jpg',
  kelorMain: '/assets/aistudio/DrumstickFlower_202e2a13.jpg',
  tabebuyaMain: '/assets/aistudio/Ip___Avar___REFON_37b7e0e9.jpg',
  tabebuyaPink: '/assets/aistudio/Roblemorado_2b7deeee.jpg',
  suciCartoon: '/assets/aistudio/image_3b78d6fb.png',
  evanCartoon: '/assets/aistudio/image_e4a4d243.png',
  annisaPhoto:
    '/assets/aistudio/WhatsApp_Image_2026-12-04_at_19.13.06_6741ee51.jpeg',
  thesaPhoto: '/assets/aistudio/image_bfb81f66.png',
  growthSapling: '/assets/aistudio/iqjjefrd9amxyja_5532234b.jpeg',
  cardFrontTemplate:
    '/assets/aistudio/ID_Card_Landscape_Aksi_4x_Sobi_441e4f93.png',
  cardBackTemplate:
    '/assets/aistudio/ID_Card_landscape_8_4_0856cbf0.png',
  partnerLogosStrip: '/assets/aistudio/image_2d370884.png',
  sdgFocusBanner: '/assets/aistudio/image_25ded065.png',
  sdgEducationTile: '/assets/aistudio/image_0d4acb1b.png',
  sdgClimateTile: '/assets/aistudio/image_655e5618.png',
  sdgFullGrid: '/assets/aistudio/image_ab65313b.png',
  pfEcosystemVisual: '/assets/aistudio/image_64c744e4.png',
  pfSroiImpact: '/assets/aistudio/image_7edaf7ca.png',
};

export interface SdgPillarHighlight {
  code: string;
  title: string;
  englishTitle: string;
  summary: string;
  tileImage?: string;
  accentHex: string;
}

export const SDG_PILLARS: SdgPillarHighlight[] = [
  {
    code: 'SDG 04',
    title: 'Pendidikan Berkualitas',
    englishTitle: 'Quality Education',
    summary:
      'Mendorong literasi lingkungan di kalangan mahasiswa Sobat Bumi, sekolah mitra, dan masyarakat lokal melalui aksi belajar langsung di lapangan.',
    tileImage: MEDIA_ASSETS.sdgEducationTile,
    accentHex: '#C5192D',
  },
  {
    code: 'SDG 07',
    title: 'Energi Bersih dan Terjangkau',
    englishTitle: 'Affordable and Clean Energy',
    summary:
      'Menyelaraskan gerakan mahasiswa dengan transisi energi bersih dan pemanfaatan energi terbarukan berbasis komunitas.',
    accentHex: '#FCC30B',
  },
  {
    code: 'SDG 13',
    title: 'Penanganan Perubahan Iklim',
    englishTitle: 'Climate Action',
    summary:
      'Memperluas tutupan vegetasi dan serapan karbon melalui penanaman bibit pohon terpantau dengan identitas QR Code per volunteer.',
    tileImage: MEDIA_ASSETS.sdgClimateTile,
    accentHex: '#3F7E44',
  },
];

export interface PfInitiativeExample {
  id: string;
  indexLabel: string;
  programName: string;
  category: string;
  sdgAlignment: string;
  description: string;
  impactHighlight: string;
}

export const PF_PREVIOUS_INITIATIVES: PfInitiativeExample[] = [
  {
    id: 'pf-lestari',
    indexLabel: '01',
    programName: 'PF-Lestari & Hutan Pertamina',
    category: 'Pelestarian Lingkungan',
    sdgAlignment: 'SDG 13 · Perubahan Iklim & SDG 15 · Ekosistem Daratan',
    description:
      'Program pelestarian alam melalui rehabilitasi mangrove pesisir, penanaman pohon endemik di daerah aliran sungai, dan perlindungan keanekaragaman hayati bersama masyarakat lokal.',
    impactHighlight:
      'Penyerapan emisi karbon berkelanjutan & pemulihan ekosistem pesisir maupun hulu.',
  },
  {
    id: 'pf-sobat-bumi',
    indexLabel: '02',
    programName: 'Aksi Sobat Bumi Lintas Kampus',
    category: 'Edukasi & Volunteer Muda',
    sdgAlignment: 'SDG 04 · Pendidikan Berkualitas & SDG 13 · Perubahan Iklim',
    description:
      'Inisiatif nyata penerima Beasiswa Pertamina Sobat Bumi di berbagai perguruan tinggi Indonesia—termasuk Universitas Jambi—dalam menanam pohon, mengelola sampah terpilah, dan mengedukasi warga.',
    impactHighlight:
      'Menghubungkan mahasiswa penerima beasiswa dengan aksi ekologis terukur di daerah.',
  },
  {
    id: 'pf-energi-air',
    indexLabel: '03',
    programName: 'Desa Energi Berdikari & Akses Air Bersih',
    category: 'Energi Bersih & Komunitas',
    sdgAlignment: 'SDG 07 · Energi Bersih & SDG 06 · Air Bersih',
    description:
      'Penerapan pembangkit listrik tenaga surya (PLTS) skala komunitas dan sarana air bersih bagi desa binaan guna mendukung aktivitas produktif warga secara rendah emisi.',
    impactHighlight:
      'Kemandirian energi terbarukan desa binaan dengan rasio dampak sosial terukur (SROI 3,45).',
  },
  {
    id: 'pf-muda-preneur',
    indexLabel: '04',
    programName: 'PF-Muda & PF-Preneur UMKM Hijau',
    category: 'Inovasi Sosial & Ekonomi',
    sdgAlignment: 'SDG 08 · Ekonomi Berkelanjutan & SDG 12 · Konsumsi Bertanggung Jawab',
    description:
      'Pendampingan proyek sosial kepemudaan (PF-Muda) serta penguatan UMKM perempuan (PF-Preneur) yang mengolah produk lokal ramah lingkungan bernilai tambah.',
    impactHighlight:
      'Kolaborasi inovasi sosial anak muda dan pemberdayaan ekonomi masyarakat sekitar.',
  },
];

export const CARD_TEMPLATES: CardTemplateOption[] = [
  {
    id: 'forest',
    name: 'Cocard Resmi 2026',
    subtitle: 'Full Bleed · Landscape ID Card',
    description:
      'Desain resmi ID Card Landscape Volunteer Aksi Sobat Bumi 2026 lengkap dengan foto, nama, prodi, dan QR Code halaman pohon.',
  },
  {
    id: 'botanical',
    name: 'Cocard Resmi 2026',
    subtitle: 'Full Bleed · Landscape ID Card',
    description:
      'Desain resmi ID Card Landscape Volunteer Aksi Sobat Bumi 2026 lengkap dengan foto, nama, prodi, dan QR Code halaman pohon.',
  },
  {
    id: 'earth',
    name: 'Cocard Resmi 2026',
    subtitle: 'Full Bleed · Landscape ID Card',
    description:
      'Desain resmi ID Card Landscape Volunteer Aksi Sobat Bumi 2026 lengkap dengan foto, nama, prodi, dan QR Code halaman pohon.',
  },
];

export const SEED_PLANTS: PlantSpecies[] = [
  {
    id: 'plant-gaharu',
    plantCode: 'PL-001',
    plantName: 'Gaharu',
    scientificName: 'Aquilaria malaccensis Lam.',
    localNames: 'Gaharu, Karas, Alim, Agarwood, Eaglewood',
    taxonomy:
      'Plantae · Tracheophyta · Magnoliopsida · Malvales · Thymelaeaceae · Aquilaria malaccensis',
    category: 'Pohon Langka & Konservasi',
    conservationStatus:
      'IUCN Red List: Critically Endangered (CR) · CITES: Appendix II',
    coordinatorNote:
      'Asal alami Asia Tenggara (termasuk Sumatra dan Kalimantan). Sangat penting dilindungi sebagai bagian dari pemulihan plasma nutfah hutan Sumatra dan Jambi.',
    mainImage: MEDIA_ASSETS.gaharuMain,
    galleryImages: [MEDIA_ASSETS.gaharuFlower],
    photoAttribution:
      'Foto oleh Dinesh Valke · Wikimedia Commons (Lisensi CC BY-SA 4.0)',
    referenceUrls: [
      {
        label: 'Wikipedia: Aquilaria malaccensis',
        url: 'https://en.wikipedia.org/wiki/Aquilaria_malaccensis',
      },
      {
        label: 'Wikimedia Commons: Gaharu',
        url: 'https://commons.wikimedia.org/wiki/Category:Aquilaria_malaccensis',
      },
    ],
    overview:
      'Gaharu merupakan pohon hutan hujan tropis bernilai ekologis dan konservasi sangat tinggi yang dikenal sebagai penghasil resin aromatik alami (gubal). Karena eksploitasi berlebih di alam, populasinya berstatus Kritis (Critically Endangered) dan masuk perlindungan perdagangan CITES Appendix II.',
    characteristics: {
      treeType:
        'Pohon hutan hujan berkayu lurus berkanopi sedang-tinggi (mencapai 20–40 meter di habitat alaminya)',
      leafShape:
        'Daun tunggal berseling berbentuk elips-lonjong dengan permukaan mengilap, tepi rata agak bergelombang, dan ujung meruncing',
      distinctiveTrait:
        'Kulit batang keabu-abuan berserat kuat; kayu terasnya membentuk resin gaharu beraroma khas bila terstimulasi alami',
      habitat:
        'Hutan hujan dataran rendah hingga perbukitan (0–750 mdpl) dengan curah hujan 1.500–3.500 mm/tahun dan suhu 22–32 °C',
    },
    benefits: [
      'Menjaga kelestarian spesies flora langka asli Sumatra dan Kalimantan dari ancaman kepunahan.',
      'Memperkaya stratifikasi kanopi hutan rakyat serta menyerap karbon jangka panjang.',
      'Mendukung keanekaragaman serangga penyerbuk dan burung pemakan biji di kawasan penyangga hutan.',
      'Memiliki potensi ekonomi lestari non-kayu bagi petani hutan jika dikelola secara legal dan berkelanjutan.',
    ],
    careGuide: {
      watering:
        'Siram rutin 2–3 kali seminggu pada fase bibit agar tanah tetap lembap tanpa tergenang.',
      sunlight:
        'Membutuhkan naungan parsial (30–50%) selama 1–2 tahun awal penanaman sebelum beradaptasi ke cahaya matahari lebih terbuka.',
      soil: 'Tanah lempung berpasir atau liat berdrainase baik, gembur, dan kaya bahan organik (pH ideal 5,0–6,5).',
      maintenance:
        'Bersihkan gulma secara berkala dan tambahkan mulsa serasah di sekeliling pangkal batang agar kelembapan akar terjaga di lahan Jambi.',
      growthNotes:
        'Pertumbuhan awal cenderung moderat (60–100 cm/tahun); pastikan ajir pelindung dan pendataan tinggi berkala di hari tanam.',
    },
    createdAt: '2026-10-01T08:00:00Z',
  },
  {
    id: 'plant-mahoni',
    plantCode: 'PL-002',
    plantName: 'Mahoni',
    scientificName: 'Swietenia macrophylla King',
    localNames: 'Mahoni daun lebar, Big-leaf Mahogany, Honduras Mahogany',
    taxonomy:
      'Plantae · Tracheophyta · Magnoliopsida · Sapindales · Meliaceae · Swietenia macrophylla',
    category: 'Pohon Peneduh & Penghasil Kayu',
    conservationStatus:
      'IUCN Red List: Endangered (EN) · CITES: Appendix II',
    coordinatorNote:
      'Banyak dibudidayakan di Indonesia sebagai pohon peneduh jalan raya, sabuk hijau kampus, dan hutan rakyat karena perakarannya kokoh.',
    mainImage: MEDIA_ASSETS.mahoniMain,
    galleryImages: [MEDIA_ASSETS.mahoniLeaves],
    photoAttribution:
      'Foto utama oleh Jee & Rani Nature Photography (CC BY 2.0) · Foto daun oleh J.M.Garg (CC BY-SA 3.0) via Wikimedia Commons',
    referenceUrls: [
      {
        label: 'Wikipedia: Swietenia macrophylla',
        url: 'https://en.wikipedia.org/wiki/Swietenia_macrophylla',
      },
      {
        label: 'Wikimedia Commons: Mahoni',
        url: 'https://commons.wikimedia.org/wiki/Category:Swietenia_macrophylla',
      },
    ],
    overview:
      'Mahoni daun lebar adalah pohon berkayu tinggi dengan tajuk rindang simetris yang banyak ditanam sebagai peneduh kawasan publik dan penyangga tata air. Selain memiliki nilai konservasi global (Endangered di habitat aslinya), mahoni sangat tangguh menyerap polusi udara dan meneduhkan mikroklimat.',
    characteristics: {
      treeType:
        'Pohon berkayu besar bertajuk rindang (15–30 meter di lahan tanam, hingga >40 meter di hutan alami)',
      leafShape:
        'Daun majemuk menyirip genap dengan 4–8 pasang anak daun lonjong meruncing berwarna hijau mengilap',
      distinctiveTrait:
        'Kulit batang beralur bersisik cokelat keabu-abuan dan buah kapsul berkayu keras yang membelah lima melepaskan biji bersayap',
      habitat:
        'Dataran rendah hingga perbukitan tropis (0–1.500 mdpl) dengan curah hujan 1.200–3.000 mm/tahun',
    },
    benefits: [
      'Menyerap partikel debu, timbal, dan polutan udara perkotaan hingga puluhan persen secara efektif.',
      'Menurunkan suhu udara lokal secara signifikan melalui kanopi daun yang lebar dan rapat.',
      'Perakaran tunggang dalam memperkuat tebing tanah serta mengurangi risiko erosi permukaan.',
      'Menghasilkan serasah daun yang mudah terurai menjadi humus bagi kesehatan tanah.',
    ],
    careGuide: {
      watering:
        'Siram rutin 2 kali seminggu pada musim kemarau di 6 bulan pertama; setelah berakar dalam relatif tahan kering.',
      sunlight:
        'Menyukai sinar matahari penuh agar batang tumbuh lurus, kokoh, dan tajuk terbentuk seimbang.',
      soil: 'Adaptif di tanah aluvial, latosol, hingga liat berpasir berdrainase lancar dengan pH 5,5–7,5.',
      maintenance:
        'Pangkas tunas air di batang bawah pada umur 1–2 tahun untuk membentuk batang bebas cabang yang kuat.',
      growthNotes:
        'Cepat beradaptasi dan mampu bertambah tinggi 100–150 cm per tahun pada fase muda.',
    },
    createdAt: '2026-10-02T08:00:00Z',
  },
  {
    id: 'plant-meranti',
    plantCode: 'PL-003',
    plantName: 'Meranti',
    scientificName: 'Shorea spp. (contoh: S. leprosula)',
    localNames: 'Meranti Merah, Meranti Tembaga, Light Red Meranti',
    taxonomy:
      'Plantae · Tracheophyta · Magnoliopsida · Malvales · Dipterocarpaceae · Shorea leprosula Miq.',
    category: 'Pohon Kanopi & Konservasi',
    conservationStatus:
      'IUCN Red List: Near Threatened (NT) untuk Shorea leprosula',
    cultivationNote:
      'Contoh profil ilmiah mengacu pada Shorea leprosula Miq. (sin. Rubroshorea leprosula), meranti merah paling cepat tumbuh di dataran rendah Sumatra.',
    coordinatorNote:
      'Catatan koordinator: Bila di lapangan ditanam jenis Shorea lain, koordinator atau penyuluh lokal dapat menyesuaikan nama spesies pada catatan pohon.',
    mainImage: MEDIA_ASSETS.merantiMain,
    photoAttribution:
      'Foto oleh Patrice78500 · Wikimedia Commons (Lisensi Public Domain / CC0)',
    referenceUrls: [
      {
        label: 'Wikipedia: Shorea leprosula',
        url: 'https://en.wikipedia.org/wiki/Shorea_leprosula',
      },
      {
        label: 'Wikimedia Commons: Shorea leprosula',
        url: 'https://commons.wikimedia.org/wiki/Category:Shorea_leprosula',
      },
    ],
    overview:
      'Meranti adalah genus pohon kanopi utama khas hutan hujan tropis Sumatra, Semenanjung Malaya, dan Kalimantan dari famili Dipterocarpaceae. Kehadiran pohon meranti sangat vital dalam memulihkan struktur ekologi hutan alami, menyediakan naungan tajuk tinggi, dan menjaga kelembapan mikro tanah.',
    characteristics: {
      treeType:
        'Pohon kanopi tinggi berbanir kokoh yang dapat tumbuh hingga 40–60 meter pada ekosistem hutan matang',
      leafShape:
        'Daun tunggal lonjong-elips berurat sekunder menonjol dan sisi bawah berwarna pucat atau kekuningan halus',
      distinctiveTrait:
        'Batang silindris tinggi berdamar resin serta buah berkepak (bersayap 3–5 helai) yang berputar saat jatuh dari tajuk',
      habitat:
        'Hutan dipterokarpa dataran rendah hingga perbukitan basah (< 700 mdpl) dengan kelembapan tinggi dan curah hujan > 2.000 mm/tahun',
    },
    benefits: [
      'Memulihkan fungsi hutan tropis asli Sumatra sebagai peneduh utama dan penyimpan biomassa karbon tinggi.',
      'Membantu menjaga tata air tanah serta mencegah limpasan air hujan berlebih di kawasan hulu.',
      'Akarnya bersimbiosis dengan mikoriza tanah yang memperkaya ekosistem mikroba hutan Jambi.',
      'Menyediakan habitat bertengger dan bersarang bagi burung maupun satwa arboreal lokal.',
    ],
    careGuide: {
      watering:
        'Jaga kelembapan tanah secara konsisten (siram 3–4 kali seminggu bila tidak turun hujan di 6 bulan awal).',
      sunlight:
        'Bibit muda lebih menyukai naungan ringan/parsial (sekitar 40–60%) lalu memerlukan cahaya penuh setelah tajuk naik.',
      soil: 'Tanah podsolik merah kuning atau latosol lembap berserasah tebal dengan pH agak asam (4,5–6,0).',
      maintenance:
        'Pasang naungan sementara jika ditanam di lahan sangat terbuka di Jambi dan pertahankan serasah alami di sekitar akar.',
      growthNotes:
        'Di antara meranti lainnya, S. leprosula dikenal memiliki pertumbuhan awal paling cepat (±1–1,3 m/tahun).',
    },
    createdAt: '2026-10-03T08:00:00Z',
  },
  {
    id: 'plant-durian',
    plantCode: 'PL-004',
    plantName: 'Durian',
    scientificName: 'Durio zibethinus L.',
    localNames: 'Durian, Duren, Raja Buah',
    taxonomy:
      'Plantae · Tracheophyta · Magnoliopsida · Malvales · Malvaceae · Durio zibethinus',
    category: 'Pohon Buah & Agroforestri',
    conservationStatus:
      'IUCN Red List: Belum Dievaluasi Secara Global (Not Evaluated / Tanaman Budidaya Nusantara)',
    coordinatorNote:
      'Cocok untuk penanaman agroforestri dan kebun masyarakat di Sumatra karena memadukan fungsi ekologis tajuk pohon besar dengan manfaat ekonomi panen buah.',
    mainImage: MEDIA_ASSETS.durianMain,
    photoAttribution:
      'Foto oleh Ismael Cacharro · Wikimedia Commons (Lisensi CC BY-SA 4.0)',
    referenceUrls: [
      {
        label: 'Wikipedia: Durian (Durio zibethinus)',
        url: 'https://en.wikipedia.org/wiki/Durian',
      },
      {
        label: 'Wikimedia Commons: Durio zibethinus',
        url: 'https://commons.wikimedia.org/wiki/Category:Durio_zibethinus',
      },
    ],
    overview:
      'Durian adalah pohon buah tropis asli Nusantara (Sumatra dan Kalimantan) yang berperan ganda dalam program penanaman: membentuk tajuk hijau besar sebagai penyimpan karbon sekaligus mendukung ketahanan ekonomi masyarakat lewat agroforestri buah bernilai tinggi.',
    characteristics: {
      treeType:
        'Pohon buah berkayu besar bertajuk rimbun membulat hingga piramidal (15–35 meter saat dewasa)',
      leafShape:
        'Daun tunggal memanjang; bagian atas hijau tua mengilap sedangkan bagian bawah bersisik keemasan atau kecokelatan',
      distinctiveTrait:
        'Bunga muncul langsung pada cabang tua (kauliflori) dan mekar malam hari dengan nektar bagi kelelawar penyerbuk',
      habitat:
        'Dataran rendah hingga ketinggian 800 mdpl, iklim basah tropis dengan curah hujan 1.500–2.500 mm/tahun',
    },
    benefits: [
      'Mendukung program agroforestri berkelanjutan yang memberikan hasil buah bernilai ekonomi bagi warga.',
      'Kanopi tinggi membantu menahan hempasan hujan deras dan menjaga kelembapan kebun rakyat.',
      'Menjadi sumber pakan penting bagi penyerbuk malam alami seperti kelelawar pemakan nektar.',
      'Melestarikan keragaman varietas durian lokal Sumatra dalam jangka panjang.',
    ],
    careGuide: {
      watering:
        'Siram teratur 2–3 kali seminggu pada tahun pertama, pastikan air tidak menggenangi pangkal batang.',
      sunlight:
        'Bibit baru tanam menyukai sedikit peneduh sementara, lalu tumbuh paling optimal di cahaya matahari penuh.',
      soil: 'Tanah lempung gembur kaya humus dengan drainase sangat baik dan kedalaman olah dalam (pH 5,5–6,8).',
      maintenance:
        'Berikan pupuk kompos organik berkala tiap 3–4 bulan dan jaga piringan batang tetap bersih dari gulma.',
      growthNotes:
        'Bibit sehat biasanya mulai berbuah pada umur 5–7 tahun (okulasi) hingga 8–10 tahun (dari biji).',
    },
    createdAt: '2026-10-04T08:00:00Z',
  },
  {
    id: 'plant-alpokat',
    plantCode: 'PL-005',
    plantName: 'Alpokat',
    scientificName: 'Persea americana Mill.',
    localNames: 'Alpokat, Alpukat, Avokad',
    taxonomy:
      'Plantae · Tracheophyta · Magnoliopsida · Laurales · Lauraceae · Persea americana',
    category: 'Pohon Buah',
    conservationStatus: 'IUCN Red List: Least Concern (LC)',
    cultivationNote:
      'Beragam ras budidaya di Indonesia (seperti Alpukat Mentega, Miki, Kendil, dan Hass) tumbuh baik mulai dataran rendah hingga tinggi.',
    mainImage: MEDIA_ASSETS.alpokatMain,
    photoAttribution:
      'Foto oleh B.navez · Wikimedia Commons (Lisensi GFDL / CC BY-SA 3.0)',
    referenceUrls: [
      {
        label: 'Wikipedia: Persea americana',
        url: 'https://en.wikipedia.org/wiki/Avocado',
      },
      {
        label: 'Wikimedia Commons: Persea americana',
        url: 'https://commons.wikimedia.org/wiki/Category:Persea_americana',
      },
    ],
    overview:
      'Alpokat adalah pohon buah hijau abadi (evergreen) dengan tajuk rindang dan buah kaya lemak sehat nabati, vitamin, serta antioksidan. Mudah ditanam di pekarangan, kebun edukasi kampus, maupun lahan masyarakat asalkan drainase tanah bebas genangan.',
    characteristics: {
      treeType:
        'Pohon buah berdaun rimbun hijau sepanjang tahun dengan tinggi rata-rata 8–18 meter',
      leafShape:
        'Daun tunggal elips-bulat telur berwarna hijau segar dengan pucuk daun muda sering tampak kemerahan tembaga',
      distinctiveTrait:
        'Sistem perakaran dangkal dan menyebar; sangat peka terhadap tanah jenuh air atau tergenang',
      habitat:
        'Lahan terbuka dataran rendah hingga dataran tinggi (5–1.500 mdpl) bercurah hujan 1.000–2.000 mm/tahun',
    },
    benefits: [
      'Menghasilkan buah bernutrisi tinggi yang kaya lemak tak jenuh tunggal, kalium, serat, dan vitamin E.',
      'Memberikan keteduhan pekarangan serta tutupan vegetasi cepat di lahan terbuka.',
      'Membantu menjaga keanekaragaman serangga penyerbuk melalui bunga kecilnya yang melimpah.',
      'Nilai jual buah stabil sehingga mendorong warga merawat pohon hingga panen.',
    ],
    careGuide: {
      watering:
        'Siram rutin 2–3 kali seminggu pada masa kemarau awal, tetapi hindari genangan air di lubang tanam (risiko busuk akar).',
      sunlight:
        'Membutuhkan sinar matahari penuh minimal 6–8 jam per hari untuk pertumbuhan optimal dan pembungaan.',
      soil: 'Tanah gembur lempung berpasir dengan drainase sangat baik dan pH 5,5–6,8.',
      maintenance:
        'Buat gundukan kecil atau saluran pembuangan air di sekitar batang jika lahan di Jambi rawan tergenang saat hujan lebat.',
      growthNotes:
        'Bibit sambung/okulasi umumnya mulai belajar berbunga pada umur 3–4 tahun dengan perawatan baik.',
    },
    createdAt: '2026-10-05T08:00:00Z',
  },
  {
    id: 'plant-matoa',
    plantCode: 'PL-006',
    plantName: 'Matoa',
    scientificName: 'Pometia pinnata J.R.Forst. & G.Forst.',
    localNames: 'Matoa, Kasai, Taun, Island Lychee',
    taxonomy:
      'Plantae · Tracheophyta · Magnoliopsida · Sapindales · Sapindaceae · Pometia pinnata',
    category: 'Pohon Buah Lokal',
    conservationStatus: 'IUCN Red List: Least Concern (LC)',
    cultivationNote:
      'Tipe buah utama yang dikenal luas: Matoa Kelapa (daging kenyal padat dan manis) dan Matoa Papeda (daging lebih lunak manis beraroma khas).',
    mainImage: MEDIA_ASSETS.matoaMain,
    galleryImages: [MEDIA_ASSETS.matoaFruit, MEDIA_ASSETS.matoaFlower],
    photoAttribution:
      'Foto pohon & bunga oleh Tauʻolunga (CC BY-SA 3.0 / GFDL) · Foto buah oleh Empat Tilda (CC BY-SA 4.0) via Wikimedia Commons',
    referenceUrls: [
      {
        label: 'Wikipedia: Pometia pinnata (Matoa)',
        url: 'https://en.wikipedia.org/wiki/Pometia_pinnata',
      },
      {
        label: 'Wikimedia Commons: Pometia pinnata',
        url: 'https://commons.wikimedia.org/wiki/Category:Pometia_pinnata',
      },
    ],
    overview:
      'Matoa adalah pohon buah kebanggaan Nusantara asal Papua dan wilayah timur Indonesia yang tumbuh subur pula di Sumatra. Dikenal karena pucuk daun mudanya yang merah menyala, tajuk kokoh tahan angin, serta buah manis beraroma perpaduan lengkeng dan durian.',
    characteristics: {
      treeType:
        'Pohon berkayu kuat bertajuk lebar dan tinggi (15–30 meter saat dewasa) dengan batang berbanir rendah',
      leafShape:
        'Daun majemuk menyirip berpasangan berukuran panjang dengan urat daun menonjol dan kuncup muda merah terang',
      distinctiveTrait:
        'Tunas daun muda berwarna merah tembaga mencolok di ujung tajuk dan buah lonjong berkulit licin hijau kekuningan hingga keunguan',
      habitat:
        'Dataran rendah hingga perbukitan lembap (0–1.200 mdpl), sangat baik di tanah aluvial tepi sungai dan lahan subur',
    },
    benefits: [
      'Melestarikan tanaman buah lokal unggulan Indonesia sekaligus memperluas ruang terbuka hijau.',
      'Akar kuat dan tajuk rimbun mampu menahan angin kencang serta melindungi tanah dari kikisan air hujan.',
      'Buahnya bernilai ekonomis tinggi sebagai sumber gizi dan pendapatan masyarakat sekitar.',
      'Cocok untuk penghijauan kampus, taman kota, hingga sabuk hijau desa.',
    ],
    careGuide: {
      watering:
        'Siram rutin 2–3 kali seminggu selama 3–6 bulan pertama; setelah mapan sangat menyukai kelembapan alami tropis.',
      sunlight:
        'Tumbuh paling subur dan cepat berbuah di ruang terbuka dengan cahaya matahari penuh.',
      soil: 'Sangat menyukai tanah aluvial lembap, lempung berhumus, dan berdrainase baik (pH 5,5–7,0).',
      maintenance:
        'Pasang ajir penguat di awal penanaman dan lakukan pemangkasan cabang rendah setelah tinggi melewati 1,5 meter.',
      growthNotes:
        'Termasuk pohon buah tropis yang relatif cepat tumbuh (sekitar 1–1,5 m/tahun di usia muda).',
    },
    createdAt: '2026-10-06T08:00:00Z',
  },
  {
    id: 'plant-kelor',
    plantCode: 'PL-007',
    plantName: 'Kelor (vegetatif)',
    scientificName: 'Moringa oleifera Lam.',
    localNames: 'Kelor, Merunggai, Drumstick Tree, Miracle Tree',
    taxonomy:
      'Plantae · Tracheophyta · Magnoliopsida · Brassicales · Moringaceae · Moringa oleifera',
    category: 'Tanaman Pangan & Obat (Perbanyakan Stek)',
    conservationStatus: 'IUCN Red List: Least Concern (LC)',
    cultivationNote:
      'Ditanam melalui metode perbanyakan vegetatif (stek batang ±50–100 cm): cepat tumbuh, mewarisi sifat unggul induk, dan efektif untuk kebun gizi warga.',
    mainImage: MEDIA_ASSETS.kelorMain,
    photoAttribution:
      'Foto oleh Venkatx5 · Wikimedia Commons (Lisensi CC BY-SA 3.0)',
    referenceUrls: [
      {
        label: 'Wikipedia: Moringa oleifera (Kelor)',
        url: 'https://en.wikipedia.org/wiki/Moringa_oleifera',
      },
      {
        label: 'Wikimedia Commons: Moringa oleifera',
        url: 'https://commons.wikimedia.org/wiki/Category:Moringa_oleifera',
      },
    ],
    overview:
      'Kelor dikenal luas sebagai tanaman pangan dan obat serbaguna ("Miracle Tree") karena daunnya sangat padat protein nabati, vitamin A, vitamin C, kalsium, dan zat besi. Dalam Aksi Tanam ini, bibit ditanam secara vegetatif (stek batang) agar cepat bertunas dan langsung dimanfaatkan warga.',
    characteristics: {
      treeType:
        'Pohon cepat tumbuh berbatang lunak berkayu ringan (tinggi 5–12 meter, mudah dipangkas pendek untuk panen daun)',
      leafShape:
        'Daun majemuk menyirip ganda tiga dengan anak daun kecil bundar telur berwarna hijau cerah',
      distinctiveTrait:
        'Bunga putih kekuningan harum dan buah polong panjang bersudut tiga; sangat mudah tumbuh dari stek batang tua',
      habitat:
        'Dataran rendah hingga 1.000 mdpl beriklim tropis/subtropis; tahan kekeringan namun tidak tahan tanah becek tergenang',
    },
    benefits: [
      'Mendukung ketahanan pangan dan perbaikan gizi keluarga melalui daun kelor kaya vitamin, mineral, dan antioksidan.',
      'Menghasilkan tutupan hijau dan biomassa daun dalam hitungan bulan berkat pertumbuhan yang sangat cepat.',
      'Berperan sebagai tanaman pagar hidup pekarangan, bahan kompos hijau, sekaligus pakan ternak bernutrisi.',
      'Biji dan bagian tanamannya berpotensi dimanfaatkan dalam penjernihan air sederhana dan olahan herbal.',
    ],
    careGuide: {
      watering:
        'Siram secukupnya 2–3 kali seminggu hingga stek bertunas kuat; hindari penyiraman berlebih agar pangkal stek tidak membusuk.',
      sunlight:
        'Membutuhkan sinar matahari penuh minimal 6 jam sehari agar percabangan rapat dan daun tumbuh lebat.',
      soil: 'Tanah berpasir hingga lempung berdrainase sangat baik dengan pH netral (6,0–7,5); hindari tanah liat berat yang becek.',
      maintenance:
        'Setelah tinggi mencapai 1–1,5 meter, pangkas pucuk utama untuk merangsang tumbuhnya banyak cabang samping penghasil daun.',
      growthNotes:
        'Stek kelor umumnya mulai memunculkan tunas daun baru dalam 2–4 minggu setelah tanam.',
    },
    createdAt: '2026-10-07T08:00:00Z',
  },
  {
    id: 'plant-tabebuya',
    plantCode: 'PL-008',
    plantName: 'Tabebuya',
    scientificName: 'Tabebuia rosea / Handroanthus chrysotrichus',
    localNames:
      'Tabebuya Kuning (Golden Trumpet Tree), Tabebuya Merah Muda (Pink Poui / Roble Morado)',
    taxonomy:
      'Plantae · Tracheophyta · Magnoliopsida · Lamiales · Bignoniaceae · Tabebuia / Handroanthus',
    category: 'Pohon Peneduh Berbunga & Estetika',
    conservationStatus:
      'IUCN Red List: Least Concern (LC) pada T. rosea · Belum Dievaluasi Global pada H. chrysotrichus',
    coordinatorNote:
      'Catatan identifikasi lapangan: Warna bunga menentukan nama ilmiah pasti—bunga kuning adalah Handroanthus chrysotrichus, sedangkan bunga merah muda/ungu adalah Tabebuia rosea.',
    mainImage: MEDIA_ASSETS.tabebuyaMain,
    galleryImages: [MEDIA_ASSETS.tabebuyaPink],
    photoAttribution:
      'Kuning oleh José Reynaldo da Fonseca (GFDL / CC BY 2.5) · Pink oleh José David Villalobos Robles (CC BY 3.0) via Wikimedia Commons',
    referenceUrls: [
      {
        label: 'Wikipedia: Tabebuia rosea',
        url: 'https://en.wikipedia.org/wiki/Tabebuia_rosea',
      },
      {
        label: 'Wikipedia: Handroanthus chrysotrichus',
        url: 'https://en.wikipedia.org/wiki/Handroanthus_chrysotrichus',
      },
    ],
    overview:
      'Tabebuya merupakan pohon peneduh tropis berbunga indah berbentuk terompet yang mekar serempak menjelang puncak musim kemarau. Akarnya tumbuh menghunjam ke dalam tanpa merusak permukaan sekitar sehingga menjadi favorit untuk ruang terbuka hijau, koridor kampus, dan taman kota.',
    characteristics: {
      treeType:
        'Pohon berkayu sedang hingga tinggi (8–18 meter pada H. chrysotrichus hingga 25 meter pada T. rosea)',
      leafShape:
        'Daun majemuk menjari dengan 5 helai anak daun oval-elips berpermukaan agak kasar hingga halus',
      distinctiveTrait:
        'Bunga berbentuk terompet kuning cerah (H. chrysotrichus) atau merah muda lembut (T. rosea) yang berguguran bagai karpet alami',
      habitat:
        'Dataran rendah hingga perbukitan tropis (0–1.200 mdpl) berdrainase baik dengan paparan sinar matahari terbuka',
    },
    benefits: [
      'Menyerap polutan udara dan partikel debu halus di kawasan kampus maupun ruang terbuka hijau.',
      'Menurunkan suhu mikroklimat sekitar tajuk melalui naungan daun yang rindang.',
      'Menyediakan nektar musiman yang mengundang lebah, kupu-kupu, dan serangga penyerbuk lokal.',
      'Sistem perakaran dalam menjaga kestabilan struktur tanah tanpa mengangkat perkerasan jalan.',
    ],
    careGuide: {
      watering:
        'Penyiraman rutin 2–3 kali seminggu selama 6 bulan pertama setelah tanam, lalu cukup bergantung pada curah hujan alami.',
      sunlight:
        'Membutuhkan paparan sinar matahari penuh minimal 6 jam sehari untuk merangsang pembungaan serempak.',
      soil: 'Tanah gembur kaya humus dengan pH netral hingga sedikit asam (6,0–7,0) dan drainase lancar.',
      maintenance:
        'Lakukan pemangkasan ringan pada cabang kering di awal musim hujan agar tajuk tumbuh seimbang.',
      growthNotes:
        'Rata-rata pertambahan tinggi mencapai 80–120 cm per tahun pada fase muda.',
    },
    createdAt: '2026-10-08T08:00:00Z',
  },
];

export const SEED_EVENTS: EventItem[] = [
  {
    id: 'evt-planting-tomorrow',
    slug: 'planting-for-tomorrow-bandung',
    eventName: 'Planting for Tomorrow — Tahura Bandung',
    eventDate: '19 November 2026',
    eventLocation: 'Tahura Ir. H. Djuanda, Bandung',
    description:
      'Aksi penanaman 100 bibit pohon endemik, buah, dan peneduh bersama volunteer muda untuk memperkuat zona resapan air.',
    fullStory:
      'Kegiatan pembuka musim hujan Aksi Sobat Bumi yang mempertemukan 39 volunteer lintas komunitas. Setiap peserta menanam satu bibit pohon bernomor identitas digital, lengkap dengan pencatatan spesies, koordinat, dan pemantauan berkala selama 12 bulan pertama.',
    coverImage: MEDIA_ASSETS.aboutCommunity,
    registrationUrl: VOLUNTEER_FORM_URL,
    status: 'Completed',
    treesPlantedTarget: 100,
    volunteerCount: 39,
    createdAt: '2026-10-10T09:00:00Z',
  },
  {
    id: 'evt-coastal-canopy',
    slug: 'aksi-tanam-sobat-bumi-jambi',
    eventName: 'Aksi Tanam Sobat Bumi — Universitas Jambi',
    eventDate: '14 Desember 2026',
    eventLocation: 'Kawasan Hijau & Lahan Mitra, Jambi',
    description:
      'Penanaman 8 jenis bibit pohon konservasi dan pangan lestari—mulai dari Gaharu, Mahoni, Meranti, hingga Kelor dan Matoa—bersama volunteer dan warga lokal.',
    fullStory:
      'Program lanjutan Aksi Sobat Bumi Universitas Jambi untuk memperluas tutupan vegetasi produktif dan spesies konservasi lokal. Peserta dapat memindai QR Code pada cocard untuk mencatat jenis bibit yang ditanam, foto Hari-H, serta perkembangan pertumbuhan.',
    coverImage: MEDIA_ASSETS.heroForest,
    registrationUrl: VOLUNTEER_FORM_URL,
    status: 'Upcoming',
    treesPlantedTarget: 100,
    volunteerCount: 39,
    createdAt: '2026-11-01T09:00:00Z',
  },
];

export interface CuratedVolunteerProfile {
  fullName: string;
  studyProgram: string;
  location?: string;
  cardFrontPhoto: string;
  curatedFingerprint: string;
}

export const CURATED_VOLUNTEER_PROFILES: CuratedVolunteerProfile[] = [
  {
    fullName: 'Suci Ramadhani Putri',
    studyProgram: 'Psikologi',
    location: 'Kota Jambi',
    cardFrontPhoto: MEDIA_ASSETS.suciCartoon,
    curatedFingerprint: 'curated-suci-ramadhani-putri',
  },
  {
    fullName: 'Evan Siringo Ringo',
    studyProgram: 'Biologi',
    location: 'Mendalo Jalan Kemajuan',
    cardFrontPhoto: MEDIA_ASSETS.evanCartoon,
    curatedFingerprint: 'curated-evan-siringo-ringo',
  },
  {
    fullName: 'Annisa Eka Rahmawati',
    studyProgram: 'Agroekoteknologi 2023',
    cardFrontPhoto: MEDIA_ASSETS.annisaPhoto,
    curatedFingerprint: 'curated-annisa-eka-rahmawati',
  },
  {
    fullName: 'Thesa Lianica Br Hombing',
    studyProgram: 'Agroekoteknologi 2023',
    cardFrontPhoto: MEDIA_ASSETS.thesaPhoto,
    curatedFingerprint: 'curated-thesa-lianica-br-hombing',
  },
];

export const SEED_PARTICIPANTS: Participant[] = [
  {
    id: 'part-suci',
    participantCode: 'PT-0001',
    fullName: 'Suci Ramadhani Putri',
    studyProgram: 'Psikologi',
    photo: MEDIA_ASSETS.suciCartoon,
    eventId: 'evt-coastal-canopy',
    personalMessage: '',
    createdAt: '2026-12-04T08:00:00Z',
  },
  {
    id: 'part-evan',
    participantCode: 'PT-0002',
    fullName: 'Evan Siringo Ringo',
    studyProgram: 'Biologi',
    photo: MEDIA_ASSETS.evanCartoon,
    eventId: 'evt-coastal-canopy',
    personalMessage: '',
    createdAt: '2026-12-04T08:05:00Z',
  },
  {
    id: 'part-annisa',
    participantCode: 'PT-0003',
    fullName: 'Annisa Eka Rahmawati',
    studyProgram: 'Agroekoteknologi 2023',
    photo: MEDIA_ASSETS.annisaPhoto,
    eventId: 'evt-coastal-canopy',
    personalMessage: '',
    createdAt: '2026-12-04T08:10:00Z',
  },
  {
    id: 'part-thesa',
    participantCode: 'PT-0004',
    fullName: 'Thesa Lianica Br Hombing',
    studyProgram: 'Agroekoteknologi 2023',
    photo: MEDIA_ASSETS.thesaPhoto,
    eventId: 'evt-coastal-canopy',
    personalMessage: '',
    createdAt: '2026-12-04T08:15:00Z',
  },
];

export const SEED_PLANT_RECORDS: PlantRecord[] = [
  {
    id: 'rec-sb26-0001',
    participantId: 'part-suci',
    plantId: 'plant-gaharu',
    plantIdCode: 'SB26-0001',
    plantingDate: '14 Desember 2026',
    location: 'Kota Jambi',
    cardFrontPhoto: MEDIA_ASSETS.suciCartoon,
    plantPhoto: '',
    participantPlantPhoto: '',
    beginningTitle: 'Semua Berawal dari Satu Benih.',
    beginningDescription:
      'Halaman perjalanan tanaman dan QR Code sudah aktif. Bagian foto Hari H masih kosong agar peserta atau admin dapat mengunggah dokumentasi langsung saat penanaman.',
    templateId: 'forest',
    status: 'Published',
    createdAt: '2026-12-04T08:00:00Z',
  },
  {
    id: 'rec-sb26-0002',
    participantId: 'part-evan',
    plantId: 'plant-mahoni',
    plantIdCode: 'SB26-0002',
    plantingDate: '14 Desember 2026',
    location: 'Mendalo Jalan Kemajuan',
    cardFrontPhoto: MEDIA_ASSETS.evanCartoon,
    plantPhoto: '',
    participantPlantPhoto: '',
    beginningTitle: 'Semua Berawal dari Satu Benih.',
    beginningDescription:
      'Halaman perjalanan tanaman dan QR Code sudah aktif. Bagian foto Hari H masih kosong agar peserta atau admin dapat mengunggah dokumentasi langsung saat penanaman.',
    templateId: 'forest',
    status: 'Published',
    createdAt: '2026-12-04T08:05:00Z',
  },
  {
    id: 'rec-sb26-0003',
    participantId: 'part-annisa',
    plantId: 'plant-meranti',
    plantIdCode: 'SB26-0003',
    plantingDate: '14 Desember 2026',
    location: 'Kawasan Hijau Universitas Jambi',
    cardFrontPhoto: MEDIA_ASSETS.annisaPhoto,
    plantPhoto: '',
    participantPlantPhoto: '',
    beginningTitle: 'Semua Berawal dari Satu Benih.',
    beginningDescription:
      'Halaman perjalanan tanaman dan QR Code sudah aktif. Bagian foto Hari H masih kosong agar peserta atau admin dapat mengunggah dokumentasi langsung saat penanaman.',
    templateId: 'forest',
    status: 'Published',
    createdAt: '2026-12-04T08:10:00Z',
  },
  {
    id: 'rec-sb26-0004',
    participantId: 'part-thesa',
    plantId: 'plant-tabebuya',
    plantIdCode: 'SB26-0004',
    plantingDate: '14 Desember 2026',
    location: 'Kawasan Hijau Universitas Jambi',
    cardFrontPhoto: MEDIA_ASSETS.thesaPhoto,
    plantPhoto: '',
    participantPlantPhoto: '',
    beginningTitle: 'Semua Berawal dari Satu Benih.',
    beginningDescription:
      'Halaman perjalanan tanaman dan QR Code sudah aktif. Bagian foto Hari H masih kosong agar peserta atau admin dapat mengunggah dokumentasi langsung saat penanaman.',
    templateId: 'forest',
    status: 'Published',
    createdAt: '2026-12-04T08:15:00Z',
  },
];

export const SEED_GROWTH_UPDATES: GrowthUpdate[] = [];

