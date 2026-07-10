export interface TeamMember {
  id: string;
  name: string;
  title: string;
  specialization: string[];
  bio: string;
  initials: string;
  gradientFrom: string;
  gradientTo: string;
  linkedIn?: string;
  phone?: string;
  practiceAreaId?: string; // link ke bidang hukum
}

export const teamMembers: TeamMember[] = [
  {
    id: 'said-agil',
    name: 'Said Agil, S.H., M.H.',
    title: 'Managing Partner',
    specialization: ['Hukum Pidana', 'Litigasi'],
    bio: 'Lebih dari 15 tahun pengalaman dalam penanganan perkara pidana kompleks di tingkat nasional. Dikenal atas strategi litigasi yang tajam dan rekam jejak kemenangan yang konsisten.\n\n**Fokus & Keahlian Utama:**\n* Pendampingan hukum perkara pidana umum & khusus (korupsi, pencucian uang)\n* Penyusunan strategi pertahanan litigasi di semua tingkat peradilan\n* Pembelaan hak konstitusional saksi/terlapor di kepolisian & kejaksaan',
    initials: 'SA',
    gradientFrom: '#3730A3',
    gradientTo: '#7C3AED',
    phone: '+62 82116509102',
    practiceAreaId: 'pidana',
  },
  {
    id: 'nadia-zahrotul',
    name: "Nadia Zahrotul 'Iza, S.H., M.H.",
    title: 'Senior Partner',
    specialization: ['Hukum Perdata', 'Mediasi'],
    bio: 'Spesialis hukum perdata dengan keahlian mediasi dan negosiasi. Berpengalaman dalam penyelesaian sengketa komersial berskala besar, memastikan resolusi yang optimal bagi klien.\n\n**Fokus & Keahlian Utama:**\n* Resolusi sengketa bisnis & wanprestasi kontrak komersial\n* Mediasi profesional dan negosiasi non-litigasi pra-sidang\n* Penanganan sengketa waris perorangan dan pembagian aset keluarga',
    initials: 'NZ',
    gradientFrom: '#7C3AED',
    gradientTo: '#A78BFA',
    phone: '+62 85727371477',
    practiceAreaId: 'perdata',
  },
  {
    id: 'radian-nur',
    name: 'Radian Nur Rohman, S.H., M.H.',
    title: 'Partner — Korporasi',
    specialization: ['Hukum Korporasi', 'M&A'],
    bio: 'Spesialis hukum bisnis dan korporasi dengan pengalaman mendampingi lebih dari 50 transaksi akuisisi serta pendirian perusahaan di lingkungan bisnis Jawa Barat.\n\n**Fokus & Keahlian Utama:**\n* Pengurusan legalitas usaha dan tata kelola korporasi (GCG)\n* Audit hukum (legal due diligence) untuk aksi korporasi & akuisisi\n* Strukturisasi investasi asing & domestik di kawasan industri Majalengka',
    initials: 'RR',
    gradientFrom: '#1E1B6E',
    gradientTo: '#3730A3',
    phone: '+62 895327199782',
    practiceAreaId: 'korporasi',
  },
  {
    id: 'susi-herawati',
    name: 'Susi Herawati, S.H., M.H.',
    title: 'Partner — Hukum Keluarga',
    specialization: ['Hukum Keluarga', 'Waris'],
    bio: 'Dikenal sebagai konsultan hukum keluarga yang penuh empati dan profesional. Menangani ratusan kasus perceraian, hak asuh anak, dan pembagian warisan dengan pendekatan yang manusiawi.\n\n**Fokus & Keahlian Utama:**\n* Penanganan perkara perceraian litigasi di Pengadilan Agama & Negeri\n* Penyelesaian sengketa pembagian harta bersama (gono-gini)\n* Mediasi hak asuh anak dan penetapan nafkah keluarga',
    initials: 'SH',
    gradientFrom: '#D97706',
    gradientTo: '#F59E0B',
    phone: '+62 85559234307',
    practiceAreaId: 'keluarga',
  },
  {
    id: 'agis-maladi',
    name: 'Agis Maladi, Lc., M.H.',
    title: 'Senior Associate',
    specialization: ['Hukum Ketenagakerjaan', 'PHK'],
    bio: 'Ahli hubungan industrial yang berpengalaman mendampingi perusahaan multinasional dan pekerja dalam penyelesaian perselisihan ketenagakerjaan, PHK, dan penyusunan regulasi internal perusahaan.\n\n**Fokus & Keahlian Utama:**\n* Penanganan perselisihan hubungan industrial (bipartit & tripartit)\n* Penyusunan Peraturan Perusahaan (PP) & Perjanjian Kerja Bersama (PKB)\n* Audit kepatuhan upah, BPJS, dan K3 operasional pabrik',
    initials: 'AM',
    gradientFrom: '#059669',
    gradientTo: '#10B981',
    phone: '+62 895403939066',
    practiceAreaId: 'ketenagakerjaan',
  },
  {
    id: 'batara-agil',
    name: 'Batara Agil Nugroho, S.H., M.Kn.',
    title: 'Senior Associate — Notarial',
    specialization: ['Hukum Korporasi', 'Kontrak'],
    bio: 'Pakar dalam penyusunan dan pengkajian kontrak bisnis serta dokumen korporasi. Memastikan setiap perjanjian memiliki fondasi hukum yang kuat dan melindungi kepentingan klien secara menyeluruh.\n\n**Fokus & Keahlian Utama:**\n* Legal drafting & reviewing kontrak dagang nasional & internasional\n* Penyusunan dokumen notarial pendirian badan usaha (PT, CV, Yayasan)\n* Analisis risiko hukum pada kontrak kerja sama komersial',
    initials: 'BA',
    gradientFrom: '#7C3AED',
    gradientTo: '#C084FC',
    phone: '+62 81999882852',
    practiceAreaId: 'korporasi',
  },
  {
    id: 'rijal-muhamad',
    name: 'Rijal Muhamad Sahroni, S.H., M.H.',
    title: 'Associate',
    specialization: ['Hukum Pidana', 'Hukum Perdata'],
    bio: 'Pengacara muda berprestasi dengan dedikasi tinggi dalam riset hukum dan analisis kasus. Aktif dalam pendampingan perkara pidana dan perdata di berbagai tingkat pengadilan.\n\n**Fokus & Keahlian Utama:**\n* Riset yurisprudensi dan penyusunan berkas perkara (gugatan, replik, duplik)\n* Pendampingan sidang lapangan dan pemeriksaan alat bukti\n* Penyelidikan awal & pengumpulan kronologis fakta perkara hukum',
    initials: 'RS',
    gradientFrom: '#2563EB',
    gradientTo: '#3B82F6',
    phone: '+62 85659200468',
    practiceAreaId: 'pidana',
  },
  {
    id: 'sari-rahmaning',
    name: 'Sari Rahmaning Fatjrianti, S.H., M.H.',
    title: 'Associate — Litigasi',
    specialization: ['Litigasi', 'Hukum Perdata'],
    bio: 'Berfokus pada litigasi perdata dengan kemampuan analisis dan argumentasi hukum yang tajam. Berpengalaman dalam penyusunan gugatan, replik, duplik, hingga memori kasasi di Mahkamah Agung.\n\n**Fokus & Keahlian Utama:**\n* Penyusunan memori Banding, Kasasi, & Peninjauan Kembali (PK)\n* Advokasi litigasi sengketa tanah & kepemilikan aset\n* Analisis kekuatan hukum alat bukti surat dan saksi ahli',
    initials: 'SR',
    gradientFrom: '#DC2626',
    gradientTo: '#EF4444',
    phone: '+62 81513773631', // updated wait, telephone was '+62 81513773631'
    practiceAreaId: 'perdata',
  },
];
