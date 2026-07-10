export interface PracticeArea {
  id: string;
  title: string;
  description: string;
  icon: string; // SVG path data
  color: string;
}

export const practiceAreas: PracticeArea[] = [
  {
    id: 'pidana',
    title: 'Hukum Pidana (Criminal Law)',
    description: 'Kami menyediakan pendampingan hukum yang menyeluruh bagi individu maupun korporasi yang menghadapi permasalahan di bidang hukum pidana, baik sebagai pelapor, saksi, maupun terlapor/tersangka/terdakwa. Layanan kami dirancang untuk memastikan hak-hak konstitusional klien tetap terlindungi di setiap tahapan proses hukum.<br/><br/><strong>Cakupan Layanan:</strong><ul><li>Pendampingan dan pembelaan dalam perkara Pidana Umum (penipuan, penggelapan, penganiayaan, dll.).</li><li>Penanganan perkara Pidana Khusus (tindak pidana korupsi, pencucian uang, kejahatan kerah putih/white-collar crime, serta tindak pidana ITE).</li><li>Pendampingan hukum pada tahap penyelidikan dan penyidikan di Kepolisian serta Kejaksaan.</li><li>Pembelaan dan advokasi secara litigasi di persidangan Pengadilan Negeri hingga tahap Upaya Hukum (Banding, Kasasi, dan Peninjauan Kembali).</li><li>Penyusunan strategi pembelaan berbasis riset, analisis barang bukti, dan kekuatan saksi demi tercapainya peradilan yang adil (fair trial).</li></ul>',
    icon: `<path stroke-linecap="round" stroke-linejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />`,
    color: '#DC2626',
  },
  {
    id: 'perdata',
    title: 'Hukum Perdata (Civil Law)',
    description: 'Kami mengkhususkan diri dalam penyelesaian berbagai sengketa keperdataan guna melindungi hak-hak materiil, imateriil, serta aset berharga milik klien. Fokus kami adalah memberikan solusi yang paling efisien, aman, dan meminimalkan risiko kerugian jangka panjang bagi Anda.<br/><br/><strong>Cakupan Layanan:</strong><ul><li>Penanganan sengketa Wanprestasi (cedera janji/pelanggaran kontrak) dan Perbuatan Melawan Hukum (PMH).</li><li>Penyusunan (drafting), peninjauan (reviewing), serta negosiasi berbagai jenis kontrak dagang, perjanjian kerja sama, dan akta keperdataan lainnya.</li><li>Penyelesaian sengketa kepemilikan aset, tanah, properti, serta sengketa utang-piutang.</li><li>Representasi klien dalam forum alternatif penyelesaian sengketa di luar pengadilan (non-litigasi) seperti Mediasi dan Negosiasi.</li><li>Advokasi penuh dalam proses gugatan perdata di muka persidangan (litigasi).</li></ul>',
    icon: `<path stroke-linecap="round" stroke-linejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />`,
    color: '#2563EB',
  },
  {
    id: 'korporasi',
    title: 'Hukum Korporasi (Corporate & Commercial Law)',
    description: 'Sebagai wilayah yang sedang berkembang pesat di Jawa Barat, Majalengka menjadi daya tarik bagi berbagai investasi dan ekspansi bisnis. Law Sagitarius hadir sebagai mitra strategis untuk memastikan setiap langkah bisnis Anda memiliki fondasi hukum yang kuat, mematuhi regulasi lokal maupun nasional, serta terhindar dari risiko sengketa di masa depan.<br/><br/><strong>Cakupan Layanan:</strong><ul><li>Pengurusan legalitas pendirian badan usaha (PT, CV, Firma) dan penataan struktur permodalan.</li><li>Penyusunan dokumen tata kelola perusahaan yang baik (Good Corporate Governance) serta kepatuhan regulasi (legal compliance).</li><li>Pembuatan, analisis, dan audit terhadap kontrak-kontrak komersial internasional maupun domestik.</li><li>Pendampingan hukum dalam aksi korporasi seperti Merger, Akuisisi, Konsolidasi, Pemisahan, hingga Likuidasi perusahaan.</li><li>Pemberian nasihat hukum berkala (Retainer Legal Services) untuk memitigasi risiko operasional harian perusahaan.</li></ul>',
    icon: `<path stroke-linecap="round" stroke-linejoin="round" d="M2.25 21h19.5m-18-18v18m10.5-18v18m6-13.5V21M6.75 6.75h.75m-.75 3h.75m-.75 3h.75m3-6h.75m-.75 3h.75m-.75 3h.75M6.75 21v-3.375c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21M3 3h12m-.75 4.5H21m-3.75 3.75h.008v.008h-.008v-.008zm0 3h.008v.008h-.008v-.008zm0 3h.008v.008h-.008v-.008z" />`,
    color: '#7C3AED',
  },
  {
    id: 'ketenagakerjaan',
    title: 'Hukum Ketenagakerjaan (Employment & Labor Law)',
    description: 'Hubungan yang harmonis antara perusahaan dan pekerja adalah kunci produktivitas bisnis. Kami memberikan solusi hukum yang berimbang dan adil dalam ruang lingkup hubungan industrial, membantu meminimalkan potensi konflik, serta memastikan kepatuhan penuh terhadap hukum ketenagakerjaan yang berlaku di Indonesia.<br/><br/><strong>Cakupan Layanan:</strong><ul><li>Penyusunan Peraturan Perusahaan (PP), Perjanjian Kerja Bersama (PKB), serta Kontrak Kerja (PKWT/PKWTT) yang sesuai dengan regulasi terbaru.</li><li>Penanganan Perselisihan Hubungan Industrial (PHI) yang meliputi perselisihan hak, perselisihan kepentingan, perselisihan antar serikat pekerja, dan Pemutusan Hubungan Kerja (PHK).</li><li>Pendampingan dalam proses perundingan Bipartit, Tripartit (Ketenagakerjaan/Disnakertrans), hingga litigasi di Pengadilan Hubungan Industrial.</li><li>Audit kepatuhan hukum ketenagakerjaan terkait sistem pengupahan, jaminan sosial (BPJS), waktu kerja, dan keselamatan kerja (K3).</li></ul>',
    icon: `<path stroke-linecap="round" stroke-linejoin="round" d="M20.25 14.15v4.25c0 1.094-.787 2.036-1.872 2.18-2.087.277-4.216.42-6.378.42s-4.291-.143-6.378-.42c-1.085-.144-1.872-1.086-1.872-2.18v-4.25m16.5 0a2.18 2.18 0 00.75-1.661V8.706c0-1.081-.768-2.015-1.837-2.175a48.114 48.114 0 00-3.413-.387m4.5 8.006c-.194.165-.42.295-.673.38A23.978 23.978 0 0112 15.75c-2.648 0-5.195-.429-7.577-1.22a2.016 2.016 0 01-.673-.38m0 0A2.18 2.18 0 013 12.489V8.706c0-1.081.768-2.015 1.837-2.175a48.111 48.111 0 013.413-.387m7.5 0V5.25A2.25 2.25 0 0013.5 3h-3a2.25 2.25 0 00-2.25 2.25v.894m7.5 0a48.667 48.667 0 00-7.5 0M12 12.75h.008v.008H12v-.008z" />`,
    color: '#059669',
  },
  {
    id: 'keluarga',
    title: 'Hukum Keluarga (Family Law)',
    description: 'Kami memahami bahwa urusan hukum keluarga sering kali melibatkan aspek emosional yang mendalam bagi mereka yang menjalaninya. Oleh karena itu, tim kami menangani setiap perkara hukum keluarga dengan pendekatan yang sangat humanis, penuh empati, menjunjung tinggi kerahasiaan (confidentiality), namun tetap bertindak secara taktis dan profesional.<br/><br/><strong>Cakupan Layanan:</strong><ul><li>Pendampingan proses Perceraian (baik di Pengadilan Agama maupun Pengadilan Negeri) beserta segala akibat hukumnya.</li><li>Penanganan hak asuh anak, penetapan nafkah anak dan istri, serta sengketa pembagian Harta Bersama (Gono-Gini).</li><li>Pengurusan penetapan asal-usul anak, pengangkatan anak (adopsi), pencatatan perkawinan campuran, dan pembatalan perkawinan.</li><li>Pendampingan dalam perencanaan, pengurusan, dan pembagian harta Waris, pembentukan hibah, serta wasiat berdasarkan Hukum Waris Islam maupun Perdata Barat (BW).</li></ul>',
    icon: `<path stroke-linecap="round" stroke-linejoin="round" d="M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" />`,
    color: '#D97706',
  },
];
